![44 skills para agentes que tocan dinero](portada.png)

# gilstack

44 skills en español para que tus agentes construyan bancos, fintech y cualquier sistema que mueve dinero.

Nadie tiene que pedirlas: cada una dice cuándo entra, y si el trabajo le toca es obligatoria. Si el repo lo quiere, un candado detiene el PR que se las salta.

## Instalar

```bash
git clone https://github.com/gil-stack/gilstack.git
./gilstack/instalar.sh /ruta/a/tu/repo --candado
```

Copia las skills a `.claude/skills`, agrega la regla a `AGENTS.md` y no toca las skills que ya tengas. Sin `--candado` instala todo menos la revisión de los PR.

Después llena los comandos de tu app en `.claude/skills/verificar-en-la-app/SKILL.md`. Es lo único que depende de tu repo.

**Solo para ti, en Claude Code:**

```
/plugin marketplace add gil-stack/gilstack
/plugin install gilstack@gilstack
```

**Otros agentes.** Cada skill es un archivo de texto. Sirve en cualquier agente que lea `SKILL.md`, o pídele que lea `guia-de-skills` al empezar.

## Las 44

### Mover dinero sin sustos

| Skill | Qué hace |
|---|---|
| [`cuadre-en-cero`](skills/cuadre-en-cero/SKILL.md) | Cada peso identificado; la diferencia termina en cero |
| [`pago-en-duda`](skills/pago-en-duda/SKILL.md) | No reenvía ni devuelve hasta saber en qué quedó |
| [`dos-firmas`](skills/dos-firmas/SKILL.md) | Quien pide mover dinero no es quien lo autoriza |
| [`frenos-de-salida`](skills/frenos-de-salida/SKILL.md) | Topes que limitan el daño sin estorbar al cliente bueno |
| [`candado-demostrado`](skills/candado-demostrado/SKILL.md) | Revisa todos los órdenes posibles de los pasos de un pago |
| [`mantener-candado-demostrado`](skills/mantener-candado-demostrado/SKILL.md) | Que esa demostración siga hablando del código de hoy |
| [`dibujar-estados`](skills/dibujar-estados/SKILL.md) | Por qué estados pasa un pago y dónde se puede atorar |

### Seguridad

| Skill | Qué hace |
|---|---|
| [`intenta-romperlo`](skills/intenta-romperlo/SKILL.md) | Dos agentes atacan el cambio; solo cuenta lo que demuestren |
| [`lo-interno-no-sale`](skills/lo-interno-no-sale/SKILL.md) | El cliente nunca ve topes, reglas ni proveedores |
| [`responder-a-un-ataque`](skills/responder-a-un-ataque/SKILL.md) | Qué cortar primero, qué guardar y a quién avisar |

### Entender y planear

| Skill | Qué hace |
|---|---|
| [`guia-de-skills`](skills/guia-de-skills/SKILL.md) | Cuál toca según el trabajo |
| [`afinar-el-encargo`](skills/afinar-el-encargo/SKILL.md) | Entiende a fondo lo que se pidió, sin agrandarlo |
| [`como-funciona`](skills/como-funciona/SKILL.md) | Sigue un caso real antes de cambiar algo desconocido |
| [`por-que-esta-asi`](skills/por-que-esta-asi/SKILL.md) | Busca la razón antes de quitar una regla |
| [`palabras-de-experto`](skills/palabras-de-experto/SKILL.md) | Cómo se llama y quién ya lo resolvió |
| [`disenar-antes-de-construir`](skills/disenar-antes-de-construir/SKILL.md) | Escoge la arquitectura |
| [`comparar-propuestas`](skills/comparar-propuestas/SKILL.md) | Tres diseños distintos, sin código |
| [`partir-en-entregas`](skills/partir-en-entregas/SKILL.md) | Lo divide en PR chicos y con orden |

### Construir

| Skill | Qué hace |
|---|---|
| [`principios-de-construccion`](skills/principios-de-construccion/SKILL.md) | 24 reglas para decidir |
| [`tipos-que-protegen`](skills/tipos-que-protegen/SKILL.md) | Que confundir pesos con centavos no compile |
| [`migraciones-sin-choques`](skills/migraciones-sin-choques/SKILL.md) | Varios agentes cambian la base sin pisarse |
| [`pantallas-organicas`](skills/pantallas-organicas/SKILL.md) | Si hay que buscarlo, no está terminado |
| [`prueba-antes-del-arreglo`](skills/prueba-antes-del-arreglo/SKILL.md) | Primero la prueba que falla, después el arreglo |
| [`limpiar-comentarios`](skills/limpiar-comentarios/SKILL.md) | Quita los que estorban y guarda los que explican |

### Comprobar

| Skill | Qué hace |
|---|---|
| [`verificar-en-la-app`](skills/verificar-en-la-app/SKILL.md) | Recorre la app real como quien la usa |
| [`mantener-la-verificacion`](skills/mantener-la-verificacion/SKILL.md) | La receta para recorrerla no se hace vieja |
| [`que-mas-puede-romper`](skills/que-mas-puede-romper/SKILL.md) | Busca el daño fuera de lo que se tocó |
| [`medir-de-verdad`](skills/medir-de-verdad/SKILL.md) | Ningún «más rápido» sin un número que se sostenga |
| [`revision-independiente`](skills/revision-independiente/SKILL.md) | Quien construye no es quien revisa |

### Entregar y publicar

| Skill | Qué hace |
|---|---|
| [`entregar-con-evidencia`](skills/entregar-con-evidencia/SKILL.md) | Video si se ve; diagrama de antes y después si no |
| [`pedir-el-si`](skills/pedir-el-si/SKILL.md) | Una pregunta clara para lo que no se puede deshacer |
| [`publicar-y-encender`](skills/publicar-y-encender/SKILL.md) | Dos pasos distintos, cada uno con su sí |

### Hablar claro

| Skill | Qué hace |
|---|---|
| [`dilo-simple`](skills/dilo-simple/SKILL.md) | Lo mismo, en palabras normales |
| [`explicamelo`](skills/explicamelo/SKILL.md) | Explica hasta que de verdad se entienda |
| [`ponme-al-dia`](skills/ponme-al-dia/SKILL.md) | Qué cambió y qué espera tu decisión |
| [`un-paso-a-la-vez`](skills/un-paso-a-la-vez/SKILL.md) | Te pasa un paso comprobado, no una lista |
| [`texto-sin-relleno`](skills/texto-sin-relleno/SKILL.md) | Quita el tono de IA |
| [`documentos-claros`](skills/documentos-claros/SKILL.md) | Manuales y API que no se leen de dos maneras |

### Aprender y seguir

| Skill | Qué hace |
|---|---|
| [`retomar-contexto`](skills/retomar-contexto/SKILL.md) | Continúa lo que empezó otro agente |
| [`bitacora-de-decisiones`](skills/bitacora-de-decisiones/SKILL.md) | Un renglón por decisión, con su prueba |
| [`aprender-de-la-sesion`](skills/aprender-de-la-sesion/SKILL.md) | Guarda lo que costó descubrir |
| [`errores-que-no-se-repiten`](skills/errores-que-no-se-repiten/SKILL.md) | Convierte una corrección en algo imposible de repetir |
| [`reglas-a-candados`](skills/reglas-a-candados/SKILL.md) | De regla escrita a revisión automática |
| [`elegir-modelos`](skills/elegir-modelos/SKILL.md) | Qué modelo conviene para cada trabajo |

¿Dudas entre dos? La [guía](skills/guia-de-skills/SKILL.md) dice en qué se distinguen.

## El candado

Una regla escrita se olvida. El [candado](candado/skills.mjs) es una revisión de GitHub que mira qué archivos y qué líneas cambió el PR, y pide un renglón por cada skill que tocaba:

```
## Skills
- `verificar-en-la-app`: liberé un pago con un usuario de prueba y el saldo cuadró con la base
- `que-mas-puede-romper`: no aplica porque solo cambia el color de la insignia
```

Reconoce las de dinero, accesos, pagos en duda, topes, firmas, conciliación, base de datos, pantallas y reglas. Las demás las exige quien revisa. Busca palabras en español y en inglés: agrega en [`skills.mjs`](candado/skills.mjs) las de tu negocio.

**Para que de verdad detenga el PR,** márcalo como obligatorio en GitHub: **Settings → Rules → Rulesets**, regla **Require status checks to pass**, y agrega `skills`. Sin ese paso avisa, pero no detiene. Pide también la revisión de una persona para cambiar `.github/` y `.claude/skills/`, porque un PR puede modificar su propio candado.

Solo comprueba que esté escrito y que no sea el mismo renglón copiado. Que sea cierto lo revisa otro agente, con `revision-independiente`. No corre en borradores ni en PR de Dependabot, y puedes ponerle fecha de inicio para no detener los que ya están abiertos.

## Antes de usarlas con dinero real

Son instrucciones, no garantías. No sustituyen a tu equipo de seguridad, a tu abogado ni a tu auditor.

## Crédito

30 de las 44 son adaptaciones al español de [pstack](https://github.com/cursor/plugins/tree/main/pstack), de Lauren Tan ([@poteto](https://x.com/poteto)), con licencia MIT. Cada una lo dice al final. Las otras 14 y el candado son de gilstack, con la misma [licencia](LICENSE).
