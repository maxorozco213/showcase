#!/bin/sh
# Keep a dispatcher outside the checkout so switching branches cannot silently
# disable the guard when a branch predates the versioned hooks.
set -eu
cd "$(git rev-parse --show-toplevel)"
common=$(git rev-parse --path-format=absolute --git-common-dir)
destination="$common/showcase-hooks"
mkdir -p "$destination"
for hook in pre-commit pre-push; do
    cat > "$destination/$hook" <<'HOOK'
#!/bin/sh
set -eu
hook=".githooks/${0##*/}"
if [ ! -x "$hook" ]; then
    echo "Exposure check blocked: repository hook missing from checkout." >&2
    exit 1
fi
exec "$hook" "$@"
HOOK
    chmod +x "$destination/$hook"
done
git config --local core.hooksPath "$destination"
