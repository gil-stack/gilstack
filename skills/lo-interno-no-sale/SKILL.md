---
name: lo-interno-no-sale
description: "Usar sin que la pidan al escribir pantallas, errores, correos, respuestas de API o documentos que vaya a ver un cliente o alguien de fuera. Quita reglas internas, topes, proveedores y detalles técnicos."
---

# Lo interno no sale

Lo que le cuentas a un cliente también se lo cuentas a quien quiere robarlo.

## Nunca sale
- Montos de topes, cuánto queda disponible y a qué hora se libera.
- Por qué regla se detuvo un pago o una cuenta.
- Nombres de proveedores, servidores, tablas, archivos y versiones.
- Errores técnicos completos, rutas internas y números de otros clientes.
- Si un correo o celular tiene cuenta: «Si existe una cuenta, te mandamos un correo».
- Nombres del equipo interno que revisó algo.

Hay excepciones que la ley o el contrato obligan a decir, como comisiones y máximos publicados. Esas las decide una persona y se escriben una vez.

## Revisa donde no se ve
Quitarlo de la pantalla no basta. Busca en:
- La respuesta completa de la API, también los campos que la pantalla no usa.
- Códigos de error y cabeceras.
- El código que llega al navegador o a la app.
- Correos, SMS, avisos del teléfono, PDF y archivos de Excel, con sus propiedades.
- Nombres de archivos y direcciones.
- El tiempo de respuesta, si cambia cuando algo existe.

La respuesta al cliente se arma escogiendo qué campos salen. No se manda todo para luego quitar.

## Qué se le dice en su lugar
Qué pasó, si su dinero está seguro, si tiene que hacer algo y cuándo sabrá más.

| Mal | Bien |
|---|---|
| «Excede el límite diario» | «Tu pago está en revisión. Te avisamos en cuanto salga.» |
| «Error 503 del proveedor» | «No pudimos enviarlo. Tu dinero sigue en tu cuenta.» |
| «Correo no registrado» | «Si existe una cuenta, te mandamos un correo.» |

## Hacia dentro sí
El equipo ve la razón completa, con folio, en la plataforma interna. El cliente ve el folio, para que al llamar lo encuentren rápido.

## Compruébalo
Entra como cliente, provoca cada rechazo y lee la respuesta completa del servidor, no solo la pantalla.
