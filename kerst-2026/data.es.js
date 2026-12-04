// Programa (español) – fuente. data.nl.js es la traducción; mantener ambos iguales.
const UI = {
  lang: "es", other: {href: "nl/", label: "Nederlands"},
  title: "Navidad en Alsacia · 17–21 dic 2026",
  kicker: "17 — 21 diciembre 2026",
  h1: "Navidad<br>en <em>Alsacia</em>",
  lede: "Castillos, casas de entramado, mercados navideños a la luz de las velas, un día en Europa-Park y fondue a 1.722 metros en Verbier.",
  facts: ["<b>6</b> personas el jueves · <b>8</b> el viernes · <b>9</b> desde el sábado (Hanna y Max)", "<b>5</b> días · <b>4</b> hoteles"],
  countdown: {many: "Faltan <b>{n}</b> días", one: "¡Mañana salimos!", during: "¡En camino!", after: "Hasta la próxima"},
  day: "Día", routeDay: "Ruta del día en Google Maps", maps: "Google Maps", route: "Ruta", web: "Web",
  hotelsTitle: "Dónde dormimos", hotelsSub: "Cuatro hoteles, del Franco Condado a la Selva Negra.",
  footer: "Programa para el grupo · Tiempos de viaje aproximados (sin tráfico); abre la ruta en Google Maps para el tiempo real.<br>Ilustraciones originales.",
  updated: "Actualizado: {d}"
};
const UPDATED = "2026-12-04";
const DAYS = [
 { id:"jue-17", date:"Jueves 17 dic", title:"Del Mediterráneo al Franco Condado", art:"rhone",
   sum:"≈ 8 h al volante, con parada para comer en el valle del Ródano",
   route:["Mandelieu-la-Napoule, France","Château des Fines Roches, Châteauneuf-du-Pape","Château de la Dame Blanche, Geneuille"],
   stops:[
    {t:"09:00", k:"drive", h:"Salida de Mandelieu", p:"A8 y A7 hacia el norte, ≈ 3 h hasta el valle del Ródano."},
    {t:"13:00", tag:"Comida · mesa reservada", h:"Château des Fines Roches", p:"Châteauneuf-du-Pape, entre viñedos. Mesa para 6 a las 13:00; definitiva en cuanto demos la tarjeta y el teléfono.", map:"Château des Fines Roches, Châteauneuf-du-Pape", tel:"+33 4 90 83 70 23", web:"https://chateaufinesroches.com/"},
    {t:"15:00", k:"drive", h:"Hacia Geneuille", p:"≈ 4 h por la A7 y la A36, pasando Lyon y Besanzón."},
    {t:"20:00", k:"hi", tag:"Cena en el castillo", h:"Château de la Dame Blanche", p:"Cena sencilla a la carta para 6. Noche en 1 Prestige + 2 Charme (con cama supletoria).", map:"Château de la Dame Blanche, Geneuille", tel:"+33 3 81 57 64 64", ig:"chateaudeladameblanche"}
   ]},
 { id:"vie-18", date:"Viernes 18 dic", title:"Riquewihr y Estrasburgo de noche", art:"strasbourg",
   sum:"El pueblo más bonito de Alsacia y la capital de la Navidad",
   route:["Château de la Dame Blanche, Geneuille","EuroAirport Basel-Mulhouse-Freiburg","Riquewihr","Strasbourg Cathedral","Domaine du Landsberg, Barr"],
   stops:[
    {t:"08:00", k:"drive", h:"Desayuno y salida", p:"A36 por Montbéliard y Belfort hasta Mulhouse (≈ 1½ h), después la A35 hacia el sur hasta el aeropuerto."},
    {t:"09:50", k:"hi", tag:"Llega Eva", h:"EuroAirport Basilea-Mulhouse", p:"Eva aterriza hacia las 09:45 con KLM desde Ámsterdam. Después ≈ 1 h hacia el norte por Mulhouse y Colmar hasta Riquewihr.", map:"EuroAirport Basel-Mulhouse-Freiburg"},
    {t:"11:00", tag:"Paseo", h:"Riquewihr", p:"Casas de entramado, la puerta del Dolder y el mercado navideño entre viñedos.", map:"Dolder, Riquewihr", ig:"riquewihr"},
    {t:"12:00", tag:"Comida", h:"À la Couronne", p:"13 rue de la Couronne · tarte flambée, 8 personas. Servicio continuo: si no hay reserva, se va sin más.", map:"À la Couronne, 13 rue de la Couronne, Riquewihr", tel:"+33 3 89 49 02 12"},
    {t:"12:50", k:"drive", h:"Rumbo a Estrasburgo", p:"≈ 1 h. Aparcar cerca de la catedral."},
    {t:"14:00", k:"hi", tag:"En barco", h:"Batorama · Red Tour", p:"14:00–15:15 por la Petite France y el barrio europeo. Embarque: Place du Marché aux Poissons.", map:"Batorama, Place du Marché aux Poissons, Strasbourg", ig:"batorama"},
    {t:"15:00", tag:"Mercados", h:"Christkindelsmärik", p:"Catedral, Place Kléber y el gran abeto. Las luces se encienden hacia las 16:45.", map:"Place Kléber, Strasbourg", ig:"christkindelsmarik"},
    {t:"18:30", tag:"Cena · 18:30 · 8 personas", h:"Chez Yvonne", p:"10 rue du Sanglier · la choucroute clásica de Estrasburgo.", map:"Chez Yvonne, 10 rue du Sanglier, Strasbourg", ig:"strasbourg"},
    {t:"20:30", k:"drive", h:"A Barr · Domaine du Landsberg", p:"≈ 40 min por la A35."}
   ]},
 { id:"sab-19", date:"Sábado 19 dic", title:"Colmar, Kaysersberg y la Selva Negra", art:"colmar",
   sum:"Petite Venise, ruinas de castillo y cruzar el Rin · Hanna y Max se unen",
   route:["Domaine du Landsberg, Barr","Petite Venise, Colmar","Kaysersberg","Bord'eau, Colmar","Kirchers Park Hotel, Endingen am Kaiserstuhl"],
   stops:[
    {t:"09:00", k:"drive", h:"Desayuno y salida", p:"≈ 40 min hasta Colmar."},
    {t:"10:00", tag:"Paseo", h:"Colmar", p:"Los mercados navideños y la Petite Venise, con sus casas de colores sobre el canal.", map:"Petite Venise, Colmar", ig:"colmar"},
    {t:"12:10", k:"drive", h:"A Kaysersberg", p:"≈ 15 min."},
    {t:"12:30", tag:"Comida", h:"Au Lion d'Or", p:"66 rue du Général-de-Gaulle, Kaysersberg.", map:"Au Lion d'Or, 66 rue du Général de Gaulle, Kaysersberg", tel:"+33 3 89 48 70 63"},
    {t:"14:00", tag:"Paseo", h:"Kaysersberg", p:"Subir al castillo en ruinas, el puente fortificado sobre el Weiss y el mercado. Hacia las 16:30, vuelta a Colmar.", map:"Château de Kaysersberg", ig:"kaysersberg"},
    {t:"19:00", k:"hi", tag:"Cena · 9 personas", h:"Bord'eau", p:"17 rue de la Poissonnerie, Colmar.", map:"Bord'eau, 17 rue de la Poissonnerie, Colmar"},
    {t:"21:00", k:"drive", h:"A Kirchers Park, Alemania", p:"≈ 35 min cruzando el Rin hasta Endingen am Kaiserstuhl. Noche 1 de 2."}
   ]},
 { id:"dom-20", date:"Domingo 20 dic", title:"Europa-Park y termas", art:"park",
   sum:"Dos planes, dos coches: montañas rusas o saunas",
   route:["Kirchers Park Hotel, Endingen am Kaiserstuhl","Europa-Park, Rust"],
   stops:[
    {t:"09:00", tag:"Mañana", h:"Desayuno en Kirchers Park", p:"Después nos separamos en dos coches."},
    {t:"10:30", k:"hi", tag:"Plan A · 8 entradas", h:"Europa-Park, Rust", p:"Max lleva al grupo (≈ 25 min). Abierto de 11:00 hasta al menos las 19:00. Entradas en PDF: en el móvil o impresas.", map:"Europa-Park, Rust", ig:"europapark", web:"https://www.europapark.de/"},
    {t:"10:30", tag:"Plan B · Julius", h:"Vita Classica, Bad Krozingen", p:"≈ 40 min. Baños termales y paraíso de saunas (10:00–23:00, sauna sin bañador).", map:"Vita Classica Therme, Bad Krozingen", ig:"vitaclassica"},
    {t:"19:30", tag:"Noche", h:"Cena todos juntos", p:"De vuelta en Kirchers Park, cena y noche 2.", map:"Kirchers Park Hotel, Endingen am Kaiserstuhl", tel:"+49 7642 9190"}
   ]},
 { id:"lun-21", date:"Lunes 21 dic", title:"Fondue a 1.722 m en Verbier", art:"alps",
   sum:"Los Alpes suizos · Leonor vuelve a Mandelieu por el Gran San Bernardo",
   route:["Kirchers Park Hotel, Endingen am Kaiserstuhl","Basel","Bern","Lausanne","Martigny","Verbier"],
   stops:[
    {t:"07:00", k:"drive", h:"Salida hacia Suiza", p:"Basilea, Berna, Lausana, Martigny y Le Châble, ≈ 4½ h. Últimos 20 min de carretera de montaña. Viñeta suiza y neumáticos de invierno."},
    {t:"11:30", tag:"Llegada", h:"Verbier", p:"Aparcamiento público. Julius, Max y Eva salen a esquiar desde Médran.", map:"Médran, Verbier", ig:"verbier"},
    {t:"12:30", k:"hi", tag:"Comida · 9 personas · confirmado", h:"Chez Dany", p:"Hameau de Clambin 10, a 1.722 m, famoso por su fondue. Grupo de Leonor: 15 min a pie desde la parada La Tinte (Chemin de Clambin), con calzado para nieve; no se llega en coche. Los esquiadores llegan por la pista.", map:"Chez Dany, Clambin, Verbier", tel:"+41 27 771 25 24", ig:"chezdany"},
    {t:"15:00", k:"hi", tag:"Vuelta a casa", h:"Leonor regresa a Mandelieu", p:"≈ 5½ h por el túnel del Gran San Bernardo, Aosta y la costa ligur. Llegada hacia las 20:45 — ver la ruta abajo.", route:["Verbier","Grand Saint Bernard Tunnel","Aosta","Savona","Mandelieu-la-Napoule"]},
    {t:"16:30", tag:"Tarde", h:"Esquí hasta el cierre", p:"Julius, Max y Eva siguen esquiando; esta noche, Verbier o Cervinia (por decidir)."}
   ],
   table:{ title:"Ruta de Leonor · Verbier → Mandelieu", rows:[
    ["15:00","Verbier","Bajar a Le Châble (≈ 20 min), dirección Sembrancher y Grand-Saint-Bernard (E27)"],
    ["16:05","Túnel del Gran San Bernardo","Frontera Suiza → Italia, peaje. Sube a ≈ 1.900 m: neumáticos de invierno y cadenas"],
    ["16:50","Aosta","A5 dirección Torino; en Turín, A6 dirección Savona"],
    ["18:50","Savona","A10 dirección Ventimiglia por la costa. Buen sitio para gasolina"],
    ["20:15","Ventimiglia","A8 dirección Niza / Cannes, salida Mandelieu-la-Napoule"],
    ["20:45","Mandelieu","En casa. ¡Avisa cuando llegues!"]
   ]}}
];

const HOTELS = [
  {d:"17 → 18 dic", h:"Château de la Dame Blanche", p:"Geneuille, junto a Besanzón · castillo del siglo XIX en un parque", map:"Château de la Dame Blanche, Geneuille"},
  {d:"18 → 19 dic", h:"Domaine du Landsberg", p:"Barr, a los pies del Mont Sainte-Odile · check-in desde las 17:00", map:"Domaine du Landsberg, Barr"},
  {d:"19 → 21 dic", h:"Kirchers Park & Wellnesshotel", p:"Endingen am Kaiserstuhl · spa y base para Europa-Park", map:"Kirchers Park Hotel, Endingen am Kaiserstuhl"},
  {d:"21 → 23 dic", h:"Verbier (por reservar)", p:"Para Julius, Max y Eva · Les Chamois o Mirabeau", map:"Verbier"}
];
