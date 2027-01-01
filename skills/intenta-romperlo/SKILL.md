---
name: intenta-romperlo
description: "Usar sin que la pidan antes de pedir revisión de un cambio que mueva dinero, accesos o datos de clientes. Dos agentes independientes intentan romperlo y solo cuenta lo que demuestren."
---

# Intenta romperlo

Revisa, no corrige. No sustituye a quien revisa: le entrega pruebas. Corre una vez por cambio, cuando ya está terminado, y otra si lo corregido vuelve a tocar el dinero, los accesos o los datos.

1. **Escribe qué debe cumplir el cambio,** con las palabras de quien lo pidió y del PR.
2. **Pon a dos agentes** que no lo escribieron. Dales el código y el objetivo, no tu conclusión. Cada uno en su propia copia local.
3. **El encargo:** «Rompe este cambio. Demuestra cada falla con un comando y su resultado. Lo que no corriste, no lo reportes».
4. **Que intenten:** cobrar o pagar doble, perder un centavo, ver datos de otra empresa, saltarse una firma o un código, usar una sesión vencida, repetir un aviso viejo, mandar dos peticiones juntas y cortar la conexión a la mitad.
5. **Repite tú cada falla.** Si no se repite o no rompe lo que debía cumplir, se descarta.

## Límites
Solo en local, con datos inventados. Nunca contra producción ni sistemas de otros. Una falla de seguridad se reporta en privado, sin publicar los pasos en un lugar abierto.

## Qué contestas
Cada falla comprobada: qué pasa, a quién afecta y cómo repetirla. Después, cuántas se descartaron y por qué. «No encontramos fallas» es un resultado válido.

<!-- Adaptada al español de pstack, de Lauren Tan (@poteto). Licencia MIT: https://github.com/cursor/plugins/tree/main/pstack -->
