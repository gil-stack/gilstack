---
name: limpiar-comentarios
description: "Usar sin que la pidan antes de pedir revisión, en los archivos que tocó el cambio. Quita comentarios que estorban y conserva los que explican reglas del negocio."
---

# Limpiar comentarios

Solo en los archivos del cambio actual.

## Quita
- Los que repiten lo que dice el código.
- Código viejo comentado.
- Separadores y adornos.
- «Temporal», si ya no aplica.

## Conserva
- La razón de una regla de dinero, seguridad o cumplimiento.
- Decisiones del negocio, con fecha.
- Incidentes y la causa de un candado.
- Rarezas de proveedores, reguladores o tiendas de apps.
- Licencias y documentación de contratos.

## Señala, no borres
- Avisos como «no quitar»: averigua por qué. Si se puede, propón una prueba o un tipo que lo cuide.
- Revisiones automáticas apagadas con un comentario: suelen esconder una falla.

Ante la duda, se queda. No cambies el código en la misma pasada. Di cuántos quitaste y qué señalaste.

<!-- Adaptada al español de pstack, de Lauren Tan (@poteto). Licencia MIT: https://github.com/cursor/plugins/tree/main/pstack -->
