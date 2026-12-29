# Encajo

Cada mañana junta ofertas de trabajo de toda España, lee qué pide cada una y te avisa por Telegram y por correo cuando sale una nueva en la que encajas. Sirve para cualquier trabajo: cocina, enfermería, construcción, oficina o informática.

Lo mueve un flujo de [n8n](https://n8n.io) que se ejecuta solo en GitHub Actions. No hace falta servidor.

![La portada, con las ramas y las habilidades](docs/img/portada.png)

## Qué hace

1. **Recoge** las ofertas de siete portales y de las webs de 196 empresas.
2. **Quita las que ya no valen**: las retiradas, las que tienen el plazo terminado y las que no son una oferta de verdad.
3. **Las ordena** en 24 ramas y más de cien trabajos, y quita las repetidas.
4. **Lee cada anuncio** y separa lo que exige de lo que solo valora: títulos, carnés, idiomas, experiencia y sueldo.
5. **Las compara** con tu perfil y con lo que ya habías visto.
6. **Te avisa** solo de las nuevas en las que encajas. Si no hay ninguna, no molesta.

En la página eliges rama, trabajo y habilidades. Las opciones salen de los propios anuncios, así que siempre hay ofertas detrás. Cada oferta lleva un resumen corto y el enlace al anuncio original, que es donde hay que apuntarse.

Debajo salen enlaces a Google, InfoJobs, LinkedIn, Indeed, Adzuna, Talent.com y Jooble con tu misma búsqueda ya hecha.

### Tu perfil

Lo más rápido es **Subir mi currículum**: vale un PDF, un Word (`.docx`), un LibreOffice (`.odt`) o un texto. Se lee en el propio navegador y no se envía a ningún sitio. Saca tu trabajo, tu provincia, tu experiencia (sumando las fechas de cada empleo), tus habilidades y los carnés, títulos e idiomas que tienes. Después enseña lo que ha entendido para que lo revises.

![Un currículum inventado de cocinera y las ofertas en las que encaja](docs/img/curriculum.png)

También se puede hacer a mano: elige un trabajo y toca en **Lo que tengo** lo que sea tuyo.

No puede leer los PDF que son una foto escaneada ni los Word antiguos (`.doc`). Si no encuentra algún dato, lo dice y no se lo inventa. Los estudios que están a medias no los cuenta.

Con el currículum, primero salen las ofertas que piden más cosas que sabes hacer, sin esconder las demás. Y no dice que encajas si es un puesto sénior y tienes tres años de experiencia o menos.

En informática, las herramientas que el anuncio exige (Python, Kafka, AWS…) cuentan como requisito; las que solo valora o nombra de pasada, no. «Java o Python» vale con una de las dos.

Los PDF se leen con [PDF.js](https://mozilla.github.io/pdf.js/), de Mozilla (licencia Apache 2.0, en `web/pdfjs-LICENSE.txt`).

### Prácticas

El botón **Prácticas** enseña solo becas, prácticas y contratos formativos, con las empresas que las ofrecen agrupadas por sector. El sector de cada empresa está puesto a mano en `web/sectores.js`; las que no están ahí solo se clasifican si su nombre lo dice (un hotel, un ayuntamiento), y si no, van a «Otras empresas». Tiene su propia búsqueda, y si copias tu perfil desde ahí, los avisos serán solo de prácticas.

![Empresas que buscan gente en prácticas, por sector](docs/img/practicas.png)

## De dónde salen las ofertas

| Fuente | Qué trae |
| --- | --- |
| [EURES](https://europa.eu/eures) | Oficinas de empleo de casi toda España |
| [Feina Activa](https://feinaactiva.gencat.cat) | Cataluña |
| [Junta de Castilla y León](https://datosabiertos.jcyl.es) | Castilla y León, datos abiertos |
| [Empleo de Murcia](https://sefapps.carm.es) | Región de Murcia |
| Webs de empresas | 196 empresas de tiendas, hoteles, sanidad, obra, transporte o informática, y varias agencias de empleo |
| [Himalayas](https://himalayas.app), [Jobicy](https://jobicy.com) | Trabajo en remoto |
| [Manfred](https://www.getmanfred.com) | Informática |

Los datos de EURES son de la Autoridad Laboral Europea. No se usan InfoJobs, LinkedIn, Indeed ni Tecnoempleo porque sus condiciones no permiten recoger sus anuncios de forma automática. Las webs de empresas se leen por la lista de ofertas que ellas mismas publican, y solo si su web lo permite. De las hechas con Viterbit se lee únicamente el índice, así que sus ofertas salen con título, sitio y enlace, sin resumen. Los nombres de los municipios vienen de [Wikidata](https://www.wikidata.org).

## Cómo sabe que una oferta sigue abierta

Cada mañana se piden otra vez todas las listas: lo que ya no está, desaparece. Además:

- Castilla y León tarda en borrar algunas, así que se abre cada enlace y se quitan las que dan error.
- EURES dice hasta cuándo hay plazo, pero solo dentro de cada oferta. Se mira una por una, se guarda la fecha y se quitan las vencidas, que EURES sigue enseñando.
- En las demás, si el anuncio dice hasta cuándo te puedes apuntar, se quita al pasar esa fecha.
- Solo se guardan las publicadas o renovadas en los últimos 60 días.

Una oferta también puede cerrarse antes de su fecha, y de eso no siempre se enteran las listas.

Con las webs hechas con Viterbit no es seguro del todo. Su índice puede nombrar ofertas que ya no admiten inscripciones, y sus páginas no se dejan leer por programas, así que Encajo no puede comprobarlo. El 29 de diciembre de 2026, en cuatro de esas webs, 9 de 465 ya no salían en su portada. Por eso esas tarjetas piden mirar si la oferta sigue abierta, y su fecha es la del último cambio, no la de publicación.

## Recibir tus avisos

Necesitas tu propia copia, porque los avisos usan tu bot y tu correo.

1. Haz un *fork* de este repositorio y activa las acciones en la pestaña **Actions**.
2. En la página, elige lo que buscas y pulsa **Copiar mi perfil**, dentro de «Recibir avisos cada mañana».
3. En tu copia, ve a **Settings → Secrets and variables → Actions** y crea estos secretos:

| Secreto | Qué poner |
| --- | --- |
| `PERFIL` | Lo que has copiado |
| `TELEGRAM_TOKEN` | La clave que te da [@BotFather](https://t.me/BotFather) al crear un bot |
| `TELEGRAM_CHAT` | Tu número de chat. Escribe algo a tu bot y abre `https://api.telegram.org/bot<TOKEN>/getUpdates`: es el `id` de `chat` |
| `CORREO_USUARIO` | Tu dirección de correo |
| `CORREO_CLAVE` | En Gmail, una [contraseña de aplicación](https://support.google.com/accounts/answer/185833), no la tuya de siempre |

Puedes poner solo Telegram, solo el correo o los dos. Si tu correo no es de Gmail, añade `CORREO_SERVIDOR` y `CORREO_PUERTO`. Para recibirlo en otra dirección, `CORREO_PARA`.

4. En **Actions → diario → Run workflow**, marca «Mandarme ahora un aviso de prueba». Desde entonces funciona solo cada mañana.

Los secretos no se ven en la web ni en los registros. Lo que ya has visto se guarda como una huella de todos los anuncios, sin decir cuáles te interesan.

## Verlo en tu ordenador

Descarga el proyecto y, con [Node](https://nodejs.org) 20 o posterior, abre una terminal en su carpeta:

```
node codigo/abre.mjs
```

## Cómo está hecho

| Carpeta | Contenido |
| --- | --- |
| `n8n/encajo.json` | El flujo, listo para importar en n8n |
| `web/` | La página y la lectura de anuncios, que comparten la web y los avisos |
| `codigo/` | Unión de fuentes, avisos y montaje del flujo |
| `pruebas/` | Pruebas, con un Telegram y un correo de mentira |
| `docs/` | Capturas del 29 de diciembre de 2026 |

El código de `web/` y `codigo/` se mete en el flujo con `node codigo/montar.mjs`. Los datos de cada día van en la rama `datos`, que solo guarda el último.

## Lo que conviene saber

- La lectura se hace con reglas, no con inteligencia artificial, y **puede fallar**. Comprueba siempre el anuncio original.
- Muchos anuncios no dicen qué piden o cuánto pagan. En ese caso se dice, no se supone.
- Los sueldos anuales se reparten en 12 meses.
- No se guardan los anuncios enteros. Las frases con teléfonos, correos o nombres de personas se dejan fuera del resumen.
- Si una fuente no responde, ese día se mantienen sus ofertas anteriores.
- GitHub puede empezar la ejecución diaria con retraso.
