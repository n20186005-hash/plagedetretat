import type { SupportedLanguageCode } from "@/lib/site";

type GuideCopy = {
  title: string;
  h1: string;
  description: string;
  nav: string;
  intro: string;
  map: string;
  caption: string;
  routesTitle: string;
  tipsTitle: string;
  faqTitle: string;
  sourcesTitle: string;
  home: string;
  routes: { name: string; duration: string; summary: string; stops: string[]; advice: string }[];
  tips: string[];
  faq: [string, string][];
  sources: string[];
  areas: [channel: string, town: string, southwest: string, east: string, aval: string, amont: string];
};

export const etretatGuide: Record<SupportedLanguageCode, GuideCopy> = {
  "fr": {
    "title": "Étretat en 1 jour : carte et 5 itinéraires",
    "h1": "Étretat en 1 jour : la carte de 5 itinéraires",
    "description": "Choisissez votre itinéraire à Étretat : digue, patrimoine, nature, famille ou vélo-rail. Préparez vos trajets et vérifiez les accès.",
    "nav": "Carte et itinéraires d’Étretat",
    "intro": "Depuis la digue, découvrez les deux falaises de la baie. Choisissez ensuite le patrimoine du village, les prairies d’Antifer, une balade en famille ou la vieille voie ferrée selon le vent et l’heure de retour.",
    "map": "Carte des cinq itinéraires",
    "caption": "Carte schématique sans échelle. Les traits relient les étapes dans l’ordre. Suivez les chemins ouverts et la signalisation. Les Halles est l’étape 1 commune aux circuits patrimoine et famille.",
    "routesTitle": "Choisir un itinéraire",
    "tipsTitle": "Préparer la visite",
    "faqTitle": "Questions fréquentes",
    "sourcesTitle": "Horaires, accès et réservations",
    "home": "Retour à la plage",
    "routes": [
      {
        "name": "Patrimoine",
        "duration": "1 h 15 à 2 h",
        "summary": "Le village de Maurice Leblanc à pied, des halles à l’église.",
        "stops": [
          "Les Halles · 15–20 min le matin. Accès libre aux halles en bois lorsqu’elles sont ouvertes.",
          "Le Clos Lupin · 35–50 min. Marchez 5–10 min jusqu’au 15 rue Guy de Maupassant. Musée payant : consultez la dernière entrée.",
          "Église Notre-Dame de l’Assomption · extérieur, 10–15 min. Marchez 5–10 min jusqu’à la place Monseigneur Lemonnier. L’office de tourisme signale une fermeture temporaire."
        ],
        "advice": "Si le musée est fermé, prolongez la balade dans le centre et regardez le portail de l’église depuis l’espace public."
      },
      {
        "name": "Nature",
        "duration": "1 h 15 à 1 h 45",
        "summary": "Un aller-retour à l’intérieur de la valleuse d’Antifer, au sud-ouest d’Étretat.",
        "stops": [
          "Parking des Trois Menhirs · 5–10 min de préparation. Route du Moulin au Tilleul, à environ 10–15 min d’Étretat en voiture.",
          "Bois de la valleuse d’Antifer · 20–30 min. Suivez le chemin ouvert à pied pendant 5–15 min. Accès libre.",
          "Prairies de la valleuse d’Antifer · 10–20 min. Marchez encore 5–15 min, observez les prairies depuis le chemin et revenez par la même voie."
        ],
        "advice": "Marchez en journée sur terrain sec et rebroussez chemin avant le débouché sur la plage. Les chemins ouverts ne demandent aucun billet."
      },
      {
        "name": "Bord de mer",
        "duration": "45 min à 1 h 15",
        "summary": "Trois arrêts sur la digue, d’Aval vers Amont.",
        "stops": [
          "Place du Général de Gaulle · 10–15 min. Regardez l’arche depuis la promenade ouverte côté Aval.",
          "Place Victor Hugo · 15–25 min. Longez la digue 5–10 min vers Amont et faites une pause devant la plage de galets. Laissez les galets en place.",
          "Perré côté Amont · 10–15 min. Continuez 5–10 min sur la promenade ouverte et arrêtez-vous avant une barrière."
        ],
        "advice": "Promenade gratuite. Les marées changent la vue ; les interdictions sous les falaises et dans les tunnels s’appliquent même à basse mer."
      },
      {
        "name": "En famille",
        "duration": "2 à 3 h",
        "summary": "Une pause en ville, un parc de jeux et un jardin pour les familles à l’aise dans les pentes.",
        "stops": [
          "Les Halles · 15–25 min le matin. Prenez le goûter en ville avant de monter. Accès aux halles libre pendant l’ouverture.",
          "Parc des Roches · 30–50 min. Comptez 15–25 min de montée par la rue Jules Gerbeau. Entrée gratuite et certaines activités saisonnières payantes.",
          "Jardins d’Étretat · 45–60 min. Continuez à pied 5–15 min par les rues vers l’avenue D’Amont. Billet requis, vérifiez l’accessibilité."
        ],
        "advice": "Par vent fort ou avec une poussette difficile à manœuvrer en pente, restez aux halles et sur la digue ouverte. Pour une visite guidée du jardin, réservez auprès du lieu. Consultez le calendrier du jardin pour votre date. En cas de fermeture, remplacez le jardin par la digue ouverte en ville et les Halles pendant leurs heures d’ouverture."
      },
      {
        "name": "Campagne",
        "duration": "3 à 4 h depuis Les Loges",
        "summary": "Descendez l’ancienne voie du pays de Caux et revenez par le train réservé.",
        "stops": [
          "Gare des Loges · présentez-vous 20–30 min avant le départ. Retrait des billets au moins 20 min avant, même après réservation en ligne.",
          "Valleuse d’Étretat · 20–30 min en vélo-rail sur 5,2 km. Observez la campagne depuis le véhicule, en suivant les instructions de l’exploitant.",
          "Terminus d’Étretat · près de la gendarmerie. Comptez 15–25 min par trajet entre le terminus et la digue. En 2026, le retour en train durait environ 25 min."
        ],
        "advice": "L’exploitant impose une réservation et un retour à heure fixe. Vérifiez le calendrier de la saison. Sans circulation, choisissez la promenade gratuite dans Étretat."
      }
    ],
    "tips": [
      "Un matin de semaine est souvent plus calme. Gardez les hauteurs pour un créneau dégagé. Sur les chemins ouverts, restez à au moins 5 mètres de la rupture de pente.",
      "Depuis Paris, consultez SNCF. Vérifiez les correspondances LiA ou NOMAD depuis Le Havre ou Fécamp et le dernier retour sur Atoumod. Gardez billets et itinéraire hors ligne.",
      "Réservez le vélo-rail dès que vous connaissez vos horaires. Vérifiez les horaires du Clos Lupin et des Jardins. Emportez carte bancaire, un peu d’espèces et un adaptateur si nécessaire.",
      "Gardez vos pièces d’identité, documents requis et coordonnées d’assurance à portée de main. Respectez les offices. En urgence, appelez le 112 ou, en mer, le 196."
    ],
    "faq": [
      [
        "Que voir en une heure ?",
        "Suivez la digue ouverte de la place du Général de Gaulle au perré côté Amont, via la place Victor Hugo."
      ],
      [
        "Peut-on voir les arches à marée basse ?",
        "Oui, depuis la digue et les points de vue ouverts. Les accès sous les falaises et dans les tunnels restent interdits."
      ],
      [
        "Peut-on venir sans voiture ?",
        "Oui. Vérifiez votre correspondance train-car et le retour. Les halles et la digue se rejoignent à pied."
      ],
      [
        "Quel circuit avec de jeunes enfants ?",
        "Commencez aux halles et sur la digue. Ajoutez le Parc des Roches s’il est ouvert et si la montée convient au groupe."
      ]
    ],
    "sources": [
      "Règles du littoral",
      "Trains, bus et accès",
      "Clos Lupin",
      "Église Notre-Dame",
      "Valleuse d’Antifer",
      "Parc des Roches",
      "Billetterie des Jardins",
      "Réserver le vélo-rail",
      "Horaires du vélo-rail",
      "Marées",
      "Numéros d’urgence"
    ],
    "areas": [
      "Manche",
      "Étretat",
      "Le Tilleul",
      "Les Loges",
      "Aval",
      "Amont"
    ]
  },
  "en": {
    "title": "Étretat in one day: map and 5 routes",
    "h1": "Étretat in one day: a map of five routes",
    "description": "Pick a route for Étretat’s seafront, village, nature, family outings or rail biking. Plan your journey and check coastal access.",
    "nav": "Étretat route map",
    "intro": "Start at the promenade to see both cliffs. Then choose the village, the meadows at Antifer, a family outing or the old railway according to the wind and your return time.",
    "map": "Map of the five routes",
    "caption": "Schematic map, not to scale. Lines show the order of stops. Follow open streets and trails and obey local signs. Les Halles is stop 1 on both the heritage and family routes.",
    "routesTitle": "Choose a route",
    "tipsTitle": "Plan your visit",
    "faqTitle": "Frequently asked questions",
    "sourcesTitle": "Opening times, access and booking",
    "home": "Back to Étretat beach",
    "routes": [
      {
        "name": "Heritage",
        "duration": "1 hr 15 min–2 hr",
        "summary": "Walk from the market hall to the church through Maurice Leblanc’s village.",
        "stops": [
          "Les Halles · 15–20 min in the morning. Start at the timber market hall, free to pass through when open.",
          "Le Clos Lupin · 35–50 min. Walk 5–10 min to 15 Rue Guy de Maupassant. Admission is charged; check the last entry time.",
          "Église Notre-Dame de l’Assomption · 10–15 min outside. Walk 5–10 min to Place Monseigneur Lemonnier. The tourism office lists a temporary closure."
        ],
        "advice": "If the museum is closed, spend longer in the centre and view the church doorway from public space."
      },
      {
        "name": "Nature",
        "duration": "1 hr 15 min–1 hr 45 min",
        "summary": "A return walk in the inland section of the Antifer valley, southwest of Étretat.",
        "stops": [
          "Parking des Trois Menhirs · 5–10 min to get ready. Route du Moulin in Le Tilleul is roughly 10–15 min by car from Étretat.",
          "Antifer valley woods · 20–30 min. Walk 5–15 min along the open trail. Access is free.",
          "Antifer valley meadows · 10–20 min. Walk another 5–15 min, look across the meadows from the path and return the same way."
        ],
        "advice": "Go in daylight on dry ground and turn back before the path reaches the beach. The open trails need no ticket."
      },
      {
        "name": "Seafront",
        "duration": "45 min–1 hr 15 min",
        "summary": "Three stops on the promenade from Aval towards Amont.",
        "stops": [
          "Place du Général de Gaulle · 10–15 min. Look towards the arch from the open promenade on the Aval side.",
          "Place Victor Hugo · 15–25 min. Walk 5–10 min towards Amont and pause opposite the beach. Leave the pebbles where they are.",
          "Amont end of the Perré · 10–15 min. Continue 5–10 min along the open promenade. Stop at any barrier."
        ],
        "advice": "The promenade is free. Tides affect the view. Low tide does not lift the closures beneath the cliffs or in the tunnels."
      },
      {
        "name": "Family",
        "duration": "2–3 hr",
        "summary": "A village break, a playground and a garden for families comfortable with slopes.",
        "stops": [
          "Les Halles · 15–25 min in the morning. Pick up a snack before the climb. The hall is free when open.",
          "Parc des Roches · 30–50 min. Allow 15–25 min uphill towards Rue Jules Gerbeau. The park is free; some seasonal activities cost extra.",
          "Jardins d’Étretat · 45–60 min. Walk 5–15 min via local streets towards Avenue D’Amont. A ticket is required; check accessibility."
        ],
        "advice": "In strong winds or if the hill is difficult with a pushchair, choose the market hall and promenade. Book with the gardens if you want a guided visit. Check the gardens’ calendar for your date. On closed days, swap the gardens for the open lower-town promenade and the market hall during opening hours."
      },
      {
        "name": "Countryside",
        "duration": "3–4 hr from Les Loges",
        "summary": "Ride downhill through the Pays de Caux and return at a fixed time.",
        "stops": [
          "Les Loges station · arrive 20–30 min early. Collect tickets at least 20 min before departure even if booked online.",
          "Étretat valley · 20–30 min by rail bike, over 5.2 km. Enjoy the rural scenery from the vehicle and follow the operator’s instructions.",
          "Étretat terminus · near the gendarmerie. Allow 15–25 min on foot each way to the seafront. The train back took about 25 min in 2026."
        ],
        "advice": "Reservations and fixed return times are required. Check the season calendar. When trains are off, choose the free promenade walk in Étretat."
      }
    ],
    "tips": [
      "Try a weekday morning. Save higher viewpoints for clear weather. On open clifftop paths, stay at least 5 metres back from the edge.",
      "From Paris, check SNCF. Plan LiA or NOMAD connections from Le Havre or Fécamp and the last ride back using Atoumod. Save tickets and directions offline.",
      "Book the rail bike once you know your return time. Check opening hours at Clos Lupin and the gardens. Bring a bank card, some cash and a plug adaptor if needed.",
      "Keep ID, required travel documents and insurance details handy. Respect church services. For emergencies, call 112 or 196 at sea."
    ],
    "faq": [
      [
        "What can I see in one hour?",
        "Follow the open promenade from Place du Général de Gaulle via Place Victor Hugo to the Amont end of the Perré."
      ],
      [
        "Can I see the arches at low tide?",
        "Yes, from the promenade and open viewpoints. Paths beneath the cliffs and tunnels remain closed."
      ],
      [
        "Can I visit without a car?",
        "Yes. Check rail and bus connections and the return service. The market hall and promenade are walkable."
      ],
      [
        "What should I choose with young children?",
        "Start with the market hall and promenade. Add Parc des Roches if it is open and they can manage the hill."
      ]
    ],
    "sources": [
      "Coastal access rules",
      "Train, bus and access",
      "Clos Lupin house museum",
      "Notre-Dame church",
      "Antifer valley",
      "Parc des Roches",
      "Garden tickets",
      "Rail-bike booking",
      "Rail-bike timetable",
      "Tides",
      "Emergency numbers"
    ],
    "areas": [
      "English Channel",
      "Étretat",
      "Le Tilleul",
      "Les Loges",
      "Aval",
      "Amont"
    ]
  },
  "de": {
    "title": "Étretat an einem Tag: Karte und 5 Routen",
    "h1": "Étretat an einem Tag: die Karte mit fünf Routen",
    "description": "Wählen Sie zwischen Strandpromenade, Ortskern, Natur, Familienausflug und Draisine. Planen Sie die Anreise und prüfen Sie die Zugänge.",
    "nav": "Routenkarte für Étretat",
    "intro": "Beginnen Sie an der Promenade mit Blick auf beide Klippen. Wählen Sie danach je nach Wind und Rückfahrt zwischen Markthalle, Antifer-Tal, Familienausflug oder alter Bahntrasse.",
    "map": "Karte der fünf Routen",
    "caption": "Schematische Karte ohne Maßstab. Die Linien zeigen die Reihenfolge. Nutzen Sie offene Wege und beachten Sie die Schilder. Les Halles ist der erste Halt der Kultur- und Familienroute.",
    "routesTitle": "Route wählen",
    "tipsTitle": "Besuch vorbereiten",
    "faqTitle": "Häufige Fragen",
    "sourcesTitle": "Öffnungszeiten, Anreise und Buchung",
    "home": "Zurück zum Strand",
    "routes": [
      {
        "name": "Kultur",
        "duration": "1 Std. 15 Min. bis 2 Std.",
        "summary": "Zu Fuß von der Markthalle zur Kirche, auf den Spuren von Maurice Leblanc.",
        "stops": [
          "Les Halles · morgens 15–20 Min. Die hölzerne Halle ist zu den Öffnungszeiten frei zugänglich.",
          "Le Clos Lupin · 35–50 Min. Zu Fuß 5–10 Min. zur Rue Guy de Maupassant 15. Eintritt kostenpflichtig; letzten Einlass prüfen.",
          "Église Notre-Dame de l’Assomption · außen 10–15 Min. Zu Fuß 5–10 Min. zur Place Monseigneur Lemonnier. Das Tourismusbüro meldet eine vorübergehende Schließung."
        ],
        "advice": "Ist das Museum geschlossen, bleiben Sie länger im Zentrum und sehen Sie das Kirchenportal vom öffentlichen Raum aus."
      },
      {
        "name": "Natur",
        "duration": "1 Std. 15 Min. bis 1 Std. 45 Min.",
        "summary": "Hin und zurück durch das landseitige Antifer-Tal südwestlich von Étretat.",
        "stops": [
          "Parkplatz Trois Menhirs · 5–10 Min. Vorbereitung an der Route du Moulin in Le Tilleul, etwa 10–15 Autominuten von Étretat.",
          "Wald im Antifer-Tal · 20–30 Min. Gehen Sie 5–15 Min. auf dem geöffneten Weg. Zugang frei.",
          "Wiesen im Antifer-Tal · 10–20 Min. Gehen Sie noch 5–15 Min., betrachten Sie die Wiesen vom Weg aus und kehren Sie um."
        ],
        "advice": "Gehen Sie bei Tageslicht auf trockenem Untergrund und kehren Sie vor dem Strand um. Die offenen Wege benötigen kein Ticket."
      },
      {
        "name": "Küste",
        "duration": "45 Min. bis 1 Std. 15 Min.",
        "summary": "Drei Stopps auf der Promenade von Aval Richtung Amont.",
        "stops": [
          "Place du Général de Gaulle · 10–15 Min. Blick auf den Felsbogen von der offenen Promenade auf der Aval-Seite.",
          "Place Victor Hugo · 15–25 Min. Folgen Sie der Promenade 5–10 Min. Richtung Amont. Lassen Sie die Kiesel am Strand liegen.",
          "Perré auf der Amont-Seite · 10–15 Min. Gehen Sie noch 5–10 Min. auf der geöffneten Promenade und halten Sie vor Absperrungen an."
        ],
        "advice": "Die Promenade ist kostenlos. Die Gezeiten verändern die Aussicht. Sperrungen unter den Klippen und in den Tunneln gelten auch bei Ebbe."
      },
      {
        "name": "Familie",
        "duration": "2–3 Std.",
        "summary": "Eine Pause im Ort, ein Spielpark und ein Garten für Familien, die Steigungen bewältigen.",
        "stops": [
          "Les Halles · morgens 15–25 Min. Holen Sie Proviant für den Anstieg. Der Eintritt in die offene Halle ist frei.",
          "Parc des Roches · 30–50 Min. Rechnen Sie mit 15–25 Min. bergauf zur Rue Jules Gerbeau. Parkeintritt frei; manche Saisonangebote kosten extra.",
          "Jardins d’Étretat · 45–60 Min. Vom Park 5–15 Min. über Ortsstraßen Richtung Avenue D’Amont. Ticket nötig; Zugänglichkeit prüfen."
        ],
        "advice": "Bei starkem Wind oder mit einem schwer zu lenkenden Kinderwagen bleiben Sie am Markt und an der offenen Promenade. Eine Führung können Sie beim Garten buchen. Prüfen Sie den Gartenkalender für Ihren Tag. Bei Schließung gehen Sie zur offenen Promenade im Ort und während der Öffnungszeiten in die Markthalle."
      },
      {
        "name": "Landleben",
        "duration": "3–4 Std. ab Les Loges",
        "summary": "Im Pays de Caux mit der Draisine bergab und zum reservierten Zeitpunkt im Zug zurück.",
        "stops": [
          "Bahnhof Les Loges · 20–30 Min. vor Abfahrt eintreffen. Tickets auch bei Onlinebuchung mindestens 20 Min. früher abholen.",
          "Tal von Étretat · 20–30 Min. mit der Draisine auf 5,2 km. Betrachten Sie die Landschaft vom Fahrzeug aus und folgen Sie den Anweisungen.",
          "Endstation Étretat · bei der Gendarmerie. Zu Fuß je 15–25 Min. zur Promenade und zurück. Der Zug zurück brauchte 2026 etwa 25 Min."
        ],
        "advice": "Reservierung und feste Rückfahrt sind vorgeschrieben. Prüfen Sie den Saisonkalender. Ohne Bahnbetrieb bietet sich die kostenlose Promenade in Étretat an."
      }
    ],
    "tips": [
      "Versuchen Sie einen Werktagmorgen. Wählen Sie höher gelegene Aussichtspunkte bei klarer Sicht und bleiben Sie auf offenen Wegen mindestens 5 Meter von der Abbruchkante entfernt.",
      "Prüfen Sie die Anreise ab Paris bei SNCF. Suchen Sie Verbindungen von LiA und NOMAD und die letzte Rückfahrt über Atoumod. Speichern Sie Tickets offline.",
      "Buchen Sie die Draisine, sobald die Rückfahrt feststeht. Prüfen Sie die Öffnungszeiten von Clos Lupin und dem Garten. Nehmen Sie Karte, Bargeld und bei Bedarf einen Steckdosenadapter mit.",
      "Halten Sie Ausweis, Reisedokumente und Versicherung bereit. Respektieren Sie Gottesdienste. Notruf 112, auf See 196."
    ],
    "faq": [
      [
        "Was sehe ich in einer Stunde?",
        "Folgen Sie der geöffneten Promenade von der Place du Général de Gaulle über die Place Victor Hugo bis zum Perré auf der Amont-Seite."
      ],
      [
        "Sind die Bögen bei Ebbe sichtbar?",
        "Ja, von der Promenade und offenen Aussichtspunkten. Wege unter den Klippen und die Tunnel bleiben gesperrt."
      ],
      [
        "Kann ich ohne Auto anreisen?",
        "Ja, prüfen Sie Bahn, Bus und die Rückfahrt. Markthalle und Promenade liegen nah beieinander."
      ],
      [
        "Was eignet sich für kleine Kinder?",
        "Beginnen Sie an der Markthalle und Promenade. Gehen Sie zum Parc des Roches, falls er offen ist und die Gruppe die Steigung schafft."
      ]
    ],
    "sources": [
      "Regeln an der Küste",
      "Zug, Bus und Anreise",
      "Museum Clos Lupin",
      "Kirche Notre-Dame",
      "Antifer-Tal",
      "Parc des Roches",
      "Gartentickets",
      "Draisinenbuchung",
      "Draisinenfahrplan",
      "Gezeiten",
      "Notrufnummern"
    ],
    "areas": [
      "Ärmelkanal",
      "Étretat",
      "Le Tilleul",
      "Les Loges",
      "Aval",
      "Amont"
    ]
  },
  "nl": {
    "title": "Étretat in één dag: kaart en 5 routes",
    "h1": "Étretat in één dag: vijf routes op de kaart",
    "description": "Kies je route langs zee, door het dorp of de natuur, met kinderen of per railfiets. Plan je reis en controleer de toegang.",
    "nav": "Routekaart van Étretat",
    "intro": "Begin op de boulevard met uitzicht op beide kliffen. Kies daarna voor de markthal, de weiden van Antifer, een gezinsuitje of een rit over de oude spoorlijn, afhankelijk van de wind en je terugreis.",
    "map": "Kaart van de vijf routes",
    "caption": "Schematische kaart zonder schaal. De lijnen tonen de volgorde van de stops. Volg open paden en let op de borden. Les Halles is stop 1 op zowel de erfgoedroute als de gezinsroute.",
    "routesTitle": "Kies een route",
    "tipsTitle": "Bereid je bezoek voor",
    "faqTitle": "Veelgestelde vragen",
    "sourcesTitle": "Openingstijden, bereikbaarheid en reserveren",
    "home": "Terug naar het strand",
    "routes": [
      {
        "name": "Erfgoed",
        "duration": "1 uur 15 min–2 uur",
        "summary": "Van de markthal naar de kerk in het dorp van Maurice Leblanc.",
        "stops": [
          "Les Halles · 15–20 min in de ochtend. Begin bij de houten hal, vrij toegankelijk tijdens openingstijden.",
          "Le Clos Lupin · 35–50 min. Loop 5–10 min naar Rue Guy de Maupassant 15. De toegang is betaald; controleer de laatste toegangstijd.",
          "Église Notre-Dame de l’Assomption · 10–15 min buiten. Loop 5–10 min naar Place Monseigneur Lemonnier. Volgens het toeristenbureau is de kerk tijdelijk gesloten."
        ],
        "advice": "Is het museum gesloten, blijf dan wat langer in het centrum en bekijk het kerkportaal vanaf de openbare weg."
      },
      {
        "name": "Natuur",
        "duration": "1 uur 15 min–1 uur 45 min",
        "summary": "Een heen-en-terugwandeling door het binnenste deel van de Antifervallei, ten zuidwesten van Étretat.",
        "stops": [
          "Parking des Trois Menhirs · 5–10 min voorbereiding. Route du Moulin in Le Tilleul ligt ongeveer 10–15 min rijden vanaf Étretat.",
          "Bos in de Antifervallei · 20–30 min. Loop 5–15 min over het geopende pad. Vrije toegang.",
          "Weiden in de Antifervallei · 10–20 min. Loop nog 5–15 min, bekijk de weiden vanaf het pad en keer om."
        ],
        "advice": "Loop bij daglicht en op droge paden. Keer om voordat het pad het strand bereikt. De open paden zijn gratis."
      },
      {
        "name": "Kust",
        "duration": "45 min–1 uur 15 min",
        "summary": "Drie stops op de boulevard van Aval naar Amont.",
        "stops": [
          "Place du Général de Gaulle · 10–15 min. Kijk naar de boog vanaf de open boulevard aan de Aval-kant.",
          "Place Victor Hugo · 15–25 min. Loop 5–10 min richting Amont. Pauzeer bij het kiezelstrand en laat de stenen liggen.",
          "Perré aan de Amont-kant · 10–15 min. Loop nog 5–10 min over de open boulevard en stop bij eventuele hekken."
        ],
        "advice": "De boulevard is gratis. De getijden veranderen het uitzicht. Afsluitingen onder de kliffen en in de tunnels gelden ook bij eb."
      },
      {
        "name": "Gezin",
        "duration": "2–3 uur",
        "summary": "Een pauze in het dorp, een speelpark en een tuin voor gezinnen die een helling aankunnen.",
        "stops": [
          "Les Halles · 15–25 min in de ochtend. Haal iets te eten voor je omhooggaat. De open markthal is gratis.",
          "Parc des Roches · 30–50 min. Reken op 15–25 min bergop naar Rue Jules Gerbeau. Het park is gratis; sommige seizoensactiviteiten kosten extra.",
          "Jardins d’Étretat · 45–60 min. Loop 5–15 min door de dorpsstraten richting Avenue D’Amont. Een kaartje is nodig; controleer de toegankelijkheid."
        ],
        "advice": "Kies bij wind of bij een lastige helling met kinderwagen voor de markthal en boulevard. Een rondleiding boek je bij de tuin zelf. Bekijk de tuinkalender voor je bezoekdag. Is de tuin gesloten, kies dan de geopende boulevard beneden in het dorp en de markthal tijdens openingstijden."
      },
      {
        "name": "Platteland",
        "duration": "3–4 uur vanaf Les Loges",
        "summary": "Daal per railfiets door het Pays de Caux af en neem de trein terug op het gereserveerde tijdstip.",
        "stops": [
          "Station Les Loges · kom 20–30 min voor vertrek aan. Haal je kaartje minstens 20 min eerder op, ook met een online reservering.",
          "Vallei van Étretat · 20–30 min per railfiets over 5,2 km. Bekijk het landschap vanuit het voertuig en volg de instructies.",
          "Eindpunt Étretat · bij de gendarmerie. Reken op 15–25 min lopen per richting naar de boulevard. De terugtrein duurde in 2026 ongeveer 25 min."
        ],
        "advice": "Reserveren is verplicht, met een vaste terugrit. Kijk op de seizoenskalender. Rijdt er niets, kies dan de gratis boulevardwandeling."
      }
    ],
    "tips": [
      "Kies een doordeweekse ochtend. Bewaar hoge uitkijkpunten voor helder weer en blijf op open paden minstens 5 meter van de klifrand.",
      "Zoek bij SNCF naar de reis vanaf Parijs. Controleer LiA of NOMAD en de laatste terugrit via Atoumod. Bewaar tickets en kaart offline.",
      "Reserveer de railfiets zodra je terugrit vastligt. Controleer de openingstijden van de tuin en Clos Lupin. Neem betaalpas, wat contant geld en zo nodig een adapter mee.",
      "Houd reisdocumenten en verzekeringsgegevens bij de hand. Respecteer kerkdiensten. Bel 112 bij nood of 196 op zee."
    ],
    "faq": [
      [
        "Wat zie ik in een uur?",
        "Volg de open boulevard vanaf Place du Général de Gaulle via Place Victor Hugo tot de Amont-kant van de Perré."
      ],
      [
        "Kan ik de bogen bij eb zien?",
        "Ja, vanaf de boulevard en open uitkijkpunten. Paden onder de kliffen en tunnels blijven gesloten."
      ],
      [
        "Kan ik zonder auto komen?",
        "Ja. Plan de overstap van trein op bus en controleer de terugrit vooraf. De markthal is op loopafstand van de boulevard."
      ],
      [
        "Wat past bij kleine kinderen?",
        "Begin bij de markthal en boulevard. Voeg Parc des Roches toe als het open is en iedereen de helling aankan."
      ]
    ],
    "sources": [
      "Kustregels",
      "Trein, bus en bereikbaarheid",
      "Museum Clos Lupin",
      "Kerk Notre-Dame",
      "Antifervallei",
      "Parc des Roches",
      "Kaartjes voor de tuinen",
      "Railfiets reserveren",
      "Dienstregeling railfiets",
      "Getijden",
      "Noodnummers"
    ],
    "areas": [
      "Het Kanaal",
      "Étretat",
      "Le Tilleul",
      "Les Loges",
      "Aval",
      "Amont"
    ]
  },
  "it": {
    "title": "Étretat in un giorno: mappa e 5 itinerari",
    "h1": "Étretat in un giorno: la mappa di cinque itinerari",
    "description": "Scegli il tuo itinerario tra mare, borgo, natura, famiglia e bici su rotaia. Organizza il viaggio e verifica gli accessi.",
    "nav": "Mappa degli itinerari di Étretat",
    "intro": "Inizia dal lungomare, con vista su entrambe le falesie. Poi scegli il borgo, i prati di Antifer, una gita in famiglia o la vecchia ferrovia in base al vento e al rientro.",
    "map": "Mappa dei cinque itinerari",
    "caption": "Mappa schematica senza scala. Le linee indicano l’ordine delle tappe. Segui i percorsi aperti e la segnaletica. Les Halles è la prima tappa sia dell’itinerario patrimonio sia di quello famiglia.",
    "routesTitle": "Scegli un itinerario",
    "tipsTitle": "Organizza la visita",
    "faqTitle": "Domande frequenti",
    "sourcesTitle": "Orari, accesso e prenotazioni",
    "home": "Torna alla spiaggia",
    "routes": [
      {
        "name": "Patrimonio",
        "duration": "1 h 15 min–2 h",
        "summary": "Dal mercato alla chiesa, a piedi nel borgo di Maurice Leblanc.",
        "stops": [
          "Les Halles · 15–20 min al mattino. Parti dal mercato in legno, accessibile gratuitamente quando aperto.",
          "Le Clos Lupin · 35–50 min. Cammina 5–10 min al civico 15 di Rue Guy de Maupassant. Casa museo a pagamento; controlla l’ultimo ingresso.",
          "Église Notre-Dame de l’Assomption · 10–15 min all’esterno. Cammina 5–10 min fino a Place Monseigneur Lemonnier. L’ufficio turistico segnala una chiusura temporanea."
        ],
        "advice": "Se il museo è chiuso, dedica più tempo al centro e osserva il portale della chiesa dallo spazio pubblico."
      },
      {
        "name": "Natura",
        "duration": "1 h 15 min–1 h 45 min",
        "summary": "Andata e ritorno nel tratto interno della valle di Antifer, a sud-ovest di Étretat.",
        "stops": [
          "Parking des Trois Menhirs · 5–10 min per prepararsi. Route du Moulin, a Le Tilleul, dista circa 10–15 min in auto da Étretat.",
          "Bosco della valle di Antifer · 20–30 min. Cammina 5–15 min sul sentiero aperto. Accesso libero.",
          "Prati della valle di Antifer · 10–20 min. Prosegui 5–15 min, guarda i prati dal sentiero e torna per la stessa via."
        ],
        "advice": "Cammina di giorno su terreno asciutto e torna indietro prima della spiaggia. I sentieri aperti sono gratuiti."
      },
      {
        "name": "Costa",
        "duration": "45 min–1 h 15 min",
        "summary": "Tre soste sul lungomare, da Aval verso Amont.",
        "stops": [
          "Place du Général de Gaulle · 10–15 min. Guarda l’arco dal lungomare aperto sul lato Aval.",
          "Place Victor Hugo · 15–25 min. Cammina 5–10 min verso Amont, fermati davanti alla spiaggia e lascia i ciottoli al loro posto.",
          "Perré sul lato Amont · 10–15 min. Continua 5–10 min sul tratto aperto. Fermati davanti alle barriere."
        ],
        "advice": "La passeggiata è gratuita. La marea cambia il panorama. I divieti ai piedi delle falesie e nelle gallerie valgono anche con la bassa marea."
      },
      {
        "name": "Famiglia",
        "duration": "2–3 h",
        "summary": "Una pausa in paese, un parco giochi e un giardino per chi affronta volentieri le salite.",
        "stops": [
          "Les Halles · 15–25 min al mattino. Prendi una merenda in centro. Il mercato è gratuito quando aperto.",
          "Parc des Roches · 30–50 min. Calcola 15–25 min in salita per Rue Jules Gerbeau. Ingresso gratuito; alcune attività stagionali sono a pagamento.",
          "Jardins d’Étretat · 45–60 min. Dal parco cammina 5–15 min sulle strade verso Avenue D’Amont. Serve il biglietto; controlla l’accessibilità."
        ],
        "advice": "Con vento forte o passeggino difficile da spingere in salita, scegli il mercato e il lungomare aperto. Per una visita guidata, prenota con i giardini. Controlla il calendario dei giardini per la tua data. Se sono chiusi, scegli il lungomare aperto nella parte bassa del borgo e il mercato negli orari di apertura."
      },
      {
        "name": "Campagna",
        "duration": "3–4 h da Les Loges",
        "summary": "Scendi lungo la ferrovia del Pays de Caux con ritorno all’ora prenotata.",
        "stops": [
          "Stazione di Les Loges · arriva 20–30 min prima. Presentati in biglietteria almeno 20 min prima anche con prenotazione online.",
          "Valle di Étretat · 20–30 min su 5,2 km in bici su rotaia. Osserva i campi dal veicolo e segui le indicazioni del gestore.",
          "Capolinea di Étretat · vicino alla gendarmeria. Calcola 15–25 min a piedi per tratta fino al lungomare. Il treno di ritorno impiegava circa 25 min nel 2026."
        ],
        "advice": "La prenotazione è obbligatoria e il ritorno ha orario fisso. Controlla il calendario stagionale. A servizio fermo, scegli il lungomare gratuito."
      }
    ],
    "tips": [
      "Prova un mattino feriale. Scegli i belvedere alti con buona visibilità e resta sui sentieri aperti a 5 metri o più dal ciglio.",
      "Da Parigi consulta SNCF. Verifica collegamenti LiA o NOMAD e ultima corsa su Atoumod. Salva biglietti e itinerario offline.",
      "Prenota la bici su rotaia quando hai stabilito il ritorno. Verifica gli orari del Clos Lupin e dei giardini. Porta carta, contante e un adattatore se necessario.",
      "Tieni a portata di mano documenti e assicurazione. Rispetta le funzioni religiose. In emergenza chiama il 112 o il 196 in mare."
    ],
    "faq": [
      [
        "Che cosa posso vedere in un’ora?",
        "Segui il lungomare aperto da Place du Général de Gaulle a Place Victor Hugo e fino al Perré sul lato Amont."
      ],
      [
        "Posso vedere gli archi a bassa marea?",
        "Sì, dal lungomare e dai belvedere aperti. Passaggi sotto le falesie e gallerie restano chiusi."
      ],
      [
        "Posso arrivare senza auto?",
        "Sì. Controlla i collegamenti in treno e autobus e il ritorno. Il mercato e il lungomare si raggiungono a piedi."
      ],
      [
        "Che cosa scegliere con bambini piccoli?",
        "Comincia al mercato e sul lungomare. Aggiungi Parc des Roches se è aperto e la salita è adatta al gruppo."
      ]
    ],
    "sources": [
      "Regole sulla costa",
      "Treno, autobus e accesso",
      "Museo Clos Lupin",
      "Chiesa Notre-Dame",
      "Valle di Antifer",
      "Parc des Roches",
      "Biglietti dei giardini",
      "Prenotazione bici su rotaia",
      "Orari bici su rotaia",
      "Maree",
      "Numeri di emergenza"
    ],
    "areas": [
      "Manica",
      "Étretat",
      "Le Tilleul",
      "Les Loges",
      "Aval",
      "Amont"
    ]
  },
  "es": {
    "title": "Étretat en un día: mapa y 5 rutas",
    "h1": "Étretat en un día: un mapa con cinco rutas",
    "description": "Elige tu ruta por Étretat: costa, patrimonio, naturaleza, familia o bicicleta sobre raíles. Planifica el viaje y revisa los accesos.",
    "nav": "Mapa de rutas de Étretat",
    "intro": "Empieza en el paseo marítimo, con vistas a ambos acantilados. Elige luego entre el pueblo, los prados de Antifer, una salida familiar o el antiguo ferrocarril según el viento y tu hora de vuelta.",
    "map": "Mapa de las cinco rutas",
    "caption": "Mapa esquemático, sin escala. Las líneas indican el orden de las paradas. Usa los caminos abiertos y respeta las señales. Les Halles es la primera parada de las rutas de patrimonio y familia.",
    "routesTitle": "Elige una ruta",
    "tipsTitle": "Prepara la visita",
    "faqTitle": "Preguntas frecuentes",
    "sourcesTitle": "Horarios, acceso y reservas",
    "home": "Volver a la playa",
    "routes": [
      {
        "name": "Patrimonio",
        "duration": "1 h 15 min–2 h",
        "summary": "Del mercado a la iglesia, un paseo por el pueblo de Maurice Leblanc.",
        "stops": [
          "Les Halles · 15–20 min por la mañana. Comienza en el mercado de madera, de libre acceso cuando está abierto.",
          "Le Clos Lupin · 35–50 min. Camina 5–10 min al número 15 de Rue Guy de Maupassant. La casa museo es de pago; consulta la última entrada.",
          "Église Notre-Dame de l’Assomption · 10–15 min en el exterior. Camina 5–10 min hasta Place Monseigneur Lemonnier. La oficina de turismo indica un cierre temporal."
        ],
        "advice": "Si la casa museo está cerrada, dedica más tiempo al centro y mira la portada de la iglesia desde el espacio público."
      },
      {
        "name": "Naturaleza",
        "duration": "1 h 15 min–1 h 45 min",
        "summary": "Ida y vuelta por el tramo interior del valle de Antifer, al suroeste de Étretat.",
        "stops": [
          "Parking des Trois Menhirs · 5–10 min para prepararse. Route du Moulin, en Le Tilleul, queda a unos 10–15 min en coche desde Étretat.",
          "Bosque del valle de Antifer · 20–30 min. Camina 5–15 min por el sendero abierto. Acceso libre.",
          "Prados del valle de Antifer · 10–20 min. Sigue 5–15 min, mira los prados desde el sendero y vuelve por el mismo camino."
        ],
        "advice": "Sal de día y con suelo seco. Da la vuelta antes de llegar a la playa. Los senderos abiertos son gratuitos."
      },
      {
        "name": "Costa",
        "duration": "45 min–1 h 15 min",
        "summary": "Tres paradas en el paseo marítimo, del lado de Aval al de Amont.",
        "stops": [
          "Place du Général de Gaulle · 10–15 min. Mira hacia el arco desde el tramo abierto del lado de Aval.",
          "Place Victor Hugo · 15–25 min. Camina 5–10 min hacia Amont y haz una pausa frente a la playa. Deja los guijarros en su sitio.",
          "Perré del lado de Amont · 10–15 min. Sigue por el paseo abierto 5–10 min hasta las posibles vallas."
        ],
        "advice": "El paseo es gratuito. La marea cambia las vistas. Los cierres bajo los acantilados y en los túneles siguen vigentes con marea baja."
      },
      {
        "name": "Familia",
        "duration": "2–3 h",
        "summary": "Una pausa en el pueblo, un parque infantil y un jardín para familias que pueden afrontar la cuesta.",
        "stops": [
          "Les Halles · 15–25 min por la mañana. Compra algo para picar antes de subir. Acceso libre cuando el mercado está abierto.",
          "Parc des Roches · 30–50 min. Calcula 15–25 min cuesta arriba hacia Rue Jules Gerbeau. El parque es gratuito; algunas actividades de temporada son de pago.",
          "Jardins d’Étretat · 45–60 min. Camina 5–15 min por las calles hacia Avenue D’Amont. Necesitas entrada; comprueba la accesibilidad."
        ],
        "advice": "Con viento fuerte o si cuesta subir con el cochecito, elige el mercado y el paseo abierto. Si quieres una visita guiada, reserva con el jardín. Consulta el calendario de los jardines para tu fecha. Si cierran, visita el paseo marítimo abierto en la parte baja del pueblo y el mercado en su horario de apertura."
      },
      {
        "name": "Campo",
        "duration": "3–4 h desde Les Loges",
        "summary": "Baja por la antigua vía del Pays de Caux y regresa en tren a la hora reservada.",
        "stops": [
          "Estación de Les Loges · llega 20–30 min antes. Pasa por la taquilla con al menos 20 min de antelación, incluso con reserva en línea.",
          "Valle de Étretat · 20–30 min en bicicleta sobre raíles en 5,2 km. Disfruta del paisaje desde el vehículo y sigue las indicaciones del operador.",
          "Terminal de Étretat · cerca de la gendarmería. Calcula 15–25 min por trayecto a pie hasta la costa. La vuelta en tren duraba unos 25 min en 2026."
        ],
        "advice": "Se exige reserva y la vuelta tiene hora fija. Consulta el calendario de temporada. Si no hay servicio, elige el paseo gratuito por Étretat."
      }
    ],
    "tips": [
      "Prueba una mañana entre semana. Deja los miradores altos para condiciones despejadas y mantén al menos 5 metros de distancia del borde en los caminos abiertos.",
      "Desde París, consulta SNCF. Comprueba las conexiones LiA o NOMAD y la última vuelta en Atoumod. Guarda billetes e indicaciones sin conexión.",
      "Reserva el vehículo sobre raíles al fijar la vuelta. Comprueba el horario del Clos Lupin y los jardines. Lleva tarjeta, algo de efectivo y un adaptador si lo necesitas.",
      "Ten a mano la identificación, documentos de viaje y seguro. Respeta las celebraciones religiosas. En una emergencia, llama al 112 o al 196 en el mar."
    ],
    "faq": [
      [
        "¿Qué puedo ver en una hora?",
        "Sigue el paseo abierto desde Place du Général de Gaulle por Place Victor Hugo hasta el Perré del lado de Amont."
      ],
      [
        "¿Puedo ver los arcos con marea baja?",
        "Sí, desde el paseo y los miradores abiertos. Los pasos bajo los acantilados y los túneles siguen cerrados."
      ],
      [
        "¿Puedo llegar sin coche?",
        "Sí. Comprueba el enlace entre tren y autobús y el regreso. El mercado y el paseo están muy cerca a pie."
      ],
      [
        "¿Qué conviene con niños pequeños?",
        "Empieza por el mercado y el paseo. Añade el Parc des Roches si está abierto y pueden afrontar la subida."
      ]
    ],
    "sources": [
      "Normas de la costa",
      "Tren, autobús y acceso",
      "Casa museo Clos Lupin",
      "Iglesia Notre-Dame",
      "Valle de Antifer",
      "Parc des Roches",
      "Entradas de los jardines",
      "Reserva de bicicleta sobre raíles",
      "Horarios de bicicleta sobre raíles",
      "Mareas",
      "Números de emergencia"
    ],
    "areas": [
      "Canal de la Mancha",
      "Étretat",
      "Le Tilleul",
      "Les Loges",
      "Aval",
      "Amont"
    ]
  },
  "zh-TW": {
    "title": "埃特雷塔一日遊｜海灘地圖與 5 條路線",
    "h1": "埃特雷塔一日遊：地圖上的五條路線",
    "description": "用地圖挑選埃特雷塔海濱、人文、自然、親子或鐵道單車路線，出發前查好交通、潮汐與開放範圍。",
    "nav": "埃特雷塔路線地圖",
    "intro": "先到海堤看海灣兩側的白崖，再根據風勢和回程時間，選擇逛鎮上老市場、走昂蒂費爾內陸步道、親子出遊，或搭鐵道單車進城。",
    "map": "五條路線地圖",
    "caption": "示意圖不按比例繪製。虛線顯示停留順序。請走開放的道路和步道，並遵守現場標示。 老市場（Les Halles）是人文線和親子線共同的第 1 站。",
    "routesTitle": "選擇路線",
    "tipsTitle": "行前準備",
    "faqTitle": "常見問題",
    "sourcesTitle": "開放時間、交通與預約",
    "home": "返回埃特雷塔海灘",
    "routes": [
      {
        "name": "人文",
        "duration": "1 小時 15 分至 2 小時",
        "summary": "從木造市場走到教堂，途中經過作家莫里斯・盧布朗的故居。",
        "stops": [
          "老市場（Les Halles）· 上午停留 15–20 分鐘。木造市場開放時可免費通行。",
          "盧布朗故居（Le Clos Lupin）· 停留 35–50 分鐘。步行 5–10 分鐘至 Rue Guy de Maupassant 15 號。需購票，先查最後入場時間。",
          "聖母升天教堂（Église Notre-Dame de l’Assomption）· 外觀停留 10–15 分鐘。步行 5–10 分鐘至 Place Monseigneur Lemonnier；觀光局公告暫時關閉。"
        ],
        "advice": "故居休館時可多逛一段市中心，再從公共空間看教堂門廊。"
      },
      {
        "name": "生態",
        "duration": "1 小時 15 分至 1 小時 45 分",
        "summary": "在埃特雷塔西南方的昂蒂費爾谷地走內陸步道，原路往返。",
        "stops": [
          "三巨石停車場（Parking des Trois Menhirs）· 整裝 5–10 分鐘。從埃特雷塔開車至 Le Tilleul 的 Route du Moulin 約 10–15 分鐘。",
          "昂蒂費爾谷地林區 · 停留 20–30 分鐘。沿開放步道走 5–15 分鐘。免費通行。",
          "昂蒂費爾谷地草地 · 停留 10–20 分鐘。沿原步道再走 5–15 分鐘，從步道看草地，再原路折返。"
        ],
        "advice": "選白天且路面乾爽時出發，在步道通往海灘前折返。開放步道免票。"
      },
      {
        "name": "海濱",
        "duration": "45 分至 1 小時 15 分",
        "summary": "沿海堤由阿瓦爾（Aval）一側走向阿蒙（Amont），停三次看海灣。",
        "stops": [
          "戴高樂廣場（Place du Général de Gaulle）· 停留 10–15 分鐘。從阿瓦爾側的開放海濱看拱門。",
          "雨果廣場（Place Victor Hugo）· 停留 15–25 分鐘。沿海堤往阿蒙側走 5–10 分鐘，在礫石灘前停留。請把礫石留在原地。",
          "阿蒙側海堤（Perré）· 停留 10–15 分鐘。沿開放海堤再走 5–10 分鐘，遇到柵欄或封閉入口就停下。"
        ],
        "advice": "海堤散步免費。潮汐影響海景；即使退潮，崖腳和隧道的限制仍然有效。"
      },
      {
        "name": "親子",
        "duration": "2 至 3 小時",
        "summary": "從鎮上補給，接著去遊戲公園；能走坡路的家庭還可加訪花園。",
        "stops": [
          "老市場（Les Halles）· 上午停留 15–25 分鐘。上坡前先買點心，市場開放時可免費通行。",
          "岩石公園（Parc des Roches）· 停留 30–50 分鐘。鎮上步行上坡約 15–25 分鐘，往 Rue Jules Gerbeau。公園免費，部分季節活動另收費。",
          "埃特雷塔花園（Jardins d’Étretat）· 停留 45–60 分鐘。從公園沿道路往 Avenue D’Amont 步行 5–15 分鐘。需購票，先查無障礙資訊。"
        ],
        "advice": "風大或推車難走坡路時，可改走老市場和開放海堤。花園導覽請向園方預約。 出發前查看園方當日行事曆。花園休園時，改走下城開放的海堤，並趁老市場開放時前往。"
      },
      {
        "name": "鄉野",
        "duration": "從 Les Loges 出發約 3 至 4 小時",
        "summary": "搭鐵道單車沿舊鐵道下坡看科地鄉野，再依預約時間搭火車回去。",
        "stops": [
          "Les Loges 車站 · 出發前 20–30 分鐘抵達。即使已在網路預約，仍須至少提前 20 分鐘到櫃檯領票。",
          "埃特雷塔谷地 · 鐵道單車行經 5.2 公里，約 20–30 分鐘。留在車上欣賞田野並遵守業者指示。",
          "埃特雷塔終點站 · 在憲兵隊附近。步行往返海堤單程估計 15–25 分鐘。2026 年回程火車約 25 分鐘。"
        ],
        "advice": "鐵道單車必須預約，回程有固定時段。先查當季營運日；停駛時可改走鎮上的免費海堤。"
      }
    ],
    "tips": [
      "想避開人潮可選平日上午。能見度好再走高處；在開放崖頂步道上，距離崖緣至少 5 公尺。",
      "從巴黎搭車可查 SNCF；經勒阿弗爾或費康時查 LiA 或 NOMAD，也用 Atoumod 確認末班回程。車票和路線先離線備份。",
      "確定回程時間後預約鐵道單車，另查花園和故居的營業時間。帶信用卡、少量現金，必要時準備轉接頭。",
      "備妥身分及旅行證件和保險資料。造訪教堂時尊重禮拜及現場標示。緊急情況可撥 112，海上緊急情況撥 196。"
    ],
    "faq": [
      [
        "只剩一小時，怎麼走？",
        "從戴高樂廣場沿開放海濱經雨果廣場走到阿蒙側海堤。"
      ],
      [
        "退潮能看拱門嗎？",
        "可以從海堤和開放觀景點欣賞。崖腳通道與隧道仍然封閉。"
      ],
      [
        "不開車可以到嗎？",
        "可以。出發前先查火車轉客運或巴士以及回程，老市場和海堤可步行串起。"
      ],
      [
        "帶幼兒選哪條？",
        "先走老市場和海堤。岩石公園開放、同行者也能應付坡道時，再加一站遊戲區。"
      ]
    ],
    "sources": [
      "海濱出入規定",
      "火車、巴士與交通",
      "盧布朗故居",
      "聖母升天教堂",
      "昂蒂費爾谷地",
      "岩石公園",
      "花園售票",
      "預約鐵道單車",
      "鐵道單車時刻",
      "潮汐",
      "緊急電話"
    ],
    "areas": [
      "英吉利海峽",
      "Étretat",
      "Le Tilleul",
      "Les Loges",
      "Aval",
      "Amont"
    ]
  }
};
