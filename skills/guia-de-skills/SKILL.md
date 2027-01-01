---
name: guia-de-skills
description: "Usar al empezar cualquier trabajo, para escoger qué skills tocan, y cuando alguien pregunte cuáles hay."
---

# Guía de las skills

Las skills son obligatorias cuando el trabajo les toca, y solo entonces: si una aplica, se usa, aunque nadie la pida y aunque tengas otra forma de hacerlo. Solo la detiene una instrucción de la persona responsable o una regla de dinero, seguridad o cumplimiento del repo.

## Al empezar un trabajo
1. Lee las skills que existen hoy en el repo. No uses ni menciones una que no esté instalada.
2. Busca tu trabajo en la tabla y abre todas las que apliquen.
3. Si crees que una no aplica, escribe por qué en el PR. «Era un cambio chico» o «no dio tiempo» no son razones.

| Si el trabajo es… | Entran solas |
|---|---|
| Un encargo grande o poco claro | `afinar-el-encargo` |
| Seguir algo que empezó en otra conversación | `retomar-contexto` |
| Tocar una parte que no conoces | `como-funciona`, `por-que-esta-asi` |
| Una función nueva que cruza varias partes | `disenar-antes-de-construir`, `palabras-de-experto` |
| Un trabajo claro que no cabe en un PR | `partir-en-entregas` |
| Una pantalla nueva, una API o un camino nuevo del dinero | `comparar-propuestas`, `dibujar-estados` |
| Corregir una falla | `prueba-antes-del-arreglo`, `errores-que-no-se-repiten` |
| Escribir o revisar código | `principios-de-construccion`, `tipos-que-protegen`, `limpiar-comentarios` |
| Algo que mueve dinero, accesos o datos de clientes | `que-mas-puede-romper`, `intenta-romperlo` |
| Cómo se envía, aparta, reintenta, devuelve o libera dinero | `candado-demostrado`, `mantener-candado-demostrado`, `pago-en-duda` |
| Saldos, cortes o conciliaciones | `cuadre-en-cero` |
| Un pago sin respuesta, duplicado o sin abonar | `pago-en-duda` |
| Acciones del equipo sobre dinero, permisos o contacto | `dos-firmas` |
| Topes, retenciones o antifraude | `frenos-de-salida` |
| Cambiar la base de datos | `migraciones-sin-choques` |
| Señales de ataque, fraude o llave expuesta | `responder-a-un-ataque` |
| Crear o cambiar una pantalla | `pantallas-organicas` |
| Hacer algo más rápido | `medir-de-verdad` |
| Entregar cualquier cambio | `verificar-en-la-app`, `mantener-la-verificacion`, `entregar-con-evidencia` |
| Revisar un PR o pedir que lo revisen | `revision-independiente` |
| Algo que no se puede deshacer o necesita permiso | `pedir-el-si` |
| Publicar, encender o regresar un cambio | `publicar-y-encender` |
| Que una persona haga algo con sus manos | `un-paso-a-la-vez` |
| Escribir para una persona | `texto-sin-relleno`, `documentos-claros` |
| Algo que verá un cliente o alguien de fuera | `lo-interno-no-sale` |
| Un trabajo de varias horas | `bitacora-de-decisiones` |
| Cambiar reglas de los agentes | `reglas-a-candados` |
| Escoger modelo de IA, si nadie lo ha fijado | `elegir-modelos` |
| Cerrar un trabajo difícil | `aprender-de-la-sesion` |
| Contestarle a la persona | `ponme-al-dia`, `explicamelo`, `dilo-simple` |

## Si dudas entre dos
| Parecidas | En qué son distintas |
|---|---|
| `afinar-el-encargo` · `disenar-antes-de-construir` · `comparar-propuestas` · `partir-en-entregas` | Entender qué se pide · escoger la arquitectura · comparar tres diseños · repartirlo en PR |
| `como-funciona` · `explicamelo` · `dilo-simple` | Para ti, antes de cambiar · para una persona que pregunta · repetir tu último mensaje |
| `que-mas-puede-romper` · `intenta-romperlo` · `revision-independiente` | Qué afecta fuera de lo tocado · atacarlo con pruebas · el PASA o NO PASA de otro agente |
| `verificar-en-la-app` · `entregar-con-evidencia` | Comprobar que funciona · enseñárselo a alguien |
| `dibujar-estados` · `entregar-con-evidencia` | El proceso completo · solo lo que cambió |
| `prueba-antes-del-arreglo` · `errores-que-no-se-repiten` · `reglas-a-candados` | Una falla · la misma falla por segunda vez · una regla escrita |
| `candado-demostrado` · `cuadre-en-cero` · `pago-en-duda` | Que no pueda pasar · que la suma dé cero · qué hacer cuando ya pasó |
| `dos-firmas` · `frenos-de-salida` | Quién autoriza · cuánto puede salir |
| `documentos-claros` · `un-paso-a-la-vez` | Un manual para muchos · guiar a una persona ahora |
| `ponme-al-dia` · `pedir-el-si` | Contar en qué va · pedir una decisión |
| `retomar-contexto` · `bitacora-de-decisiones` · `aprender-de-la-sesion` | Al empezar · durante · al cerrar |

## Al entregar
El PR lleva una sección «## Skills», con un renglón por skill:

```
- `verificar-en-la-app`: entré con un usuario de prueba, liberé un pago y el saldo cuadró con la base
- `que-mas-puede-romper`: no aplica porque solo cambia el color de la insignia
```

Escribe solo lo que de verdad hiciste. Si el repo tiene instalado el candado `skills`, detiene el PR cuando falta una de las que puede reconocer por los archivos.

## Al revisar el PR de otro
Quien revisa es el vigilante. El candado solo ve que haya un renglón; tú ves si es cierto.
1. Compara el cambio contra la tabla. Busca también las que el candado no reconoce.
2. Comprueba la evidencia de cada renglón y la razón de cada «no aplica».
3. Si una skill aplicaba y no se usó, o lo escrito no es cierto, regresa el trabajo diciendo cuál y por qué. No lo integres ni hagas la skill por el autor.

## Si alguien pregunta cuál usar
Recomienda una, máximo dos, y di por qué. También se pueden pedir por su nombre. Si ninguna sirve, dilo.

Las tablas se actualizan cada vez que se agrega o se retira una skill.

<!-- Adaptada al español de pstack, de Lauren Tan (@poteto). Licencia MIT: https://github.com/cursor/plugins/tree/main/pstack -->
