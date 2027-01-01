import assert from "node:assert/strict";
import { test } from "node:test";
import { esAnterior, loDeclarado, revisar, skillsQueTocan } from "./skills.mjs";

const a = (ruta, estado = "modified") => ({ ruta, estado });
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
