#!/bin/sh
# Consistency check for this repo (CI only, never installed into projects).
# Reads the "Template map" table in profiles.md and fails when the scaffold contradicts itself.
cd "$(dirname "$0")/.." || exit 2
SKILL=skills/apsolut-seshat/SKILL.md
REF=skills/apsolut-seshat/references
TPL=$REF/templates

# "<target> <template> <profile> [<profile>...]" per row
map=$(tr -d '\r' < "$REF/profiles.md" | awk -F'|' '
  /^## /{on = /^## Template map/} on && /^\| `/{gsub(/[ `]/,"",$2); gsub(/[ `]/,"",$3); gsub(/,/," ",$4); print $2,$3,$4}')
[ -n "$map" ] || { echo "FAIL: no Template map table in profiles.md"; exit 1; }

# top-level vault entries of a profile, from the map
entries() { echo "$map" | awk -v p="$1" '{for(i=3;i<=NF;i++) if($i==p){sub(/\/.*/,"",$1); print $1}}' | sort -u; }

problems=$(
  # 1. every profile's templates exist, every template is used, map and layout trees agree
  echo "$map" | while read -r target tpl _; do
    [ -f "$TPL/$tpl" ] || echo "$target needs missing template $tpl"
  done
  (cd "$TPL" && find . -name '*.md' | sed 's|^\./||') | while read -r f; do
    echo "$map" | grep -qF " $f " || echo "template $f is not in the map"
  done
  for p in bare minimal standard full davinci; do
    tree=$(tr -d '\r' < "$REF/profiles.md" | awk -v p="$p" '/^## /{on=($2==p)} on' |
      sed -n 's/^[├└]── \([A-Za-z0-9.-]*\).*/\1/p' | grep -vx -e screenshots -e files | sort -u)
    [ "$tree" = "$(entries "$p")" ] || echo "profile $p: layout tree and template map list different folders"
  done

  # every davinci folder shows where its files go
  for d in "$TPL"/davinci/*/; do
    [ -f "${d}_files/.gitkeep" ] || echo "${d#"$TPL"/} has no _files/.gitkeep"
  done

  # the five rules are the same everywhere they are written
  rules() { tr -d '\r' < "$1" | grep -E '^[1-5]\. '; }
  [ "$(rules "$REF/agents-md.md" | wc -l)" -eq 5 ] || echo "agents-md.md does not have five rules"
  for f in "$TPL/davinci/README.md" README.md AGENTS.md; do
    [ "$(rules "$f")" = "$(rules "$REF/agents-md.md")" ] || echo "the five rules in $f differ from agents-md.md"
  done

  # 2. template variables: used in references/ <=> defined in the SKILL.md table
  used=$(grep -rhoE '\{\{[A-Z_]+\}\}' "$REF" | sort -u)
  defined=$(grep -E '^\| `\{\{' "$SKILL" | grep -oE '\{\{[A-Z_]+\}\}' | sort -u)
  for v in $used; do echo "$defined" | grep -qxF "$v" || echo "variable $v is used but not defined in SKILL.md"; done
  for v in $defined; do echo "$used" | grep -qxF "$v" || echo "variable $v is defined but no template uses it"; done

  # 3. [[folder/...]] links only point at folders every profile using the template has
  echo "$map" | while read -r _ tpl profiles; do
    [ -f "$TPL/$tpl" ] || continue
    for dir in $(grep -oE '\[\[[A-Za-z0-9-]+/' "$TPL/$tpl" | tr -d '[/' | sort -u); do
      for p in $profiles; do
        entries "$p" | grep -qxF "$dir" || echo "$tpl links to $dir/, which profile $p does not have"
      done
    done
  done | sort -u
)
[ -z "$problems" ] || { echo "$problems" | sed 's/^/FAIL: /'; exit 1; }
echo "OK: profiles, templates, variables and links agree"
