---
name: mantener-candado-demostrado
description: "Usar sin que la pidan cuando cambie código cubierto por una demostración de dinero. Revisa que la demostración siga describiendo el código de hoy."
---

# Mantener el candado demostrado

El peligro es una demostración que pasa, pero sobre código que ya no existe.

1. **Córrela como está** y anota el resultado.
2. **Lee cada cambio** al código cubierto desde la última versión confirmada, también lo que se movió o renombró y lo nuevo que toque los mismos saldos o estados.
3. **Clasifica cada cambio:**
   - No afecta.
   - La descripción quedó vieja: actualízala desde el código, no desde el resultado que quieres.
   - La promesa cambió a propósito: cita quién lo decidió. En dinero, lo decide una persona, no el agente.
   - La promesa pudo romperse: trátalo como falla.
4. **Vuelve a correrla.** Si pasa, rompe algo a propósito y confirma que lo detecta. Si falla, sigue los pasos en el código real. Si pueden ocurrir, es una falla real del sistema.
5. **Anota la versión nueva** solo si quedó confirmada.

## Qué contestas
Para cada promesa: al día, actualizada, con falla o detenida. Una falla de dinero se avisa de inmediato, en palabras simples. No corrijas el código del producto dentro de este mismo cambio.

<!-- Adaptada al español de pstack, de Lauren Tan (@poteto). Licencia MIT: https://github.com/cursor/plugins/tree/main/pstack -->
