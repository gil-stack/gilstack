---
name: medir-de-verdad
description: "Usar antes de decir que algo es más rápido, más lento o aguanta cierto volumen. Exige un número que se sostenga."
---

# Medir de verdad

Escribe primero la frase que quieres poder decir: «un lote de 100 pagos termina en menos de 20 segundos». Todo lo demás prueba esa frase.

Mide en local o en un ambiente de prueba. En producción solo se leen registros; nunca se genera carga.

## Siete preguntas
1. **¿Qué lo limita?** La base, la red, un proveedor, el arranque en frío o el código. Nómbralo con evidencia.
2. **¿Se parece a producción?** Misma compilación, mismos índices, volumen parecido y la distancia real entre la app y su base. Una base local sin esa distancia engaña.
3. **¿Es posible?** Si la parte que mejoraste ocupa 10% del tiempo, el total no puede bajar 50%.
4. **¿Hubo errores?** Un rechazo es rápido. Cuenta los errores y revisa que el resultado esté correcto, al centavo.
5. **¿Se repite?** Mínimo 5 veces cada versión, alternadas. Da el valor de en medio y el rango. Si la diferencia es menor que la variación, no hay diferencia.
6. **¿Se nota?** Mide lo que espera la persona desde su clic hasta ver el resultado, en frío y en caliente.
7. **¿De verdad pasó?** Confirma que las operaciones se registraron y que no fue una respuesta guardada.

## Qué contestas
Primero el veredicto: más rápido, más lento, igual o no concluyente. Después el número, cuántas veces se midió, el rango y qué lo limita. Ejemplo: «Abrir Clientes bajó de 1.8 a 0.6 segundos, 7 mediciones, entre 0.5 y 0.7; lo que queda es la consulta a la base».

Nunca aceleres quitando un control de seguridad, una validación o la bitácora.

<!-- Adaptada al español de pstack, de Lauren Tan (@poteto). Licencia MIT: https://github.com/cursor/plugins/tree/main/pstack -->
