(window.GRASS_NETWORKS=window.GRASS_NETWORKS||[]).push({
  "schemaVersion": "1.0",
  "id": "ongewenst-gedrag",
  "title": "Causaal netwerk ongewenst gedrag in het stadion",
  "shortTitle": "Ongewenst gedrag",
  "description": "Het causale netwerk laat zien welke onderdelen binnen het universum van de voetbalclub bestaan, hoe ze met elkaar verbonden zijn en hoe het één het ander veroorzaakt. Er is een positieve en een negatieve versie; wissel tussen beide om te zien hoe de onderdelen elkaar beïnvloeden. De indeling is rudimentair en dient vooral als gereedschap om tot ideeën voor interventies te komen.",
  "source": "GRASS WP1-diagnose ongewenst gedrag (2025), causaal netwerk 12-07-2025; deels gebaseerd op interviews met huidige en oud-veiligheidscoördinatoren, deels op aannames.",
  "language": "nl",
  "legend": {
    "negative": "Rood: negatieve uitgangsposities en gebeurtenissen die richting agressief gedrag escaleren",
    "neutral": "Zwart: factor die in beide richtingen kan werken",
    "positive": "Groen: positieve uitgangsposities die richting positief gedrag beïnvloeden"
  },
  "variants": [
    {
      "id": "positief",
      "label": "Positief: beïnvloeding richting positief gedrag",
      "description": "Schetst een ideaalbeeld waarvan niet alle elementen beïnvloedbaar zijn; andere onderdelen kunnen ter compensatie dienen om de stemming alsnog positiever te maken. Het bovenste deel (meer verkoop, fans die langer aangehaakt blijven, meer events) is een aanname.",
      "defaultValence": "positive",
      "canvas": {
        "width": 1180,
        "height": 2060
      },
      "zones": [
        {
          "id": "results",
          "label": "Positieve resultaten",
          "role": "effect",
          "layout": {
            "x": 50,
            "y": 100,
            "w": 1110,
            "h": 470
          },
          "labelLayout": {
            "x": 400,
            "y": 128,
            "w": 420,
            "size": 30
          }
        },
        {
          "id": "match",
          "label": "DE WEDSTRIJD",
          "role": "process",
          "layout": {
            "x": 66,
            "y": 640,
            "w": 1090,
            "h": 710
          }
        },
        {
          "id": "start",
          "label": "Uitgangssituatie",
          "role": "cause",
          "labelPosition": "bottom",
          "layout": {
            "x": 50,
            "y": 1350,
            "w": 1110,
            "h": 690
          }
        }
      ],
      "groups": [
        {
          "id": "sales",
          "label": "Meer omzet",
          "zone": "results",
          "layout": {
            "x": 100,
            "y": 117,
            "w": 277
          },
          "items": [
            {
              "id": "p-sales-1",
              "label": "Meer verkoop in de fanshop"
            },
            {
              "id": "p-sales-2",
              "label": "Meer omzet catering"
            },
            {
              "id": "p-sales-3",
              "label": "Fans voor het leven (toekomstige inkomsten)"
            }
          ]
        },
        {
          "id": "match-experience",
          "label": "Wedstrijdbeleving",
          "zone": "results",
          "layout": {
            "x": 100,
            "y": 390,
            "w": 277
          },
          "items": [
            {
              "id": "p-mx-1",
              "label": "Blijven supporters en gezinnen in het stadion voor eten en drinken?"
            },
            {
              "id": "p-mx-2",
              "label": "Voelen mensen zich vrijer om rond te lopen en iets te drinken te halen?"
            }
          ]
        },
        {
          "id": "event",
          "label": "Meer evenementen",
          "zone": "results",
          "layout": {
            "x": 469,
            "y": 220,
            "w": 277
          },
          "items": [
            {
              "id": "p-ev-1",
              "label": "Makkelijker evenementen rond het stadion vóór en na wedstrijden"
            },
            {
              "id": "p-ev-2",
              "label": "Nieuw publiek aantrekken"
            }
          ]
        },
        {
          "id": "direct-costs",
          "label": "Directe kosten",
          "zone": "results",
          "layout": {
            "x": 816,
            "y": 117,
            "w": 276
          },
          "items": [
            {
              "id": "p-dc-1",
              "label": "Lagere schoonmaakkosten"
            },
            {
              "id": "p-dc-2",
              "label": "Minder KNVB-boetes"
            },
            {
              "id": "p-dc-3",
              "label": "Minder schade"
            },
            {
              "id": "p-dc-4",
              "label": "Lagere beveiligingskosten"
            }
          ]
        },
        {
          "id": "event-security",
          "label": "Evenement- en veiligheidsorganisatie",
          "zone": "results",
          "layout": {
            "x": 816,
            "y": 390,
            "w": 276
          },
          "items": [
            {
              "id": "p-es-1",
              "label": "Lagere externe kosten"
            },
            {
              "id": "p-es-2",
              "label": "Grote wedstrijden makkelijker te organiseren; minder gedoe met gemeente en openbaar vervoer"
            }
          ]
        },
        {
          "id": "rules",
          "label": "Regels en voorschriften",
          "zone": "match",
          "layout": {
            "x": 120,
            "y": 760,
            "w": 240
          },
          "items": [
            {
              "id": "p-ru-1",
              "label": "Helder gecommuniceerd en gedragen door beide supportersgroepen"
            },
            {
              "id": "p-ru-2",
              "label": "Professioneel en vriendelijk gehandhaafd"
            }
          ]
        },
        {
          "id": "grandstand",
          "label": "Algemene beleving op de tribune",
          "zone": "match",
          "layout": {
            "x": 470,
            "y": 715,
            "w": 260
          },
          "items": [
            {
              "id": "p-gs-1",
              "label": "Sportief gedrag van de bezoekende supporters"
            },
            {
              "id": "p-gs-2",
              "label": "Stadionspeaker spreekt het publiek aan en vermaakt het"
            },
            {
              "id": "p-gs-3",
              "label": "Elkaar corrigeren is veilig"
            },
            {
              "id": "p-gs-4",
              "label": "Goed gedrag en goede sfeer houden het publiek vrolijk"
            }
          ]
        },
        {
          "id": "field",
          "label": "De wedstrijd op het veld",
          "zone": "match",
          "layout": {
            "x": 873,
            "y": 715,
            "w": 220
          },
          "items": [
            {
              "id": "p-fi-1",
              "label": "Sportief gedrag van de spelers"
            },
            {
              "id": "p-fi-2",
              "label": "Beslissingen van de scheidsrechter worden niet persoonlijk opgevat"
            },
            {
              "id": "p-fi-3",
              "label": "Goede uitslag"
            },
            {
              "id": "p-fi-4",
              "label": "Trainer gedraagt zich correct"
            }
          ]
        },
        {
          "id": "stewards",
          "label": "Stewards en beveiliging",
          "zone": "match",
          "layout": {
            "x": 120,
            "y": 1030,
            "w": 240
          },
          "items": [
            {
              "id": "p-st-1",
              "label": "Getraind in contact en communicatie"
            },
            {
              "id": "p-st-2",
              "label": "Goed aangestuurd tijdens de wedstrijd"
            },
            {
              "id": "p-st-3",
              "label": "Voldoende in aantal"
            },
            {
              "id": "p-st-4",
              "label": "Veel stewards die het eigen publiek kent"
            }
          ]
        },
        {
          "id": "liaison",
          "label": "Supporters­coördinator & fanclubs",
          "zone": "match",
          "layout": {
            "x": 520,
            "y": 1090,
            "w": 170
          },
          "items": [
            {
              "id": "p-li-1",
              "label": "Goede band met club en supporters"
            }
          ]
        },
        {
          "id": "social-hierarchy",
          "label": "Sociale rangorde in de supportersgroep",
          "zone": "match",
          "layout": {
            "x": 862,
            "y": 1020,
            "w": 240
          },
          "items": [
            {
              "id": "p-sh-1",
              "label": "Goede onderlinge sociale controle"
            },
            {
              "id": "p-sh-2",
              "label": "Mensen kennen elkaar"
            },
            {
              "id": "p-sh-3",
              "label": "Mensen met veel sociale invloed zijn aanwezig"
            },
            {
              "id": "p-sh-4",
              "label": "Onderlinge afspraken over goed gedrag en corrigeren worden nageleefd"
            }
          ]
        },
        {
          "id": "safety-org",
          "label": "Veiligheidsorganisatie",
          "zone": "start",
          "layout": {
            "x": 120,
            "y": 1390,
            "w": 240
          },
          "items": [
            {
              "id": "p-so-1",
              "label": "Effectief crowdmanagement"
            },
            {
              "id": "p-so-2",
              "label": "Goede centralist en ander veiligheidspersoneel"
            },
            {
              "id": "p-so-3",
              "label": "Ervaren veiligheidscoördinator"
            },
            {
              "id": "p-so-4",
              "label": "Voldoende budget voor de veiligheidsorganisatie"
            },
            {
              "id": "p-so-5",
              "label": "Goede relatie met de lokale politie"
            }
          ]
        },
        {
          "id": "stadium",
          "label": "Het stadion",
          "zone": "start",
          "layout": {
            "x": 120,
            "y": 1760,
            "w": 240
          },
          "items": [
            {
              "id": "p-sd-1",
              "label": "Goede stoelen"
            },
            {
              "id": "p-sd-2",
              "label": "Vriendelijke inrichting"
            },
            {
              "id": "p-sd-3",
              "label": "Warm welkom"
            },
            {
              "id": "p-sd-4",
              "label": "Professioneel getraind personeel"
            }
          ]
        },
        {
          "id": "club",
          "label": "De voetbalclub",
          "zone": "start",
          "layout": {
            "x": 485,
            "y": 1590,
            "w": 246
          },
          "items": [
            {
              "id": "p-cl-1",
              "label": "Goede resultaten in de competitie"
            },
            {
              "id": "p-cl-2",
              "label": "Goed contact met supporters"
            }
          ]
        },
        {
          "id": "press",
          "label": "Pers",
          "zone": "start",
          "layout": {
            "x": 495,
            "y": 1810,
            "w": 226
          },
          "items": [
            {
              "id": "p-pr-1",
              "label": "Goede pers"
            },
            {
              "id": "p-pr-2",
              "label": "Hoe de club wordt neergezet: het publieke beeld"
            }
          ]
        },
        {
          "id": "emotional-state",
          "label": "Stemming van supporters vooraf",
          "zone": "start",
          "layout": {
            "x": 831,
            "y": 1385,
            "w": 270
          },
          "items": [
            {
              "id": "p-em-1",
              "label": "Positieve houding tegenover de tegenstander"
            },
            {
              "id": "p-em-2",
              "label": "Positieve houding tegenover het eigen team"
            },
            {
              "id": "p-em-3",
              "label": "Positieve houding tegenover beveiliging en politie"
            },
            {
              "id": "p-em-4",
              "label": "Positieve houding tegenover regels"
            }
          ]
        },
        {
          "id": "fan-club",
          "label": "De supportersvereniging",
          "zone": "start",
          "layout": {
            "x": 849,
            "y": 1700,
            "w": 252
          },
          "items": [
            {
              "id": "p-fc-1",
              "label": "Goed georganiseerd"
            },
            {
              "id": "p-fc-2",
              "label": "Goed contact tussen club en supporters"
            },
            {
              "id": "p-fc-3",
              "label": "Goed contact met maatschappelijke en jongerenorganisaties"
            },
            {
              "id": "p-fc-4",
              "label": "Goed contact met de lokale politie"
            },
            {
              "id": "p-fc-5",
              "label": "Goede reputatie"
            }
          ]
        }
      ],
      "edges": [
        {
          "from": "match",
          "to": "results",
          "direction": "forward",
          "weight": "strong"
        },
        {
          "from": "club",
          "to": "match",
          "direction": "both",
          "weight": "strong",
          "label": "De club beïnvloedt alles"
        },
        {
          "from": "emotional-state",
          "to": "match",
          "direction": "forward"
        },
        {
          "from": "rules",
          "to": "grandstand",
          "direction": "forward"
        },
        {
          "from": "rules",
          "to": "stewards",
          "direction": "both"
        },
        {
          "from": "stewards",
          "to": "grandstand",
          "direction": "both",
          "waypoints": [
            [
              515,
              1065
            ]
          ]
        },
        {
          "from": "stewards",
          "to": "liaison",
          "direction": "both"
        },
        {
          "from": "liaison",
          "to": "grandstand",
          "direction": "both"
        },
        {
          "from": "grandstand",
          "to": "field",
          "direction": "both",
          "weight": "strong"
        },
        {
          "from": "social-hierarchy",
          "to": "grandstand",
          "direction": "both",
          "waypoints": [
            [
              780,
              935
            ],
            [
              780,
              1070
            ]
          ]
        },
        {
          "from": "liaison",
          "to": "social-hierarchy",
          "direction": "both"
        },
        {
          "from": "stadium",
          "to": "grandstand",
          "direction": "both",
          "waypoints": [
            [
              90,
              735
            ],
            [
              90,
              1800
            ]
          ]
        },
        {
          "from": "stewards",
          "to": "safety-org",
          "direction": "both"
        },
        {
          "from": "liaison",
          "to": "safety-org",
          "direction": "both",
          "waypoints": [
            [
              555,
              1405
            ]
          ]
        },
        {
          "from": "liaison",
          "to": "fan-club",
          "direction": "both",
          "waypoints": [
            [
              785,
              1180
            ],
            [
              785,
              1790
            ]
          ]
        },
        {
          "from": "fan-club",
          "to": "social-hierarchy",
          "direction": "both",
          "waypoints": [
            [
              1135,
              1840
            ],
            [
              1135,
              1250
            ]
          ]
        },
        {
          "from": "safety-org",
          "to": "club",
          "direction": "both"
        },
        {
          "from": "stadium",
          "to": "club",
          "direction": "both",
          "waypoints": [
            [
              420,
              1870
            ],
            [
              420,
              1700
            ]
          ]
        },
        {
          "from": "press",
          "to": "club",
          "direction": "both"
        },
        {
          "from": "club",
          "to": "emotional-state",
          "direction": "both"
        },
        {
          "from": "emotional-state",
          "to": "fan-club",
          "direction": "both"
        }
      ]
    },
    {
      "id": "negatief",
      "label": "Negatief: escalatie richting agressief gedrag",
      "description": "Maakt inzichtelijk hoe negatieve uitgangsposities en/of gebeurtenissen direct andere onderdelen ook weer negatief beïnvloeden. Een slechte dag kan al snel zeer veel ongewenst gedrag en schade genereren.",
      "defaultValence": "negative",
      "canvas": {
        "width": 1180,
        "height": 2110
      },
      "zones": [
        {
          "id": "results",
          "label": "Gevolgen van agressief gedrag",
          "role": "effect",
          "layout": {
            "x": 20,
            "y": 100,
            "w": 1120,
            "h": 520
          },
          "labelLayout": {
            "x": 420,
            "y": 118,
            "w": 300,
            "size": 21
          }
        },
        {
          "id": "match",
          "label": "DE WEDSTRIJD",
          "role": "process",
          "layout": {
            "x": 20,
            "y": 690,
            "w": 1120,
            "h": 700
          }
        },
        {
          "id": "start",
          "label": "Uitgangssituatie",
          "role": "cause",
          "labelPosition": "bottom",
          "layout": {
            "x": 20,
            "y": 1390,
            "w": 1120,
            "h": 700
          },
          "labelLayout": {
            "x": 600,
            "y": 2044,
            "w": 230
          }
        }
      ],
      "groups": [
        {
          "id": "sales",
          "label": "Minder omzet",
          "zone": "results",
          "layout": {
            "x": 120,
            "y": 128,
            "w": 260
          },
          "items": [
            {
              "id": "n-sales-1",
              "label": "Minder verkoop in de fanshop"
            },
            {
              "id": "n-sales-2",
              "label": "Minder omzet catering"
            },
            {
              "id": "n-sales-3",
              "label": "Minder publiek, minder kaarten verkocht"
            }
          ]
        },
        {
          "id": "match-experience",
          "label": "Wedstrijdbeleving",
          "zone": "results",
          "layout": {
            "x": 120,
            "y": 380,
            "w": 260
          },
          "items": [
            {
              "id": "n-mx-1",
              "label": "Publiek vertrekt eerder"
            },
            {
              "id": "n-mx-2",
              "label": "Vreedzaam publiek raakt angstig"
            },
            {
              "id": "n-mx-3",
              "label": "Minder aandacht voor de wedstrijd"
            }
          ]
        },
        {
          "id": "club-image",
          "label": "Imago van de club",
          "zone": "results",
          "layout": {
            "x": 490,
            "y": 220,
            "w": 240
          },
          "items": [
            {
              "id": "n-ci-1",
              "label": "Moeilijk nieuwe vrijwilligers te vinden"
            },
            {
              "id": "n-ci-2",
              "label": "Publiek haakt af"
            },
            {
              "id": "n-ci-3",
              "label": "Minder aantrekkelijk voor gezinnen"
            },
            {
              "id": "n-ci-4",
              "label": "Sponsors haken af"
            },
            {
              "id": "n-ci-5",
              "label": "Minder sponsorgeld"
            }
          ]
        },
        {
          "id": "direct-costs",
          "label": "Directe kosten",
          "zone": "results",
          "layout": {
            "x": 860,
            "y": 118,
            "w": 240
          },
          "items": [
            {
              "id": "n-dc-1",
              "label": "Hogere kosten om stewards te werven"
            },
            {
              "id": "n-dc-2",
              "label": "KNVB-boetes"
            },
            {
              "id": "n-dc-3",
              "label": "Schade"
            },
            {
              "id": "n-dc-4",
              "label": "Hogere beveiligingskosten"
            }
          ]
        },
        {
          "id": "security",
          "label": "Veiligheid",
          "zone": "results",
          "layout": {
            "x": 860,
            "y": 400,
            "w": 240
          },
          "items": [
            {
              "id": "n-se-1",
              "label": "Geweld"
            },
            {
              "id": "n-se-2",
              "label": "Vrijwilligers haken af"
            },
            {
              "id": "n-se-3",
              "label": "Inzet van politie"
            }
          ]
        },
        {
          "id": "rules",
          "label": "Regels en voorschriften",
          "zone": "match",
          "layout": {
            "x": 60,
            "y": 800,
            "w": 230
          },
          "items": [
            {
              "id": "n-ru-1",
              "label": "Onbekend bij beide supportersgroepen"
            },
            {
              "id": "n-ru-2",
              "label": "Blind of niet gehandhaafd"
            }
          ]
        },
        {
          "id": "grandstand",
          "label": "Algemene beleving op de tribune",
          "zone": "match",
          "layout": {
            "x": 420,
            "y": 765,
            "w": 260
          },
          "items": [
            {
              "id": "n-gs-1",
              "label": "Uitdagend gedrag van de bezoekende supporters"
            },
            {
              "id": "n-gs-2",
              "label": "Stadionspeaker spreekt het publiek niet of slecht aan"
            },
            {
              "id": "n-gs-3",
              "label": "Elkaar corrigeren is gevaarlijk"
            },
            {
              "id": "n-gs-4",
              "label": "Slecht gedrag is giftig en slaat over op het hele publiek"
            }
          ]
        },
        {
          "id": "field",
          "label": "De wedstrijd op het veld",
          "zone": "match",
          "layout": {
            "x": 860,
            "y": 755,
            "w": 240
          },
          "items": [
            {
              "id": "n-fi-1",
              "label": "Spelers die zich misdragen"
            },
            {
              "id": "n-fi-2",
              "label": "Slechte beslissingen worden de scheidsrechter persoonlijk aangerekend"
            },
            {
              "id": "n-fi-3",
              "label": "Slechte uitslag"
            },
            {
              "id": "n-fi-4",
              "label": "Agressieve trainer"
            }
          ]
        },
        {
          "id": "stewards",
          "label": "Stewards en beveiliging",
          "zone": "match",
          "layout": {
            "x": 60,
            "y": 1070,
            "w": 230
          },
          "items": [
            {
              "id": "n-st-1",
              "label": "Onvoldoende getraind"
            },
            {
              "id": "n-st-2",
              "label": "Onvoldoende aangestuurd"
            },
            {
              "id": "n-st-3",
              "label": "Te weinig stewards"
            },
            {
              "id": "n-st-4",
              "label": "Vooral onbekende stewards"
            },
            {
              "id": "n-st-5",
              "label": "Onvoldoende kwaliteit"
            }
          ]
        },
        {
          "id": "liaison",
          "label": "Supporters­coördinator & fanclubs",
          "zone": "match",
          "layout": {
            "x": 420,
            "y": 1170,
            "w": 165
          },
          "items": [
            {
              "id": "n-li-1",
              "label": "Onvoldoende band met club en supporters"
            }
          ]
        },
        {
          "id": "intox-during",
          "label": "Middelengebruik",
          "zone": "match",
          "kind": "factor",
          "layout": {
            "x": 615,
            "y": 1100,
            "w": 145
          },
          "items": [
            {
              "id": "n-id-1",
              "label": "Alcohol en drugs tijdens de wedstrijd"
            }
          ]
        },
        {
          "id": "social-hierarchy",
          "label": "Sociale rangorde in de supportersgroep",
          "zone": "match",
          "layout": {
            "x": 860,
            "y": 1050,
            "w": 240
          },
          "items": [
            {
              "id": "n-sh-1",
              "label": "Geen of weinig sociale controle"
            },
            {
              "id": "n-sh-2",
              "label": "Onruststokers staan bij elkaar"
            },
            {
              "id": "n-sh-3",
              "label": "Mensen met slechte sociale invloed zijn aanwezig"
            },
            {
              "id": "n-sh-4",
              "label": "Onderlinge afspraken over agressief gedrag"
            },
            {
              "id": "n-sh-5",
              "label": "Slecht gedrag wordt beloond"
            }
          ]
        },
        {
          "id": "safety-org",
          "label": "Veiligheidsorganisatie",
          "zone": "start",
          "layout": {
            "x": 50,
            "y": 1425,
            "w": 240
          },
          "items": [
            {
              "id": "n-so-1",
              "label": "Onvoldoende crowdmanagement"
            },
            {
              "id": "n-so-2",
              "label": "Ongetrainde centralist en ander veiligheidspersoneel"
            },
            {
              "id": "n-so-3",
              "label": "Onervaren veiligheidscoördinator"
            },
            {
              "id": "n-so-4",
              "label": "Te weinig budget voor de veiligheidsorganisatie"
            },
            {
              "id": "n-so-5",
              "label": "Zwakke relatie met de lokale politie"
            }
          ]
        },
        {
          "id": "stadium",
          "label": "Het stadion",
          "zone": "start",
          "layout": {
            "x": 50,
            "y": 1820,
            "w": 200
          },
          "items": [
            {
              "id": "n-sd-1",
              "label": "Slechte stoelen"
            },
            {
              "id": "n-sd-2",
              "label": "Kille, gevangenisachtige inrichting"
            },
            {
              "id": "n-sd-3",
              "label": "Geen welkom"
            },
            {
              "id": "n-sd-4",
              "label": "Onprofessioneel personeel"
            }
          ]
        },
        {
          "id": "club",
          "label": "De voetbalclub",
          "zone": "start",
          "layout": {
            "x": 345,
            "y": 1595,
            "w": 230
          },
          "items": [
            {
              "id": "n-cl-1",
              "label": "Slechte resultaten in de competitie"
            },
            {
              "id": "n-cl-2",
              "label": "Onvoldoende contact met supporters"
            },
            {
              "id": "n-cl-3",
              "label": "Slechte reputatie"
            }
          ]
        },
        {
          "id": "press",
          "label": "Pers",
          "zone": "start",
          "layout": {
            "x": 330,
            "y": 1840,
            "w": 230
          },
          "items": [
            {
              "id": "n-pr-1",
              "label": "Overwegend slechte pers"
            },
            {
              "id": "n-pr-2",
              "label": "Steeds hameren op het imago van de club (boeren / joden / arbeiders)"
            },
            {
              "id": "n-pr-3",
              "label": "Uitgebreide aandacht voor wangedrag van supporters"
            }
          ]
        },
        {
          "id": "intox-before",
          "label": "Middelengebruik",
          "zone": "start",
          "kind": "factor",
          "layout": {
            "x": 640,
            "y": 1520,
            "w": 145
          },
          "items": [
            {
              "id": "n-ib-1",
              "label": "Alcohol en drugs vóór de wedstrijd"
            }
          ]
        },
        {
          "id": "emotional-state",
          "label": "Stemming van supporters vooraf",
          "zone": "start",
          "layout": {
            "x": 830,
            "y": 1450,
            "w": 270
          },
          "items": [
            {
              "id": "n-em-1",
              "label": "Negatieve houding tegenover de tegenstander"
            },
            {
              "id": "n-em-2",
              "label": "Negatieve houding tegenover het eigen team"
            },
            {
              "id": "n-em-3",
              "label": "Negatieve houding tegenover beveiliging en politie"
            },
            {
              "id": "n-em-4",
              "label": "Negatieve houding tegenover regels"
            }
          ]
        },
        {
          "id": "fan-club",
          "label": "De supportersvereniging",
          "zone": "start",
          "layout": {
            "x": 845,
            "y": 1770,
            "w": 255
          },
          "items": [
            {
              "id": "n-fc-1",
              "label": "Goed georganiseerd voor hooligans"
            },
            {
              "id": "n-fc-2",
              "label": "Zwak contact tussen club en supporters"
            },
            {
              "id": "n-fc-3",
              "label": "Slecht contact met maatschappelijke en jongerenorganisaties"
            },
            {
              "id": "n-fc-4",
              "label": "Slecht contact met de lokale politie"
            },
            {
              "id": "n-fc-5",
              "label": "Slechte reputatie"
            }
          ]
        }
      ],
      "edges": [
        {
          "from": "match",
          "to": "results",
          "direction": "forward",
          "weight": "strong"
        },
        {
          "from": "club",
          "to": "match",
          "direction": "both",
          "weight": "strong",
          "label": "De club beïnvloedt alles"
        },
        {
          "from": "emotional-state",
          "to": "match",
          "direction": "both"
        },
        {
          "from": "match-experience",
          "to": "sales",
          "direction": "forward"
        },
        {
          "from": "match-experience",
          "to": "club-image",
          "direction": "forward"
        },
        {
          "from": "club-image",
          "to": "sales",
          "direction": "forward"
        },
        {
          "from": "match-experience",
          "to": "direct-costs",
          "direction": "forward",
          "waypoints": [
            [
              400,
              550
            ],
            [
              790,
              550
            ],
            [
              790,
              230
            ]
          ]
        },
        {
          "from": "match-experience",
          "to": "security",
          "direction": "forward",
          "waypoints": [
            [
              400,
              572
            ],
            [
              840,
              572
            ]
          ]
        },
        {
          "from": "security",
          "to": "direct-costs",
          "direction": "forward"
        },
        {
          "from": "rules",
          "to": "grandstand",
          "direction": "forward"
        },
        {
          "from": "rules",
          "to": "stewards",
          "direction": "both"
        },
        {
          "from": "stewards",
          "to": "grandstand",
          "direction": "both",
          "waypoints": [
            [
              250,
              1010
            ]
          ]
        },
        {
          "from": "stewards",
          "to": "liaison",
          "direction": "both"
        },
        {
          "from": "liaison",
          "to": "grandstand",
          "direction": "both"
        },
        {
          "from": "grandstand",
          "to": "field",
          "direction": "both",
          "weight": "strong"
        },
        {
          "from": "grandstand",
          "to": "intox-during",
          "direction": "both"
        },
        {
          "from": "grandstand",
          "to": "social-hierarchy",
          "direction": "both",
          "waypoints": [
            [
              910,
              1025
            ]
          ]
        },
        {
          "from": "liaison",
          "to": "social-hierarchy",
          "direction": "both"
        },
        {
          "from": "fan-club",
          "to": "liaison",
          "direction": "forward",
          "waypoints": [
            [
              610,
              1800
            ],
            [
              610,
              1270
            ]
          ]
        },
        {
          "from": "fan-club",
          "to": "social-hierarchy",
          "direction": "both",
          "waypoints": [
            [
              1125,
              1880
            ],
            [
              1125,
              1340
            ]
          ]
        },
        {
          "from": "intox-before",
          "to": "intox-during",
          "direction": "both"
        },
        {
          "from": "intox-before",
          "to": "emotional-state",
          "direction": "both"
        },
        {
          "from": "intox-before",
          "to": "fan-club",
          "direction": "both",
          "waypoints": [
            [
              740,
              1740
            ],
            [
              880,
              1740
            ]
          ]
        },
        {
          "from": "safety-org",
          "to": "club",
          "direction": "both"
        },
        {
          "from": "stadium",
          "to": "club",
          "direction": "both",
          "waypoints": [
            [
              310,
              1900
            ],
            [
              310,
              1760
            ]
          ]
        },
        {
          "from": "press",
          "to": "club",
          "direction": "both"
        },
        {
          "from": "club",
          "to": "emotional-state",
          "direction": "both",
          "waypoints": [
            [
              600,
              1680
            ],
            [
              800,
              1680
            ]
          ]
        },
        {
          "from": "emotional-state",
          "to": "fan-club",
          "direction": "both"
        }
      ]
    }
  ]
});
