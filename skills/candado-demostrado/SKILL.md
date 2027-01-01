---
name: candado-demostrado
description: "Obligatoria al crear o cambiar cómo se envía, aparta, reintenta, devuelve o libera dinero, si esa promesa todavía no tiene demostración. No entra por un texto, una pantalla o un reporte. Revisa todos los órdenes posibles de los pasos, no solo los que alguien probó."
---

# Candado demostrado

Una prueba revisa los casos que se te ocurrieron. Esto revisa todos los casos dentro de un límite que se declara.

## Qué se demuestra
Una promesa que no puede fallar. En este orden:
1. Un pago sale una sola vez, aunque haya reintentos, cortes o respuestas que no llegan.
2. El dinero apartado termina enviado o regresado, nunca en el aire.
3. Una devolución se abona una sola vez.
4. Nadie libera un pago que necesita otra firma.

Toma solo la promesa que toca el cambio, una a la vez. Si ya tiene demostración, usa `mantener-candado-demostrado`. Un arreglo urgente no espera a esto: sale con su prueba y la demostración va después.

## Cómo
1. Lee el código real y escribe los estados y pasos del pago. Lo que en la base ocurre junto es un solo paso.
2. Usa un revisor de modelos como TLA+ para el orden de los pasos. Para cálculos como comisiones e impuestos, usa miles de casos generados contra el código real.
3. **Comprueba que puede fallar.** Quita un candado a propósito en una copia: debe detectarlo. Si no lo detecta, no sirve.
4. Si el código actual falla, repórtalo con los pasos exactos. No suavices la promesa para que pase.
5. Deja un solo comando para repetirlo y anota qué código cubre y en qué versión.

## Qué contestas
La promesa en una frase, el resultado, hasta qué límite se revisó y qué no cubre. Nunca digas «demostrado» sin decir el límite.

Instalar la herramienta o agregarla a las pruebas de cada PR lleva visto bueno aparte. Mientras llega, deja una prueba contra una base real con dos operaciones a la vez y una respuesta perdida, y escribe en el PR que la demostración está pendiente. No la des por hecha.

<!-- Adaptada al español de pstack, de Lauren Tan (@poteto). Licencia MIT: https://github.com/cursor/plugins/tree/main/pstack -->
