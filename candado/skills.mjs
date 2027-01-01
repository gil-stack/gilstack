// Candado de skills: detiene un PR que no dice qué hizo con las skills que le tocan.
// Decide por los archivos que cambió y por el título. Si lo escrito es cierto lo revisa el revisor.
// Ajusta estas listas a los nombres de carpetas y archivos de tu repo.
import { existsSync, readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const NO_ES_PRODUCTO =
  /(^|\/)(docs?|\.github|\.claude|node_modules|__tests__|__mocks__|e2e|tests?|pruebas|androidTest|fixtures)\/|\.(test|spec|prueba|d)\.[a-z]+$|Tests?\.(kt|swift)$/i;
const CODIGO = /\.(ts|tsx|js|jsx|mjs|cjs|swift|kt|kts|sql|prisma|cs|cshtml|html|css|py|sh|ps1)$/i;
const PANTALLA = /\.(tsx|jsx|cshtml|html)$|(View|Screen|Pantalla|Vista)\w*\.(swift|kt)$|strings\.xml$|\.xcstrings$/;
const DELICADO =
  /spei|pago|payment|cobro|ledger|asiento|saldo|dispers|traspaso|transfer|reten(id|cion)|comision|devoluc|treasury|tarjeta|(^|[\/.-])nip|clabe|beneficiari|secret|cuadre|concilia|webhook|(^|[/.-])auth|sesion|session|permis|policy|2fa|totp|passkey|middleware|(^|\/)proxy\.|cifrad|crypto|migra|\.sql$|\.prisma$/i;
const BASE = /(^|\/)migra[^/]*\/|\.sql$|\.prisma$/i;
const REGLAS = /(^|\/)(AGENTS|CLAUDE)\.md$|^\.claude\/skills\//;
const ENTRADA_NUEVA = /(^|\/)app\/.*(page\.tsx|route\.ts)$/;
const ES_ARREGLO = /\b(arregl\w*|corrig\w*|correg\w*|fix(es|ed)?|falla|error|bug)\b/i;
const ES_VELOCIDAD = /\b(r[aá]pid\w*|lent\w*|latencia|velocidad|rendimiento|performance|perf)\b/i;

/** Los PR creados antes de SKILLS_VIGENTE_DESDE no llevan la sección: nadie debe escribir después una skill que no usó. */
const VIGENTE_DESDE = Date.parse(process.env.SKILLS_VIGENTE_DESDE || "2000-01-01T00:00:00Z");

export const esAnterior = (creado, desde = VIGENTE_DESDE) => Date.parse(creado) < desde;

/** Las skills que tocan, cada una con su porqué. */
export function skillsQueTocan({ titulo = "", archivos = [] }) {
  const tocan = new Map();
  const pide = (skill, porque) => tocan.has(skill) || tocan.set(skill, porque);
  const producto = archivos.filter((a) => CODIGO.test(a.ruta) && !NO_ES_PRODUCTO.test(a.ruta));
  const primero = (lista, filtro) => lista.find((a) => filtro.test(a.ruta))?.ruta;

  if (producto.length > 0) {
    pide("verificar-en-la-app", `cambia código (${producto[0].ruta})`);
    if (ES_ARREGLO.test(titulo)) pide("prueba-antes-del-arreglo", "el título dice que es un arreglo");
    if (ES_VELOCIDAD.test(titulo)) pide("medir-de-verdad", "el título habla de velocidad");
  }
  const delicado = primero(producto, DELICADO);
  if (delicado) {
    pide("que-mas-puede-romper", `toca dinero, accesos o datos (${delicado})`);
    pide("intenta-romperlo", `toca dinero, accesos o datos (${delicado})`);
  }
  const base = primero(producto, BASE);
  if (base) pide("migraciones-sin-choques", `cambia la base de datos (${base})`);
  const pantalla = primero(
    archivos.filter((a) => !NO_ES_PRODUCTO.test(a.ruta)),
    PANTALLA,
  );
  if (pantalla) pide("texto-sin-relleno", `cambia una pantalla o un correo (${pantalla})`);
  const nueva = primero(
    producto.filter((a) => a.estado === "added"),
    ENTRADA_NUEVA,
  );
  if (nueva) pide("comparar-propuestas", `agrega una pantalla o una API (${nueva})`);
  const reglas = primero(archivos, REGLAS);
  if (reglas) pide("reglas-a-candados", `cambia lo que leen los agentes (${reglas})`);
  return tocan;
}

/** Lo escrito en la sección «## Skills» del PR: skill → texto. */
export function loDeclarado(cuerpo) {
  const limpio = (cuerpo ?? "").replace(/\r/g, "").replace(/<!--[\s\S]*?-->/g, "");
  const seccion = /^##[ \t]+Skills[ \t]*\n([\s\S]*?)(?=^##[ \t]|(?![\s\S]))/im.exec(limpio)?.[1] ?? "";
  const dicho = new Map();
  for (const renglon of seccion.split("\n")) {
    const m = /^\s*[-*]\s+`([a-z0-9-]+)`\s*:\s*(.*)$/.exec(renglon);
    if (m) dicho.set(m[1], m[2].trim());
  }
  return dicho;
}

/** Los renglones que faltan o que no dicen nada. Vacío = pasa. */
export function revisar({ titulo, cuerpo, archivos, instalada = () => true }) {
  const dicho = loDeclarado(cuerpo);
  const faltan = [];
  for (const [skill, porque] of skillsQueTocan({ titulo, archivos })) {
    if (!instalada(skill)) continue;
    const texto = dicho.get(skill);
    if (texto === undefined) faltan.push(`Falta \`${skill}\`: ${porque}.`);
    else if (texto.replace(/^no aplica\W*(porque)?\W*/i, "").length < 20)
      faltan.push(`\`${skill}\` no dice qué se comprobó o por qué no aplica.`);
  }
  return faltan;
}

async function archivosDelPr(repo, numero, llave) {
  const todos = [];
  for (let pagina = 1; pagina <= 30; pagina++) {
    const r = await fetch(`${process.env.GITHUB_API_URL}/repos/${repo}/pulls/${numero}/files?per_page=100&page=${pagina}`, {
      headers: { authorization: `Bearer ${llave}`, accept: "application/vnd.github+json" },
    });
    if (!r.ok) throw new Error(`GitHub contestó ${r.status} al pedir los archivos del PR`);
    const lote = await r.json();
    todos.push(...lote.map((a) => ({ ruta: a.filename, estado: a.status })));
    if (lote.length < 100) break;
  }
  return todos;
}

const di = (texto) => process.stdout.write(`${texto}\n`);

async function principal() {
  const evento = JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH, "utf8"));
  const pr = evento.pull_request;
  if (pr.user.login === "dependabot[bot]") return di("PR de Dependabot: no lleva skills.");
  if (esAnterior(pr.created_at)) return di("PR anterior al candado: no lleva la sección.");
  const archivos = await archivosDelPr(evento.repository.full_name, pr.number, process.env.GITHUB_TOKEN);
  const faltan = revisar({
    titulo: pr.title,
    cuerpo: pr.body,
    archivos,
    instalada: (s) => existsSync(`.claude/skills/${s}/SKILL.md`),
  });
  if (faltan.length === 0) return di("Skills: PASA.");
  di("Este PR no dice qué hizo con skills que le tocan:\n");
  for (const f of faltan) di(`- ${f}`);
  di(
    "\nAbre cada skill, úsala y agrega al PR una sección «## Skills» con un renglón por skill:\n" +
      "- `nombre-de-la-skill`: qué se hizo y qué se encontró\n" +
      "- `nombre-de-la-skill`: no aplica porque… (el revisor lo comprueba)\n" +
      "Al guardar el texto del PR, esta revisión corre otra vez.",
  );
  process.exitCode = 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await principal();
