// Las ramas y los trabajos de cada una. Se reconocen por el título del anuncio, en castellano, catalán o inglés.
export const RAMAS = {
  "Hostelería y turismo": {
    "Camarero o camarera": /camarer(?!\S* de pis)|cambrer(?!\S* de pis)|barman|barista|personal (de )?(sala|restauracion|hosteleria)|runner/,
    "Cocina": /cociner|cuiner|sukaldari|(ayudante|auxiliar|ajudant|jef[ea]|cap|personal|pinche)s?( de)?( la)? (cocina|cuina)|pinche|pizzer|preparador\S* de pizza|\bchef\b|sandwicher|jef\S* de partida/,
    "Friegaplatos y office": /friegaplat|fregaplat|marmiton|(?<!back |front |head )\boffice\b(?! (manager|admin|assist))|lavaplatos|freganchin|\bsteward\b/,
    "Camarero o camarera de pisos": /(camarer|cambrer)\S* de pis|gobernant|governant|habitacion/,
    "Recepción de hotel": /recepcio\S*( \S+){0,3} (hotel|hostal|camping|alberg|apartament)|recepcionistas? de hotel|\bbotones\b|(agentes?|practicas)( de)? reservas|guest (relations|experience)|front office (intern|agent)|aparcacoches/,
    "Encargado de restaurante o sala": /(encargad|gerente|responsable|director|jef[ea]|\bcap\b)\S*( de| del| d)? ?(restaurant|sala|bar|locals?|hosteler|hotel)|maitre|(encargad|gerente|responsable)\S*( de)? cafeteria|rooms division/,
    "Turismo, guías y azafatas": /\bguias?\b|\bturism(o|e)?\b(?! y camion)|turistic|agent\S* de viat?j|agent\S* de viatges|azafat|hostess|taquill|informador|auxiliars? d.informacio|event coordinator|coordinador\S* de eventos/ },
  "Sanidad": {
    "Enfermería": /enfermer(?!ia)|infermer(?!ia)|^enfermeria|^infermeria|\berizain\b|\bdue\b|(diplomad|graduad)\S* en enfermeria|enfermeria pediatric/,
    "Auxiliar de enfermería": /(auxiliar|tecnic|\bcures aux)\S*( \S+){0,3} (enfermeria|infermeria)|\btcae\b|\btcai\b|auxiliar\S* (de clinica|sanitari)/,
    "Medicina": /(?<!(baja|baixa|equipos?|productos?|dispositivos?) )\bmedic(o|a|os|as|ina)\b(?! preventiva)|\bmetge|\bfacultativ|psiquiatr|pediatr(?!ic)|\bmir\b|ginecolog|dermatolog/,
    "Fisioterapia y terapia ocupacional": /fisioterap|terap[eu]{1,2}ta|terapia ocupacional|osteopat|quiromas/,
    "Psicología": /psicolo|psicoleg|psicoterap/,
    "Logopedia": /logoped/,
    "Odontología e higiene dental": /odontolo|\bdental|dentista|ortodon|protesic|higienista/,
    "Farmacia y óptica": /farmac|optic[oa]?\b|optometr|audioprotes|ortoped/,
    "Laboratorio y técnicos sanitarios": /laborator|radiodiagn|radiolog|anatomia patolog|electromedic|tecnic\S*( superior)?( en)? (sanitari|imagen)|celador|zelador|emergencias sanitarias|ambulanci|lab technician/,
    "Nutrición": /nutricion|dietist|dietetic/,
    "Veterinaria": /veterinari/ },
  "Cuidados y ayuda a domicilio": {
    "Cuidado de mayores": /gerocult|gericult|gerontolog|geriatri|sociosanitari|(cuidador|auxiliar|personal)\S*( \S+){0,3} (residencia|centro de dia|mayores|gent gran)|atencio a la dependencia|dependencia/,
    "Ayuda a domicilio": /ayuda (a )?dom\S*cili|ajuda (a )?domicili|\bsad\b|auxiliar\S*( de| a)? domicili|assistent\S* domiciliari|trabajador\S* familiar|treballador\S* familiar|atencio domicili|ayuda en el hogar|atencion domiciliari/,
    "Empleo de hogar": /emplead\S* (de |del )?hogar|empleat\S* de la llar|tecnic\S* del hogar|servicio domestico|intern[ao]\b|interin[ao] domestic|apoyo domestico/,
    "Cuidado de personas y asistencia personal": /cuidador|zaintzaile|asistentes? (personal|domiciliari)|assistent\S* personal|acompanante|acompanyant|canguro|niner|persona de compania/ },
  "Educación y formación": {
    "Profesorado": /profesor|professor|irakasle|\bdocente|\bmaestr|mestre\b|mestra|mestres|\bteacher|lector\S* de/,
    "Formación para el empleo": /\bformador|formacion para el empleo|formacion profesional para|\bdocen/,
    "Educación infantil": /educ\S*( \S+)? infantil|\btei\b|llar d.infants|escola bressol|escuela infantil|guarderia|puericult/,
    "Apoyo educativo y comedor": /vetllador|monitor\S*( \S+){0,3} (comedor|menjador|migdia|acogida|acollida)|refuerzo educativo|reforc educatiu|suport educatiu|tecnic\S* educ|auxiliar\S* (tecnic\S* )?educa|auxiliar\S* de conversacion|orientador\S* escolar|pedagog/,
    "Monitores de ocio y talleres": /tallerist|monitor|dinamitza|dinamiza|animador|lleure|tiempo libre|\bcasal\b|animacion sociocultural/ },
  "Social": {
    "Trabajo social": /trabaj\S* social|treball\S* social/,
    "Educación e integración social": /educador|integrad\S*r|integracion social|integracio social|socioeducat|insercio|insercion|mediador|mitjancer/,
    "Orientación laboral": /orienta(dor|cio)|prospector|tecnic\S*( \S+)?( d.)? ?(ocupacio|empleo)\b|intermediacio laboral|prelaboral|agent\S* d.ocupacio|prospeccio/,
    "Igualdad": /igualtat|igualdad|punto? lila|feminist|\bdona\b/,
    "Intervención y apoyo": /intervencio|intervencion|acompanyament|atencio(n)? directa|suport a persones|personas con movilidad|movilidad reducida|\bllar\b( \S+)? suport|atencion social|tecnic\S* social/,
    "Dirección de centros sociales": /(director|direccio|coordinador|responsable)\S*( \S+){0,4} (residenc|centre? de dia|centro de dia|inclusion|social)/ },
  "Deporte": {
    "Entrenadores y monitores deportivos": /entrenador|(monitor|instructor|tecnic|tallerist)\S*( \S+){0,4} (deport|esport|fitness|pilates|ioga|yoga|natacio|zumba|spinning|gimnas|padel|tenis|futbol|esqui|aquagym|danza|dansa)|personal trainer/,
    "Socorrismo": /socorrist|salvament/,
    "Instalaciones deportivas": /instala\S* (deportiv|esportiv)|club manager/ },
  "Limpieza": {
    "Limpieza": /limpiador|limpieza|neteja|netejador/,
    "Cristales y especialistas": /cristaler|(especialista|peon)\S*( \S+)? limpieza/,
    "Lavandería y tintorería": /lavander|bugader|tintorer|planchador|plancha/,
    "Basuras y reciclaje": /residuos|residus|escombriair|barrender|escombraries|reciclaj|recogida de basura|punto limpio|deixalleria/,
    "Control de plagas": /plagas|plagues|desinfeccion|fumigad/ },
  "Transporte y reparto": {
    "Reparto": /repartidor|reparto|repartiment|paqueter|mensajer|missatger|carter[oa]?s?\b|rider/,
    "Conducción de camión": /camion|camio\b|camioner|trailer|(carne|carnet) c\b|c\+e|gruista|volquete|cisterna|bañera/,
    "Autobús, taxi y pasajeros": /autobus|autocar|\bbus\b|taxi|\bvtc\b|viajeros|transport escolar|transporte escolar|ambulanci/,
    "Otra conducción": /conductor|chofer|xofer|transportista|\bconduct/,
    "Tráfico y logística": /jef\S* de trafico|cap de transit|logistic|transitari|agente de transporte|gestor\S* de trafico/ },
  "Almacén": {
    "Mozo o moza de almacén": /\bmozos?\b|\bmoz[oa]|mosso|mossa|almacen|magatzem|carga y descarga|\bwarehouse\b|control de stock/,
    "Carretillas": /carretill|carretoner|toreros?\b/,
    "Preparación de pedidos": /preparador\S* de (pedidos|comandes)|picking|empaquetador|embalador|empacador/ },
  "Tienda": {
    "Dependiente o dependienta": /(?<!personas? )\bdependient|dependent[ae]?s?\b|vendedor|venedor|\btiendas?\b|botig|(shop|sales) assistant|^sales associate|asesor\S* de belleza|(profesional|empleados) de (la )?venta|tecnic\S* de comerc|expen(d)?edor|gasoliner|estanco/,
    "Caja y reposición": /cajer[oa]|caixer|reponedor|reposador|reposicion|reposicio/,
    "Promoción en tienda": /promotor|punto de venta|punt de venda|degustacion/,
    "Carnicería, charcutería y pescadería": /carnicer|carnisser|charcuter|xarcuter|pescader|peixater|fruter[oa]/,
    "Encargado de tienda": /(encargad|responsable|gerente|jef[ea]|store manager)\S*( de)? (tienda|botiga|supermercado|comercio)|store manager|\barea manager/ },
  "Ventas y atención al cliente": {
    "Comercial": /comercial|delegad\S*|\bventas\b|vendes\b|\bsales\b|account (executive|manager)|\bkam\b|business develop(ment|er)|desarroll(o|ador\S*) de negocio|representante|\bsetters?\b|\bclosers?\b|asesor\S* energetic|\bcommercial\b/,
    "Teléfono y atención al cliente": /teleoperador|agentes? telefonic|teleassisten|teleasisten|encuestador|entrevistador|client success|televend|telefonista|contact center|call center|atencio(n)? (al |a la |a |de )?(client|public|usuari|ciutadan|ciudadan)|customer|help ?desk/,
    "Inmobiliaria": /inmobiliari|immobiliari|agente de la propiedad|real estate/,
    "Seguros": /seguros|assegurances|asegurad/ },
  "Oficina y administración": {
    "Administración": /admi\S{0,3}n\S{0,4}strati[vu]|administatiu|auxiliar administracio|oficinista|archivo|arxiu|grabador|tecnic\S*( \S+)? administracio|gestion administrativa|back ?office|facturacion y cobros/,
    "Recepción y secretaría": /recepcio(?!\S*( \S+){0,3} (hotel|hostal|camping))|secretari|assistant (to|manager)|office (manager|assistant)|asistente (de )?ceo/,
    "Contabilidad y finanzas": /contable|comptable|contabilidad|comptabilitat|controller|finan(ce|zas|cer|cier)|tesorer|treasury|account(ant|ing)|\btax\b|auditor|gestion? economica|\bfiscal\b|tributari|\bfp&a/,
    "Laboral y nóminas": /nominas?\b|nomin(a|es)\b|asses\S* laboral|tecnic\S*( departament)? laboral$|laboralista|asesor\S* laboral|payroll|relaciones laborales|graduad\S* social|tecnic\S* laboral\b/,
    "Recursos humanos": /recursos humanos|recursos humans|\brrhh\b|seleccion de personal|talent|recruit|people (partner|ops|operations)|human resources|\bhr (intern|admin\S*|manager|business|specialist|director|assistant)\b|\bhrbp\b|people specialist|beca people|tecnic\S* (de )?seleccion|total rewards/,
    "Compras": /compras|compres\b|comprador|procurement|purchas|sourcing|aprovisionamient|category manager/,
    "Conserjería": /conser[jg]|subaltern|ordenanza|bedel|porter\S* de finca|porter.a d.habitatge/ },
  "Construcción": {
    "Albañilería": /alban|\bpalet(a|as|es)\b|guixaire|mamposter|armador de hierro|pavimentos|encofrad|\bcanter[oa]|ferrall|oficial\S* de (primera|segunda|1|2)\S*( \S+)? (construc|obra)|yeser|escayol|marmolist|alicatad|enrajolad|solador|pladur|cubiertas|\btejad|\bteulad|oficial\S*( \S+){0,5} obra civil|replanteo|impermeabiliz|oficial\S* 1\S* ferroviari/,
    "Peón de obra": /peon\S*( \S+){0,4} (construc|obra|alban)|manobre|ayudante de obra|peo\S*( \S+){0,4} (construc|obra)/,
    "Pintura": /pintor/,
    "Jefatura y técnicos de obra": /(jef[ea]|encargad|cap|tecnic|director|reponsable|responsable)\S*( de)?( control de)?( d)? ?(equipo de )?(obras?|obre civil)\b|aparejador|arquitect\S* tecnic|topograf|(site|construction) manager|^capataz(?!\S*( \S+){0,3} (agric|vin|finca|forestal|jardin))|tecnic\S* (de )?(estudios|proyectos y obras)/,
    "Maquinaria de obra": /(maquinist|operador|conductor|palista)\S*( \S+){0,4} (excavad|retro|obra|pala|movimiento de tierra)|gruista|excavador|maquinaria de obra/,
    "Otros de construcción": /construccion|construccio|carretera|asfalt|andami|bastid|aislamient|rehabilitacion de edificios/ },
  "Electricidad, agua y clima": {
    "Electricidad": /electricist|electric[oa]?s?\b|electrici[dt]a[dt]|electriciad|electronic[oa]?s?\b|cuadrista|baja tension|baixa tensio|\blinier/,
    "Fontanería": /fontaner|lampist|lampista/,
    "Aire acondicionado, calor y frío": /climatiza|calefac|frio industrial|frigorist|frigorific|refrigerac|aire acondicionad|aire condicionat|gasista|calder[ao]s de gas/,
    "Placas solares y energía": /placas solares|fotovolta|energias renovables|renovabl|eolic|aerogenerador/,
    "Telecomunicaciones y contra incendios": /telecomunic|fibra optica|antenist|incendi/ },
  "Taller y mantenimiento": {
    "Mecánica de vehículos": /mecanic\S*( \S+){0,4} (vehicul|automov|automocion|camion|coche|moto|taller|turism|industrial(es)? \(vehic)|electromecanic\S*( \S+){0,3} (vehicul|autom)|neumatic|pneumatic|recambi|\bitv\b/,
    "Chapa y pintura": /chapist|lunas|planxist|carrosser|carrocer|pintura de vehic/,
    "Mecánica industrial": /mecanic|electromecanic|mecatronic|ajustador/,
    "Mantenimiento": /mantenimiento|manteniment|mantenedor|\breparador|\breparaci\S* de|maintenance|servicio tecnico|\bsat\b|ascensor/ },
  "Metal y madera": {
    "Soldadura": /soldador|soldadura|calderer|\btig\b|mig.mag/,
    "Tornos, fresas y CNC": /torner|fresad|\bcnc\b|mecanizad|rectificador|matricer|troquel/,
    "Cerrajería y estructuras": /cerrajer|serraller|manyà|manya\b|estructuras metalicas|(oficial\S*|trabajos)( \S+){0,2} (metal|aluminio)\b|tuber[oa]s?\b|carpinter\S*( \S+)? (metalic|alumini)|ferreter|herrer|chorreador|granallad/,
    "Carpintería": /carpinter|fuster|ebanist|trabajador\S* de la madera|muebles|mobles/,
    "Tapicería y confección": /tapicer|tapisser|cosedor|bordador|costurer|confeccion|modist|patronist|sastr|textil|cosidor/ },
  "Fábrica": {
    "Producción": /operari|operador|produccion|produccio|cadena de|linea de|\bpeon|\bpeo\b|peons\b|manipulador|envasador|empaquet|fabrica|conserver/,
    "Montaje": /montador|muntador|ensamblador|muntatge|montaje|instalador/,
    "Máquinas": /maquinist|maquinari|extrusion|inyeccion|artes graficas|arts grafiques|impresor|imprenta/,
    "Alimentación": /panader|pasteler|forner|flequer|pastisser|obrador|industria\S* alimentari|carnic(o|as)\b|enolog|bodega|elaborador/,
    "Calidad y laboratorio": /calidad|qualitat|quality|verificador|inspector\S*( \S+)? (tecnic|industrial)/,
    "Prevención de riesgos": /prevencio|prevencion|\bprl\b|seguridad y salud|riesgos laborales|riscos laborals|recursos? preventiv/,
    "Encargado de turno o producción": /(jef[ea]|encargad|responsable|cap)\S*( de)? (turno|torn|produccion|produccio|planta|linea|equipo)/ },
  "Campo y animales": {
    "Trabajo agrícola": /agricol|agricultor|tractor|recolec|podador|injertador|viverista|\bvinya|vendimi|agronom|agrari|invernader/,
    "Ganadería": /\bganad|\bgranja|vacun|porcin|\bovin|avicol|ordeno|pastor|bestiar|esquilador/,
    "Jardinería": /jardin/,
    "Monte y medio ambiente": /forestal|eficiencia energet|sostenib|medio ?ambient|medi ambient|ambiental|motosierr|desbroz|pesca\b|mariner/ },
  "Informática y datos": {
    "Programación": /programador|desarrollador(?!\S* de negocio)|(?<!\b(business|property|estate|sales|market|people|talent) )developer|software|backend|back-end|frontend|front-end|full ?-?stack|\bqa\b|tester|tech(nical)? lead|\bjava\b|\bcobol\b|solutions? architect|system architect/,
    "Sistemas y soporte": /(administrador|analista|tecnic|ingenier|enginyer)\S*( \S+)? (sistemas|sistemes)|informatic|devops|\bsre\b|soporte (tecnico|it)|suport it|microinformatic|\bredes(?! (sociales|profesionales|(de |del )?(distribucion|electric|media|baja|alta|agua|gas|saneamiento|contra|proteccion|seguridad|abastecimiento|hidraul|aere|subterr)))|administrador\S* de|cloud|(?<!(baja|baixa) )\bit\b|platform engineer|support n1|\bdba\b|(enterprise|platform|infra\S*) architect|technical support/,
    "Datos": /\b(data|analytics|datos|dades|business intelligence|databricks|etl|bi)\b/,
    "Inteligencia artificial": /machine learning|inteligencia artificial|\bai\b|\bml\b|\bia\b|\bllm/,
    "Ciberseguridad": /cibersegur|cybersecur|security (engineer|analyst)|infosec|\bsoc (analyst|technician|engineer|manager)|\biam\b|\bgrc\b|riesgos tecnologicos/,
    "Producto y proyectos": /product (manager|owner|designer)|project manager|scrum|program manager|jef\S* de proyecto|product (operations|strategist)|\bpmo\b|\bux\b/ },
  "Ingeniería, ciencia y arquitectura": {
    "Ingeniería": /ingenier|enginyer|\bengineer|digital verification|puesta en marcha/,
    "Investigación y ciencia": /investigador|quimic[oa]s?\b|biolog|cientific|\bscientist\b(?<!data scientist)/,
    "Arquitectura": /arquitect|interiorist/,
    "Delineación": /delineant|deliniant|proyectista|\bcad\b|oficina tecnica|\bbim\b/ },
  "Marketing y comunicación": {
    "Marketing": /marketing|growth|\bseo\b|\bsem\b|community|redes sociales|\bbrand\b|content/,
    "Diseño": /disenador|dissenyador|designer|grafic/,
    "Comunicación e idiomas": /(?<!tele)comunicacio|periodist|redactor|editor\b|traductor|interpret|copywriter|audiovisual/ },
  "Belleza": {
    "Peluquería": /peluquer|perruquer|\bbarber(?!a del valles)|estilist|colorist/,
    "Estética": /estetic|esteticien|manicur|depilac|masajist|maquillad/ },
  "Seguridad": {
    "Vigilancia": /vigilante|vigilant|vigilancia|seguridad privada|escolta/,
    "Porteros y control de accesos": /control\S* de acces|portero|controlador\S* (de )?acces|auxiliar\S* (de )?(control|servicios)/ },
  "Derecho y empresa": {
    "Derecho": /abogad|advocat|legal|jurid|jurist|procurador|paralegal|judicial|lawyer|licenciad\S* en derecho/,
    "Consultoría y gestión": /consultor|strategy|associate|business (analyst|operations|ops)|\bgestor|general manager|operations manager|director\S* general|director of operations|business manager|analista\S*( junior)? de operaciones/ },
};

const LISTA = Object.entries(RAMAS).flatMap(([rama, t]) => Object.entries(t).map(([n, r]) => ({ rama, n, r })));
export const RAMA_DE = Object.fromEntries(LISTA.map(x => [x.n, x.rama]));
// Palabras muy generales («operario», «conductor»): solo cuentan si el título no dice nada más concreto.
const GENERAL = new Set(["Producción", "Máquinas", "Otros de construcción", "Otra conducción", "Consultoría y gestión", "Montaje", "Intervención y apoyo"]);
const CEDE = { "Mozo o moza de almacén": ["Datos"], "Laboratorio y técnicos sanitarios": ["Medicina"], "Mecánica industrial": ["Mecánica de vehículos", "Chapa y pintura"], "Turismo, guías y azafatas": ["Mecánica de vehículos"], "Pintura": ["Chapa y pintura", "Mecánica de vehículos"], "Monitores de ocio y talleres": ["Entrenadores y monitores deportivos", "Socorrismo", "Apoyo educativo y comedor"], "Ingeniería": ["Programación", "Datos", "Sistemas y soporte", "Inteligencia artificial", "Ciberseguridad", "Jefatura y técnicos de obra"], "Trabajo agrícola": ["Mecánica industrial", "Mantenimiento"], "Dependiente o dependienta": ["Promoción en tienda"], "Encargado de turno o producción": ["Limpieza"], "Tráfico y logística": ["Compras"], "Auxiliar de enfermería": ["Cuidado de mayores"], "Comercial": ["Dependiente o dependienta"] };
// En estos trabajos lo que va detrás de «de», «para» o «sector» dice dónde se trabaja, no otro oficio: «profesor de jardinería».
const MANDA = new Set(["Educación y formación", "Tienda", "Ventas y atención al cliente", "Oficina y administración", "Limpieza", "Derecho y empresa"]);
export function trabajos(titulo) {
  let l = LISTA.map(x => ({ ...x, m: titulo.match(x.r) })).filter(x => x.m).sort((a, b) => a.m.index - b.m.index);
  const concretos = l.filter(x => !GENERAL.has(x.n)); if (concretos.length) l = concretos; else if (l.length > 1) l = l.filter(x => x.n !== "Producción");
  l = l.filter(x => !CEDE[x.n]?.some(n => l.some(y => y.n === n)));
  // «Operario de línea de productes d'estètica» trabaja en una fábrica.
  if (/^(operari|peo|manipulador)/.test(titulo) && l.length && l.every(x => ["Belleza", "Sanidad"].includes(x.rama))) return ["Producción"];
  // «Mecánico de camiones» no conduce.
  if (l.some(x => x.n === "Mecánica de vehículos") && !/conduct|chofer|xofer/.test(titulo)) l = l.filter(x => x.rama !== "Transporte y reparto");
  const p = l[0]; if (p && MANDA.has(p.rama)) l = l.filter(x => x.rama === p.rama || !/\b(de|del|d|para|per|en|sector|con|amb|al|centro)\b/.test(titulo.slice(p.m.index + p.m[0].length, x.m.index)));
  return [...new Set(l.map(x => x.n))]; }
