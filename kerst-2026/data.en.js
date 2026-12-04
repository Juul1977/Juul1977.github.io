// Programme (English). Translation of data.es.js; keep all three in step.
const UI = {
  lang: "en", other: {href: "../", label: "Español"},
  title: "Christmas in Alsace · 17–21 Dec 2026",
  kicker: "17 — 21 December 2026",
  h1: "Christmas<br>in <em>Alsace</em>",
  lede: "Castles, half-timbered houses, candlelit Christmas markets, a day at Europa-Park and fondue at 1,722 metres in Verbier.",
  facts: ["<b>6</b> people on Thursday · <b>8</b> on Friday · <b>9</b> from Saturday (Hanna and Max)", "<b>5</b> days · <b>4</b> hotels"],
  countdown: {many: "<b>{n}</b> days to go", one: "We leave tomorrow!", during: "On our way!", after: "Until next time"},
  day: "Day", routeDay: "Today's route in Google Maps", maps: "Google Maps", route: "Route", web: "Website",
  hotelsTitle: "Where we sleep", hotelsSub: "Four hotels, from Franche-Comté to the Black Forest.",
  footer: "Programme for the group · Driving times are estimates (no traffic); open the route in Google Maps for live times.<br>Original illustrations.",
  updated: "Updated: {d}"
};
const UPDATED = "2026-12-04";
const DAYS = [
 { id:"thu-17", date:"Thursday 17 Dec", title:"From the Mediterranean to Franche-Comté", art:"rhone",
   sum:"≈ 8 h on the road, with a lunch stop in the Rhône valley",
   route:["Mandelieu-la-Napoule, France","Château des Fines Roches, Châteauneuf-du-Pape","Château de la Dame Blanche, Geneuille"],
   stops:[
    {t:"09:00", k:"drive", h:"Leave Mandelieu", p:"North on the A8 and A7, ≈ 3 h to the Rhône valley."},
    {t:"13:00", tag:"Lunch · table held", h:"Château des Fines Roches", p:"Châteauneuf-du-Pape, among the vineyards. Table for 6 at 13:00; final once we give a card and phone number.", map:"Château des Fines Roches, Châteauneuf-du-Pape", tel:"+33 4 90 83 70 23", web:"https://chateaufinesroches.com/"},
    {t:"15:00", k:"drive", h:"On to Geneuille", p:"≈ 4 h via the A7 and A36, past Lyon and Besançon."},
    {t:"20:00", k:"hi", tag:"Dinner at the château", h:"Château de la Dame Blanche", p:"Simple à la carte dinner for 6. Night in 1 Prestige + 2 Charme rooms (with an extra bed).", map:"Château de la Dame Blanche, Geneuille", tel:"+33 3 81 57 64 64", ig:"chateaudeladameblanche"}
   ]},
 { id:"fri-18", date:"Friday 18 Dec", title:"Riquewihr and Strasbourg by night", art:"strasbourg",
   sum:"The prettiest village in Alsace and the capital of Christmas",
   route:["Château de la Dame Blanche, Geneuille","EuroAirport Basel-Mulhouse-Freiburg","Riquewihr","Strasbourg Cathedral","Domaine du Landsberg, Barr"],
   stops:[
    {t:"08:00", k:"drive", h:"Breakfast and departure", p:"A36 past Montbéliard and Belfort to Mulhouse (≈ 1½ h), then south on the A35 to the airport."},
    {t:"09:50", k:"hi", tag:"Eva joins", h:"EuroAirport Basel-Mulhouse", p:"Eva lands around 09:45 on KLM from Amsterdam. Then ≈ 1 h north via Mulhouse and Colmar to Riquewihr.", map:"EuroAirport Basel-Mulhouse-Freiburg"},
    {t:"11:00", tag:"Walk", h:"Riquewihr", p:"Half-timbered houses, the Dolder gate and the Christmas market among the vineyards.", map:"Dolder, Riquewihr", ig:"riquewihr"},
    {t:"12:00", tag:"Lunch", h:"À la Couronne", p:"13 rue de la Couronne · tarte flambée, 8 people. Open all day: without a booking, just walk in.", map:"À la Couronne, 13 rue de la Couronne, Riquewihr", tel:"+33 3 89 49 02 12"},
    {t:"12:50", k:"drive", h:"To Strasbourg", p:"≈ 1 h. Park near the cathedral."},
    {t:"14:00", k:"hi", tag:"Boat trip", h:"Batorama · Red Tour", p:"14:00–15:15 through Petite France and the European quarter. Boarding: Place du Marché aux Poissons.", map:"Batorama, Place du Marché aux Poissons, Strasbourg", ig:"batorama"},
    {t:"15:00", tag:"Markets", h:"Christkindelsmärik", p:"The cathedral, Place Kléber and the great Christmas tree. The lights come on around 16:45.", map:"Place Kléber, Strasbourg", ig:"christkindelsmarik"},
    {t:"18:30", tag:"Dinner · 18:30 · 8 people", h:"Chez Yvonne", p:"10 rue du Sanglier · Strasbourg's classic choucroute.", map:"Chez Yvonne, 10 rue du Sanglier, Strasbourg", ig:"strasbourg"},
    {t:"20:30", k:"drive", h:"To Barr · Domaine du Landsberg", p:"≈ 40 min via the A35."}
   ]},
 { id:"sat-19", date:"Saturday 19 Dec", title:"Colmar, Kaysersberg and the Black Forest", art:"colmar",
   sum:"Petite Venise, a castle ruin and across the Rhine · Hanna and Max join",
   route:["Domaine du Landsberg, Barr","Petite Venise, Colmar","Kaysersberg","Bord'eau, Colmar","Kirchers Park Hotel, Endingen am Kaiserstuhl"],
   stops:[
    {t:"09:00", k:"drive", h:"Breakfast and departure", p:"≈ 40 min to Colmar."},
    {t:"10:00", tag:"Walk", h:"Colmar", p:"The Christmas markets and Petite Venise, with its coloured houses along the canal.", map:"Petite Venise, Colmar", ig:"colmar"},
    {t:"12:10", k:"drive", h:"To Kaysersberg", p:"≈ 15 min."},
    {t:"12:30", tag:"Lunch", h:"Au Lion d'Or", p:"66 rue du Général-de-Gaulle, Kaysersberg.", map:"Au Lion d'Or, 66 rue du Général de Gaulle, Kaysersberg", tel:"+33 3 89 48 70 63"},
    {t:"14:00", tag:"Walk", h:"Kaysersberg", p:"Up to the castle ruin, the fortified bridge over the Weiss and the market. Back to Colmar around 16:30.", map:"Château de Kaysersberg", ig:"kaysersberg"},
    {t:"19:00", k:"hi", tag:"Dinner · 9 people", h:"Bord'eau", p:"17 rue de la Poissonnerie, Colmar.", map:"Bord'eau, 17 rue de la Poissonnerie, Colmar"},
    {t:"21:00", k:"drive", h:"To Kirchers Park, Germany", p:"≈ 35 min across the Rhine to Endingen am Kaiserstuhl. Night 1 of 2."}
   ]},
 { id:"sun-20", date:"Sunday 20 Dec", title:"Europa-Park and thermal baths", art:"park",
   sum:"Two plans, two cars: roller coasters or saunas",
   route:["Kirchers Park Hotel, Endingen am Kaiserstuhl","Europa-Park, Rust"],
   stops:[
    {t:"09:00", tag:"Morning", h:"Breakfast at Kirchers Park", p:"Then we split into two cars."},
    {t:"10:30", k:"hi", tag:"Plan A · 8 tickets", h:"Europa-Park, Rust", p:"Max drives the group (≈ 25 min). Open from 11:00 until at least 19:00. Tickets as PDF: on your phone or printed.", map:"Europa-Park, Rust", ig:"europapark", web:"https://www.europapark.de/"},
    {t:"10:30", tag:"Plan B · Julius", h:"Vita Classica, Bad Krozingen", p:"≈ 40 min. Thermal baths and sauna world (10:00–23:00, saunas are swimwear-free).", map:"Vita Classica Therme, Bad Krozingen", ig:"vitaclassica"},
    {t:"19:30", tag:"Evening", h:"Dinner all together", p:"Back at Kirchers Park, dinner and night 2.", map:"Kirchers Park Hotel, Endingen am Kaiserstuhl", tel:"+49 7642 9190"}
   ]},
 { id:"mon-21", date:"Monday 21 Dec", title:"Fondue at 1,722 m in Verbier", art:"alps",
   sum:"The Swiss Alps · Leonor drives home to Mandelieu over the Great St Bernard",
   route:["Kirchers Park Hotel, Endingen am Kaiserstuhl","Basel","Bern","Lausanne","Martigny","Verbier"],
   stops:[
    {t:"07:00", k:"drive", h:"Off to Switzerland", p:"Basel, Bern, Lausanne, Martigny and Le Châble, ≈ 4½ h. The last 20 min are a mountain road. Swiss vignette and winter tyres."},
    {t:"11:30", tag:"Arrival", h:"Verbier", p:"Public car park. Julius, Max and Eva go skiing from Médran.", map:"Médran, Verbier", ig:"verbier"},
    {t:"12:30", k:"hi", tag:"Lunch · 9 people · confirmed", h:"Chez Dany", p:"Hameau de Clambin 10, at 1,722 m, famous for its fondue. Leonor's group: 15 min on foot from the La Tinte bus stop (Chemin de Clambin), in shoes fit for snow; there is no road to the restaurant. The skiers arrive via the piste.", map:"Chez Dany, Clambin, Verbier", tel:"+41 27 771 25 24", ig:"chezdany"},
    {t:"15:00", k:"hi", tag:"Heading home", h:"Leonor drives back to Mandelieu", p:"≈ 5½ h via the Great St Bernard tunnel, Aosta and the Ligurian coast. Arrival around 20:45 — see the route below.", route:["Verbier","Grand Saint Bernard Tunnel","Aosta","Savona","Mandelieu-la-Napoule"]},
    {t:"16:30", tag:"Afternoon", h:"Skiing until the lifts close", p:"Julius, Max and Eva keep skiing; tonight Verbier or Cervinia (to be decided)."}
   ],
   table:{ title:"Leonor's route · Verbier → Mandelieu", rows:[
    ["15:00","Verbier","Down to Le Châble (≈ 20 min), then towards Sembrancher and Grand-Saint-Bernard (E27)"],
    ["16:05","Great St Bernard tunnel","Switzerland → Italy border, toll. Climbs to ≈ 1,900 m: winter tyres and snow chains"],
    ["16:50","Aosta","A5 towards Torino; at Turin take the A6 towards Savona"],
    ["18:50","Savona","A10 towards Ventimiglia along the coast. Good place to refuel"],
    ["20:15","Ventimiglia","A8 towards Nice / Cannes, exit Mandelieu-la-Napoule"],
    ["20:45","Mandelieu","Home. Let us know you've arrived!"]
   ]}}
];

const HOTELS = [
  {d:"17 → 18 Dec", h:"Château de la Dame Blanche", p:"Geneuille, near Besançon · 19th-century château in its own park", map:"Château de la Dame Blanche, Geneuille"},
  {d:"18 → 19 Dec", h:"Domaine du Landsberg", p:"Barr, at the foot of Mont Sainte-Odile · check-in from 17:00", map:"Domaine du Landsberg, Barr"},
  {d:"19 → 21 Dec", h:"Kirchers Park & Wellnesshotel", p:"Endingen am Kaiserstuhl · spa and base for Europa-Park", map:"Kirchers Park Hotel, Endingen am Kaiserstuhl"},
  {d:"21 → 23 Dec", h:"Verbier (to be booked)", p:"For Julius, Max and Eva · Les Chamois or Mirabeau", map:"Verbier"}
];
