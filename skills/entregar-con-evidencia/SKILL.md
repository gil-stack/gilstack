---
name: entregar-con-evidencia
description: "Usar sin que la pidan al entregar un cambio ya comprobado. Arma lo que verá quien lo recibe: video si cambia pantallas, diagrama de antes y después si no. Incluye la herramienta que hace el diagrama."
---

# Entregar con evidencia

Sin evidencia, no está entregado. `verificar-en-la-app` comprueba que funciona; esta skill hace que otra persona lo vea en un minuto.

| Qué cambió | Qué se entrega |
|---|---|
| Algo que se ve | Video corto |
| Servidor, base, conexiones, reglas | Diagrama de antes y después |
| Las dos cosas | Video y diagrama |

La evidencia va adjunta desde que se pide el sí para integrar, no solo al final.

## Video
- El recorrido real en pantalla, desde cómo se llega hasta el resultado. De 20 a 60 segundos.
- Grabado en el sistema corriendo, con datos inventados y una espera parecida a la real. Nada de maquetas.
- Cursor visible, un rótulo corto por paso y final en el resultado. El cambio se nota a simple vista.
- Míralo completo antes de mandarlo.

## Diagrama
Una imagen vertical por cambio, que se entienda en el celular sin saber programar:

1. **Título:** lo que se ganó, en una frase.
2. **Una línea de contexto:** para qué sirve esa parte.
3. **Dos columnas, Antes y Ahora,** con los mismos pasos a la misma altura. De 3 a 5 pasos, máximo unas 12 palabras cada uno.
4. **Color y palabra solo donde cambió:** rojo «Aquí fallaba», gris «Así era» si no estaba mal, y verde «Esto cambió». Lo que sigue igual va en blanco.
5. **Al pie, tres renglones:** «Qué notas tú», «Qué no cambió» y «Cómo se comprobó». En el último va también lo que falta por comprobar.

Reglas:
- Nombra personas y cosas («el sistema», «el cliente»), no tablas, funciones ni archivos.
- El «Antes» se saca del código anterior, no de la memoria.
- Sin datos de clientes, llaves ni direcciones internas.
- Un cambio por imagen. Si no cabe en 5 pasos, son dos cambios.
- No dibuja todos los estados de un proceso: para eso está `dibujar-estados`.
- Prueba final: si alguien lo ve 10 segundos, ¿puede decir qué cambió?

### Cómo hacerlo
Junto a esta skill están `hacer.cjs`, `diagrama.html` y `ejemplo.json`. Necesita Playwright:

```bash
node .claude/skills/entregar-con-evidencia/hacer.cjs datos.json diagrama.png
```

En `antes` y `despues`, un texto solo es un paso que sigue igual. `["falla", …]` estaba mal, `["viejo", …]` es distinto sin estar mal y `["nuevo", …]` es lo que cambió. Copia `ejemplo.json` para empezar.
