#!/bin/sh
# Runs on the deployment host: fast-forward the checkout to the exact revision, then rebuild.
set -eu

if [ "$#" -ne 4 ]; then
  echo "Usage: remote-deploy.sh DEPLOY_PATH SOURCE_REVISION DEPLOY_USER REPOSITORY_URL" >&2
  exit 2
fi

deploy_path=$1
source_revision=$2
expected_user=$3
repository_url=$4

if [ "$(id -un)" != "$expected_user" ]; then
  echo "Deployment must run as the configured deployment user, found: $(id -un)" >&2
  exit 2
fi

case "$source_revision" in
  ''|*[!0-9a-fA-F]*)
    echo "Source revision must be a full 40-character Git SHA" >&2
    exit 2
    ;;
esac
if [ "${#source_revision}" -ne 40 ]; then
  echo "Source revision must be a full 40-character Git SHA" >&2
  exit 2
fi

if ! test -d "$deploy_path/.git"; then
  echo "Deployment path is not a Git checkout: $deploy_path" >&2
  exit 2
fi

# Trust only this explicitly supplied checkout; do not disable Git's ownership check globally.
git_checkout() {
  env "GIT_SSH_COMMAND=ssh -o BatchMode=yes -o StrictHostKeyChecking=yes" \
    git -c "safe.directory=$deploy_path" -C "$deploy_path" "$@" </dev/null
}

if [ "$(git_checkout branch --show-current)" != "master" ]; then
  echo "Deployment checkout must be on master" >&2
  exit 2
fi
if ! git_checkout diff --quiet || ! git_checkout diff --cached --quiet; then
  echo "Deployment checkout has local tracked changes; refusing to deploy" >&2
  exit 2
fi

git_checkout fetch --no-tags "$repository_url" master
git_checkout merge --ff-only "$source_revision"

if [ "$(git_checkout rev-parse HEAD)" != "$source_revision" ]; then
  echo "Deployment revision does not match the requested source revision" >&2
  exit 1
fi

production_script=$deploy_path/scripts/prod-docker-up.sh
if ! test -x "$production_script"; then
  echo "Production deploy script is missing or not executable: $production_script" >&2
  exit 2
fi

echo "Deploying $source_revision..."
env "SHOWCASE_IMAGE=showcase-prod-web:$source_revision" "$production_script" --pull </dev/null
