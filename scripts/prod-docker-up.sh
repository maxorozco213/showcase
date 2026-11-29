#!/usr/bin/env bash
set -euo pipefail

script_directory=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)
cd "$script_directory/.."

web_image=${SHOWCASE_IMAGE:-showcase-prod-web:local}

if [[ "${1:-}" != "" && "${1:-}" != "--pull" ]]; then
  echo "Usage: $0 [--pull]" >&2
  exit 2
fi

docker_via_sudo=0
run_docker() {
  if [[ "$docker_via_sudo" -eq 1 ]]; then
    sudo -n env "SHOWCASE_IMAGE=$web_image" docker "$@"
  else
    env "SHOWCASE_IMAGE=$web_image" docker "$@"
  fi
}

if ! docker info >/dev/null 2>&1; then
  docker_via_sudo=1
fi
if ! run_docker compose version >/dev/null 2>&1 || ! run_docker info >/dev/null 2>&1; then
  echo "Docker Compose and Docker daemon access are required" >&2
  exit 1
fi

compose() {
  run_docker compose -f docker-compose.prod.yml "$@" </dev/null
}

compose config --quiet

if [[ "${1:-}" == "--pull" ]]; then
  echo "Pulling production support images..."
  compose pull cloudflared
fi

echo "Building showcase image..."
compose build web

echo "Starting showcase production services..."
compose up -d --no-build --remove-orphans --wait --wait-timeout 120

web_container=$(compose ps -q web)
if [[ -z "$web_container" || "$(run_docker inspect --format '{{.State.Running}}' "$web_container")" != "true" ]]; then
  echo "Deployment failed: web is not running" >&2
  compose ps >&2 || true
  compose logs --no-color --tail 100 web >&2 || true
  exit 1
fi

compose ps
echo "Deployment verified: web and cloudflared are running."
