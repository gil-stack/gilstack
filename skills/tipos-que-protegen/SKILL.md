---
name: tipos-que-protegen
description: "Usar al escribir o revisar código TypeScript, sobre todo si maneja dinero, cuentas o permisos."
---

# Tipos que protegen el dinero

- **Cada estado, su tipo.** Un pago liquidado trae hora de liquidación; uno rechazado trae motivo. No un objeto con todo opcional.
- **Datos parecidos, tipos distintos.** Centavos y pesos, cuenta y tarjeta, cliente y cuenta no se pueden intercambiar. Se validan una vez, al entrar.
- **Dinero exacto.** En centavos enteros o decimal exacto. Nunca con números de punto flotante.
- **Lo de fuera es desconocido.** Lo que llega de un proveedor, un formulario o la base entra como `unknown` y pasa por un validador, como zod.
- **Un solo origen.** El tipo se saca del esquema, del ORM o del contrato. No se copia a mano.
- **Sin forzar.** Nada de `any`, `as` ni `!` para callar un error. Primero se valida.
- **Todos los casos.** Al agregar un estado nuevo, el compilador debe marcar dónde falta atenderlo.
- **Nombres en los datos.** Con varios datos, pasa un objeto: `{ origen, destino, monto }`. Así no se invierten.
- **Registros útiles y limpios.** Con folio para rastrear. Sin números de cuenta completos, tarjetas, identificaciones, códigos ni llaves.
- **Pruebas reales.** Usa una base de prueba de verdad. Solo se imita lo que está fuera: proveedores, correo y SMS.

Sigue el estilo del archivo donde trabajas. No conviertas un arreglo chico en una limpieza general.

<!-- Adaptada al español de pstack, de Lauren Tan (@poteto). Licencia MIT: https://github.com/cursor/plugins/tree/main/pstack -->
