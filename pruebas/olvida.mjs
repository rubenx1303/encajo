// Hace creer al flujo que tres ofertas que encajan no se habían visto, para ver si avisa justo de esas.
import { readFileSync as L, writeFileSync as W } from "node:fs"; import { PERFIL, busca, encaja } from "../web/encaja.js"; import { huella } from "../codigo/avisa.js";
const O = JSON.parse(L("datos/ofertas.json")), V = JSON.parse(L("datos/vistas.json")), p = { ...PERFIL, ...JSON.parse(process.env.PERFIL) }, l = busca(O, p).filter(o => encaja(o, p) && Date.now() - new Date(o.f) < 9 * 864e5 && huella(o.u) in V).slice(0, 3);
for (const o of l) delete V[huella(o.u)]; W("datos/vistas.json", JSON.stringify(V)); W("esperadas.json", JSON.stringify(l.map(o => o.u))); console.log("Olvidadas", l.length); if (l.length !== 3) process.exit(1);
