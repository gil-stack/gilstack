---
name: errores-que-no-se-repiten
description: "Usar sin que la pidan cuando alguien corrige lo mismo por segunda vez. Convierte la corrección en algo que el sistema impide."
---

# Errores que no se repiten

Una regla escrita se olvida. Haz que el error no se pueda cometer.

## 1. Junta los errores
Lee los cambios recientes, los que se deshicieron, los comentarios de revisión y las reglas del repo. Agrúpalos por tipo. Cuenta como repetido desde la segunda vez.

## 2. Arréglalo en el nivel más alto que se pueda
1. **Que no exista el camino equivocado.** Un solo lugar para cada dato y una sola forma de hacer cada cosa. Ejemplo: toda acción pasa por una misma función que revisa el permiso y escribe la bitácora.
2. **Que no compile.** Tipos que no dejan confundir centavos con pesos.
3. **Que lo frene una revisión automática,** con un mensaje que diga qué usar en su lugar.
4. **Que lo detecte una prueba.**
5. **Que esté escrito.** Solo para lo que pide criterio.

## 3. Demuéstralo
Aplica el freno nuevo a un error real del pasado y confirma que lo detiene. Un freno que nunca has visto frenar no cuenta.

## 4. Anótalo
En `AGENTS.md`, cada regla con lo que la hace cumplir. Si la regla ya estaba escrita y el error volvió, súbela de nivel en ese mismo cambio.

## Límites
- Un tipo de error por PR.
- No borres una regla de seguridad, cumplimiento o dinero hasta que su freno esté funcionando en la rama principal.
- Las excepciones van en la línea exacta, con razón y fecha de vencimiento. En seguridad o dinero, las aprueba una persona.

## Qué contestas
Cada tipo de error, cuántas veces pasó, qué lo impide ahora y por qué no se pudo resolver en un nivel más alto.

<!-- Adaptada al español de pstack, de Lauren Tan (@poteto). Licencia MIT: https://github.com/cursor/plugins/tree/main/pstack -->
