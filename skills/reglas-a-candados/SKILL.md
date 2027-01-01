---
name: reglas-a-candados
description: "Usar sin que la pidan al agregar o cambiar una regla en AGENTS.md, CLAUDE.md o una skill. Convierte en revisión automática lo que se pueda y quita lo repetido."
---

# De reglas escritas a candados

1. **Empieza por la regla que se está agregando** y las que hablan de lo mismo en `AGENTS.md`, `CLAUDE.md`, skills y documentos de arquitectura. Revisa todo el conjunto solo si te lo piden.
2. **Clasifica cada regla:**
   - Repite lo que el código ya obliga: se puede quitar.
   - Se puede revisar sola: conviértela en tipo, revisión automática o prueba.
   - Pide criterio: se queda, corta y clara.
3. **Primero el candado, luego se borra.** Confirma que detiene un caso malo real y que ya está en `main`.
4. **Lo que se queda** va donde se use. Los archivos que se leen siempre deben ser cortos.

## No se tocan sin el sí de la persona responsable
Reglas de dinero, seguridad, cumplimiento, datos personales, diseño y las que esa persona dictó. Aunque parezcan repetidas, propónlo y espera.

## Qué contestas
Una tabla: regla, qué la hace cumplir ahora y si propones quitarla. Un PR por grupo de reglas.

<!-- Adaptada al español de pstack, de Lauren Tan (@poteto). Licencia MIT: https://github.com/cursor/plugins/tree/main/pstack -->
