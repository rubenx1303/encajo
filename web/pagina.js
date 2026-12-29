import { RAMAS, RAMA_DE } from "./ramas.js";
import { HABILIDADES } from "./habilidades.js";
import { PIDE, llano } from "./lee.js";
import { leeCurriculum } from "./curriculum.js";
import { PERFIL, OTROS, alLado, tiene, exige, deTitulo, claro, encaja, ramas, TODA, otrosSitios, entiende, alcance, delTrabajo, busca, tiempo, dinero } from "./encaja.js";
import { SIN_SECTOR } from "./sectores.js";
const $ = s => document.querySelector(s), el = (t, p = {}, ...h) => { const e = Object.assign(document.createElement(t), p); e.append(...h.flat().filter(x => x != null && x !== "")); return e; };
const num = n => n.toLocaleString("es-ES", { useGrouping: "always" }), MES = "ene feb mar abr may jun jul ago sep oct nov dic".split(" "), HOY = new Date().toLocaleDateString("sv"), dia = f => `${+f.slice(8)} ${MES[f.slice(5, 7) - 1]}${f.slice(0, 4) === HOY.slice(0, 4) ? "" : " " + f.slice(0, 4)}`;
const EJEMPLO = { rama: "Hostelería y turismo", donde: "Salamanca" };
// Trabajo y prácticas guardan cada uno su búsqueda. Lo que tienes y tu experiencia son los mismos en los dos.
const PRACTICAS = { ...PERFIL, practicas: true, catalan: true, ingles: true };
let O = [], p = { ...PERFIL, ...EJEMPLO }, q = PRACTICAS, ver = 12, todo = {};
try { const g = JSON.parse(localStorage.getItem("encajo")), h = JSON.parse(localStorage.getItem("encajo-practicas")); if (g) p = { ...PERFIL, ...g }; if (h) q = { ...PRACTICAS, ...h }; } catch {}
if (location.hash === "#practicas") [p, q] = [{ ...q, tengo: p.tengo, anos: p.anos, cv: p.cv }, p];
const guarda = () => { try { localStorage.setItem(p.practicas ? "encajo-practicas" : "encajo", JSON.stringify(p)); } catch {} };
function modo(practicas) { if (p.practicas === practicas) return; [p, q] = [{ ...q, tengo: p.tengo, anos: p.anos, cv: p.cv }, p]; todo = {}; history.replaceState(null, "", practicas ? "#practicas" : location.pathname); rellena(); nuevo(); }
const cambia = (l, x) => l.includes(x) ? l.filter(y => y !== x) : [...l, x], junta = (L, f) => { const c = {}; for (const o of L) for (const x of f(o)) c[x] = (c[x] || 0) + 1; return c; };
const boton = (texto, n, puesto, al, clase = "op") => el("button", { type: "button", className: clase, ariaPressed: String(puesto), onclick: al }, texto, n == null ? "" : el("span", { textContent: num(n) }));
const TODO_LO_QUE_PIDEN = [...new Set([...PIDE.map(x => x[0]), ...Object.values(HABILIDADES).flatMap(h => Object.keys(h.titulos || {}))])].sort((a, b) => a.localeCompare(b, "es"));
const nombre = r => r.split(" | ").map((x, i) => i ? x.replace(/^Título/, "título") : x).join(" o ");
// Lo que sabes según el currículum vuelve a marcarse al entrar en su rama.
const delCv = r => (Array.isArray(p.cv) ? p.cv : []).filter(n => HABILIDADES[r]?.sabe?.[n]);
function ponRama(r) { p.rama = p.rama === r ? "" : r; p.trabajos = []; p.sabe = delCv(p.rama); p.solo = !p.sabe.length; p.palabra = ""; todo = {}; $("#de").value = ""; nuevo(); }
const chip = r => el("button", { type: "button", className: "chip", textContent: nombre(r), ariaPressed: String(tiene(r, p)), title: tiene(r, p) ? "Lo tienes. Toca para quitarlo" : "Toca si lo tienes", onclick: () => { const era = tiene(r, p), sin = L => L.filter(x => !r.split(" | ").includes(x)); if (era) { p.sabe = sin(p.sabe); if (Array.isArray(p.cv)) p.cv = sin(p.cv); } p.tengo = era ? p.tengo.filter(x => !tiene(r, { tengo: [x], sabe: [] })) : [...p.tengo, r.split(" | ")[0]]; pinta(); } });

// Las opciones salen de los anuncios que hay en la zona elegida, con cuántos tiene cada una.
// Las empresas van agrupadas por sector. El nombre del sector también se puede pulsar, para ver las de todas juntas.
function pintaEmpresas() { $("#cajaEmp").hidden = !p.practicas; if (!p.practicas) return;
  const P = alcance(O, { ...p, empresa: "", sector: "" }), N = P.filter(o => o.e && !/^oficina/i.test(o.e)), c = junta(N, o => [o.e]), s = junta(N, o => [o.k || SIN_SECTOR]), de = {}; for (const o of N) (de[o.k || SIN_SECTOR] ??= new Set()).add(o.e);
  const limpio = { rama: "", trabajos: [], sabe: [], palabra: "" }, elige = x => { p = { ...p, ...limpio, empresa: "", sector: "", ...x }; $("#de").value = ""; nuevo(); if (p.empresa || p.sector) $(".cab").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); };
  const S = Object.keys(de).sort((x, y) => (x === SIN_SECTOR) - (y === SIN_SECTOR) || s[y] - s[x] || x.localeCompare(y, "es"));
  $("#empresas").replaceChildren(...S.map(k => el("div", { className: "sector" }, el("h3", {}, el("button", { type: "button", ariaPressed: String(p.sector === k), onclick: () => elige({ sector: p.sector === k ? "" : k }) }, k)),
    el("div", { className: "fila" }, [...de[k]].sort((x, y) => c[y] - c[x] || x.localeCompare(y, "es")).map(n => boton(n, c[n], p.empresa === n, () => elige({ empresa: p.empresa === n ? "" : n })))))));
  const resto = P.length - N.length; $("#sinNombre").textContent = !N.length ? "Aquí no hay ninguna que diga su nombre. Prueba con toda España." : resto ? `Hay ${num(resto)} ${resto === 1 ? "oferta más que no dice" : "ofertas más que no dicen"} qué empresa es. ${resto === 1 ? "Está" : "Están"} en la lista de abajo.` : ""; }
const TIPO = { 1: "Prácticas o beca", 2: "Contrato formativo, para quien ha acabado los estudios hace poco" };
function pintaTablero(A) {
  const cR = junta(A, ramas), R = [...Object.keys(RAMAS), OTROS]; $("#ramas").replaceChildren(...R.filter(r => cR[r] || r === p.rama).map(r => boton(r, cR[r] || 0, r === p.rama, () => ponRama(r))));
  $("#rama").replaceChildren(el("option", { value: "", textContent: "Todas las ramas" }), ...R.filter(r => cR[r] || r === p.rama).map(r => el("option", { value: r, textContent: `${r} (${num(cR[r] || 0)})` }))); $("#rama").value = p.rama;
  $("#dentro").hidden = !p.rama || p.rama === OTROS; if ($("#dentro").hidden) return;
  const enRama = A.filter(o => ramas(o).includes(p.rama)), cT = junta(enRama, o => o.o), cS = junta(delTrabajo(A, p), o => o.h);
  $("#tt").textContent = `Trabajos de ${p.rama.charAt(0).toLowerCase() + p.rama.slice(1)}`;
  $("#trabajos").replaceChildren(...Object.keys(RAMAS[p.rama]).filter(n => cT[n] || p.trabajos.includes(n)).sort((a, b) => (cT[b] || 0) - (cT[a] || 0)).map(n => boton(n, cT[n] || 0, p.trabajos.includes(n), () => { p.trabajos = cambia(p.trabajos, n); p.palabra = ""; $("#de").value = ""; nuevo(); })));
  const S = Object.keys(HABILIDADES[p.rama].sabe).filter(n => cS[n] || p.sabe.includes(n)).sort((a, b) => p.sabe.includes(b) - p.sabe.includes(a) || (cS[b] || 0) - (cS[a] || 0)), V = todo.sabe ? S : S.slice(0, 12);
  $("#cajaSabe").hidden = !S.length; $("#cajaSolo").hidden = !p.sabe.length; $("#solo2").checked = p.solo !== false; $("#sabe").replaceChildren(...V.map(n => boton(n, cS[n] || 0, p.sabe.includes(n), () => { p.sabe = cambia(p.sabe, n); nuevo(); }, "op sabe")), ...(S.length > 12 ? [el("button", { type: "button", className: "otras", textContent: todo.sabe ? "Ver menos" : `Ver ${S.length - 12} más`, onclick: () => { todo.sabe = !todo.sabe; pinta(); } })] : [])); }

// En medio de una frase va en minúscula, salvo las siglas y los nombres propios.
const PROPIO = /^(Python|Microsoft|PostgreSQL|Java|Scala|Go,|C#|Azure|Google|Spark|Databricks|Snowflake|Airflow|Kafka|Power BI|Docker|Terraform|Linux|Git$|Canva|Figma|Excel|Sage|AutoCAD|SolidWorks|Revit)/;
const baja = s => /^\p{Lu}(\p{Lu}|\d|$)/u.test(s) || PROPIO.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1);
function ficha(o) { const mal = (o.a ?? 0) > p.anos, donde = !o.p ? o.r ? "En remoto" : "El anuncio dice dónde" : (o.c && llano(o.c) !== llano(o.p) ? `${o.c}, ${o.p}` : o.p) + (o.r ? ", en remoto" : ""), si = encaja(o, p), T = deTitulo(o, p), H = [...o.h].sort((a, b) => p.sabe.includes(b) - p.sabe.includes(a)).slice(0, 6);
  return el("article", { className: "oferta" + (si ? " bien" : "") }, el("h4", {}, el("a", { href: o.u, target: "_blank", rel: "noopener", textContent: o.t })), el("p", { className: "sitio", textContent: donde + (o.e ? `. ${o.e}` : "") }), o.k ? el("p", { className: "ramo", textContent: o.k }) : "", o.b ? el("p", { className: "tipo", textContent: TIPO[o.b] }) : "",
    o.s ? el("p", { className: "paga" }, dinero(o), " ", el("span", { textContent: o.n ? "netos al mes" : "al mes" })) : el("p", { className: "paga no", textContent: "No dice el sueldo" }),
    el("div", { className: "piden" }, si ? el("span", { className: "sello", textContent: "Parece que encajas" }) : "", el("span", { className: "t", textContent: claro(o) || T.length ? "Piden:" : o.v ? "Mira en el anuncio qué piden y si sigue abierta." : "Mira en el anuncio qué piden." }), exige(o).map(chip), T.map(x => el("span", { className: "chip fijo", textContent: x })), o.a ? el("span", { className: "chip fijo" + (mal ? "" : " bueno"), textContent: `${tiempo(o.a)} de experiencia` }) : o.a === 0 && !exige(o).length ? el("span", { className: "t", textContent: "nada, ni experiencia" }) : "", o.v && (claro(o) || T.length) ? el("span", { className: "t", textContent: "Mira en el anuncio qué más piden y si sigue abierta." }) : ""),
    o.d ? el("p", { className: "cuenta", textContent: o.d }) : "", H.length && (!o.d || H.some(h => p.sabe.includes(h))) ? el("p", { className: "va" }, "Va de: ", H.flatMap((h, i) => [i ? ", " : "", el(p.sabe.includes(h) ? "b" : "span", { textContent: i ? baja(h) : h })])) : "",
    el("p", { className: "pie", textContent: [o.z ? `Plazo hasta el ${dia(o.z)}` : "", o.j, o.plus.length ? `Valoran ${o.plus.map(r => baja(nombre(r))).join(", ")}` : "", `${o.v ? "Actualizada el" : "Del"} ${dia(o.f)}, en ${o.w}`].filter(Boolean).join(". ") }),
    el("a", { className: "ver", href: o.u, target: "_blank", rel: "noopener", textContent: "Ver la oferta", ariaLabel: `Ver la oferta: ${o.t}` })); }

const nuevo = () => { ver = 12; pinta(); };
function pinta() { guarda();
  const A = alcance(O, p), L = busca(O, p, $("#orden").value), lado = p.lado ? alLado(p.donde) : [], fuera = busca(O, { ...p, catalan: true, ingles: true }).length - L.length, n = L.filter(o => encaja(o, p)).length;
  $("#mTodo").ariaPressed = String(!p.practicas); $("#mPrac").ariaPressed = String(p.practicas); $("#lema").textContent = p.practicas ? "Encuentra prácticas sin leer cien anuncios" : "Encuentra trabajo sin leer cien anuncios";
  pintaEmpresas(); pintaTablero(A); $("#total").textContent = L.length ? `${num(L.length)} ${L.length === 1 ? "oferta" : "ofertas"}` : "No hay ofertas así"; if (L.length && p.practicas) $("#total").textContent += " de prácticas";
  const solo = p.practicas && (p.empresa || p.sector); $("#solo").hidden = !solo; $("#soloQue").textContent = solo ? `Solo de ${solo}` : "";
  const resto = L.length ? 0 : busca(O, { ...p, donde: "", sueldo: 0 }).length;
  $("#guia").replaceChildren(...(L.length ? [p.donde ? `${num(L.filter(o => o.p === p.donde).length)} en ${p.donde}${lado.length ? ` y ${num(L.filter(o => lado.includes(o.p)).length)} al lado` : ""}. ` : "", el("b", { textContent: n ? `Parece que encajas en ${num(n)}. ` : "Aún no encajas en ninguna. " }), p.trabajos.length && p.palabra ? `Primero salen las que llevan «${p.palabra}» en el título.` : "Toca en los anuncios lo que tengas y se ordenan solos."] : [resto ? `Con esto mismo hay ${num(resto)} en toda España. Prueba otra provincia, menos sueldo o quita alguna habilidad.` : "Prueba con otra palabra o elige una rama."]), fuera > 0 ? ` Hay ${num(fuera)} más en catalán, inglés u otro idioma: actívalas en «Ver también».` : "");
  let antes = -1; const orden = $("#orden").value === "encaje", TIT = [`En ${p.donde}`, "En las provincias de al lado", "En remoto o en toda España"];
  $("#lista").replaceChildren(...L.slice(0, ver).flatMap(o => { const c = !p.donde || o.p === p.donde ? 0 : o.p && o.p !== TODA ? 1 : 2, t = p.donde && orden && c !== antes ? [el("h3", { className: "grupo", textContent: TIT[c] })] : []; antes = c; return [...t, ficha(o)]; })); $("#mas").hidden = L.length <= ver;
  const F = otrosSitios(p); $("#fuera").hidden = !F.que; $("#fueraQue").textContent = `Más ofertas de ${F.que}`; $("#sitios").replaceChildren(...F.sitios.map(([n, u]) => el("a", { className: "op", href: u, target: "_blank", rel: "noopener noreferrer", textContent: n })));
  const c = junta(L, o => exige(o).filter(r => !tiene(r, p)).map(r => r.split(" | ")[0])), top = Object.keys(c).filter(r => c[r] >= Math.max(L.length > 20 ? 2 : 1, L.length * .02)).sort((a, b) => c[b] - c[a]).slice(0, Math.max(4, 9 - p.tengo.length));
  $("#ayuda").textContent = p.tengo.length ? "En verde, lo tuyo. Toca para quitar o añadir." : top.length ? "Toca lo que tengas. Es lo que más piden en estas ofertas." : "Elige un trabajo y saldrá lo que más piden."; $("#otra").replaceChildren(el("option", { value: "", textContent: "Añadir otra cosa" }), ...TODO_LO_QUE_PIDEN.filter(x => !p.tengo.includes(x)).map(x => el("option", { value: x, textContent: x }))); $("#tengo").replaceChildren(...[...p.tengo, ...top].map(chip)); }

function rellena() { for (const k of ["donde", "sueldo", "anos"]) $("#" + k).value = p[k]; for (const k of ["lado", "remoto", "media", "catalan", "ingles"]) $("#" + k).checked = p[k]; $("#de").value = p.palabra; }
$("#busca").onsubmit = e => { e.preventDefault(); const t = $("#de").value.trim(); if (t) { const x = entiende(t); if (x.rama !== p.rama) p.sabe = []; Object.assign(p, x); if (!x.palabra) $("#de").value = ""; } else if (p.palabra) p.palabra = ""; nuevo(); };
$("#de").onchange = () => { const t = $("#de").value; if (RAMA_DE[t] || RAMAS[t]) $("#busca").requestSubmit(); }; $("#rama").onchange = () => { p.rama = ""; ponRama($("#rama").value); };
for (const k of ["donde", "sueldo", "anos"]) $("#" + k).onchange = () => { p[k] = k === "donde" ? $("#donde").value : +$("#" + k).value; nuevo(); };
for (const k of ["lado", "remoto", "media", "catalan", "ingles"]) $("#" + k).onchange = () => { p[k] = $("#" + k).checked; nuevo(); };
$("#orden").onchange = nuevo; $("#mas").onclick = () => { ver += 20; pinta(); }; addEventListener("hashchange", () => modo(location.hash === "#practicas")); $("#solo2").onchange = e => { p.solo = e.target.checked; nuevo(); }; $("#soloNo").onclick = () => { p.empresa = p.sector = ""; nuevo(); }; $("#mTodo").onclick = () => modo(false); $("#mPrac").onclick = () => modo(true); $("#borrar").onclick = () => { p = { ...(p.practicas ? PRACTICAS : PERFIL) }; $("#cv").value = $("#leido").textContent = ""; rellena(); nuevo(); scrollTo(0, 0); };
$("#copiar").onclick = async () => { const t = JSON.stringify(p); try { await navigator.clipboard.writeText(t); $("#copiado").textContent = "Copiado. Pégalo en tu copia del proyecto, como dicen las instrucciones."; } catch { $("#copiado").textContent = t; } };
// El currículum se lee aquí mismo, en el navegador.
const di = t => { $("#leido").textContent = t; };
function usa(texto) { const c = leeCurriculum(texto, [...$("#donde").options].map(x => x.value).filter(Boolean)); if (!c.trabajos.length && !c.tengo.length && !c.donde && c.anos == null) return di("No he reconocido nada en ese texto. Rellénalo a mano: elige un trabajo y toca lo que tengas.");
  p.tengo = c.tengo; p.donde = c.donde; p.anos = c.anos == null ? 1 : c.anos === 0 ? 0 : c.anos <= 1 ? 1 : c.anos <= 3 ? 3 : 99;
  if (c.trabajos.length) Object.assign(p, { rama: c.rama, trabajos: c.trabajos, palabra: "", sabe: c.sabe, solo: false, cv: c.sabe }); Object.assign(p, { empresa: "", sector: "" });
  // Prácticas hay pocas: si con ese trabajo no queda ninguna, se enseñan todas y ya se ordenan por lo que encaja.
  if (p.practicas && !busca(O, p).length) { p.trabajos = []; if (!busca(O, p).length) p.rama = ""; if (!busca(O, p).length) p.donde = ""; }
  todo = {}; rellena(); nuevo(); const falta = [!c.trabajos.length && "No he visto tu trabajo: elígelo arriba.", !c.donde && "No he visto dónde vives: busco en toda España.", c.anos == null && "No he visto cuánta experiencia tienes: pongo hasta 1 año. Cámbialo si no es así."].filter(Boolean);
  const n = Math.round(c.anos), exp = c.anos == null ? "" : c.anos === 0 ? "sin experiencia" : c.anos < 1 ? "menos de 1 año" : n === 1 ? "1 año, más o menos" : `unos ${n} años`;
  const visto = [["Trabajo", c.trabajos.join(", ")], ["Provincia", c.donde], ["Experiencia", exp], ["Tienes", c.tengo.join(", ")], ["Sabes", c.sabe.join(", ")]].filter(x => x[1]).map(([k, v]) => el("span", {}, `${k}: ${v}`));
  $("#leido").replaceChildren(el("b", { textContent: "Hecho. Revisa que esté bien." }), ...visto, ...falta.map(x => el("span", {}, x)), ...(c.estudia ? [el("span", {}, "Los estudios que aún no has acabado no los cuento.")] : [])); }
$("#leer").onclick = () => { const t = $("#cv").value; if (t.trim().length < 20) return di("Pega primero el texto."); usa(t); };
async function sube(f) { if (!f) return; di("Leyendo tu currículum…"); try { const { textoDe } = await import("./archivo.js"); usa(await textoDe(f)); } catch (e) { di(e.aviso ? e.message : "No he podido leer ese archivo. Prueba con otro o pega el texto."); } $("#archivo").value = ""; $("#subir").scrollIntoView({ block: "nearest" }); }
$("#archivo").onchange = e => { $("#subir").scrollIntoView({ block: "center" }); sube(e.target.files[0]); }; $("#subeYa").onclick = () => $("#archivo").click();
// También se puede soltar encima. Si cae fuera, que el navegador no se vaya de la página.
for (const n of ["dragover", "drop"]) addEventListener(n, e => { if (![...e.dataTransfer.types].includes("Files")) return; e.preventDefault(); if (n === "drop") { $("#subir").scrollIntoView({ block: "center" }); sube(e.dataTransfer.files[0]); } });
$("#otra").onchange = e => { if (e.target.value) p.tengo = [...new Set([...p.tengo, e.target.value])]; pinta(); };

try { O = (await (await fetch("ofertas.json")).json()).filter(o => !o.z || o.z >= HOY); } catch { $("#total").textContent = "No se han podido cargar las ofertas"; $("#guia").textContent = "Vuelve a cargar la página en un rato."; throw new Error("sin ofertas"); }
$("#todos").append(...[...Object.keys(RAMA_DE), ...Object.keys(RAMAS)].filter((x, i, l) => l.indexOf(x) === i).map(value => el("option", { value })));
$("#donde").append(el("option", { value: "", textContent: "Toda España" }), ...[...new Set(O.map(o => o.p))].filter(x => x && x !== TODA).sort((a, b) => a.localeCompare(b, "es")).map(x => el("option", { value: x, textContent: x })));
$("#sueldo").append(el("option", { value: 0, textContent: "Me da igual" }), ...[1200, 1300, 1400, 1500, 1700, 2000, 2500, 3000, 4000].map(n => el("option", { value: n, textContent: `${num(n)} € al mes` })));
const W = [...new Set(O.map(o => o.w))].filter(w => w !== "la web de la empresa"); $("#pie").textContent = `${num(O.length)} ofertas publicadas o renovadas en los últimos 60 días. La más reciente es del ${dia(O[0].f)}. Las retiradas se quitan cada mañana, y también las que tienen el plazo vencido. Aun así, alguna puede cerrarse antes de tiempo. Fuentes: ${W.join(", ")} y webs de empresas. Origen de EURES: Autoridad Laboral Europea. Los sueldos anuales se reparten en 12 meses. Lo que piden se saca leyendo cada anuncio y puede fallar: comprueba siempre la oferta original.`;
const movil = matchMedia("(max-width: 860px)"), pliega = () => { $("#masOp").open = !movil.matches; }; movil.onchange = pliega; pliega(); // en el móvil, las ofertas lo antes posible
rellena(); pinta();
