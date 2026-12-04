// Programma (Nederlands). Vertaling van data.es.js; houd beide gelijk.
const UI = {
  lang: "nl", other: {href: "../", label: "Español"},
  title: "Kerst in de Elzas · 17–21 dec 2026",
  kicker: "17 — 21 december 2026",
  h1: "Kerst<br>in de <em>Elzas</em>",
  lede: "Kastelen, vakwerkhuizen, kerstmarkten bij kaarslicht, een dag Europa-Park en fondue op 1.722 meter in Verbier.",
  facts: ["<b>6</b> personen op donderdag · <b>8</b> op vrijdag · <b>9</b> vanaf zaterdag (Hanna en Max)", "<b>5</b> dagen · <b>4</b> hotels"],
  countdown: {many: "Nog <b>{n}</b> dagen", one: "Morgen vertrekken we!", during: "Onderweg!", after: "Tot de volgende keer"},
  day: "Dag", routeDay: "Route van de dag in Google Maps", maps: "Google Maps", route: "Route", web: "Website",
  hotelsTitle: "Waar we slapen", hotelsSub: "Vier hotels, van de Franche-Comté tot het Zwarte Woud.",
  footer: "Programma voor de groep · Reistijden zijn schattingen (zonder verkeer); open de route in Google Maps voor de actuele tijd.<br>Eigen illustraties.",
  updated: "Bijgewerkt: {d}"
};
const UPDATED = "2026-12-04";
const DAYS = [
 { id:"do-17", date:"Donderdag 17 dec", title:"Van de Middellandse Zee naar de Franche-Comté", art:"rhone",
   sum:"≈ 8 uur rijden, met een lunchstop in het Rhônedal",
   route:["Mandelieu-la-Napoule, France","Château des Fines Roches, Châteauneuf-du-Pape","Château de la Dame Blanche, Geneuille"],
   stops:[
    {t:"09:00", k:"drive", h:"Vertrek uit Mandelieu", p:"A8 en A7 naar het noorden, ≈ 3 uur tot het Rhônedal."},
    {t:"13:00", tag:"Lunch · tafel vastgehouden", h:"Château des Fines Roches", p:"Châteauneuf-du-Pape, tussen de wijngaarden. Tafel voor 6 om 13:00; definitief zodra creditcard en telefoonnummer zijn doorgegeven.", map:"Château des Fines Roches, Châteauneuf-du-Pape", tel:"+33 4 90 83 70 23", web:"https://chateaufinesroches.com/"},
    {t:"15:00", k:"drive", h:"Door naar Geneuille", p:"≈ 4 uur via de A7 en A36, langs Lyon en Besançon."},
    {t:"20:00", k:"hi", tag:"Diner op het kasteel", h:"Château de la Dame Blanche", p:"Eenvoudig à la carte diner voor 6. Overnachting in 1 Prestige + 2 Charme (met extra bed).", map:"Château de la Dame Blanche, Geneuille", tel:"+33 3 81 57 64 64", ig:"chateaudeladameblanche"}
   ]},
 { id:"vr-18", date:"Vrijdag 18 dec", title:"Riquewihr en Straatsburg bij avond", art:"strasbourg",
   sum:"Het mooiste dorp van de Elzas en de kersthoofdstad",
   route:["Château de la Dame Blanche, Geneuille","EuroAirport Basel-Mulhouse-Freiburg","Riquewihr","Strasbourg Cathedral","Domaine du Landsberg, Barr"],
   stops:[
    {t:"08:00", k:"drive", h:"Ontbijt en vertrek", p:"A36 langs Montbéliard en Belfort naar Mulhouse (≈ 1½ uur), dan de A35 zuidwaarts naar de luchthaven."},
    {t:"09:50", k:"hi", tag:"Eva komt erbij", h:"EuroAirport Basel-Mulhouse", p:"Eva landt rond 09:45 met KLM uit Amsterdam. Daarna ≈ 1 uur noordwaarts via Mulhouse en Colmar naar Riquewihr.", map:"EuroAirport Basel-Mulhouse-Freiburg"},
    {t:"11:00", tag:"Wandelen", h:"Riquewihr", p:"Vakwerkhuizen, de Dolder-poort en de kerstmarkt tussen de wijngaarden.", map:"Dolder, Riquewihr", ig:"riquewihr"},
    {t:"12:00", tag:"Lunch", h:"À la Couronne", p:"13 rue de la Couronne · tarte flambée, 8 personen. Doorlopend open: zonder reservering gewoon binnenlopen.", map:"À la Couronne, 13 rue de la Couronne, Riquewihr", tel:"+33 3 89 49 02 12"},
    {t:"12:50", k:"drive", h:"Naar Straatsburg", p:"≈ 1 uur. Parkeren bij de kathedraal."},
    {t:"14:00", k:"hi", tag:"Rondvaart", h:"Batorama · Red Tour", p:"14:00–15:15 door Petite France en de Europese wijk. Instappen: Place du Marché aux Poissons.", map:"Batorama, Place du Marché aux Poissons, Strasbourg", ig:"batorama"},
    {t:"15:00", tag:"Kerstmarkten", h:"Christkindelsmärik", p:"Kathedraal, Place Kléber en de grote kerstboom. De lichtjes gaan rond 16:45 aan.", map:"Place Kléber, Strasbourg", ig:"christkindelsmarik"},
    {t:"18:30", tag:"Diner · 18:30 · 8 personen", h:"Chez Yvonne", p:"10 rue du Sanglier · de klassieke choucroute van Straatsburg.", map:"Chez Yvonne, 10 rue du Sanglier, Strasbourg", ig:"strasbourg"},
    {t:"20:30", k:"drive", h:"Naar Barr · Domaine du Landsberg", p:"≈ 40 min via de A35."}
   ]},
 { id:"za-19", date:"Zaterdag 19 dec", title:"Colmar, Kaysersberg en het Zwarte Woud", art:"colmar",
   sum:"Petite Venise, een kasteelruïne en de Rijn over · Hanna en Max sluiten aan",
   route:["Domaine du Landsberg, Barr","Petite Venise, Colmar","Kaysersberg","Bord'eau, Colmar","Kirchers Park Hotel, Endingen am Kaiserstuhl"],
   stops:[
    {t:"09:00", k:"drive", h:"Ontbijt en vertrek", p:"≈ 40 min naar Colmar."},
    {t:"10:00", tag:"Wandelen", h:"Colmar", p:"De kerstmarkten en Petite Venise, met de gekleurde huizen langs het water.", map:"Petite Venise, Colmar", ig:"colmar"},
    {t:"12:10", k:"drive", h:"Naar Kaysersberg", p:"≈ 15 min."},
    {t:"12:30", tag:"Lunch", h:"Au Lion d'Or", p:"66 rue du Général-de-Gaulle, Kaysersberg.", map:"Au Lion d'Or, 66 rue du Général de Gaulle, Kaysersberg", tel:"+33 3 89 48 70 63"},
    {t:"14:00", tag:"Wandelen", h:"Kaysersberg", p:"Naar de kasteelruïne, de versterkte brug over de Weiss en de markt. Rond 16:30 terug naar Colmar.", map:"Château de Kaysersberg", ig:"kaysersberg"},
    {t:"19:00", k:"hi", tag:"Diner · 9 personen", h:"Bord'eau", p:"17 rue de la Poissonnerie, Colmar.", map:"Bord'eau, 17 rue de la Poissonnerie, Colmar"},
    {t:"21:00", k:"drive", h:"Naar Kirchers Park, Duitsland", p:"≈ 35 min, over de Rijn naar Endingen am Kaiserstuhl. Nacht 1 van 2."}
   ]},
 { id:"zo-20", date:"Zondag 20 dec", title:"Europa-Park en thermen", art:"park",
   sum:"Twee plannen, twee auto's: achtbanen of sauna",
   route:["Kirchers Park Hotel, Endingen am Kaiserstuhl","Europa-Park, Rust"],
   stops:[
    {t:"09:00", tag:"Ochtend", h:"Ontbijt in Kirchers Park", p:"Daarna splitsen we in twee auto's."},
    {t:"10:30", k:"hi", tag:"Plan A · 8 tickets", h:"Europa-Park, Rust", p:"Max rijdt de groep (≈ 25 min). Open van 11:00 tot minstens 19:00. Tickets als pdf: op de telefoon of geprint.", map:"Europa-Park, Rust", ig:"europapark", web:"https://www.europapark.de/"},
    {t:"10:30", tag:"Plan B · Julius", h:"Vita Classica, Bad Krozingen", p:"≈ 40 min. Thermale baden en saunaparadijs (10:00–23:00, sauna zonder badkleding).", map:"Vita Classica Therme, Bad Krozingen", ig:"vitaclassica"},
    {t:"19:30", tag:"Avond", h:"Samen dineren", p:"Terug in Kirchers Park, diner en nacht 2.", map:"Kirchers Park Hotel, Endingen am Kaiserstuhl", tel:"+49 7642 9190"}
   ]},
 { id:"ma-21", date:"Maandag 21 dec", title:"Fondue op 1.722 m in Verbier", art:"alps",
   sum:"De Zwitserse Alpen · Leonor rijdt terug naar Mandelieu via de Grote Sint-Bernhard",
   route:["Kirchers Park Hotel, Endingen am Kaiserstuhl","Basel","Bern","Lausanne","Martigny","Verbier"],
   stops:[
    {t:"07:00", k:"drive", h:"Vertrek naar Zwitserland", p:"Bazel, Bern, Lausanne, Martigny en Le Châble, ≈ 4½ uur. Laatste 20 min bergweg. Zwitsers vignet en winterbanden."},
    {t:"11:30", tag:"Aankomst", h:"Verbier", p:"Openbare parkeerplaats. Julius, Max en Eva gaan skiën vanaf Médran.", map:"Médran, Verbier", ig:"verbier"},
    {t:"12:30", k:"hi", tag:"Lunch · 9 personen · bevestigd", h:"Chez Dany", p:"Hameau de Clambin 10, op 1.722 m, bekend om de fondue. Groep van Leonor: 15 min lopen vanaf bushalte La Tinte (Chemin de Clambin), met sneeuwbestendige schoenen; met de auto kom je er niet. De skiërs komen via de piste.", map:"Chez Dany, Clambin, Verbier", tel:"+41 27 771 25 24", ig:"chezdany"},
    {t:"15:00", k:"hi", tag:"Terug naar huis", h:"Leonor rijdt terug naar Mandelieu", p:"≈ 5½ uur via de Grote Sint-Bernhardtunnel, Aosta en de Ligurische kust. Aankomst rond 20:45 — zie de route hieronder.", route:["Verbier","Grand Saint Bernard Tunnel","Aosta","Savona","Mandelieu-la-Napoule"]},
    {t:"16:30", tag:"Middag", h:"Skiën tot sluitingstijd", p:"Julius, Max en Eva skiën verder; vannacht Verbier of Cervinia (nog beslissen)."}
   ],
   table:{ title:"Route van Leonor · Verbier → Mandelieu", rows:[
    ["15:00","Verbier","Afdalen naar Le Châble (≈ 20 min), richting Sembrancher en Grand-Saint-Bernard (E27)"],
    ["16:05","Grote Sint-Bernhardtunnel","Grens Zwitserland → Italië, tol. Klimt naar ≈ 1.900 m: winterbanden en sneeuwkettingen"],
    ["16:50","Aosta","A5 richting Torino; bij Turijn de A6 richting Savona"],
    ["18:50","Savona","A10 richting Ventimiglia langs de kust. Goed moment om te tanken"],
    ["20:15","Ventimiglia","A8 richting Nice / Cannes, afrit Mandelieu-la-Napoule"],
    ["20:45","Mandelieu","Thuis. Laat even weten dat je er bent!"]
   ]}}
];

const HOTELS = [
  {d:"17 → 18 dec", h:"Château de la Dame Blanche", p:"Geneuille, bij Besançon · 19e-eeuws kasteel in een park", map:"Château de la Dame Blanche, Geneuille"},
  {d:"18 → 19 dec", h:"Domaine du Landsberg", p:"Barr, aan de voet van de Mont Sainte-Odile · inchecken vanaf 17:00", map:"Domaine du Landsberg, Barr"},
  {d:"19 → 21 dec", h:"Kirchers Park & Wellnesshotel", p:"Endingen am Kaiserstuhl · spa en uitvalsbasis voor Europa-Park", map:"Kirchers Park Hotel, Endingen am Kaiserstuhl"},
  {d:"21 → 23 dec", h:"Verbier (nog boeken)", p:"Voor Julius, Max en Eva · Les Chamois of Mirabeau", map:"Verbier"}
];
