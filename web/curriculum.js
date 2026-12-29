import { RAMA_DE } from "./ramas.js";
import { HABILIDADES } from "./habilidades.js";
import { PIDE, llano, oficios, anos } from "./lee.js";
// Lee un currículum. No vale leerlo como un anuncio: aquí cuentan las fechas de cada trabajo, y la provincia es donde vive, no donde trabajó.
const CP = ",Álava,Albacete,Alicante,Almería,Ávila,Badajoz,Baleares,Barcelona,Burgos,Cáceres,Cádiz,Castellón,Ciudad Real,Córdoba,A Coruña,Cuenca,Girona,Granada,Guadalajara,Gipuzkoa,Huelva,Huesca,Jaén,León,Lleida,La Rioja,Lugo,Madrid,Málaga,Murcia,Navarra,Ourense,Asturias,Palencia,Las Palmas,Pontevedra,Salamanca,Santa Cruz de Tenerife,Cantabria,Segovia,Sevilla,Soria,Tarragona,Teruel,Toledo,Valencia,Valladolid,Bizkaia,Zamora,Zaragoza,Ceuta,Melilla".split(",");
const OTROS_NOMBRES = { coruna: "A Coruña", "la coruna": "A Coruña", gerona: "Girona", lerida: "Lleida", orense: "Ourense", vizcaya: "Bizkaia", bilbao: "Bizkaia", guipuzcoa: "Gipuzkoa", "san sebastian": "Gipuzkoa", donostia: "Gipuzkoa", vitoria: "Álava", "vitoria-gasteiz": "Álava", araba: "Álava", pamplona: "Navarra", logrono: "La Rioja", oviedo: "Asturias", gijon: "Asturias", aviles: "Asturias", santander: "Cantabria", vigo: "Pontevedra", mallorca: "Baleares", "islas baleares": "Baleares", "illes balears": "Baleares", "palma de mallorca": "Baleares", ibiza: "Baleares", menorca: "Baleares", "gran canaria": "Las Palmas", "las palmas de gran canaria": "Las Palmas", tenerife: "Santa Cruz de Tenerife", castello: "Castellón", alacant: "Alicante", "comunidad de madrid": "Madrid", "region de murcia": "Murcia", "principado de asturias": "Asturias", cartagena: "Murcia", elche: "Alicante", "jerez de la frontera": "Cádiz", getafe: "Madrid", mostoles: "Madrid", leganes: "Madrid", alcorcon: "Madrid", fuenlabrada: "Madrid", "alcala de henares": "Madrid", badalona: "Barcelona", sabadell: "Barcelona", terrassa: "Barcelona", hospitalet: "Barcelona" };
export function vive(lineas, provincias) {
  const P = Object.fromEntries([...provincias.map(x => [llano(x), x]), ...Object.entries(OTROS_NOMBRES).filter(([, x]) => provincias.includes(x))]);
  const arriba = lineas.slice(0, 15), senas = lineas.filter(l => /^(domicilio|direccion|residencia|localidad|provincia|ciudad|ubicacion|address|location)\b/.test(llano(l)));
  for (const l of [...senas, ...arriba]) { const m = llano(l).match(/(?<![\d+/.-])\b(\d{2})\d{3}\b(?![\d/.-])/), x = m && CP[+m[1]]; if (x && provincias.includes(x)) return x; }
  // El nombre tiene que ir solo: «Toledo» en «Ana Toledo Ruiz» es un apellido.
  for (const l of [...senas, ...arriba]) for (const trozo of llano(l).replace(/^(domicilio|direccion|residencia|localidad|provincia|ciudad|ubicacion|address|location)( actual)?\s*:?/, "").split(/[,|•·;:()/]|\s[-–—]\s|\s{2,}/)) { const x = trozo.replace(/^\s*(vivo|resido|residente) en /, "").replace(/\(?espana\)?/, "").trim().replace(/\.$/, ""); if (P[x]) return P[x]; }
  return ""; }

const APARTADO = [
  ["trabajo", /^(mi |mis )?(experiencias?|trayectoria|historial|vida)( ?(laboral|profesional|previa|relevante|y))*$|^(work |professional |employment )?(experience|history)$|^(experiencia|trajectoria) (laboral|professional)$/],
  ["proyecto", /^(mi |mis )?(proyectos?|portfolio|portafolio|publicaciones)( ?(propios|destacados|personales|web|de datos|publicad\S*|y|portfolio))*$/],
  ["otro", /^(mi |mis )?(formacio\S*|estudios|educacio\S*|education|titulaciones|datos|idiomas?|idiomes|languages?|habilidades|aptitudes|competencias?|competencies|skills|cursos|certificados|certificaciones|informatica|conocimientos|otros|intereses|aficiones|hobbies|referencias|perfil|resumen|sobre mi|contacto|voluntariado|objetivo|extracto|carnets?|permisos?)( ?(propios|destacados|web|publicad\S*|academic\S*|complementari\S*|reglad\S*|personal\S*|de interes|de contacto|profesional\S*|tecnic\S*|digitales|clave|informatic\S*|y|e|de|conducir|adicional\S*|idiomas|cursos|certificaciones|habilidades|competencias|conocimientos|titulos|datos|interes))*$/]];
export function apartados(lineas) { const A = { inicio: [], trabajo: [], proyecto: [], otro: [] }; let en = "inicio"; for (const l of lineas) { const x = llano(l).replace(/[:.\-_=•|*]+/g, " ").replace(/\s+/g, " ").trim(), may = l === l.toUpperCase() && /\p{L}{4}/u.test(l), h = x.length < 50 && (APARTADO.find(([, r]) => r.test(x)) || may && (/^experiencia/.test(x) ? ["trabajo"] : /^proyectos/.test(x) ? ["proyecto"] : /^(formacion|competencias|habilidades|estudios|idiomas|conocimientos|cursos)\b/.test(x) ? ["otro"] : null)); // en mayúsculas: «EXPERIENCIA Y WEBS PUBLICADAS»
    if (h) en = h[0]; else A[en].push(l); } return A; }

const MES = "ene|feb|mar|abr|may|jun|jul|ago|sep|oct|nov|dic".split("|"), EN = { jan: 0, apr: 3, aug: 7, dec: 11, gen: 0, set: 8, des: 11 }, NOMBRE = "(?:ene|feb|mar|abr|may|jun|jul|ago|sep|set|oct|nov|dic|jan|apr|aug|dec|gen|des)[a-z]*";
const FECHA = `(?:(?:\\d{1,2}[/.-])?(\\d{1,2})[/.-]|(?:\\d{1,2} (?:de )?)?(${NOMBRE})\\.?,?(?: del?)? ?[/-]?)?((?:19|20)\\d{2})`, RANGO = new RegExp(`\\b${FECHA} ?(?:-|–|—|\\ba\\b|\\bal\\b|\\bhasta\\b|\\bto\\b) ?(?:(?:el|la|hasta) )?(?:${FECHA}|(actual\\S*|presente|hoy|present|current|now|fecha|hoy en dia|en curso))`, "g");
const mes = (n, t) => n && +n >= 1 && +n <= 12 ? +n - 1 : t ? EN[t.slice(0, 3)] ?? MES.indexOf(t.slice(0, 3)) : null;
// Suma lo trabajado según las fechas, sin contar dos veces lo que se solapa. En años, o null si no hay fechas.
export function trabajado(lineas, hoy = new Date()) { const fin = hoy.getFullYear() * 12 + hoy.getMonth() + 1, T = [];
  for (const m of llano(lineas.join(" ")).matchAll(RANGO)) { const a = mes(m[1], m[2]), b = mes(m[4], m[5]), i = +m[3] * 12 + (a ?? 0); let f = m[7] ? fin : +m[6] * 12 + (b == null ? 0 : b + 1); if (!m[7] && b == null && m[6] === m[3]) f = i + 6; f = Math.min(f, fin); if (f > i && f - i < 600) T.push([i, f]); }
  if (!T.length) return null; T.sort((x, y) => x[0] - y[0]); let n = 0, hasta = -1; for (const [i, f] of T) { n += Math.max(0, f - Math.max(i, hasta)); hasta = Math.max(hasta, f); } return Math.max(.1, Math.round(n / 1.2) / 10); }

const ESTUDIO = /^(ESO|Bachillerato|FP|Carrera|Título|TAFAD|INEF|ADE|Máster|Relaciones laborales)/, IDIOMA = ["Inglés", "Francés", "Alemán", "Catalán", "Euskera", "Gallego"];
const A_MEDIAS = /\b(en curso|cursando|sin (terminar|acabar|finalizar)|incomplet|inacabad|no finalizad|estudiando)/;
function consta(n, r, L) { return L.some((l, i) => [l, `${l} ${L[i + 1] || ""}`].some(x => [...x.matchAll(new RegExp(r.source, "g"))].some(m => {
  const antes = x.slice(0, m.index).split(/[,;.]/).pop(), detras = x.slice(m.index + m[0].length, m.index + m[0].length + 45);
  if (/\b(sin|no (tengo|dispongo|poseo)|sacando(me)?|en tramite|proximamente)\b/.test(antes)) return false;
  if (ESTUDIO.test(n) && A_MEDIAS.test(x)) return false;
  // «Inglés básico» no llega a lo que piden los anuncios.
  if (IDIOMA.includes(n) && (/^[^,;|•]{0,25}\b(a1|a2|basic[oa]?|bajo|nociones|elemental|beginner)\b/.test(detras) || /\b(basic[oa]?|nociones)( de)? $/.test(antes))) return false;
  return true; }))); }

export function leeCurriculum(texto, provincias = [], hoy = new Date()) {
  const lineas = texto.replace(/\r/g, "").replace(/ [·•∙|] ?|[•∙]/g, " | ").split("\n").map(l => /^(\p{L} +){3,}\p{L}$/u.test(l.trim()) ? l.replace(/ /g, "") : l.trim().replace(/\s+/g, " ")).filter(Boolean), A = apartados(lineas), L = lineas.map(llano);
  // El puesto suele ir solo, en un trozo corto y sin punto; en lo demás se cuentan tareas. Los estudios solo deciden si no hay nada más.
  const puntos = {}, suma = (l, n) => { const tarea = /^\s*[-*▪|]|[.;]$/.test(l), F = l.split(/[.;,|]+/).filter(f => f.trim()); F.forEach((f, i) => { for (const o of oficios(f)) puntos[o] = (puntos[o] || 0) + (!tarea && f.trim().length <= 60 && (i < 2 || l.length <= 70) ? 4 : 1) * n; }); };
  A.inicio.slice(0, 6).forEach(l => suma(l, 2)); A.inicio.slice(6).forEach(l => suma(l, 1)); A.trabajo.forEach(l => suma(l, 1)); if (!Object.keys(puntos).length) A.otro.forEach(l => suma(l, 1));
  const orden = Object.keys(puntos).sort((a, b) => puntos[b] - puntos[a]), rama = orden.length ? RAMA_DE[orden[0]] : "", trabajos = orden.filter(o => RAMA_DE[o] === rama && puntos[o] >= 4 && puntos[o] >= puntos[orden[0]] / 3).slice(0, 3); if (!trabajos.length && orden.length) trabajos.push(orden[0]);
  const ramas = new Set(orden.map(o => RAMA_DE[o])), titulo = A.trabajo.length ? [...A.inicio, ...A.otro].map(llano).filter(l => /titul|grado|graduad|tecnic|licenciad|diplomad|ciclo|\bfp\b|master|curso|carn[e]|permiso|certificad|tarjeta/.test(l)) : [], tengo = new Set();
  // Los estudios no se buscan entre los trabajos: «portal de empleo de Formación Profesional» no es un título.
  const fuera = [...A.inicio, ...A.otro].map(llano), donde = n => ESTUDIO.test(n) ? fuera : L; for (const [n, r] of PIDE) if (consta(n, r, donde(n))) tengo.add(n);
  for (const [r, h] of Object.entries(HABILIDADES)) for (const [n, e] of Object.entries(h.titulos || {})) if (!tengo.has(n) && consta(n, e, ramas.has(r) ? donde(n) : titulo)) tengo.add(n);
  const dice = anos(texto), suman = A.trabajo.length ? trabajado(A.trabajo, hoy) : null, n = dice === 0 && suman == null ? 0 : Math.max(dice > .1 ? dice : 0, suman || 0) || null;
  // «mipagina.net» no es saber .NET.
  const x = L.join(" ").replace(/\S+@\S+|https?:\S+|(?<![\w.])(?!asp\.net)[\w-]+(\.[\w-]+)*\.(com|net|es|org|io|dev|app|cat|eu)\b(\/\S*)?/g, " "), sabe = Object.entries(HABILIDADES[rama]?.sabe || {}).filter(([, e]) => e.test(x)).map(([n]) => n);
  return { rama, trabajos, sabe, estudia: fuera.some(l => A_MEDIAS.test(l) && /grado|titul|\bcfg[ms]\b|\bfp\b|ciclo|master|carrera|ingenieri|universi|bachiller/.test(l)), tengo: [...tengo], donde: vive(lineas, provincias), anos: n }; }
