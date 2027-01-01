---
name: frenos-de-salida
description: "Usar sin que la pidan al construir o cambiar envíos de dinero, topes, retenciones o reglas antifraude. Limita el daño si algo sale mal sin estorbarle al cliente bueno."
---

# Frenos de salida

Un freno no evita la falla: limita cuánto cuesta. Supón que un día algo se va a equivocar o alguien va a entrar.

## Capas
1. **Por pago.** Un máximo por operación.
2. **Por cuenta y por hora.** Detiene una cuenta robada.
3. **Por cliente y por día.**
4. **De toda la plataforma.** Detiene una falla tuya que se repite sola.
5. **Interruptor general.** Una persona detiene todas las salidas en segundos, sin publicar código.

Cada freno se revisa donde el dinero sale, dentro de la misma operación que lo aparta. Dos pagos al mismo tiempo no deben pasar los dos por el último hueco.

## Cómo escoger el número
- Sale de tus datos: mira lo que mueven tus clientes normales en su mejor día, no el promedio.
- Antes de encenderlo, córrelo en silencio sobre el historial: ¿a cuántos pagos buenos habría detenido? Si son muchos, está mal.
- Se cambia desde la configuración, con dos firmas y registro. No en el código.
- Un tope que se alcanza seguido se revisa. Un freno de arranque no debe quedarse para siempre.

## Rechazar o retener
- **Rechaza** lo que nunca puede pasar, antes de apartar el dinero.
- **Retén** lo que puede ser bueno pero necesita a una persona. Alguien debe recibir el aviso en ese momento y poder liberarlo con un botón.
- Una retención sin dueño ni aviso es un pago perdido.
- No agregues una retención nueva al cliente sin que lo decida la persona responsable.

## Si el freno no puede contestar
Si no se puede revisar el tope, el pago no sale: queda en espera y se avisa. Fallar abierto convierte el freno en adorno.

## Qué ve el cliente
Que está en revisión y cuándo sabrá algo. Nunca la regla, el tope ni cuánto le queda: eso le enseña a un atacante cómo pasar por debajo. Usa `lo-interno-no-sale`.

## Qué contestas
Qué limita cada freno, a cuántos pagos buenos tocaría, quién recibe el aviso y cómo se apaga.
