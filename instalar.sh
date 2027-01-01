#!/usr/bin/env bash
# Instala las skills en un repo.
# Uso: ./instalar.sh /ruta/a/tu/repo [--candado] [--reemplazar]
set -euo pipefail
aqui="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
destino="" candado=0 reemplazar=0
for a in "$@"; do
  case "$a" in
    --candado) candado=1 ;;
    --reemplazar) reemplazar=1 ;;
    -*) echo "No conozco la opción $a" >&2; exit 2 ;;
    *) destino="$a" ;;
  esac
done
if [ -z "$destino" ] || [ ! -d "$destino" ]; then
  echo "Uso: $0 /ruta/a/tu/repo [--candado] [--reemplazar]" >&2; exit 2
fi
cd "$destino"

mkdir -p .claude/skills
nuevas=0 iguales=0
for s in "$aqui"/skills/*/; do
  n="$(basename "$s")"
  if [ -e ".claude/skills/$n" ] && [ "$reemplazar" = 0 ]; then iguales=$((iguales + 1)); continue; fi
  rm -rf ".claude/skills/$n"
  cp -R "$aqui/skills/$n" ".claude/skills/$n"
  nuevas=$((nuevas + 1))
done
cp "$aqui/skills/LICENCIA-PSTACK.txt" .claude/skills/
cp "$aqui/LICENSE" .claude/skills/LICENCIA-GILSTACK.txt
echo "Skills instaladas: $nuevas. Ya existían y no se tocaron: $iguales."

if ! grep -qs '^## Skills primero' AGENTS.md; then
  { [ ! -s AGENTS.md ] || echo; cat "$aqui/AGENTS.ejemplo.md"; } >> AGENTS.md
  echo "Regla agregada en AGENTS.md."
fi
if [ ! -e CLAUDE.md ]; then
  echo '@AGENTS.md' > CLAUDE.md
elif ! grep -q 'AGENTS.md' CLAUDE.md; then
  echo "Aviso: agrega la línea @AGENTS.md a tu CLAUDE.md para que Claude Code lea la regla."
fi

if [ "$candado" = 1 ]; then
  mkdir -p .github/candados .github/workflows
  cp "$aqui"/candado/skills.mjs "$aqui"/candado/skills.prueba.mjs .github/candados/
  cp "$aqui"/candado/skills.yml .github/workflows/skills.yml
  echo "Candado instalado. Si ya tienes PR abiertos, pon la fecha de hoy en SKILLS_VIGENTE_DESDE, dentro de .github/workflows/skills.yml."
  echo "Falta un paso tuyo: marca «skills» como control obligatorio en GitHub. Sin eso avisa, pero no detiene el PR."
fi
echo "Siguiente paso: llena los comandos de .claude/skills/verificar-en-la-app/SKILL.md con los de tu repo."
