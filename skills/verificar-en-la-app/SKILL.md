---
name: verificar-en-la-app
description: "Usar antes de decir que un cambio quedó. Levanta la app real en local, la recorre como la persona que la usa y guarda la evidencia."
---

# Verificar en la app real

Que compile o que pasen las pruebas no demuestra que funcione. Abre la app, haz lo que haría la persona y guarda lo que viste.

## Siempre
- Solo en local, con una base desechable y datos inventados. Nunca en producción, nunca con datos de clientes ni llaves reales.
- Ningún recorrido manda dinero, correos o SMS de verdad. Usa simuladores y comprueba que nada salió.
- Entra por la puerta normal: inicio de sesión, menú, pantalla, botón. No saltes directo a la dirección ni cambies datos por dentro para que salga bien.

## 1. Levantar
Busca en el repo los comandos para preparar la base, sembrar datos de prueba y arrancar la app. Si no están escritos, averígualos y escríbelos aquí:

- Preparar la base: `<comando>`
- Sembrar datos de prueba: `<comando>`
- Arrancar la app: `<comando>`
- Entrar con un usuario de prueba: `<cómo>`

Si un comando deja de servir, corrige esta lista en el mismo cambio.

## 2. Revisar que esté sana
Antes de recorrer, confirma que es tu versión, que la base trae las migraciones del cambio, que puedes entrar y que el puerto es tuyo. Repítelo si algo sale raro.

## 3. Recorrer
1. Haz la tarea completa, desde el inicio hasta el resultado.
2. Repítela con lo que suele fallar: sin permiso, lista vacía, nombre largo, doble clic y servidor lento.
3. Si hay dinero, compara el importe en pantalla con el libro en la base, al centavo. Revisa que se registró una sola vez y que quedó en la bitácora.
4. Si el cambio toca dos plataformas, míralo en las dos.
5. Mira las pantallas en escritorio y en celular, en claro y en oscuro.

## 4. Guardar la evidencia
Captura la acción y su resultado, no solo la pantalla final.

## 5. Limpiar
Apaga solo lo que tú prendiste. Confirma que la evidencia sigue ahí.

## Qué contestas
Qué recorriste, qué viste, dónde está la evidencia y qué no pudiste probar. «No concluyente» no es «pasa».

<!-- Adaptada al español de pstack, de Lauren Tan (@poteto). Licencia MIT: https://github.com/cursor/plugins/tree/main/pstack -->
