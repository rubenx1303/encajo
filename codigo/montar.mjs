// Monta n8n/encajo.json: el flujo con el código de esta carpeta metido dentro de sus nodos.
import { readFileSync, writeFileSync } from "node:fs";
const lee = f => readFileSync(new URL("../" + f, import.meta.url), "utf8"), junta = (...f) => f.map(x => lee(x).replace(/^import .*;\n/gm, "").replace(/^export /gm, "")).join("\n");
const ZONAS = "es11 es12 es13 es21 es22 es23 es24 es30 es41 es42 es43 es52 es53 es61 es62 es63 es64 es70"; // Cataluña llega por Feina Activa
const EMPRESAS = { greenhouse: { ebury: "Ebury", scopely: "Scopely", feverup: "Fever", wallapop: "Wallapop", typeform: "Typeform", datadog: "Datadog", mongodb: "MongoDB", n26: "N26", stripe: "Stripe", databricks: "Databricks", gympass: "Wellhub", cabify: "Cabify", celonis: "Celonis", sumup: "SumUp", groupon: "Groupon", catawiki: "Catawiki", bitpanda: "Bitpanda", newrelic: "New Relic" }, ashby: { preply: "Preply", perk: "Perk", amenitiz: "Amenitiz", docplanner: "Docplanner", snowflake: "Snowflake", capchase: "Capchase", belvo: "Belvo", qonto: "Qonto", alan: "Alan", manychat: "Manychat", holidu: "Holidu", pleo: "Pleo" }, lever: { jobandtalent: "Job&Talent", veepee: "Veepee", tinybird: "Tinybird" } };
// Webs de empleo hechas con Teamtailor, que publican su lista de ofertas. El número es cuántas páginas de 200 hay que pedir.
const LISTAS = `temporing:Temporing:3 gendajob:Genda_Job:2 bmesproductionaccount:Obramat:2 knowmadmood:knowmad_mood sanitas:Sanitas amavir:Amavir ocaglobal:OCA_Global:2 alehop:ALE-HOP sacyr:Sacyr:2 kidsandus:Kids&Us:2 impress:Impress sorigue:Sorigué
grupoelcastillo:Grupo_El_Castillo hesperiaworld:Hesperia_World winid:Actual_Talent silbon:Silbon nexatalent:Nexa_Talent cataloniahotels:Catalonia_Hotels caetano:Caetano kavehome:Kave_Home grupoysondos:Grupo_Ysondos qida:Qida ingeteam:Ingeteam coldculture:Cold_Culture
urbaser:Urbaser convotisiberia:Convotis_Iberia deichmann-es:Deichmann fitnesspark:Fitness_Park seteuropa-1732014925:SET_Europa nobuhotels:Nobu_Hotel_Ibiza_Bay construccionsrubau:Construcciones_Rubau semidynamics:Semidynamics idealista:Idealista civitatis:Civitatis grupoclave:Grupo_Clave:2 pikolin:Pikolin
clinicabaviera:Clínica_Baviera innovamat:Innovamat rebeltalent:Rebel_Talent vueling:Vueling camper:Camper gruporodilla:Grupo_Rodilla externalia-1749745260:Smollan ucademy:Ucademy bluebanana:Blue_Banana syclefiberia:Syclef_Iberia grupobeledad-1738232006:Grupo_Bel_Edad paack:Paack
alseaespana:Alsea nomade-nomade-temple-ibiza:Nomade_Temple_Ibiza solarig:Solarig proyectosconscientessl:Proyectos_Conscientes alliron:Líbere almanacbarcelona:Almanac_Barcelona seedtag:Seedtag grupohospitalariohla:Hospitales_HLA lasirena:La_Sirena cosermo:Cosermo argal:Argal nobumadrid:Nobu_Hotel_Madrid
micampusliving:MiCampus_Living yego:Yego dcycle:Dcycle bihr:Bihr lakme:Lakmé metricool:Metricool lingokids:Lingokids adeologisticiberia:Adeo_Logistic_Iberia`;
// Webs hechas con Viterbit: se lee el índice que publican. Detrás, la provincia cuando todo está en una.
const INDICES = `eatout:Ibersol trianglerrhh:Triangle_Solutions temps:Temps_ETT clece:Clece grupo-360-recursos-humanos-ett:Grupo_360_ETT eeseleccion:Eiffage_Energía_Sistemas oferta_empleo:B2B_Recursos_Humanos empleabilidad-ett:Empleabilidad_ETT muerdelapasta:Muerde_la_Pasta hhhunter:HHHunter grupoimesapi:Grupo_Imesapi interempleorecruitment:Interempleo servatur:Servatur losnogalesempleo:Los_Nogales:Madrid humanfactorinnovation:Human_Factor_Innovation
diagonalplaza:Spring_Hotels:Santa_Cruz_de_Tenerife gruposibuya:Grupo_Sibuya surexport:Surexport forus:Forus res-group:RES sercotel:Sercotel manper:Manper grupocuevas:Grupo_Cuevas supermercadosladespensa:Supermercados_La_Despensa belmontegroup:Belmonte_Group ndearenas:Núñez_de_Arenas verdecora:Verdecora lifegourmetcatering:Life_Gourmet_Catering cosglobalservices:COS_Global_Services clicollege:Clicollege
fundacion-educativa-jesuitas-centro-este:Fundación_Educativa_Jesuitas_Centro-Este askora:Askora mensoft-consultores:Mensoft_Consultores krell-consulting:Krell_Consulting grupo-digital:Grupo_Digital ad4octogono:Octógono solutiaghs:Solutia eformacionsem:SEM asispa:Asispa:Madrid serge:Serge_Lucense leonardo-hotels:Leonardo_Hotels alegria-hotels:Alegria_Hotels pierre-vacances:Pierre_&_Vacances grupoarpada:Grupo_Arpada
gam-family:GAM_Family norvento:Norvento levantina:Levantina grupolucas:Grupo_Lucas conectando-talento:Conectando_Talento calvia2000:Calvià_2000:Baleares ampros:Ampros:Cantabria cear:CEAR fundacion-prode:Fundación_Prode amadiba:Amadiba:Baleares atades:Atades:Zaragoza triangle-centro-especial-de-empleo:Triangle_Centro_Especial_de_Empleo bedistic:Bedistic sidreriatxots:Txots:Girona unode50:UNOde50 grupo-motor-pacifico:Grupo_Motor_Pacífico
miscota:Miscota humanselection:Human_Selection legalitas:Legálitas abantisifu:Abanti_Sifu normadat:Normadat turris:Turris activacanarias:Activa_Canarias trablisa:Trablisa activando:Activando costco:Costco ohlimpia:Limpiezas_Costa_de_Calvià:Baleares palexmedical:Palex_Medical be-beyond:Be_Beyond segurosatocha:Seguros_Atocha atenzia:Atenzia`;
const PERSONIO = "diusframi:Diusframi flabelus:Flabelus lantek:Lantek ecix-group:ECIX_Group plenit:Plenit cristina-oria-sl:Cristina_Oria novicap:Novicap yaba:Yaba aciturri:Aciturri rocajunyent:RocaJunyent berdin:Berdin inmunotek:Inmunotek cycle0:Cycle0 emuca:Emuca quipu:Quipu quibim:Quibim bimani:Bimani madom:Madom xtb-espana:XTB okticket:Okticket";
const URLS = { greenhouse: e => `https://boards-api.greenhouse.io/v1/boards/${e}/jobs?content=true`, ashby: e => `https://api.ashbyhq.com/posting-api/job-board/${e}`, lever: e => `https://api.lever.co/v0/postings/${e}?mode=json` };
const webs = [...Object.entries(EMPRESAS).flatMap(([tipo, l]) => Object.entries(l).map(([e, empresa]) => ({ json: { empresa, tipo, url: URLS[tipo](e) } }))),
  ...LISTAS.split(/\s+/).flatMap(x => { const [e, n, k = 1] = x.split(":"); return Array.from({ length: +k }, (_, i) => ({ json: { empresa: n.replace(/_/g, " "), tipo: "teamtailor", url: `https://${e}.teamtailor.com/jobs.rss?per_page=200${i ? "&offset=" + i * 200 : ""}` } })); }),
  ...INDICES.split(/\s+/).map(x => x.split(":")).map(([e, n, fija = ""]) => ({ json: { empresa: n.replace(/_/g, " "), tipo: "viterbit", fija: fija.replace(/_/g, " "), url: `https://${e}.viterbit.site/sitemap.xml` } })),
  ...PERSONIO.split(" ").map(x => x.split(":")).map(([e, n]) => ({ json: { empresa: n.replace(/_/g, " "), tipo: "personio", slug: e, url: `https://${e}.jobs.personio.com/xml?language=es` } }))];

const nodos = [], conex = {}; let x = 0;
const nodo = (name, type, typeVersion, parameters, mas = {}, y = 0) => { nodos.push({ id: String(nodos.length + 1), name, type: "n8n-nodes-base." + type, typeVersion, position: [x += y ? 0 : 220, y], parameters, ...mas }); return name; };
const une = (a, b, salida = 0) => { const m = (conex[a] ??= { main: [] }).main; while (m.length <= salida) m.push([]); m[salida].push({ node: b, type: "main", index: 0 }); };
const codigo = (n, jsCode, mas) => nodo(n, "code", 2, { jsCode }, mas);
const pide = (n, url, { cuerpo, varios } = {}) => nodo(n, "httpRequest", 4.2, { url, ...(cuerpo ? { method: "POST", sendBody: true, specifyBody: "json", jsonBody: cuerpo } : {}), sendHeaders: true, headerParameters: { parameters: [{ name: "User-Agent", value: "Encajo/1.0" }] }, options: { timeout: 60000, ...(varios ? { batching: { batch: { batchSize: varios, batchInterval: 400 } } } : {}), response: { response: { responseFormat: "text", outputPropertyName: "texto" } } } }, { retryOnFail: true, maxTries: 3, waitBetweenTries: 4000, onError: "continueRegularOutput", alwaysOutputData: true, ...(varios ? {} : { executeOnce: true }) });
// Abre cada enlace para ver si la página sigue ahí. Hay que pedirla entera: si solo se pregunta (HEAD), la web de la Junta contesta siempre que sí.
const vivos = n => nodo(n, "httpRequest", 4.2, { url: "={{ $json.url }}", sendHeaders: true, headerParameters: { parameters: [{ name: "User-Agent", value: "Encajo/1.0" }] }, options: { timeout: 20000, batching: { batch: { batchSize: 5, batchInterval: 400 } }, response: { response: { fullResponse: true, neverError: true, responseFormat: "text", outputPropertyName: "texto" } } } }, { onError: "continueRegularOutput", alwaysOutputData: true });
const EURES = `={{ JSON.stringify({ resultsPerPage: 50, page: $json.pagina || 1, sortSearch: "MOST_RECENT", keywords: [], publicationPeriod: "LAST_MONTH", occupationUris: [], skillUris: [], requiredExperienceCodes: [], positionScheduleCodes: [], sectorCodes: [], educationAndQualificationLevelCodes: [], positionOfferingCodes: [], locationCodes: [$json.zona || "es11"], euresFlagCodes: [], otherBenefitsCodes: [], requiredLanguages: [], minNumberPost: null, sessionId: "encajo" }) }}`;
const BUSCAR = "https://europa.eu/eures/api/jv-searchengine/public/jv-search/search", CARPETA = "/home/node/.n8n-files/";
const abre = (n, f) => [nodo("Abrir " + n, "readWriteFile", 1, { operation: "read", fileSelector: CARPETA + f, options: {} }, { alwaysOutputData: true, executeOnce: true, onError: "continueRegularOutput" }), nodo("Leer " + n, "extractFromFile", 1, { operation: "text", destinationKey: "texto", options: {} }, { alwaysOutputData: true, onError: "continueRegularOutput" })];
const guarda = (n, f, dato) => nodo(n, "readWriteFile", 1, { operation: "write", fileName: CARPETA + f, dataPropertyName: dato, options: {} });
const si = (n, campo) => nodo(n, "if", 2, { conditions: { options: { caseSensitive: true, leftValue: "", typeValidation: "loose" }, conditions: [{ id: n, leftValue: `={{ $('Unir y elegir').first().json.${campo} }}`, rightValue: "", operator: { type: "boolean", operation: "true", singleValue: true } }], combinator: "and" }, options: {} });

const cada = nodo("Cada mañana", "scheduleTrigger", 1.2, { rule: { interval: [{ field: "cronExpression", expression: "30 7 * * *" }] } });
nodo("Empezar a mano", "manualTrigger", 1, {}, {}, 200);
const cadena = [
  codigo("Zonas de España", `return ${JSON.stringify(ZONAS.split(" "))}.map(zona => ({ json: { zona, pagina: 1 } }));`),
  pide("EURES, primera página", BUSCAR, { cuerpo: EURES, varios: 6 }),
  codigo("Páginas que faltan", `const zonas = $('Zonas de España').all();
return $input.all().flatMap((r, i) => { let n = 0; try { n = JSON.parse(r.json.texto).numberRecords; } catch {}
  return Array.from({ length: Math.min(40, Math.ceil(n / 50)) - 1 > 0 ? Math.min(40, Math.ceil(n / 50)) - 1 : 0 }, (_, k) => ({ json: { zona: zonas[i].json.zona, pagina: k + 2 } })); });`, { alwaysOutputData: true }),
  pide("EURES, resto de páginas", BUSCAR, { cuerpo: EURES, varios: 6 }),
  pide("Castilla y León", "https://datosabiertos.jcyl.es/web/jcyl/risp/es/empleo/ofertas-empleo/1284354353012.json"),
  codigo("Enlaces de Castilla y León", `let l = []; try { l = JSON.parse($input.first().json.texto); } catch {}\nreturn l.filter(o => Date.now() - new Date(o.fecha_publicacion) < 61 * 864e5).map(o => ({ json: { url: o.enlace_al_contenido } }));`, { alwaysOutputData: true }),
  vivos("¿Siguen publicadas?"),
  pide("Región de Murcia", "https://sefapps.carm.es/sefApps/rest/ofertas/ofertas"),
  pide("Cataluña, Feina Activa", "https://feinaactiva.gencat.cat/api/offers/offers-xml"),
  codigo("Webs de empresas", `return ${JSON.stringify(webs)};`),
  pide("Ofertas de empresas", "={{ $json.url }}", { varios: 6 }),
  codigo("Páginas de Himalayas", "return [1, 2, 3, 4, 5].map(pagina => ({ json: { pagina } }));"),
  pide("Himalayas, en remoto", "=https://himalayas.app/jobs/api/search?country=ES&page={{ $json.pagina }}", { varios: 1 }),
  pide("Jobicy, en remoto", "https://jobicy.com/api/v2/remote-jobs?count=50&geo=spain"),
  pide("Manfred", "https://www.getmanfred.com/api/v2/public/offers?lang=ES&onlyActive=true"),
  ...abre("las ofertas de ayer", "datos/ofertas.json"), ...abre("lo ya visto", "datos/vistas.json"), ...abre("mi perfil", "privado/ajustes.json"), ...abre("los plazos de EURES", "datos/plazos.json"),
  codigo("Plazos que faltan", `// EURES solo dice hasta cuándo hay plazo dentro de cada oferta. Se pregunta una vez por oferta y se guarda; si la cambian, se vuelve a preguntar.
let P = {}; try { P = JSON.parse($input.first().json.texto) || {}; } catch {}
const l = [...$("EURES, primera página").all(), ...$("EURES, resto de páginas").all()].flatMap(i => { try { return JSON.parse(i.json.texto).jvs || []; } catch { return []; } }), v = new Set();
return l.filter(o => o.id && !v.has(o.id) && v.add(o.id) && (P[o.id] || [])[1] !== (o.lastModificationDate || 0)).slice(0, 6000).map(o => ({ json: { id: o.id, cambio: o.lastModificationDate || 0, url: "https://europa.eu/eures/api/jv-searchengine/public/jv/id/" + o.id + "?requestLang=es" } }));`, { alwaysOutputData: true }),
  pide("EURES, hasta cuándo hay plazo", "={{ $json.url }}", { varios: 8 }),
  codigo("Unir y elegir", `// Este nodo se monta con codigo/montar.mjs a partir de las carpetas web y codigo.
${junta("web/ramas.js", "web/habilidades.js", "web/lee.js", "web/encaja.js", "web/sectores.js", "codigo/pueblos.js", "codigo/trata.js", "codigo/avisa.js")}
const J = t => { try { return JSON.parse(t); } catch { return null; } }, textos = n => $(n).all().map(i => i.json.texto);
const uno = n => J(textos(n)[0]), lista = l => { const r = l.filter(Boolean).flat(); return r.length ? r : null; }, W = $("Webs de empresas").all();
const ayer = uno("Leer las ofertas de ayer") || [], vistas = uno("Leer lo ya visto") || {}, ajustes = uno("Leer mi perfil") || {}, hoy = Date.now();
// Castilla y León sigue nombrando ofertas que ya ha retirado: fuera las que dan error. Si fallan casi todas, es la web la que está caída.
const E = $("Enlaces de Castilla y León").all().map(i => i.json.url), quitadas = new Set($("¿Siguen publicadas?").all().flatMap((r, i) => [404, 410].includes(r.json.statusCode) ? [E[i]] : [])), cyl = uno("Castilla y León")?.filter(o => quitadas.size > E.length / 2 || !quitadas.has(o.enlace_al_contenido));
// Hasta cuándo hay plazo en cada oferta de EURES: lo que ya se sabía y lo que se acaba de preguntar.
const antes = uno("Leer los plazos de EURES") || {}, F = $("Plazos que faltan").all(), eures = lista([...textos("EURES, primera página"), ...textos("EURES, resto de páginas")].map(t => J(t)?.jvs)), plazos = {}, hoyD = new Date(hoy).toISOString().slice(0, 10);
$("EURES, hasta cuándo hay plazo").all().forEach((i, k) => { const t = String(i.json.texto || ""), d = (t.match(/"lastApplicationDate":(\\d+)/) || [])[1]; if (F[k]?.json.id && t.includes('"jvProfiles"')) antes[F[k].json.id] = [d ? new Date(+d).toISOString().slice(0, 10) : "", F[k].json.cambio]; });
for (const o of eures || []) if (antes[o.id]) { plazos[o.id] = antes[o.id]; o.limite = antes[o.id][0]; }
const vencidas = Object.values(plazos).filter(p => p[0] && p[0] < hoyD).length;
const r = conAyer(trata({
  eures, cyl, murcia: uno("Región de Murcia"), catalunya: textos("Cataluña, Feina Activa")[0],
  empresas: textos("Ofertas de empresas").flatMap((t, i) => { if (/^(teamtailor|viterbit|personio)$/.test(W[i].json.tipo)) return /<(item|loc|position)>/.test(t) ? [{ ...W[i].json, datos: t }] : []; const datos = J(t); return datos && (Array.isArray(datos) || datos.jobs) ? [{ ...W[i].json, datos }] : []; }), himalayas: lista(textos("Himalayas, en remoto").map(t => J(t)?.jobs)), jobicy: uno("Jobicy, en remoto")?.jobs, manfred: uno("Manfred") }, hoy), ayer, hoy);
if (r.ofertas.length < 100) throw new Error("Casi ninguna fuente ha respondido: no se toca nada");
const m = mira(r.ofertas, ayer, vistas, ajustes.perfil, hoy, ajustes.prueba), msj = ajustes.perfil ? escribe(m, ajustes.perfil) : null;
const bin = (d, n) => this.helpers.prepareBinaryData(Buffer.from(JSON.stringify(d)), n, "application/json"), resumen = { dia: new Date(hoy).toISOString().slice(0, 10), ofertas: r.ofertas.length, nuevas: m.nuevas, retiradas: quitadas.size, vencidas, cuenta: r.cuenta, fallos: r.fallos };
return [{ json: { ...msj, chat: ajustes.chat || "", de: ajustes.de || "", para: ajustes.para || "", porTelegram: !!(msj && ajustes.telegram), porCorreo: !!(msj && ajustes.smtp), vistas: m.vistas, resumen }, binary: { ofertas: await bin(r.ofertas, "ofertas.json"), plazos: await bin(eures ? plazos : antes, "plazos.json"), resumen: await bin(resumen, "resumen.json") } }];`),
  guarda("Guardar las ofertas", "datos/ofertas.json", "ofertas"),
];
une(cada, cadena[0]); une("Empezar a mano", cadena[0]); cadena.forEach((n, i) => i && une(cadena[i - 1], n));
const t = si("¿Avisar por Telegram?", "porTelegram"); une("Guardar las ofertas", t);
const tele = nodo("Aviso por Telegram", "telegram", 1.2, { chatId: "={{ $('Unir y elegir').first().json.chat }}", text: "={{ $('Unir y elegir').first().json.telegram }}", additionalFields: { appendAttribution: false, parse_mode: "HTML", disable_web_page_preview: true } }, { credentials: { telegramApi: { id: "encajoTelegram01", name: "Mi bot de Telegram" } }, retryOnFail: true, maxTries: 3, waitBetweenTries: 5000 });
const c = si("¿Avisar por correo?", "porCorreo"); une(t, tele); une(t, c, 1); une(tele, c);
const mail = nodo("Aviso por correo", "emailSend", 2.1, { fromEmail: "={{ $('Unir y elegir').first().json.de }}", toEmail: "={{ $('Unir y elegir').first().json.para }}", subject: "={{ $('Unir y elegir').first().json.asunto }}", emailFormat: "html", html: "={{ $('Unir y elegir').first().json.correo }}", options: { appendAttribution: false } }, { credentials: { smtp: { id: "encajoCorreo0001", name: "Mi correo" } }, retryOnFail: true, maxTries: 3, waitBetweenTries: 5000 });
// Lo visto se guarda al final: si un aviso falla, mañana se vuelve a intentar.
const fin = codigo("Preparar lo ya visto", `const u = $("Unir y elegir").first(), bin = d => this.helpers.prepareBinaryData(Buffer.from(JSON.stringify(d)), "d.json", "application/json");
return [{ json: u.json.resumen, binary: { vistas: await bin(u.json.vistas), resumen: await bin(u.json.resumen) } }];`);
une(c, mail); une(c, fin, 1); une(mail, fin); une(fin, guarda("Guardar lo ya visto", "datos/vistas.json", "vistas")); 
const res = codigo("Preparar el resumen", `const u = $("Unir y elegir").first().json.resumen;\nreturn [{ json: u, binary: { resumen: await this.helpers.prepareBinaryData(Buffer.from(JSON.stringify(u)), "resumen.json", "application/json") } }];`); const gp = guarda("Guardar los plazos", "datos/plazos.json", "plazos"), pp = codigo("Preparar los plazos", `return [{ json: {}, binary: { plazos: $("Unir y elegir").first().binary.plazos } }];`); une("Guardar lo ya visto", pp); une(pp, gp); une(gp, res); une(res, guarda("Guardar el resumen", "datos/resumen.json", "resumen"));

const flujo = [{ id: "encajoDiario00001", name: "Encajo: ofertas de cada mañana", active: false, settings: { executionOrder: "v1", timezone: "Europe/Madrid", saveDataSuccessExecution: "none", saveManualExecutions: false }, nodes: nodos, connections: conex }];
for (const n of nodos) if (n.type.endsWith(".code")) new (Object.getPrototypeOf(async function () {}).constructor)("$", "$input", n.parameters.jsCode); // que al menos se entienda
const f = new URL("../n8n/encajo.json", import.meta.url), nuevo = JSON.stringify(flujo, null, 1) + "\n";
if (process.argv[2] === "comprueba") { if (readFileSync(f, "utf8").replace(/\r/g, "") !== nuevo) { console.error("n8n/encajo.json no está al día: ejecuta node codigo/montar.mjs"); process.exit(1); } } else writeFileSync(f, nuevo);
console.log(nodos.length, "nodos,", Math.round(nuevo.length / 1024), "KB");
