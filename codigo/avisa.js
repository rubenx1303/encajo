// Decide qué ofertas nuevas merecen un aviso y escribe los mensajes.
import { PERFIL, busca, encaja, exige, claro, dinero, tiempo } from "../web/encaja.js";
const DIA = 864e5, MAX = 10;
// Huella corta de cada anuncio: así se recuerda lo ya visto sin guardar qué busca nadie.
export const huella = s => { let a = 0xdeadbeef, b = 0x41c6ce57; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); } a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909); b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909); return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36); };
const ORIGEN = { eures: "EURES", cyl: "Junta de Castilla y León", murcia: "Empleo de Murcia", catalunya: "Feina Activa", empresas: "la web de la empresa", himalayas: "Himalayas", jobicy: "Jobicy", manfred: "Manfred" };

// Si una fuente falla o da muchísimas menos que ayer, se mantienen las suyas de ayer.
export function conAyer({ ofertas, cuenta, fallos }, ayer, hoy) {
  const u = new Set(ofertas.map(o => o.u)), hayAhora = w => ofertas.filter(o => o.w === w).length;
  for (const [k, w] of Object.entries(ORIGEN)) { const antes = ayer.filter(o => o.w === w && hoy - new Date(o.f) < 60 * DIA && !(o.z < new Date(hoy).toISOString().slice(0, 10))); if (!fallos[k] && (antes.length < 50 || hayAhora(w) > antes.length * .4)) continue;
    if (!fallos[k]) fallos[k] = "ha dado muy pocas"; for (const o of antes) if (!u.has(o.u)) { u.add(o.u); ofertas.push(o); } }
  ofertas.sort((a, b) => b.f.localeCompare(a.f)); return { ofertas, cuenta, fallos }; }

export function mira(ofertas, ayer, vistas, perfil, hoy, prueba) {
  const primera = !Object.keys(vistas).length, hoyN = Math.floor(hoy / DIA), fuentes = new Set(ayer.map(o => o.w)), sigue = {};
  for (const [k, d] of Object.entries(vistas)) if (hoyN - d < 90) sigue[k] = d;
  const nueva = o => !(huella(o.u) in vistas) && fuentes.has(o.w) && hoy - new Date(o.f) < 10 * DIA;
  // Se avisa de lo que encaja y de lo que no dice qué pide; nunca de lo que exige algo que falta.
  const mias = perfil ? busca(ofertas, { ...PERFIL, ...perfil }).filter(o => !claro(o) || encaja(o, { ...PERFIL, ...perfil })) : [];
  const saluda = !!perfil && (primera || prueba), elegidas = saluda ? mias.slice(0, 5) : mias.filter(nueva), nuevas = ofertas.filter(nueva).length;
  for (const o of ofertas) sigue[huella(o.u)] = hoyN;
  return { elegidas, total: mias.length, saluda, nuevas: primera ? 0 : nuevas, vistas: sigue }; }

const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const enlace = u => /^https?:\/\//.test(u) ? esc(u) : "";
const nombre = r => r.split(" | ").join(" o ");
function lineas(o, p) { const donde = !o.p ? o.r ? "En remoto" : "El anuncio dice dónde" : (o.c && o.c !== o.p ? `${o.c}, ${o.p}` : o.p) + (o.r ? ", en remoto" : ""), pide = [...exige(o).map(nombre), o.a ? `${tiempo(o.a)} de experiencia` : ""].filter(Boolean);
  return [donde + (o.e ? `. ${o.e}` : ""), o.s ? `${dinero(o)} ${o.n ? "netos " : ""}al mes` : "No dice el sueldo", encaja(o, p) ? "Parece que encajas." + (pide.length ? ` Piden: ${pide.join(", ")}` : " No piden experiencia") : o.v ? "Mira en el anuncio qué piden y si sigue abierta" : "Mira en el anuncio qué piden"].map((x, i) => i === 1 && o.z ? `${x}. Plazo hasta el ${+o.z.slice(8)}/${+o.z.slice(5, 7)}` : x); }

export function escribe({ elegidas, total, saluda }, perfil) {
  if (!elegidas.length && !saluda) return null; const p = { ...PERFIL, ...perfil }, n = elegidas.length, L = elegidas.slice(0, MAX);
  const titulo = saluda ? (total ? `Encajo está en marcha: hay ${total} ${total === 1 ? "oferta" : "ofertas"} para ti` : "Encajo está en marcha: hoy no hay ofertas para ti") : n === 1 ? "Hay una oferta nueva para ti" : `Hay ${n} ofertas nuevas para ti`;
  const entrada = saluda ? (total ? "Estas son las primeras. Desde mañana te llegarán solo las nuevas." : "Te avisaré en cuanto salga alguna.") : "";
  // Telegram admite 4.096 letras por mensaje.
  let t = `<b>${esc(titulo)}</b>${entrada ? `\n${esc(entrada)}` : ""}`, k = 0; for (const o of L) { const b = `\n\n<b><a href="${enlace(o.u)}">${esc(o.t)}</a></b>\n${lineas(o, p).map(esc).join("\n")}`; if (t.length + b.length > 3800) break; t += b; k++; }
  const resto = saluda ? 0 : n - k; if (resto > 0) t += `\n\nY ${resto} más, en la página.`;
  const html = `<!DOCTYPE html><html lang="es"><body style="margin:0;background:#fbeee6;color:#33142f;font:16px/1.45 Verdana,sans-serif"><div style="max-width:600px;margin:auto"><div style="background:#5b1f55;color:#fff;padding:22px 24px"><b style="font-size:17px">Encajo</b><h1 style="font-size:25px;line-height:1.2;margin:6px 0 0">${esc(titulo)}</h1></div><div style="padding:20px 24px">${entrada ? `<p style="margin:0 0 16px">${esc(entrada)}</p>` : ""}${L.map(o => { const [a, b, c] = lineas(o, p); return `<div style="background:#fff;padding:16px 18px;margin:0 0 14px;border-top:5px solid ${encaja(o, p) ? "#1d6a5c" : "#ead5cf"}"><a href="${enlace(o.u)}" style="color:#33142f;font-size:19px;font-weight:bold">${esc(o.t)}</a><br>${esc(a)}<br><b>${esc(b)}</b><br>${esc(c)}</div>`; }).join("")}${!saluda && n > L.length ? `<p>Y ${n - L.length} más, en la página.</p>` : ""}<p style="font-size:13px;color:#6d5069">Lo que piden se saca leyendo cada anuncio y puede fallar. Comprueba siempre la oferta original.</p></div></div></body></html>`;
  return { asunto: titulo, telegram: t, correo: html }; }
