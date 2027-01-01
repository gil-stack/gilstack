---
name: pago-en-duda
description: "Usar sin que la pidan cuando un pago no recibió respuesta, quedó a medias, aparece duplicado o un depósito no se abonó, y al programar reintentos de pagos. No se reenvía ni se devuelve hasta saber en qué quedó."
---

# Pago en duda

«No contestó» no quiere decir «no se pagó». Reenviar sin saber es la forma más común de pagar dos veces.

## Regla
Mientras no sepas en qué quedó, el dinero sigue apartado. No se reenvía, no se devuelve y no se marca como fallido.

## Averígualo en este orden
1. **Tu registro:** ¿se armó la orden, se firmó, salió? ¿Con qué referencia?
2. **El proveedor:** pregunta por esa misma referencia. Solo un «no existe» definitivo, después del plazo que marca el proveedor, permite volver a intentar.
3. **El estado de cuenta del banco** o el comprobante oficial de la red de pagos.
4. **El destino,** si hace falta, por el canal acordado.

| Lo que encuentras | Qué se hace |
|---|---|
| Se liquidó | Se marca liquidado y se avisa. Nada más. |
| Rechazado en definitiva | Se libera el dinero una sola vez y se dice la razón. |
| Sigue en proceso | Se espera y se vuelve a consultar, cada vez con más espacio. |
| El proveedor no sabe | Lo revisa una persona. No se adivina. |
| Se liquidó y luego regresó | Entra como devolución, ligada al pago original. |

## Al construir
- Cada intención de pago lleva una llave única que nace antes de enviarse y se guarda. Reintentar usa la misma llave.
- Se guarda «por enviar» antes de llamar al proveedor, no después.
- «Sin respuesta» es un estado con nombre, distinto de «rechazado».
- Una respuesta que no entiendes es «en duda», no «fallida».
- Un proceso revisa solo los pagos en duda y avisa a una persona si pasan de cierto tiempo.

## Un depósito que no se abonó
Busca si el aviso llegó, si se entendió y si se pudo ligar a una cuenta. Si llegó y no se entendió, se guarda completo y se atiende; nunca se tira. Al abonarlo tarde, comprueba primero que no se haya abonado ya.

## Qué contestas
En qué quedó el dinero, con qué prueba y qué sigue. Al cliente: qué pasó y si tiene que hacer algo. Nunca «inténtalo otra vez» mientras siga en duda.
