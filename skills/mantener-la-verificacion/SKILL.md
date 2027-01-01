---
name: mantener-la-verificacion
description: "Usar sin que la pidan cuando un cambio agregue, mueva o renombre una pantalla, cuando la receta de verificar-en-la-app falle o cuando lleve más de un mes sin recorrerse completa. Corrige lo que ya no coincide con la plataforma."
---

# Mantener al día la verificación

1. **Lee la receta** de `verificar-en-la-app` y compárala con lo que existe hoy: comandos, pantallas, menús y nombres.
2. **Busca lo nuevo.** Pantallas agregadas desde la última vez que no estén en la receta.
3. **Recórrela de verdad,** aunque en el código todo parezca igual. Cada función importante, al menos una vez.
4. **Separa lo que encuentres:**
   - La receta está vieja: corrígela.
   - Falta un dato de prueba o un permiso: escríbelo en la receta.
   - La plataforma está rota: repórtalo. No ajustes la receta para taparlo.
5. **Vuelve a recorrer** lo que corregiste.
6. **Entrega** un solo PR, únicamente con cambios a la receta. Nada de código de la app.

## Qué contestas
Uno de tres resultados: **al día**, **corregida** o **detenida**, con la causa. Agrega qué funciones recorriste, cuáles no se pudieron y qué fallas encontraste en la plataforma.

<!-- Adaptada al español de pstack, de Lauren Tan (@poteto). Licencia MIT: https://github.com/cursor/plugins/tree/main/pstack -->
