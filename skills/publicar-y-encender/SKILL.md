---
name: publicar-y-encender
description: "Usar sin que la pidan al publicar un cambio ya aprobado, al encender una función con dinero o clientes reales y cuando algo recién publicado falla. Pasos, comprobación y cómo regresar."
---

# Publicar y encender

Son dos cosas distintas y cada una lleva su propio sí. **Publicar** pone el código en producción, apagado si es delicado. **Encender** hace que actúe con dinero o clientes reales.

## Publicar
1. Ten a la mano el sí para ese PR (`pedir-el-si`), las pruebas en verde y la `revision-independiente` completa.
2. Revisa que la rama principal no se haya movido. Si dos sistemas dependen entre sí, primero el que recibe y luego el que llama.
3. Si lleva migración, confirma que pasó por `migraciones-sin-choques`.
4. Integra y espera a que la publicación termine. Compilado no es publicado.
5. Comprueba en producción: que sea la versión nueva, que la función responda y que no haya errores nuevos en los registros.
6. Avisa con la liga y la evidencia. Si algo solo se verá con el primer uso real, dilo.

## Encender
1. Di qué se enciende, para quién, a qué hora, con qué tope y cómo se apaga. Pide el sí con esos datos.
2. Empieza chico: un solo cliente y un tope bajo, o cero para probar solo la conexión.
3. Orden: primero el tope, luego a quién aplica y al final el interruptor.
4. Haz la primera operación acompañada y compárala de los dos lados, al centavo.
5. Sube el tope solo con lo anterior comprobado y con otro sí.

Si a la hora acordada falta una condición, no se enciende. Se avisa y se propone otra hora.

## Si algo falla
1. Apaga el interruptor. Es más rápido y más seguro que regresar el código.
2. Si hay dinero en duda, no reenvíes ni devuelvas hasta saber en qué quedó. Usa `pago-en-duda`.
3. Avisa: qué pasó, a quién afectó, qué ya está detenido y qué sigue.
4. Corrige con un cambio nuevo, con la prueba que lo habría detectado.

Llaves y contraseñas: solo en el almacén de secretos. Nunca en código, mensajes, registros ni capturas.
