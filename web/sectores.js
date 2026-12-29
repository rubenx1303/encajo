// A qué se dedica cada empresa. Las de la lista están puestas a mano; el resto solo se clasifica si su nombre lo dice.
export const SECTORES = {
  "Hoteles, alojamientos y viajes": "Hesperia World;Spring Hotels;Leonardo Hotels;Pierre & Vacances;Servatur;Nobu Hotel Ibiza Bay;Nobu Hotel Madrid;Nomade Temple Ibiza;Líbere;Civitatis;Holidu;Catalonia Hotels;Sercotel;Alegria Hotels;Almanac Barcelona;MiCampus Living",
  "Restaurantes y catering": "Alsea;Grupo Rodilla;Ibersol;Muerde la Pasta;Grupo Sibuya;Proyectos Conscientes;Txots;Life Gourmet Catering;Askora;Cristina Oria",
  "Tiendas, moda y comercio": "Blue Banana;Flabelus;Veepee;Kave Home;ALE-HOP;Silbon;Cold Culture;Camper;Deichmann;Bimani;UNOde50;Núñez de Arenas;Obramat;Verdecora;Miscota;Costco;Caetano;Grupo Motor Pacífico;Bihr;Berdin;Yaba;Groupon",
  "Campo y alimentación": "La Almoraima, S.A., S.M.E.;Surexport;GAM Family;Argal;La Sirena;Supermercados La Despensa;Grupo Cuevas;Turris;Grupo Lucas",
  "Salud y cuidados": "Sanitas;Amavir;Palex Medical;Clínica Baviera;Hospitales HLA;Grupo El Castillo;Qida;Grupo Bel Edad;Los Nogales;Impress;Asispa;Atenzia;Inmunotek;Quibim;Serge Lucense;Grupo Arpada",
  "Ayuda social y discapacidad": "Ampros;Atades;Amadiba;Fundación Prode;CEAR;Abanti Sifu;Triangle Centro Especial de Empleo;Bedistic",
  "Bancos, seguros y pagos": "Seguros Atocha;Qonto;Ebury;N26;Stripe;SumUp;Bitpanda;Capchase;Belvo;Pleo;Novicap;XTB;Alan",
  "Informática y aplicaciones": "Celonis;Atlas Cloud SL;knowmad mood;Convotis Iberia;Semidynamics;Idealista;Metricool;Docplanner;Snowflake;Databricks;Datadog;MongoDB;New Relic;Typeform;Tinybird;Manychat;Wallapop;Catawiki;Krell Consulting;Mensoft Consultores;Grupo Digital;Octógono;COS Global Services;Lantek;Quipu;Okticket;Wellhub;Perk;Amenitiz;Dcycle;Scopely",
  "Energía y medio ambiente": "Eiffage Energía Sistemas;Ingeteam;Solarig;RES;Norvento;Urbaser;Cycle0;Calvià 2000",
  "Construcción y obras": "Sacyr;Sorigué;Construcciones Rubau;Cosermo;Grupo Imesapi",
  "Fábricas e industria": "Pikolin;Aciturri;Levantina;Lakmé;Emuca;Diusframi;Syclef Iberia",
  "Transporte y reparto": "Paack;Vueling;Cabify;Yego;Adeo Logistic Iberia",
  "Educación y formación": "Kids&Us;Innovamat;Clicollege;Fundación Educativa Jesuitas Centro-Este;Ucademy;SEM;Lingokids;Preply",
  "Ocio y deporte": "Fever;Forus;Fitness Park",
  "Limpieza, seguridad y otros servicios": "Clece;Trablisa;Limpiezas Costa de Calvià;Normadat;Activando",
  "Consultoría, abogados e inspecciones": "OCA Global;Solutia;Legálitas;RocaJunyent;ECIX Group",
  "Publicidad y ventas": "Smollan;Be Beyond;Seedtag",
  "Buscan gente para otras empresas": "Genda Job;Temps ETT;Grupo 360 ETT;Actual Talent;Temporing;Nexa Talent;Rebel Talent;Grupo Ysondos;Grupo Clave;SET Europa;B2B Recursos Humanos;Empleabilidad ETT;Interempleo;HHHunter;Human Factor Innovation;Human Selection;Belmonte Group;Conectando Talento;Triangle Solutions;Job&Talent",
  "Ayuntamientos y organismos públicos": "" };
export const SIN_SECTOR = "Otras empresas";
const lisa = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const DE = new Map(Object.entries(SECTORES).flatMap(([s, l]) => l.split(";").filter(Boolean).map(e => [lisa(e), s])));
const PISTAS = [["Buscan gente para otras empresas", /\bett\b|treball temporal|trabajo temporal|\bseleccio\b(?! de residus)|recursos humanos/], ["Ayuntamientos y organismos públicos", /^(ajuntament|ayuntamiento|consell comarcal|diputacio|generalitat|universi(tat|dad)|mancomunitat|mancomunidad)\b/],
  ["Salud y cuidados", /\bresidencia\b|gent gran|tercera edat|geriatr|hospital(?!et)|\bclinica|dental|centro medico|centre medic|sociosanitari|avis\b/], ["Hoteles, alojamientos y viajes", /\bhotel|\bhostal(?!eri)|\bcamping|sector turisme/], ["Restaurantes y catering", /catering|(?<!construccio i )restaura(nt|nte|cion|cio)s?\b|menjadors|cafeteria/],
  ["Limpieza, seguridad y otros servicios", /neteja|limpieza/], ["Construcción y obras", /construccio|\bobres\b|\bobras\b|reformas/], ["Transporte y reparto", /\btransport|logistic/], ["Educación y formación", /\bescola\b|\bescuela\b|\bcolegio\b|academia|\bformacio\b|\bformacion\b|ensenyament/]];
export function sectorDe(e) { const x = lisa(e || ""); return !x || /^oficina/.test(x) ? "" : DE.get(x) || (PISTAS.find(([, r]) => r.test(x)) || [""])[0]; }
