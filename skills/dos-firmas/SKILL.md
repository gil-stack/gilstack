---
name: dos-firmas
description: "Usar sin que la pidan al construir o cambiar una acción que mueva dinero, cambie permisos, costos, topes o datos de contacto de un cliente. Quien la pide no es quien la autoriza."
---

# Dos firmas

Una sola persona, o una sola cuenta robada, no debe poder mover dinero ni abrir la puerta para moverlo.

## Qué lleva dos firmas
- Movimientos de dinero hechos por el equipo: ajustes, devoluciones manuales, liberar un pago retenido.
- Lo que abre la puerta: permisos, topes, comisiones, llaves, y el correo o celular con que entra un cliente.
- En pagos de clientes, lo que su empresa haya configurado.

Consultar y preparar no la lleva. Pedir firma para todo hace que la gente firme sin leer.

## Cómo se construye
1. **Pedir y autorizar son dos pasos guardados,** con persona, hora y datos exactos.
2. **Quien pide no autoriza.** Se revisa en el servidor y en la base, por persona y no por usuario, aunque sea quien manda.
3. **Se firma lo que se ve.** La autorización queda ligada a importe, destino y concepto. Si algo cambia, se vuelve a pedir.
4. **Quien autoriza confirma que es él** con un segundo factor en ese momento.
5. **Una autorización sirve una vez** y vence.
6. **Al autorizar se vuelve a revisar todo:** saldo, permisos, topes y estado. Pudo cambiar desde que se pidió.
7. **Rechazar también queda escrito,** con su razón.

## La pantalla de quien autoriza
- Todo lo pendiente está en un solo lugar.
- Cada solicitud dice qué cambia, de cuánto a cuánto, quién lo pide y por qué. Se decide sin abrir otra pantalla.
- El contador coincide con la lista.

## Pruébalo
Autorizar lo propio, dos personas a la vez, doble clic, cambiar el importe después de firmar, una autorización vencida, alguien que perdió el permiso a la mitad y llamar directo al servidor sin pasar por la pantalla.

## La salida de emergencia
Si solo hay una persona disponible, que exista un camino escrito: quién lo usa, con qué tope, y que avise a los demás en ese momento. Nunca un atajo escondido en el código.
