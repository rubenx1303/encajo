// Abre la página en este ordenador con las últimas ofertas: node codigo/abre.mjs
import http from "node:http"; import { execFileSync } from "node:child_process"; import { readFile, writeFile } from "node:fs/promises"; import { existsSync } from "node:fs";
const web = new URL("../web/", import.meta.url), git = (...a) => execFileSync("git", a, { cwd: new URL("..", import.meta.url), maxBuffer: 1e8, stdio: ["ignore", "pipe", "ignore"] });
const destino = new URL("ofertas.json", web), PUBLICAS = "https://raw.githubusercontent.com/rubenx1303/encajo/datos/ofertas.json";
// Primero, las de tu copia. Si lo has bajado sin git o aún no la has ejecutado, las del original.
const traer = [() => { git("fetch", "-q", "--depth", "1", "origin", "datos"); return git("show", "FETCH_HEAD:ofertas.json"); }, async () => { const r = await fetch(PUBLICAS); if (!r.ok) throw r.status; return r.text(); }];
let hecho = false; for (const f of traer) { try { await writeFile(destino, await f()); hecho = true; break; } catch {} }
if (!hecho) { if (!existsSync(destino)) { console.error("No he podido traer las ofertas. Comprueba la conexión y vuelve a intentarlo."); process.exit(1); } console.log("No he podido traer las de hoy. Abro las últimas que hay."); }
const T = { html: "text/html; charset=utf-8", js: "text/javascript", css: "text/css", json: "application/json", woff2: "font/woff2" }, puerto = +process.argv[2] || 8165;
http.createServer(async (q, r) => { const f = q.url.split("?")[0].replace(/^\/$/, "/index.html"); try { if (!/^\/[\w-]+\.\w+$/.test(f)) throw 0; const b = await readFile(new URL("." + f, web)); r.writeHead(200, { "content-type": T[f.split(".").pop()] || "text/plain", "cache-control": "no-store" }).end(b); } catch { r.writeHead(404).end(); } }).listen(puerto, "127.0.0.1", () => console.log(`Abre http://127.0.0.1:${puerto}/`));
