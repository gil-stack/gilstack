---
name: migraciones-sin-choques
description: "Usar sin que la pidan antes de crear o cambiar una migración de base de datos, sobre todo si hay más de un agente trabajando. Cada una con su número, sin editar las aplicadas y sin detener la versión publicada."
---

# Migraciones sin choques

## Antes de escribirla
1. **Mira la última aplicada en producción,** no solo la última del repo.
2. **Aparta tu número** donde los demás agentes lo vean, con tu rama y para qué es. Mira también los PR abiertos.
3. **El orden importa.** Su fecha o número va después de la última aplicada; si no, algunas herramientas la saltan sin avisar.

## Reglas
- Una migración aplicada no se edita ni se borra. Se corrige con otra.
- **Agrega, no rompas.** Mientras se publica, la versión anterior sigue corriendo contra la base nueva.
- Quitar o renombrar se hace en tres publicaciones: agrega lo nuevo y escribe en los dos; mueve las lecturas; quita lo viejo cuando nadie lo use.
- Una columna obligatoria en una tabla con datos entra primero opcional, se llena y luego se exige.
- En tablas grandes, los índices se crean sin bloquear y los datos se llenan por partes.
- Ponle un tiempo máximo de espera al candado: es mejor que falle a que detenga los pagos.
- Permisos y reglas de acceso de la tabla nueva van en la misma migración.
- Si reemplazas una función, parte de la versión que está hoy en producción, no de la que recuerdas. Otra migración pudo cambiarla.

## Con dinero
Los saldos, importes y movimientos no se corrigen con una migración. Se hace con movimientos nuevos, autorizados y con registro.

## Compruébala
1. Sobre una base vacía, desde cero.
2. Sobre una copia con la forma de producción y datos inventados, con volumen parecido.
3. Con la versión anterior del código corriendo encima.
4. Dos veces, si puede interrumpirse a la mitad.

Junta la rama principal justo antes de pedir revisión y vuelve a mirar los números.

## Qué contestas
Qué número usa, qué cambia, cuánto tarda y bloquea, si la versión anterior sigue funcionando y cómo se regresa.
