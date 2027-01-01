import assert from "node:assert/strict";
import { test } from "node:test";
import { esAnterior, loDeclarado, revisar, skillsQueTocan } from "./skills.mjs";

const a = (ruta, estado = "modified") => ({ ruta, estado });
const cambia = (ruta, ...lineas) => ({ ruta, estado: "modified", cambios: lineas.length, parche: `@@ -1 +1 @@\n${lineas.join("\n")}` });
const tocan = (titulo, ...archivos) => [...skillsQueTocan({ titulo, archivos }).keys()].sort();

test("documentos y pruebas no piden nada", () => {
  assert.deepEqual(tocan("Guía", a("docs/guia.md"), a("src/x/__tests__/pago.test.ts"), a("e2e/pago.spec.ts")), []);
});
test("un cambio de pagos pide verificar, buscar qué rompe e intentar romperlo", () => {
  assert.deepEqual(tocan("Cupo nuevo", a("src/pagos/ordenes.ts")), [
    "intenta-romperlo",
    "que-mas-puede-romper",
    "verificar-en-la-app",
  ]);
});
test("una migración cuenta como delicada", () => {
  const t = tocan("Tabla", a("db/migrations/0042_pagos.sql"));
  assert.ok(t.includes("intenta-romperlo") && t.includes("migraciones-sin-choques"));
});
test("un botón de color no pide las de dinero", () => {
  assert.deepEqual(tocan("Color", a("src/components/ui/boton.tsx")), ["texto-sin-relleno", "verificar-en-la-app"]);
});
test("el dinero y los accesos se reconocen por lo que dice el cambio, no solo por el nombre del archivo", () => {
  const dinero = tocan("Respuesta", cambia("src/server/intentos.ts", "-  return 'no_registrado';", "+  if (reposicion.cobrada) return 'por_confirmar';"));
  assert.ok(dinero.includes("que-mas-puede-romper") && dinero.includes("intenta-romperlo"));
  assert.ok(tocan("Entrada", cambia("src/server/acceso.ts", "+  if (!autorizacion.vigente) throw new Error('vencida');")).includes("intenta-romperlo"));
});
test("frenar un ataque cuenta como acceso", () => {
  assert.ok(tocan("x", cambia("src/nucleo/region.ts", "+  if (esDelAtaque(userAgent)) return cerrar();")).includes("intenta-romperlo"));
  assert.ok(tocan("x", a("src/nucleo/acceso-region.ts")).includes("intenta-romperlo"));
  assert.ok(!tocan("x", a("src/ui/accessibility.ts")).includes("intenta-romperlo"));
});
test("un comentario, una línea sin cambio o una pantalla que solo nombra el dinero no piden las de dinero", () => {
  assert.ok(!tocan("x", cambia("src/menu.ts", "+  // aquí no se toca el saldo", "   const saldo = 1;", "+  abrir();")).includes("intenta-romperlo"));
  assert.ok(!tocan("x", cambia("src/app/inicio/page.tsx", "+  <p>Tu saldo</p>")).includes("intenta-romperlo"));
});
test("importar un archivo o dibujar en Flutter no cuenta como dinero", () => {
  assert.ok(!tocan("x", cambia("src/menu.ts", "+import { saldo } from './saldo';")).includes("intenta-romperlo"));
  assert.ok(!tocan("x", cambia("lib/ui/resumen_animado.dart", "+  Widget build(BuildContext context) {", "+    return Text('Tu saldo');")).includes("intenta-romperlo"));
});
test("si GitHub no manda el cambio por ser muy grande, se trata como delicado", () => {
  assert.ok(tocan("x", { ruta: "src/server/servicio.ts", estado: "modified", cambios: 9000 }).includes("intenta-romperlo"));
  assert.ok(!tocan("x", { ruta: "src/server/servicio.ts", estado: "renamed", cambios: 0 }).includes("intenta-romperlo"));
});
test("cambiar cómo se envía, aparta o reintenta un pago pide pago-en-duda y candado-demostrado", () => {
  const t = tocan("x", cambia("src/pagos/enviar.ts", "+  if (sinRespuesta) await reintentar(pago.llaveIdempotencia);"));
  assert.ok(t.includes("pago-en-duda") && t.includes("candado-demostrado"));
  assert.ok(!tocan("x", cambia("src/pagos/lista.ts", "+  return pagos.filter((p) => p.activo);")).includes("candado-demostrado"));
  assert.ok(!tocan("x", cambia("src/clima/leer.ts", "+  await reintentar(pedir);")).includes("candado-demostrado"));
  const lejos = ["+  const saldo = leer();", "+  a();", "+  b();", "+  c();", "+  d();", "+  await reintentar(abrirMenu);"];
  assert.ok(!tocan("x", cambia("src/inicio/datos.ts", ...lejos)).includes("candado-demostrado"));
});
test("topes, firmas y conciliación piden la suya", () => {
  assert.ok(tocan("x", cambia("src/pagos/reglas.ts", "+  if (monto > topeDiario) return retener(pago);")).includes("frenos-de-salida"));
  assert.ok(tocan("x", cambia("src/pagos/firmas.ts", "+  if (solicitud.autorizadaPor === solicitud.pedidaPor) throw new Error('misma');")).includes("dos-firmas"));
  assert.ok(tocan("x", a("src/conciliacion/corte.ts")).includes("cuadre-en-cero"));
});
test("un arreglo pide su prueba y la velocidad pide medir", () => {
  assert.ok(tocan("Arregla el menú", a("src/menu.ts")).includes("prueba-antes-del-arreglo"));
  assert.ok(tocan("Altas más rápidas", a("src/menu.ts")).includes("medir-de-verdad"));
});
test("una pantalla nueva pide comparar propuestas; una que ya existe, no", () => {
  assert.ok(tocan("Nueva", a("src/app/clientes/page.tsx", "added")).includes("comparar-propuestas"));
  assert.ok(!tocan("Nueva", a("src/app/clientes/page.tsx")).includes("comparar-propuestas"));
});
test("cambiar reglas de agentes pide reglas-a-candados", () => {
  assert.deepEqual(tocan("Regla", a("AGENTS.md")), ["reglas-a-candados"]);
});
test("las apps nativas también cuentan", () => {
  assert.ok(tocan("x", a("ios/App/PagoView.swift")).includes("intenta-romperlo"));
  assert.ok(tocan("x", a("android/app/src/main/java/InicioScreen.kt")).includes("texto-sin-relleno"));
});

test("otros lenguajes también cuentan", () => {
  assert.ok(tocan("x", cambia("lib/apartados/guardar.dart", "+  await servicio.apartar(centavos);")).includes("intenta-romperlo"));
  assert.ok(tocan("x", a("lib/inicio/inicio_screen.dart")).includes("texto-sin-relleno"));
  assert.ok(tocan("x", a("app/pagos/envio.py"), a("cmd/pagos/main.go")).includes("intenta-romperlo"));
});
test("el tipo de cambio y las llaves son delicados", () => {
  assert.ok(tocan("x", cambia("src/fx/confirmar.ts", "+  const tasa = cotizacion.tipoDeCambio;")).includes("intenta-romperlo"));
  assert.ok(tocan("x", cambia("src/config/entorno.ts", "+  apiKey: process.env.PROVEEDOR_API_KEY,")).includes("intenta-romperlo"));
});

const archivos = [a("src/menu.ts")];
const con = (cuerpo) => revisar({ titulo: "x", cuerpo, archivos });
test("sin sección, o sin cuerpo, no pasa", () => {
  assert.equal(con("## Qué cambia\nAlgo").length, 1);
  assert.equal(con(null).length, 1);
});
test("con evidencia pasa, aunque GitHub mande CRLF", () => {
  assert.deepEqual(con("## Skills\r\n\r\n- `verificar-en-la-app`: entré, abrí el menú y vi 5 renglones\r\n"), []);
});
test("«sí» o «no aplica» sin razón no pasa", () => {
  assert.equal(con("## Skills\n- `verificar-en-la-app`: sí").length, 1);
  assert.equal(con("## Skills\n- `verificar-en-la-app`: no aplica").length, 1);
});
test("«no aplica» con razón pasa el candado y queda para el revisor", () => {
  assert.deepEqual(con("## Skills\n- `verificar-en-la-app`: no aplica porque solo cambia un tipo sin uso"), []);
});
test("el mismo renglón copiado en varias skills no pasa; repetir un «no aplica» sí", () => {
  const pagos = [a("src/pagos/ordenes.ts")];
  const cuerpo = (x) => `## Skills\n${["verificar-en-la-app", "que-mas-puede-romper", "intenta-romperlo"].map((s) => `- \`${s}\`: ${x}`).join("\n")}`;
  assert.equal(revisar({ titulo: "x", archivos: pagos, cuerpo: cuerpo("todo se revisó correctamente") }).length, 2);
  assert.deepEqual(revisar({ titulo: "x", archivos: pagos, cuerpo: cuerpo("no aplica porque solo cambia un nombre interno") }), []);
});
test("lo escrito en otra sección o en un comentario oculto no cuenta", () => {
  assert.equal(loDeclarado("## Skills\n## Otra\n- `verificar-en-la-app`: entré y vi todo bien").size, 0);
  assert.equal(loDeclarado("<!-- ## Skills\n- `verificar-en-la-app`: entré y vi todo bien -->").size, 0);
});
test("una skill que no está instalada no se pide", () => {
  assert.deepEqual(revisar({ titulo: "x", cuerpo: "", archivos, instalada: () => false }), []);
});
test("solo se pide a los PR creados desde la fecha configurada", () => {
  const desde = Date.parse("2030-01-01T00:00:00Z");
  assert.equal(esAnterior("2029-12-31T23:59:59Z", desde), true);
  assert.equal(esAnterior("2030-01-01T00:00:00Z", desde), false);
});
