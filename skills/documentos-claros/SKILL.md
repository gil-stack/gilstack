---
name: documentos-claros
description: "Usar al escribir manuales, guías, documentación de una API o instrucciones para el equipo, un proveedor o una autoridad."
---

# Documentos claros

## 1. Escoge un solo tipo
- **Para aprender:** un ejemplo completo, con lo que se ve en cada paso.
- **Para hacer algo:** pasos hacia una meta. El título es la tarea: «Liberar un pago retenido».
- **Para consultar:** datos exactos y completos, sin opinión.
- **Para entender:** el porqué, la historia y las decisiones.

Si necesitas dos tipos, haz dos documentos y lígalos.

## 2. Escribe los pasos
- Una acción por paso, como orden directa: «Abre Pagos».
- La condición y la advertencia van antes del paso, no después.
- El nombre exacto del botón, en negritas, como aparece en la pantalla.
- Di qué debe ver la persona al terminar.
- Nunca «simplemente» ni «fácil».

## 3. Que no se pueda leer de dos maneras
- Frases de menos de 25 palabras.
- «Esto» y «lo anterior» deben señalar una sola cosa.
- Siglas explicadas la primera vez.

## 4. Si es una API
- **Empezar.** Cómo obtener acceso y una primera llamada completa que funcione al copiarla.
- **Cada operación.** Qué hace en palabras de negocio, qué permiso pide, cada dato con su formato y si es obligatorio, un ejemplo de lo que se manda y otro de lo que regresa.
- **Errores.** Una tabla: código, qué significa, si conviene reintentar y qué hacer.
- **Dinero.** La unidad del importe (pesos o centavos), qué pasa si se manda dos veces la misma petición y cómo saber si un pago quedó cuando no llegó respuesta.
- **Avisos.** Cómo comprobar que vienen de nosotros, en qué orden pueden llegar y qué hacer si llegan repetidos.
- **Cambios.** Versión, fecha, qué cambió y hasta cuándo sirve la anterior.
- **El contrato manda.** La documentación sale del archivo OpenAPI o se revisa contra él. Si no coinciden, se corrige en el mismo cambio.
- **Ejemplos reales.** Se sacan de llamadas hechas en el ambiente de pruebas, con datos inventados y sin llaves. Nunca se escriben de memoria.

## 5. Antes de entregarlo
Sigue tus propios pasos en la pantalla real. Comprueba cada liga y cada cifra. Marca quién puede leerlo: equipo, proveedor, cliente o autoridad. Lo regulatorio o legal lo revisa una persona antes de salir.

<!-- Adaptada al español de pstack, de Lauren Tan (@poteto). Licencia MIT: https://github.com/cursor/plugins/tree/main/pstack -->
