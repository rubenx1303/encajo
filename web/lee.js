import { trabajos, RAMA_DE } from "./ramas.js";
import { HABILIDADES } from "./habilidades.js";
// Lee un texto (un anuncio o un currículum): qué trabajo es, qué piden, cuánta experiencia y qué sueldo.
export const llano = s => (s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/·/g, "").replace(/\s+/g, " ").trim();
export const sinBarra = t => llano(t).replace(/(\p{L}{3,})[\/@(]\(?-?\p{L}{1,5}\)?(?=[^\p{L}]|$)/gu, "$1");
export const PIDE = Object.entries({
  "Carné B": /(carn(e|et)s?|permisos?|permis)( \S+){0,3} (conducir|conduccion|conduir|de coche|b\b|b1\b|\(b\))|vehiculo propio|coche propio|cotxe propi|vehicle propi/, "Coche propio": /vehiculo (propio|disponible)|vehiculo para (llegar|desplazarse|acceder|ir )|(disponer de|disponibilidad de|tener|requiere) (vehiculo|coche)(?!( \S+){0,2} empresa)|coche propio|cotxe propi|vehicle propi/, "Carné de camión": /(carn(e|et)|permiso|permis)( \S+){0,3} (c|c1|c\+e|c1\+e|ce|\(c\)|c ?\+ ?cap)(?=[\s,.;+)]|$)|\bcap\b (de mercanc|en vigor|vigent)|tarjeta de tacografo|\+ ?cap\b/, "Carné ADR": /\badr\b/, "Carné de carretilla": /(carn(e|et)|curso|certificado|permiso|titulo)( \S+){0,4} (carretill|toro\b)/,
  "Inglés": /\bingles\b|\bangles\b|\benglish\b/, "Francés": /\bfrances\b|\bfrench\b/, "Alemán": /\baleman\b|\balemany\b|\bgerman\b/, "Catalán": /\bcatalan\b|\bcatala\b/, "Euskera": /euskera/, "Gallego": /\bgallego\b|\bgalego\b/,
  "ESO": /\beso\b|graduado escolar|(?<!(profesor|docen|clases|imparti|maestr)[^.;]{0,40})educacion secundaria obligatoria|graduado en (eso|educacion secundaria)/, "Bachillerato": /bachiller|batxiller/, "FP": /\bfp ?(2|ii|i)?\b|formacion profesional|ciclo formativo|ciclo (medio|superior)|tecnico (de grado )?medio o superior|\bgm o gs\b|(titulacion|titulo|titulad\S+)( \S+){0,3} auxiliar|cicle formatiu|grado (medio|superior)|grau (mitja|superior)|\bcfg[ms]\b|tecnic\S* (superior|(en )?cuidados|auxiliar)/, "Carrera universitaria": /licenciad|diplomad|grado en |grau en |(titulacion|formacion|estudios) universitari[ao]s?|grado universitario|titulo universitario|bachelor|degree in/, "Título sociosanitario": /sociosanitari|atencion a personas dependientes|atencio sociosanitaria/, "Manipulador de alimentos": /manipulador( \S+)? (de )?aliment|manipulacion de alimentos/, "Curso de riesgos laborales": /\bprl\b|riesgos laborales|\btpc\b|tarjeta profesional|20 ?h(oras)?\.?( \S+){0,5} (prl|riesgos|metal|albanileria|construccion|prevencion)/, "Certificado de discapacidad": /(discapaci[dt]a[dt]|minusvalia)\S*( \S+){0,8} 33|33 ?%( \S+){0,6} (discapaci|minusvalia)|certificat (de|amb) discapacitat|certificado (de )?(discapacidad|minusvalia)/,
  "Ofimática": /ofimatic|\bword\b|microsoft office|paquete office|\bexcel\b(?! (at|in|as)\b)/ });
// Manda lo último que se dijo en la frase: «se valora» o «imprescindible». También vale detrás: «carnet B valorable.»
function soloValora(x, a, b) {
  // Apartados con guiones: «Valorables: - carné B - inglés».
  const z = x.slice(Math.max(0, a - 500), a), ult = r => Math.max(-1, ...[...z.matchAll(r)].map(m => m.index));
  const ap = ult(/\b(se valora\S*|es valora\S*|va[lr]orables?|valoramos|deseables?|meritos?|merits?) ?:? ?[-•*]/g); if (ap >= 0 && ap > ult(/\b(requisit\S*|imprescindible?s?|necesari\S*|se (ofrece|requiere|pide)|ofrecemos|oferim|funciones|funcions|tareas|tasques|condiciones|condicions|competenc\S*|permis\S* de condu\S*) ?[:-]/g)) return true;
  const f = x.slice(Math.max(0, a - 220), b).split(/[.;*](?!\d)/).pop(), v = Math.max(...[...f.matchAll(/\bvalora|\bva[lr]orable|deseable|preferib|desitj|nice to have|a plus/g)].map(m => m.index), -1), e = Math.max(...[...f.matchAll(/requisitos?(?! (a valorar|valorable|deseable))|imprescindible|obligatori|se requiere|se ofrece/g)].map(m => m.index), -1); return v > e || /^[\s,:(-]*(b\b)?[\s,:(-]*(valorable|deseable)\s*([.;)]|$)/.test(x.slice(b, b + 30)); }
// Lo que se exige y, aparte, lo que solo «se valora».
// «Bachillerato o FP» es un solo requisito, vale con uno de los dos: se guarda «Bachillerato | FP».
const ESTUDIOS = ["ESO", "Bachillerato", "FP", "Carrera universitaria"];
function juntaEstudios(x, si, L) { const T = [...ESTUDIOS, ...L.map(([n]) => n).filter(n => /^(Título|TAFAD|INEF|ADE)/.test(n))], h = L.filter(([n]) => T.includes(n) && si.includes(n)).flatMap(([n, r]) => [...x.matchAll(new RegExp(r.source, "g"))].map(m => [m.index, m.index + m[0].length, n])).sort((a, b) => a[0] - b[0]); let run = [], o = false; const sale = []; const cierra = k => { const g = new Set(run); if (!o && k && / (o|u) /.test(x.slice(h[k - 1][1], h[k - 1][1] + 45).split(/[.;*]/)[0])) o = true; if (o && g.size > 1) sale.push(T.filter(n => g.has(n))); run = []; o = false; };
  h.forEach(([i, fin, n], k) => { if (k) { const hueco = i < h[k - 1][1] ? x.slice(h[k - 1][1], fin) : x.slice(h[k - 1][1], i); if (/[.;*]/.test(hueco) || hueco.length > 45 || !(/( o | u | or |\/)/.test(hueco) || /^[^,]{0,30},/.test(hueco) || /^[\s()]*$/.test(hueco) || i < h[k - 1][1])) cierra(k); else if (/( o | u | or |\/)|, (titol|titulo|fp|cfg|llicenciatura|diplomatura)\b/.test(hueco)) o = true; } run.push(n); }); cierra(h.length);
  if (!sale.length) return si; let g = sale[0]; const de = g.filter(n => !ESTUDIOS.includes(n)); si = si.filter(n => !g.includes(n)); if (de.length) g = de; return [...si.filter(n => !g.includes(n)), g.join(" | ")]; }
export function pide(t, ramas = []) { const x = llano(t), si = [], plus = [], L = [...new Map([...PIDE, ...ramas.flatMap(r => Object.entries(HABILIDADES[r]?.titulos || {}))])]; for (const [n, r] of L) { const v = [...x.matchAll(new RegExp(r.source, "g"))]; if (n === "Curso de riesgos laborales") for (let k = v.length; k--;) if (/(imparti\S*|organiza\S*|gestion\S*)( \S+){0,4} $/.test(x.slice(Math.max(0, v[k].index - 60), v[k].index))) v.splice(k, 1); if (!v.length) continue; (v.every(m => soloValora(x, m.index, m.index + m[0].length)) ? plus : si).push(n); } // «Pertenecer a uno de estos colectivos» no es pedir el certificado de discapacidad.
  let q = /(uno|alguno|algun) de (los|estos|estos)( siguientes)? colectivos|colectivos (de atencion prioritaria|vulnerables)/.test(x) ? si.filter(n => n !== "Certificado de discapacidad") : si; const hay = n => q.includes(n), quita = (...n) => { q = q.filter(x => !n.includes(x)); };
  // En residencias y domicilio los dos títulos son equivalentes: sirve cualquiera.
  if (ramas.includes("Cuidados y ayuda a domicilio") && hay("Título sociosanitario") && hay("Título de auxiliar de enfermería")) { quita("Título sociosanitario", "Título de auxiliar de enfermería"); q.push("Título sociosanitario | Título de auxiliar de enfermería"); }
  // En un puesto de docente, los ciclos que se nombran son los que se enseñan.
  if (/\bdocente\b|imparti\S* (clases|formacion|en )|imparticio/.test(x)) quita("FP", "Título sociosanitario", "Título de auxiliar de enfermería", "Título sociosanitario | Título de auxiliar de enfermería");
  q = juntaEstudios(x, q, L);
  // Si nombran varios títulos, vale cualquiera de ellos: nadie pide dos carreras.
  const T = n => /^(Título|TAFAD|INEF|ADE|Relaciones laborales)/.test(n) && n !== "Título de socorrista", v = [...new Set(q.filter(n => n.split(" | ").some(T)).flatMap(n => n.split(" | ")))];
  if (v.length) { q = q.filter(n => !n.split(" | ").some(T)); const soloCarrera = v.every(n => /^(ADE|INEF)/.test(n)); if (soloCarrera && hay("FP")) v.unshift("FP"); quita("FP", "Carrera universitaria", "FP | Carrera universitaria"); q.push(v.join(" | ")); }
  if (ramas.includes("Transporte y reparto")) quita("Carné de camión"); if (q.some(n => /^Carné (C|D|de camión)/.test(n))) quita("Carné B"); if (hay("Carné C+E (tráiler)")) quita("Carné C");
  return [q, plus.filter(n => !q.some(y => y.split(" | ").includes(n)))]; }
// Lo que se sabe hacer: solo con las palabras de su rama.
export const sabe = (t, ramas) => { const x = llano(t).replace(/conveni\S* (colectiv|collectiu)[^.;]{0,500}/g, " "); // el convenio no dice qué se hace
  return [...new Set(ramas.flatMap(r => Object.entries(HABILIDADES[r]?.sabe || {}).filter(([, e]) => e.test(x)).map(([n]) => n)))]; };
export const ramasDe = o => [...new Set(o.map(n => RAMA_DE[n]))];
export const oficios = t => trabajos(sinBarra(t));
const NUM = { un: 1, uno: 1, una: 1, dos: 2, tres: 3, cuatro: 4, cinco: 5 };
export function anos(t) { const x = llano(t).replace(/\b(un|uno|una|dos|tres|cuatro|cinco)(?= (anos?|anys?|mes(es)?)\b)/g, w => NUM[w]);
  for (const m of x.matchAll(/(\d{1,2}) ?(?:\+|o mas)? ?(anos?|anys?|years?|mes(?:es|os)?|months?)( \S+){0,4} (?:de )?(experien|exp\b)|experien\S*( \S+){0,6} \(?(\d{1,2}) ?\+? ?(anos?|anys?|years?|mes(?:es|os)?)/g)) {
    const n = +(m[1] ?? m[6]), u = m[2] ?? m[7], v = /^mes|^mon/.test(u) ? n / 12 : n, antes = x.slice(Math.max(0, m.index - 90), m.index);
    // «Somos una empresa con 10 años de experiencia» habla de la empresa, no de quien busca trabajo.
    if (v > 15 || /\b(somos|empresa|compania|consultor\S*|trayectoria|llevamos|nuestr\S+)\b[^.;:]*$/.test(antes) || soloValora(x, m.index, m.index + m[0].length)) continue;
    return Math.round(v * 10) / 10; }
  if (/sin experiencia|no (es necesari\S|se requiere) experiencia|sense experiencia/.test(x)) return 0;
  // Piden experiencia sin decir cuánta: 0,1.
  for (const m of x.matchAll(/(requiere|requisit\S*|imprescindible|necesari\S|aportar|perfil)[^.;*]{0,60}\bexperiencia (previa|en|con|como|laboral)\b|\bexperiencia (previa|demostrable|acreditada|minima)/g)) if (!soloValora(x, m.index, m.index + m[0].length) && !/(?:no|sin)( \S+){0,3} $/.test(x.slice(0, m.index).slice(-25))) return .1;
  return null; }
const cifra = s => +s.replace(/[.,](?=\d{3}(\D|$))/g, "").replace(/[.,]\d{1,2}$/, "");
export function alMes(n) { return n >= 9000 && n <= 150000 ? Math.round(n / 12) : n >= 500 && n <= 7000 ? Math.round(n) : null; }
export function sueldo(t) { const x = llano(t).replace(/(\d) (\d{3})(?=\D)/g, "$1$2"); const m = x.match(/(\d[\d.,]{2,8}) ?(?:€|euros?)? ?(?:-|–|a|y|i|hasta|\/) ?(\d[\d.,]{2,8}) ?(?:€|euro)/); if (m) { const a = alMes(cifra(m[1])), b = alMes(cifra(m[2])); if (a && b && b >= a) return [a, b]; } for (const k of x.matchAll(/(\d[\d.,]{2,8}) ?(?:€|euro)/g)) { const a = alMes(cifra(k[1])); if (a) return [a, a]; } const z = x.match(/(salario|sueldo|retribucion)[^.\d]{0,40}(\d\.\d{3}|\d{4,5})(?=[ .,]|$)/), a = z && !/^20[23]\d$/.test(z[2]) && cifra(z[2]) >= 900 && alMes(cifra(z[2])); return a ? [a, a] : null; }
