---
name: que-mas-puede-romper
description: "Usar antes de pedir revisión de un cambio que toque dinero, permisos, base de datos, avisos o un contrato entre sistemas. Busca qué se rompe fuera de lo que se tocó y lo comprueba."
---

# Qué más puede romper este cambio

El daño caro no está en el archivo que cambiaste, sino en quien depende de él. Encuéntralo antes de integrar.

## 1. Di qué cambió de verdad
Lee el cambio completo y escribe qué hace distinto, incluido lo que no dice su descripción.

## 2. Encuentra el dato que lo hace seguro
Casi todo cambio es seguro por una sola razón. Por ejemplo: «solo agrega un campo opcional y quien recibe ignora lo que no conoce». Escríbela. Si es falsa, el cambio no es seguro.

## 3. Busca donde no llega el buscador
- **Contratos.** Las API que usan otros sistemas. Una app ya instalada no se actualiza el mismo día: la versión anterior debe seguir funcionando.
- **Base.** La versión publicada sigue corriendo mientras entra la migración. Nunca se edita una migración aplicada.
- **Dinero.** Saldos, comisiones, impuestos, conciliación y estados de cuenta que lean lo mismo.
- **Permisos.** Quién gana o pierde acceso. Revisa por perfil, no solo con la cuenta de administrador.
- **Tareas solas.** Procesos programados, reintentos, avisos y conexiones con proveedores.
- **Otras pantallas.** La misma tarjeta, lista o contador en otro lugar.
- **Orden de publicación.** Qué pasa si un sistema se publica y el otro todavía no.

## 4. Compruébalo
Para cada razón de seguridad, di hasta dónde llegaste:
1. Lo supones. No vale.
2. Señalaste la línea exacta.
3. Seguiste la falla paso a paso y no llega.
4. Corriste código real que falla si te equivocas.
5. Lo viste en la app corriendo.

Con dinero, permisos o contratos, el mínimo es 4. Todo en local, nunca contra producción.

## Qué contestas
- **Qué cambia**, en una frase de negocio.
- **Por qué es seguro**, con el nivel al que llegaste y su prueba. Si no lo probaste, escribe «sin probar».
- **Riesgos confirmados:** cómo falla, a quién afecta, qué tan probable es y cómo se revisa.
- **Revisado y descartado**, con la razón.
- **Antes de integrar:** la prueba más barata que atraparía la falla, y el orden de publicación.

No inventes dependencias. «Busqué y no hay» es una respuesta válida.

<!-- Adaptada al español de pstack, de Lauren Tan (@poteto). Licencia MIT: https://github.com/cursor/plugins/tree/main/pstack -->
