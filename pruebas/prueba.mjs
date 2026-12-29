// Pruebas de lo que más daño haría si fallara: leer mal un anuncio, avisar de más o callarse.
import test from "node:test"; import assert from "node:assert/strict";
import { oficios, ramasDe, pide, sabe, anos, sueldo } from "../web/lee.js";
import { PERFIL, busca, encaja, entiende, tiene, faltan } from "../web/encaja.js";
import { trata } from "../codigo/trata.js"; import { conAyer, mira, escribe, huella } from "../codigo/avisa.js";
const lee = (t, x) => { const o = oficios(t), r = ramasDe(o); return { o, si: pide(t + ". " + x, r)[0], plus: pide(t + ". " + x, r)[1], h: sabe(x, r) }; };

test("cada anuncio cae en su trabajo", () => { for (const [t, o] of [["Camarero/a de sala", "Camarero o camarera"], ["Preparadores/as de pedidos", "Preparación de pedidos"], ["Mecánicos de camiones y autobuses", "Mecánica de vehículos"], ["Profesor/a de jardinería", "Profesorado"], ["Operari/ària de neteja", "Limpieza"], ["Data Engineer", "Datos"], ["Médicos especialistas en radiodiagnóstico", "Medicina"]]) assert.deepEqual(oficios(t), [o], t); });
test("distingue lo que exigen de lo que valoran", () => {
  assert.deepEqual(lee("Camarero", "Requisitos: carnet de conducir B. Se valorará inglés."), { o: ["Camarero o camarera"], si: ["Carné B"], plus: ["Inglés"], h: [] });
  assert.deepEqual(lee("Administrativo", "Imprescindibles: - Inglés. Valorables: - Experiencia. - Permiso de conducir B.").si, ["Inglés"]); });
test("«técnico de mantenimiento» no es un título", () => { assert.deepEqual(lee("Técnico de mantenimiento", "Buscamos técnico de mantenimiento para fábrica.").si, []); assert.deepEqual(lee("Técnico de mantenimiento", "Requisitos: FP en electromecánica.").si, ["Título de electromecánica o automoción"]); });
test("entre varios títulos vale cualquiera", () => { const { si } = lee("Educador/a social", "Titulación: Grado en Educación Social, Psicología o Pedagogía."); assert.equal(si.length, 1); assert.ok(tiene(si[0], { tengo: ["Título de educación social"] })); });
test("experiencia y sueldo", () => { assert.equal(anos("Se requiere experiencia mínima de 2 años"), 2); assert.equal(anos("Somos una empresa con 10 años de experiencia"), null); assert.equal(anos("Sin experiencia"), 0); assert.deepEqual(sueldo("Salario: 18.000 a 24.000 euros brutos al año"), [1500, 2000]); });
test("la búsqueda escrita entiende trabajos y ramas", () => { assert.deepEqual(entiende("camarera").trabajos, ["Camarero o camarera"]); assert.equal(entiende("Sanidad").rama, "Sanidad"); assert.equal(entiende("zzz").palabra, "zzz"); });

const HOY = Date.parse("2026-12-29T07:00:00Z"), base = { t: "Camarero", o: ["Camarero o camarera"], h: [], p: "Salamanca", c: "", e: "", s: null, n: 0, a: 0.1, si: [], plus: [], r: 0, l: "es", j: "", f: "2026-12-28", w: "EURES" };
const of = (u, m = {}) => ({ ...base, u: "https://ejemplo.es/" + u, ...m }), yo = { rama: "Hostelería y turismo", trabajos: ["Camarero o camarera"], donde: "Salamanca" };
const visto = l => Object.fromEntries(l.map(o => [huella(o.u), 20450]));
test("avisa solo de lo nuevo que encaja", () => {
  const vieja = of(1), O = [vieja, of(2), of(3, { p: "Sevilla" }), of(4, { si: ["Inglés"] }), of(5, { o: ["Cocina"] }), of(6, { f: "2026-11-20" })], m = mira(O, [vieja], visto([vieja]), yo, HOY, false);
  assert.deepEqual(m.elegidas.map(o => o.u), ["https://ejemplo.es/2"]); assert.equal(mira(O, O, m.vistas, yo, HOY, false).elegidas.length, 0); });
test("el primer día saluda, sin mandar cientos", () => { const O = Array.from({ length: 60 }, (_, i) => of(i)), m = mira(O, [], {}, yo, HOY, false); assert.equal(m.elegidas.length, 5); assert.match(escribe(m, yo).asunto, /60 ofertas/); });
test("sin perfil no hay avisos", () => { const m = mira([of(1), of(2)], [of(1)], visto([of(1)]), null, HOY, true); assert.equal(escribe(m, null), null); });
test("una fuente que vuelve no provoca una avalancha", () => { const O = Array.from({ length: 80 }, (_, i) => of(i, { w: "Feina Activa" })); assert.equal(mira([of("a"), ...O], [of("a")], visto([of("a")]), yo, HOY, false).elegidas.length, 0); });
test("si una fuente falla se mantiene lo de ayer", () => { const r = conAyer({ ofertas: [of(1, { w: "Jobicy" })], cuenta: {}, fallos: { eures: "no responde" } }, [of(2)], HOY); assert.equal(r.ofertas.length, 2); });
test("el mensaje de Telegram cabe y no se rompe", () => { const O = Array.from({ length: 40 }, (_, i) => of("n" + i, { t: "Camarero <b>& \"sala\"</b> " + "largo ".repeat(40) })), t = escribe({ elegidas: O, total: 40, saluda: false }, yo).telegram; assert.ok(t.length < 4096); assert.ok(!t.includes("<b>&")); assert.match(t, /Y \d+ más/); });
test("una fuente rota no tumba a las demás", () => { const r = trata({ eures: [{ raro: 1 }], cyl: [{ titulo: "Camarero", provincia: "León", descripcion: "Requisitos: inglés", fecha_publicacion: "2026-12-28", enlace_al_contenido: "https://ejemplo.es/x" }] }, HOY); assert.equal(r.ofertas.length, 1); assert.ok(r.fallos.eures && r.fallos.murcia); });
test("las webs de empresas se leen bien", () => {
  const sitio = (cp, c) => `<tt:location><tt:name></tt:name><tt:zip>${cp}</tt:zip><tt:city>${c}</tt:city><tt:country>Spain</tt:country></tt:location>`, anuncio = (t, u, d, s, r = "none") => `<item><title>${t}</title><description>${d.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</description><pubDate>Mon, 28 Dec 2026 10:00:00 +0100</pubDate><link>https://ejemplo.es/${u}</link><remoteStatus>${r}</remoteStatus>${s}</item>`;
  const datos = "<title>Tiendas</title>" + anuncio("Copy of Dependiente/a", 1, "<p>Por eso te buscamos.</p><p>Requisitos:</p><ul><li>Experiencia de 1 a 3 años</li><li>Llegar con vehículo propio o transporte público</li></ul><p>Valorable:</p><ul><li>Inglés</li></ul>", sitio("28100", "Alcobendas") + sitio("43001", "Jerez de la Frontera")) + anuncio("Programador", 2, "Teletrabajo", sitio("08001", "Barcelona"), "fully") + anuncio("Vendor", 3, "Shop", "<tt:location><tt:city>Berlin</tt:city><tt:country>Germany</tt:country></tt:location>") + anuncio("Conductor", 4, "Rutas", ["01", "02", "03", "04", "05", "06", "07", "08", "09"].map(z => sitio(z + "001", "")).join(""));
  const { ofertas: O } = trata({ empresas: [{ empresa: "Tiendas", tipo: "teamtailor", datos }] }, HOY), d = O.filter(o => o.t === "Dependiente/a");
  assert.deepEqual(d.map(o => o.p).sort(), ["Cádiz", "Madrid"]); assert.deepEqual([d[0].si, d[0].plus, d[0].a], [[], ["Inglés"], 1]);
  assert.deepEqual(O.filter(o => o.t === "Programador").map(o => [o.p, o.r]), [["", 1]]); assert.equal(O.filter(o => o.t === "Vendor").length, 0); assert.deepEqual(O.filter(o => o.t === "Conductor").map(o => o.p), ["Toda España"]);
  assert.equal(busca(O, { ...PERFIL, donde: "Lugo" }).length, 2); });
test("si tienes lo de más, tienes lo de menos", () => { const p = { ...PERFIL, tengo: ["Carrera universitaria", "Carné C"] }; assert.deepEqual(faltan({ si: ["ESO", "Carné B"], a: 0 }, p), []); assert.ok(!encaja({ si: [], a: null }, p)); assert.ok(busca([of(1)], { ...PERFIL, ...yo }).length); });
