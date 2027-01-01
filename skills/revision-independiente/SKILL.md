---
name: revision-independiente
description: "Usar sin que la pidan cuando un PR está terminado y necesita revisión, y al revisar el PR de otro agente. Quien construyó no se revisa ni se integra solo; la respuesta es PASA o NO PASA."
---

# Revisión independiente

Quien construyó ya no ve sus propios errores. Otro agente revisa, con ojos nuevos.

## Cómo se pide
Da el código, el objetivo y el commit exacto. No des tu conclusión ni digas dónde crees que está bien. Junta antes la rama principal y no subas cambios sueltos mientras te revisan: cada uno reinicia la revisión.

## Las tres revisiones
Cada una la hace un agente distinto:
1. **Código.** Siempre. Lee el cambio completo, no el resumen: qué hace, qué quita, quién gana acceso, qué datos expone y si hace más de lo que dice.
2. **Claridad.** Si cambia pantallas. Entra sin instrucciones e intenta terminar la tarea.
3. **Diseño.** Si cambia pantallas. Usa la vara de `pantallas-organicas`.

No se repite aquí lo que ya tiene su skill: si mueve dinero o accesos, quien revisa pide el resultado de `intenta-romperlo` y de `que-mas-puede-romper`, y comprueba que sea cierto.

## Cómo se contesta
- **PASA** o **NO PASA,** sobre un commit exacto. No hay «pasa con detalles».
- Cada hallazgo: qué está mal, dónde, a quién le afecta y cómo se ve. Con captura si es de pantalla.
- Lo que bloquea va separado de lo menor. Lo menor no detiene.
- Un gusto no es un hallazgo.

## Después
- Un NO PASA se corrige; no se negocia ni se deja «para después». Quien construyó puede demostrar con pruebas que el hallazgo no existe.
- Si el commit nuevo toca lo ya revisado, esa revisión se repite. Si solo corrige lo señalado, se revisa eso.
- Si tres rondas no alcanzan, el problema es el diseño: párenlo y avisen.
- Integra quien revisó, nunca quien construyó.
