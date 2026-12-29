// Busca y compara ofertas con un perfil. Lo usan igual la página y los avisos de cada mañana.
import { sinBarra } from "./lee.js";
import { RAMAS, RAMA_DE, trabajos } from "./ramas.js";
export const OTROS = "Otros trabajos", TODA = "Toda España";
export const PERFIL = { rama: "", trabajos: [], palabra: "", donde: "", lado: true, sueldo: 0, sabe: [], tengo: [], anos: 1, remoto: true, media: true, catalan: false, ingles: false };
const LADO = { "A Coruña": "Lugo,Pontevedra", Lugo: "A Coruña,Pontevedra,Ourense,Asturias,León", Ourense: "Lugo,Pontevedra,León,Zamora", Pontevedra: "A Coruña,Lugo,Ourense", Asturias: "Lugo,León,Cantabria", Cantabria: "Asturias,León,Palencia,Burgos,Bizkaia", Bizkaia: "Cantabria,Burgos,Álava,Gipuzkoa", Gipuzkoa: "Bizkaia,Álava,Navarra", "Álava": "Bizkaia,Gipuzkoa,Navarra,La Rioja,Burgos", Navarra: "Gipuzkoa,Álava,La Rioja,Zaragoza,Huesca", "La Rioja": "Álava,Navarra,Zaragoza,Soria,Burgos", Huesca: "Navarra,Zaragoza,Lleida", Zaragoza: "Huesca,Navarra,La Rioja,Soria,Guadalajara,Teruel,Tarragona,Lleida", Teruel: "Zaragoza,Guadalajara,Cuenca,Valencia,Castellón,Tarragona", Madrid: "Segovia,Ávila,Toledo,Guadalajara,Cuenca", "Ávila": "Salamanca,Valladolid,Segovia,Madrid,Toledo,Cáceres", Burgos: "Cantabria,Palencia,Valladolid,Segovia,Soria,La Rioja,Álava,Bizkaia", "León": "Asturias,Cantabria,Palencia,Valladolid,Zamora,Ourense,Lugo", Palencia: "León,Cantabria,Burgos,Valladolid", Salamanca: "Zamora,Valladolid,Ávila,Cáceres", Segovia: "Ávila,Valladolid,Burgos,Soria,Guadalajara,Madrid", Soria: "Burgos,La Rioja,Zaragoza,Guadalajara,Segovia", Valladolid: "León,Palencia,Burgos,Segovia,Ávila,Salamanca,Zamora", Zamora: "Ourense,León,Valladolid,Salamanca", Albacete: "Cuenca,Valencia,Alicante,Murcia,Granada,Jaén,Ciudad Real", "Ciudad Real": "Toledo,Cuenca,Albacete,Jaén,Córdoba,Badajoz", Cuenca: "Madrid,Guadalajara,Teruel,Valencia,Albacete,Ciudad Real,Toledo", Guadalajara: "Madrid,Segovia,Soria,Zaragoza,Teruel,Cuenca", Toledo: "Madrid,Ávila,Cáceres,Badajoz,Ciudad Real,Cuenca", Badajoz: "Cáceres,Toledo,Ciudad Real,Córdoba,Sevilla,Huelva", "Cáceres": "Salamanca,Ávila,Toledo,Badajoz", Barcelona: "Girona,Lleida,Tarragona", Girona: "Barcelona,Lleida", Lleida: "Huesca,Zaragoza,Tarragona,Barcelona,Girona", Tarragona: "Castellón,Teruel,Zaragoza,Lleida,Barcelona", Alicante: "Valencia,Albacete,Murcia", "Castellón": "Tarragona,Teruel,Valencia", Valencia: "Castellón,Teruel,Cuenca,Albacete,Alicante", "Almería": "Granada,Murcia", "Cádiz": "Huelva,Sevilla,Málaga", "Córdoba": "Badajoz,Ciudad Real,Jaén,Granada,Málaga,Sevilla", Granada: "Almería,Murcia,Albacete,Jaén,Córdoba,Málaga", Huelva: "Badajoz,Sevilla,Cádiz", "Jaén": "Ciudad Real,Albacete,Granada,Córdoba", "Málaga": "Cádiz,Sevilla,Córdoba,Granada", Sevilla: "Huelva,Badajoz,Córdoba,Málaga,Cádiz", Murcia: "Alicante,Albacete,Granada,Almería" };
export const alLado = p => (LADO[p] || "").split(",").filter(Boolean);

// Quien tiene lo de la derecha tiene también lo de la izquierda.
const SUBE = { ESO: ["Bachillerato", "FP", "Carrera universitaria"], Bachillerato: ["Carrera universitaria"], "Carné B": ["Carné C", "Carné C+E (tráiler)", "Carné D (autobús)", "Carné de camión"], "Carné C": ["Carné C+E (tráiler)"], "Carné de camión": ["Carné C", "Carné C+E (tráiler)"], "CAP": [] };
// «Bachillerato | FP» vale con uno de los dos.
export const tiene = (r, p) => r.split(" | ").some(x => p.tengo.includes(x) || (SUBE[x] || []).some(y => p.tengo.includes(y)));
export const faltan = (o, p) => [...o.si.filter(r => !tiene(r, p)), ...((o.a ?? 0) > p.anos ? ["experiencia"] : [])];
export const claro = o => o.si.length > 0 || o.a != null; // el anuncio dice algo de lo que pide
export const encaja = (o, p) => claro(o) && !faltan(o, p).length;
export const ramas = o => o.o.length ? [...new Set(o.o.map(n => RAMA_DE[n]))] : [OTROS];

// Lo que se escribe a mano: el nombre de una rama, de un trabajo o cualquier palabra.
export function entiende(texto) {
  const t = texto.trim(), x = sinBarra(t); if (!t) return { rama: "", trabajos: [], palabra: "" };
  const rama = [...Object.keys(RAMAS), OTROS].find(r => sinBarra(r) === x); if (rama) return { rama, trabajos: [], palabra: "" };
  const n = Object.keys(RAMA_DE).find(n => sinBarra(n) === x), l = n ? [n] : trabajos(x);
  // «profesor de música»: además del trabajo, cuentan las palabras que lo concretan.
  const sobra = n ? "" : t; return l.length ? { rama: RAMA_DE[l[0]], trabajos: l.filter(y => RAMA_DE[y] === RAMA_DE[l[0]]), palabra: x.split(" ").length > 1 ? sobra : "" } : { rama: "", trabajos: [], palabra: t }; }
const raices = t => sinBarra(t).split(/[^\p{L}\d+#]+/u).filter(w => w.length > 2 && !/^(para|con|los|las|del)$/.test(w)).map(w => w.length > 5 ? w.slice(0, Math.max(4, w.length - 2)) : w);
const cuantas = (o, W) => { o.x ??= sinBarra(o.t); return W.filter(w => o.x.includes(w)).length; };

// Por dónde y en qué condiciones, sin mirar aún el trabajo: con esto se cuentan las opciones de cada rama.
export function alcance(O, p) { const lado = p.lado ? alLado(p.donde) : [];
  return O.filter(o => (!p.donde || o.p === p.donde || lado.includes(o.p) || o.p === TODA || o.r && !o.p) && (!o.r || p.remoto) && (o.j !== "Media jornada" || p.media) && (!p.sueldo || o.s && o.s[1] >= p.sueldo) && (o.l !== "ca" || p.catalan) && (o.l !== "en" || p.ingles)); }
export function delTrabajo(O, p) { const W = raices(p.palabra);
  return O.filter(o => p.trabajos.length ? p.trabajos.some(n => o.o.includes(n)) : p.rama ? ramas(o).includes(p.rama) : !W.length || cuantas(o, W) === W.length); }
export function busca(O, p, orden = "encaje") { const W = p.trabajos.length ? raices(p.palabra) : [];
  const L = delTrabajo(alcance(O, p), p).filter(o => !p.sabe.length || p.sabe.some(h => o.h.includes(h)));
  const cerca = o => !p.donde || o.p === p.donde ? 0 : o.p && o.p !== TODA ? 1 : 2, comun = o => p.sabe.filter(h => o.h.includes(h)).length;
  const nivel = o => { const n = faltan(o, p).length; return claro(o) && !n ? 0 : !claro(o) ? 2 : n === 1 ? 1 : 3; };
  const N = new Map(L.map(o => [o, [cerca(o), -cuantas(o, W), nivel(o), -comun(o), o.s ? 0 : 1]]));
  const dif = (a, b) => { const x = N.get(a), y = N.get(b); for (let i = 0; i < x.length; i++) if (x[i] !== y[i]) return x[i] - y[i]; return b.f.localeCompare(a.f); };
  return L.sort((a, b) => orden === "sueldo" ? (b.s?.[1] || 0) - (a.s?.[1] || 0) || dif(a, b) : orden === "fecha" ? b.f.localeCompare(a.f) || dif(a, b) : dif(a, b)); }
export const tiempo = a => a === .1 ? "Algo" : a < 1 ? `${Math.round(a * 12)} meses` : a === 1 ? "1 año" : `${a.toLocaleString("es-ES")} años`;
export const dinero = o => { const n = x => x.toLocaleString("es-ES", { useGrouping: "always" }); return o.s ? (o.s[0] === o.s[1] ? `${n(o.s[0])} €` : `${n(o.s[0])} a ${n(o.s[1])} €`) : ""; };
