---
name: prueba-antes-del-arreglo
description: "Usar al corregir una falla. Primero una prueba que falla por esa causa, después el arreglo."
---

# La prueba antes del arreglo

1. **Entiende la falla.** Qué debía pasar, qué pasa y el caso más chico que la muestra.
2. **Escoge la prueba más cercana.** Usa las que ya existen para esa parte. Con dinero, usa una base real de prueba, no una imitación.
3. **Escríbela y córrela antes de tocar el código.** Debe fallar por la razón correcta. Si pasa, o falla por otra cosa, todavía no entendiste la falla.
4. **Arregla la causa** con el cambio más chico posible.
5. **Córrela otra vez.** Ahora pasa. Corre también las pruebas vecinas.
6. **Busca la misma falla en otro lado:** otro sistema, la app, la pantalla gemela.

## Con dinero, prueba también
La misma petición dos veces, dos personas a la vez, una respuesta que nunca llega, el importe justo en el límite y una persona sin permiso.

## Si no se puede escribir una prueba barata
No inventes una mala. Usa lo más cercano que se pueda repetir, como un guion o un recorrido en la app, y di por qué. Una prueba es mala si solo revisa imitaciones, depende del reloj o copia el código que revisa.

## Nunca
- Cambiar una prueba para que acepte un resultado equivocado.
- Saltar o borrar una prueba para quedar en verde.
- Usar datos de un cliente real. Copia la forma del caso con datos inventados.

## Qué contestas
La prueba, cómo falló antes y cómo pasó después. Si no viste la falla antes del arreglo, dilo.

<!-- Adaptada al español de pstack, de Lauren Tan (@poteto). Licencia MIT: https://github.com/cursor/plugins/tree/main/pstack -->
