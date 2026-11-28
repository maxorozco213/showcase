"""Scan the Git index or reachable commit history with the local TruffleHog."""
import argparse
import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile


def git(*args):
    return subprocess.check_output(["git", *args])


def private_path(path):
    parts = path.lower().split("/")
    name = parts[-1]
    return (any(p in {".local", ".aws", ".ssh", ".codex", ".agents", "uploads"} for p in parts)
            or (name.startswith(".env.") and name != ".env.example")
            or name in {".env", ".netrc", "id_rsa", "id_ed25519"}
            or name.endswith((".log", ".pem", ".key", ".p12", ".pfx", ".db", ".db-shm", ".db-wal")))


def scan(directory, head, pre_commit=False):
    locations = {}
    issues = set()

    def record(blob, path, source):
        if private_path(path):
            issues.add(f"{source}: private file {path!r}")
        if blob not in locations:
            locations[blob] = f"{source}: {path!r}"
            (directory / blob).write_bytes(git("cat-file", "blob", blob))

    parents = []
    if head:
        parents.append(git("rev-parse", "--verify", "--end-of-options", head + "^{commit}").strip())
    elif pre_commit:
        current = subprocess.run(["git", "rev-parse", "--verify", "--quiet", "HEAD"],
                                 stdout=subprocess.PIPE, check=False)
        if current.returncode == 0:
            parents.append(current.stdout.strip())
        elif current.returncode != 1:
            raise ValueError("Cannot resolve current commit")
        merge_head = Path(os.fsdecode(git("rev-parse", "--git-path", "MERGE_HEAD").rstrip(b"\n")))
        if merge_head.exists():
            parents.extend(merge_head.read_bytes().splitlines())

    if parents:
        if git("rev-parse", "--is-shallow-repository").strip() == b"true":
            raise ValueError("Full history is required for the exposure check")
        for rev in git("rev-list", *parents).decode().splitlines():
            message = git("show", "-s", "--format=%B", rev)
            (directory / rev).write_bytes(message)
            locations[rev] = f"{rev[:12]}: commit message"
            for entry in git("ls-tree", "-rz", rev).split(b"\0"):
                if entry:
                    metadata, path = entry.split(b"\t", 1)
                    _, kind, blob = metadata.decode().split()
                    if kind == "blob":
                        record(blob, os.fsdecode(path), rev[:12])
    if not head:
        for entry in git("ls-files", "--stage", "-z").split(b"\0"):
            if entry:
                metadata, path = entry.split(b"\t", 1)
                mode, blob, stage = metadata.decode().split()
                if stage != "0":
                    raise ValueError("Resolve index conflicts before scanning")
                if mode != "160000":
                    record(blob, os.fsdecode(path), "index")

    result = subprocess.run(["trufflehog", "filesystem", str(directory), "--json",
                             "--no-update", "--no-verification", "--fail", "--fail-on-scan-errors"],
                            stdout=subprocess.PIPE, stderr=subprocess.DEVNULL)
    for line in result.stdout.splitlines():
        finding = json.loads(line)
        blob = Path(finding["SourceMetadata"]["Data"]["Filesystem"]["file"]).name
        issues.add(f"{locations[blob]}: TruffleHog {finding['DetectorName']}")
    for issue in sorted(issues):
        print(issue, file=sys.stderr)
    if result.returncode or issues:
        print(f"Exposure check blocked (scanner exit {result.returncode}).", file=sys.stderr)
        return False
    print(f"Exposure check passed ({len(locations)} Git objects).")
    return True


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--pre-commit", action="store_true", help="check the index and parent history")
    mode.add_argument("--head", help="scan all history reachable from this commit")
    args = parser.parse_args()
    try:
        with tempfile.TemporaryDirectory(prefix="showcase-exposure-") as temp:
            sys.exit(0 if scan(Path(temp), args.head, args.pre_commit) else 1)
    except FileNotFoundError as error:
        parser.exit(2, f"Required executable unavailable: {error.filename}\n")
