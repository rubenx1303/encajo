// Saca el texto de un PDF, un Word (.docx), un LibreOffice (.odt) o un .txt sin enviarlo a ningún sitio.
const AVISO = m => Object.assign(new Error(m), { aviso: true }), entidades = t => t.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&#(x?)([\da-f]+);/gi, (_, x, n) => String.fromCodePoint(parseInt(n, x ? 16 : 10))).replace(/&amp;/g, "&");
// Word y LibreOffice guardan un zip con el texto dentro.
export async function delZip(datos, nombre) { const v = new DataView(datos.buffer, datos.byteOffset, datos.byteLength); let e = datos.length - 22; while (e >= 0 && v.getUint32(e, true) !== 0x06054b50) e--; if (e < 0) return null;
  for (let i = v.getUint32(e + 16, true), n = v.getUint16(e + 10, true); n--;) { const modo = v.getUint16(i + 10, true), largo = v.getUint32(i + 20, true), ln = v.getUint16(i + 28, true), sitio = v.getUint32(i + 42, true);
    if (new TextDecoder().decode(datos.subarray(i + 46, i + 46 + ln)) === nombre) { const d = sitio + 30 + v.getUint16(sitio + 26, true) + v.getUint16(sitio + 28, true), t = datos.subarray(d, d + largo); return new Response(modo ? new Blob([t]).stream().pipeThrough(new DecompressionStream("deflate-raw")) : t).text(); }
    i += 46 + ln + v.getUint16(i + 30, true) + v.getUint16(i + 32, true); } return null; }
export const deWord = x => entidades(x.replace(/<mc:Fallback>[\s\S]*?<\/mc:Fallback>|<w:(instrText|delText)[ >][\s\S]*?<\/w:\1>/g, "").replace(/<w:(tab|br|cr)\b[^>]*>/g, (_, t) => t === "tab" ? " " : "\n").replace(/<\/w:p>/g, "\n").replace(/<w:noBreakHyphen\/>/g, "-").replace(/<[^>]+>/g, ""));
export const deLibre = x => entidades(x.replace(/^[\s\S]*?<office:body>/, "").replace(/<text:(tab|s)\b[^>]*>/g, " ").replace(/<text:line-break\/>|<\/text:(p|h)>/g, "\n").replace(/<[^>]+>/g, ""));
// Hay PDF que guardan la tilde aparte («cafe0s»), juntan letras en una («ﬁ») o parten palabras al final de la línea.
export const arregla = t => t.normalize("NFKC").replace(/[\u0000-\u0008\u000e-\u001f\u00ad]/g, "").replace(/(\p{L}{2})\d(?=\p{L})/gu, "$1").replace(/(\p{Ll}{2})[-‐]\n(?=\p{Ll}{2})/gu, "$1");
async function dePdf(datos) { const pdf = await import("./pdfjs.js"); pdf.GlobalWorkerOptions.workerSrc = new URL("./pdfjs-worker.js", import.meta.url).href; let t = "";
  try { const d = await pdf.getDocument({ data: datos, verbosity: 0 }).promise; for (let i = 1; i <= Math.min(d.numPages, 15); i++) t += (await (await d.getPage(i)).getTextContent()).items.map(x => x.str + (x.hasEOL ? "\n" : "")).join("") + "\n"; }
  catch (e) { throw AVISO(e.name === "PasswordException" ? "Ese PDF tiene contraseña. Quítasela y vuelve a subirlo." : "Ese PDF no se puede abrir. Prueba con otro archivo o pega el texto."); }
  return t; }
export async function textoDe(archivo) {
  if (archivo.size > 15e6) throw AVISO("Ese archivo pesa demasiado. Tiene que ocupar menos de 15 MB.");
  const datos = new Uint8Array(await archivo.arrayBuffer()), empieza = [...datos.subarray(0, 8)].map(b => b.toString(16).padStart(2, "0")).join(""); let t = "";
  // Se mira lo que hay dentro, no cómo se llama.
  if (new TextDecoder("latin1").decode(datos.subarray(0, 1024)).includes("%PDF-")) { t = arregla(await dePdf(datos)); if (t.replace(/\s/g, "").length < 60) throw AVISO("Ese PDF es una foto y no tiene letras que leer. Súbelo en Word o guárdalo como PDF desde el programa donde lo hiciste."); }
  else if (empieza.startsWith("504b0304")) { let x = null; try { x = await delZip(datos, "word/document.xml"); t = x ? deWord(x) : (x = await delZip(datos, "content.xml")) ? deLibre(x) : ""; } catch { throw AVISO("Ese archivo está dañado y no se puede leer."); } if (!x) throw AVISO("Ese archivo no es un Word. Guárdalo como PDF y súbelo."); }
  else if (empieza === "d0cf11e0a1b11ae1") throw AVISO("Ese Word es del formato antiguo (.doc). Ábrelo, guárdalo como PDF o .docx y súbelo.");
  else if (/\.txt$/i.test(archivo.name) || archivo.type === "text/plain") { t = new TextDecoder().decode(datos); if (t.includes("\ufffd")) t = new TextDecoder("windows-1252").decode(datos); }
  else throw AVISO("Ese archivo no lo sé leer. Sube un PDF, un Word o un texto.");
  if (t.trim().length < 60) throw AVISO("Ese archivo casi no tiene texto."); return t; }
