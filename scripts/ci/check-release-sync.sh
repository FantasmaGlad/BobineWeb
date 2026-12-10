#!/usr/bin/env bash
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"

REPO="FantasmaGlad/Bobine"
fail=0
repos_live="$(sed -n 's/^export const PACKAGE_REPOS_LIVE = \(true\|false\);$/\1/p' src/features/home/release.ts)"
err() { echo "::error::$*"; fail=1; }

api() {
  curl -fsS --retry 3 --max-time 30 -H "Accept: application/vnd.github+json" \
    ${GITHUB_TOKEN:+-H "Authorization: Bearer ${GITHUB_TOKEN}"} "https://api.github.com/repos/${REPO}/$1"
}

node scripts/ci/sync-install.mjs
node scripts/ci/sync-install.mjs --verify-served public/install.ps1 public/install-ps1-source.json

releases="$(api "releases?per_page=100")"

check_channel() {
  local label="$1" tag="$2" suffix="$3" names name before="$fail"
  fail=0
  names="$(jq -r --arg t "$tag" '.[] | select(.tag_name == $t and (.draft | not)) | .assets[].name' <<<"$releases")"
  if [ -z "$names" ]; then
    err "$label: no published release under the tag $tag"
    return
  fi
  local packages=()
  case "$tag" in
    V*) packages=("bobine-${suffix}-1.x86_64.rpm" "bobine-${suffix}-1.aarch64.rpm" "bobine-${suffix}-1-x86_64.pkg.tar.zst" "bobine-${suffix}-1-aarch64.pkg.tar.zst") ;;
    *) packages=("bobine-${suffix}.x86_64.rpm" "bobine-${suffix}.aarch64.rpm" "bobine-${suffix}-x86_64.pkg.tar.zst" "bobine-${suffix}-aarch64.pkg.tar.zst") ;;
  esac
  case "$repos_live" in
    true)
      for name in "${packages[@]}"; do
        grep -qxF "$name" <<<"$names" || err "$label ($tag): package $name missing while PACKAGE_REPOS_LIVE is true"
      done ;;
    false) ;;
    *) err "PACKAGE_REPOS_LIVE not found in src/features/home/release.ts" ;;
  esac
  for name in \
    "Bobine-Setup-${suffix}.exe" "Bobine-Setup-${suffix}-arm64.exe" \
    "bobine_${suffix}_amd64.deb" "bobine_${suffix}_arm64.deb" \
    "Bobine-${suffix}.dmg" "Bobine-Intel-${suffix}.dmg" "Bobine-${suffix}.apk" "Bobine-TV-${suffix}.apk"; do
    grep -qxF "$name" <<<"$names" || err "$label ($tag): file $name missing"
  done
  if [ "$fail" -eq 0 ]; then
    echo "$label ($tag): expected files present"
  fi
  fail=$((fail | before))
}

stable_tag="$(jq -r '[.[] | select(.prerelease == false and .draft == false)][0].tag_name // empty' <<<"$releases")"
if [ -z "$stable_tag" ]; then
  err "Stable: no published stable release"
else
  check_channel "Stable" "$stable_tag" "${stable_tag#V}"
  tagged_version=$(api "contents/VERSION?ref=$stable_tag" | jq -r '.content' | base64 --decode | tr -d '[:space:]')
  source_version=$(api "contents/VERSION?ref=main" | jq -r '.content' | base64 --decode | tr -d '[:space:]')
  jq -n --arg stableTag "$stable_tag" --arg taggedVersion "$tagged_version" \
    --arg developmentVersion "$source_version" \
    '{stableTag: $stableTag, taggedVersion: $taggedVersion, developmentVersion: $developmentVersion}' \
    | node scripts/ci/release-version-policy.mjs || fail=1
  echo "Published Stable: $stable_tag; VERSION at the tag: $tagged_version; development: $source_version"
  fallback="$(sed -n 's/^  tag: "\(V[0-9.]*\)",$/\1/p' scripts/build/fetch-release.mjs | head -n1)"
  if [ "$fallback" != "$stable_tag" ]; then
    echo "::warning::fallback links of the site (scripts/build/fetch-release.mjs) on $fallback while the published Stable is $stable_tag"
  fi
fi
check_channel "Beta" beta beta
check_channel "Canary" canary canary

exit "$fail"
