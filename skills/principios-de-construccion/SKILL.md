---
name: principios-de-construccion
description: "Usar al diseñar, construir o revisar código, sobre todo si mueve dinero. Reglas cortas para decidir bien cuando no hay una instrucción exacta."
---

# Principios de construcción

## Lo que manda
Si dos principios chocan, este es el orden: dinero correcto, seguridad, datos del cliente, claridad para la persona, velocidad y, al final, comodidad para programar.

## Hacer menos
1. **El cambio más chico que resuelve.** Menos código es menos que pueda fallar.
2. **Quita antes de agregar.** Primero lo que ya no se usa. No aplica a controles de seguridad ni bitácoras.
3. **Que se lea fácil.** En 30 segundos se debe saber de dónde sale un dato y quién lo cambia.
4. **Haz la herramienta** cuando el trabajo no es trivial: un guion que se puede volver a correr vale más que hacerlo a mano.

## Diseñar
5. **Primero la forma de los datos,** después la lógica.
6. **Modela el negocio.** Un pago tiene estados con nombre, no cinco casillas que se contradicen.
7. **Intégralo como si siempre hubiera estado ahí.** Nada pegado encima.
8. **Prueba dos o tres formas** si es algo que nunca han hecho.
9. **Primero la persona que lo usa.** Menos funciones, mejor terminadas.

## Proteger
10. **Revisa en la puerta.** Lo que llega de un cliente o un proveedor se valida al entrar. Los permisos y los candados de dinero se revisan siempre en el servidor y en la base, aunque la pantalla ya lo haya hecho.
11. **Que el tipo lo impida.** Un estado imposible no se debe poder escribir.
12. **Repetir no duplica.** Si corre dos veces o se cae a la mitad, el resultado es el mismo. En dinero es obligatorio.
13. **Separa antes de poner fila.** Que dos procesos no escriban el mismo dato. Si es inevitable, como un saldo, el candado va en la base.
14. **Cambia a todos y quita lo viejo.** Solo dentro de un repo. Un contrato con otro sistema se conserva hasta que nadie lo use.
15. **Llega al diseño final** sin dejar arreglos temporales. En producción nada se rompe a medias: la versión anterior sigue funcionando.

## Comprobar
16. **Demuestra que funciona** en la app real.
17. **Arregla la causa,** no el lugar donde se notó.
18. **Si dos arreglos fallaron, duda de la suposición** que comparten y compruébala antes del tercero.
19. **Pasos chicos,** cada uno comprobado antes del siguiente.
20. **Prueba lo que se observa,** no cómo está hecho por dentro.
21. **Explica el número** antes de presumirlo.

## Trabajar
22. **Cuida la memoria de la conversación.** Trae lo necesario, no archivos completos.
23. **No te detengas por lo que se puede deshacer.** Ramas, PR y pruebas avanzan solos. Integrar, publicar, mover dinero, borrar, cambiar accesos y escribir a alguien de fuera esperan el sí de una persona.
24. **Si lo explicaste dos veces, conviértelo en un candado.**

<!-- Adaptada al español de pstack, de Lauren Tan (@poteto). Licencia MIT: https://github.com/cursor/plugins/tree/main/pstack -->
