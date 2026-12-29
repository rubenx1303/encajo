// Repasa lo que ha dejado el flujo antes de darlo por bueno.
import { readFileSync, statSync } from "node:fs"; const J = f => JSON.parse(readFileSync("datos/" + f, "utf8"));
const O = J("ofertas.json"), V = J("vistas.json"), r = J("resumen.json"), mal = [];
const falla = (n, l) => { if (l.length) mal.push(`${n}: ${l.length}. Por ejemplo, ${JSON.stringify(l[0]).slice(0, 160)}`); };
if (Date.now() - statSync("datos/vistas.json").mtimeMs > 20 * 60e3) mal.push("no se ha guardado lo visto hoy");
if (O.length < 1000) mal.push(`solo hay ${O.length} ofertas`);
falla("sin enlace, título o fecha", O.filter(o => !/^https?:\/\//.test(o.u) || !o.t || !/^\d{4}-\d\d-\d\d$/.test(o.f)));
falla("con un teléfono o un correo ", O.filter(o => /[\w.-]+@[\w-]+\.\w|(^|\D)[6789]\d{2}[ .-]?\d{3}[ .-]?\d{3}(\D|$)/.test([o.t, o.e, o.d].join(" "))));
falla("con el plazo terminado", O.filter(o => o.z && o.z < new Date().toISOString().slice(0, 10)));
falla("con un sueldo imposible", O.filter(o => o.s && (o.s[0] > o.s[1] || o.s[1] > 15000 || o.s[0] < 100)));
falla("repetidas", O.filter((o, i, l) => l.findIndex(x => x.u === o.u) !== i));
if (Object.keys(V).length < O.length * .9) mal.push("lo visto no cuadra con las ofertas");
console.log(`${O.length} ofertas, ${r.nuevas} nuevas y ${r.retiradas} retiradas en origen y ${r.vencidas} de EURES con el plazo vencido. Por fuente: ${Object.entries(r.cuenta).map(x => x.join(" ")).join(", ")}.`);
for (const [f, m] of Object.entries(r.fallos)) console.log(`::warning::${f}: ${m}. Se mantienen sus ofertas de ayer.`);
if (!r.retiradas) console.log("::warning::ninguna oferta retirada en Castilla y León: lo normal es que haya alguna, puede que la comprobación no funcione");
if (mal.length) { console.error("MAL\n" + mal.join("\n")); process.exit(1); } console.log("Todo cuadra.");
