---
name: disenar-antes-de-construir
description: "Usar antes de construir algo que cruce varias partes del sistema y que sería caro cambiar después."
---

# Diseñar antes de construir

1. **Recorre todo lo que toca:** pantallas, servidor, base, permisos, avisos, contratos y otras plataformas.
2. **Dibuja dos formas distintas.** Solo datos, piezas y quién llama a quién. Todavía sin código. Si es una pantalla nueva completa, una API o un camino nuevo del dinero, usa `comparar-propuestas` para este paso y el 3.
3. **Escoge la que cumpla mejor:**
   - Cada dato tiene un solo dueño, sobre todo el saldo.
   - Cada tarea se hace de una sola forma.
   - Quien la usa necesita saber lo menos posible.
   - Si se corta a la mitad, el dinero queda claro.
   - Se puede apagar sin regresar el código.
4. **Escribe por qué descartaste la otra,** en una línea.
5. **Mientras construyes,** si repites parches, detente y rediseña.

Si la decisión cambia el negocio, el dinero o lo que ve el cliente, es de la persona responsable: dale las dos opciones y tu recomendación.

<!-- Adaptada al español de pstack, de Lauren Tan (@poteto). Licencia MIT: https://github.com/cursor/plugins/tree/main/pstack -->
