(window.GRASS_NETWORKS=window.GRASS_NETWORKS||[]).push({
  "schemaVersion": "1.0",
  "id": "roken",
  "title": "Oorzaken en gevolgen van rokende fans in het stadion",
  "shortTitle": "Roken in het stadion",
  "description": "Binnen het GRASS project kijken we naar hoe we voetbalclubs en fans kunnen helpen om op een gastvrije manier ongewenst gedrag te verminderen. Deze praatplaat visualiseert mogelijke oorzaken en gevolgen van rokende fans in het stadion.",
  "source": "GRASS WP1-diagnose rookvrij stadion (2025), causaal netwerk 05-03-2025; gebruikt als praatplaat in focusgroepen en interviews.",
  "language": "nl",
  "stakeholders": "Fans (rokend en niet-rokend), medewerkers en vrijwilligers, bestuur, spelers en trainers",
  "legend": {
    "negative": "Rood: aspecten die leiden tot negatieve resultaten (oorzaken die de huidige ongewenste situatie versterken; ongewenste gevolgen die door de situatie versterkt worden)",
    "neutral": "Zwart: aspecten die de situatie positief of negatief kunnen beïnvloeden",
    "positive": "Groen: aspecten die leiden tot positieve resultaten (oorzaken die de ongewenste situatie afzwakken; positieve gevolgen van de huidige situatie)"
  },
  "variants": [
    {
      "id": "standaard",
      "label": "Netwerk",
      "canvas": {
        "width": 1880,
        "height": 1100
      },
      "zones": [
        {
          "id": "gevolgen",
          "label": "Gevolgen",
          "role": "effect",
          "layout": {
            "x": 610,
            "y": 20,
            "w": 990,
            "h": 460
          },
          "showLabel": false
        },
        {
          "id": "oorzaken",
          "label": "Oorzaken",
          "role": "cause",
          "layout": {
            "x": 40,
            "y": 655,
            "w": 1840,
            "h": 430
          },
          "showLabel": false
        }
      ],
      "groups": [
        {
          "id": "verkoop",
          "label": "Verkoop",
          "zone": "gevolgen",
          "role": "effect",
          "itemLayout": "row",
          "layout": {
            "x": 628,
            "y": 40,
            "w": 458
          },
          "items": [
            {
              "id": "vk-minder-mensen",
              "label": "In de toekomst gaan er minder mensen naar wedstrijden",
              "valence": "negative"
            },
            {
              "id": "vk-minder-families",
              "label": "Er gaan minder families naar wedstrijden",
              "valence": "negative"
            },
            {
              "id": "vk-rokers-blijven",
              "label": "Rokers blijven naar wedstrijden gaan",
              "valence": "positive"
            }
          ]
        },
        {
          "id": "kosten",
          "label": "Kosten",
          "zone": "gevolgen",
          "role": "effect",
          "itemLayout": "row",
          "layout": {
            "x": 1264,
            "y": 40,
            "w": 172
          },
          "items": [
            {
              "id": "ko-boetes",
              "label": "Hoge boetes voor de club",
              "valence": "negative"
            }
          ]
        },
        {
          "id": "imago",
          "label": "Imago van de club",
          "zone": "gevolgen",
          "role": "effect",
          "itemLayout": "row",
          "layout": {
            "x": 628,
            "y": 195,
            "w": 458
          },
          "items": [
            {
              "id": "im-ongezond",
              "label": "Fans vinden de club ongezond",
              "valence": "negative"
            },
            {
              "id": "im-niet-geschikt",
              "label": "Fans vinden de club niet geschikt voor bezoek van gezinnen",
              "valence": "negative"
            },
            {
              "id": "im-gezellig",
              "label": "Fans vinden de club gezellig en niet betuttelend",
              "valence": "positive"
            }
          ]
        },
        {
          "id": "handhaving-vrijwilligers",
          "label": "Handhaving en vrijwilligers",
          "zone": "gevolgen",
          "role": "effect",
          "itemLayout": "row",
          "layout": {
            "x": 1120,
            "y": 195,
            "w": 458
          },
          "items": [
            {
              "id": "hv-vrijwilligers-blijven",
              "label": "Rokende vrijwilligers blijven vrijwilliger (ze stoppen niet)",
              "valence": "positive"
            },
            {
              "id": "hv-makkelijker",
              "label": "Vrijwilligers kunnen makkelijker handhaven",
              "valence": "positive"
            },
            {
              "id": "hv-minder-geld",
              "label": "Controle, handhaving en voorlichting kosten minder geld",
              "valence": "positive"
            }
          ]
        },
        {
          "id": "wedstrijdervaring",
          "label": "Wedstrijdervaring",
          "zone": "gevolgen",
          "role": "effect",
          "itemLayout": "row",
          "layout": {
            "x": 628,
            "y": 350,
            "w": 458
          },
          "items": [
            {
              "id": "we-gezondheid",
              "label": "Roken vermindert gezondheid en sportprestaties",
              "valence": "negative"
            },
            {
              "id": "we-meeroken",
              "label": "Meeroken is slecht voor fans (vooral kinderen)",
              "valence": "negative"
            },
            {
              "id": "we-minder-regels",
              "label": "Minder regels om te handhaven",
              "valence": "positive"
            }
          ]
        },
        {
          "id": "kern",
          "label": "Rokende fans in het stadion",
          "zone": null,
          "role": "core",
          "itemLayout": "core",
          "layout": {
            "x": 797,
            "y": 520,
            "w": 120
          },
          "items": [
            {
              "id": "kern-rokende-fans",
              "label": "Rokende fans in het stadion",
              "valence": "negative"
            }
          ]
        },
        {
          "id": "handhaving",
          "label": "Handhaving",
          "zone": "oorzaken",
          "role": "cause",
          "itemLayout": "column",
          "layout": {
            "x": 54,
            "y": 680,
            "w": 170
          },
          "items": [
            {
              "id": "c-uitzonderingen",
              "label": "Er zijn veel uitzonderingen op het rookverbod",
              "valence": "negative"
            },
            {
              "id": "c-weinig-handhaving",
              "label": "Te weinig handhaving op het rookverbod",
              "valence": "negative"
            },
            {
              "id": "c-weten-niet",
              "label": "Fans weten niet dat roken verboden is",
              "valence": "negative"
            }
          ]
        },
        {
          "id": "naleving",
          "label": "Naleving",
          "zone": "oorzaken",
          "role": "cause",
          "itemLayout": "column",
          "layout": {
            "x": 248,
            "y": 680,
            "w": 170
          },
          "items": [
            {
              "id": "c-fans-zien-fans",
              "label": "Fans zien andere fans roken in het stadion",
              "valence": "negative"
            },
            {
              "id": "c-rolmodellen",
              "label": "Fans zien rolmodellen roken in het stadion",
              "valence": "negative"
            },
            {
              "id": "c-rokers-boos",
              "label": "Rokers worden boos als je ze aanspreekt",
              "valence": "negative"
            }
          ]
        },
        {
          "id": "omgeving",
          "label": "Omgeving",
          "zone": "oorzaken",
          "role": "cause",
          "itemLayout": "column",
          "layout": {
            "x": 443,
            "y": 680,
            "w": 170
          },
          "items": [
            {
              "id": "c-hoort-erbij",
              "label": "Roken hoort erbij als je een wedstrijd gaat kijken",
              "valence": "negative"
            },
            {
              "id": "c-regels-zichtbaar",
              "label": "Regels over het rookverbod zijn goed zichtbaar",
              "valence": "positive"
            },
            {
              "id": "c-duidelijk-waar",
              "label": "Het is duidelijk en zichtbaar waar rokers wél kunnen roken",
              "valence": "positive"
            },
            {
              "id": "c-buiten-ingang",
              "label": "Rokers roken buiten bij de ingang",
              "valence": "negative"
            }
          ]
        },
        {
          "id": "maatschappelijke-opinie",
          "label": "Maatschappelijke opinie",
          "zone": "oorzaken",
          "role": "cause",
          "itemLayout": "grid",
          "columns": 3,
          "layout": {
            "x": 637,
            "y": 680,
            "w": 458
          },
          "items": [
            {
              "id": "c-slecht-gezondheid",
              "label": "Roken is slecht voor je gezondheid",
              "valence": "positive"
            },
            {
              "id": "c-minder-kinderen",
              "label": "Het rookverbod zorgt ervoor dat minder kinderen beginnen met roken",
              "valence": "positive"
            },
            {
              "id": "c-eens-rookverbod",
              "label": "Veel fans zijn het eens met het rookverbod",
              "valence": "positive"
            },
            {
              "id": "c-meeroken-slecht",
              "label": "Meeroken is slecht voor je gezondheid",
              "valence": "positive"
            },
            {
              "id": "c-helpt-stoppen",
              "label": "Rookvrij beleid helpt mensen te stoppen met roken",
              "valence": "positive"
            },
            {
              "id": "c-niet-bij-kinderen",
              "label": "Je moet niet roken als er kinderen bij zijn",
              "valence": "positive"
            },
            {
              "id": "c-sport-past-niet",
              "label": "Roken en sport(clubs) passen niet bij elkaar (ongezond)",
              "valence": "positive"
            },
            {
              "id": "c-placeholder",
              "label": "",
              "valence": "neutral",
              "placeholder": true
            },
            {
              "id": "c-gezinnen-rookvrij",
              "label": "Gezinnen gaan liever naar rookvrije wedstrijden",
              "valence": "positive"
            }
          ]
        },
        {
          "id": "empathie",
          "label": "Empathie",
          "zone": "oorzaken",
          "role": "cause",
          "itemLayout": "column",
          "layout": {
            "x": 1120,
            "y": 680,
            "w": 170
          },
          "items": [
            {
              "id": "c-anderen-last",
              "label": "Zien dat anderen last hebben van je rook",
              "valence": "positive"
            },
            {
              "id": "c-kinderen-niet-roken",
              "label": "Als er kinderen zijn dan rook je niet",
              "valence": "positive"
            },
            {
              "id": "c-familie-last",
              "label": "Je familie of vrienden hebben last van meeroken",
              "valence": "positive"
            }
          ]
        },
        {
          "id": "verslaving",
          "label": "Verslaving",
          "zone": "oorzaken",
          "role": "cause",
          "itemLayout": "column",
          "layout": {
            "x": 1314,
            "y": 680,
            "w": 170
          },
          "items": [
            {
              "id": "c-verslaafd",
              "label": "Verslaafd aan roken (nicotine)",
              "valence": "negative"
            },
            {
              "id": "c-alcohol",
              "label": "Als je alcohol drinkt, rook je sneller (minder remming)",
              "valence": "negative"
            },
            {
              "id": "c-aantal-sigaretten",
              "label": "Aantal sigaretten die je rookt per dag",
              "valence": "neutral"
            },
            {
              "id": "c-hoe-lang-zonder",
              "label": "Hoe lang je zonder een sigaretje kunt",
              "valence": "neutral"
            }
          ]
        },
        {
          "id": "sociaal-emotioneel",
          "label": "Sociaal & Emotioneel",
          "zone": "oorzaken",
          "role": "cause",
          "itemLayout": "column",
          "layout": {
            "x": 1509,
            "y": 680,
            "w": 170
          },
          "items": [
            {
              "id": "c-groepsdruk",
              "label": "Groepsdruk",
              "valence": "negative"
            },
            {
              "id": "c-biertje",
              "label": "\"Bij een biertje hoort een sigaretje\"",
              "valence": "negative"
            },
            {
              "id": "c-vieren",
              "label": "Als de wedstrijd goed gaat, dan vier je dat door te roken",
              "valence": "negative"
            },
            {
              "id": "c-stress",
              "label": "Bij spannende of slechte wedstrijden heb je minder stress als je rookt",
              "valence": "negative"
            }
          ]
        },
        {
          "id": "houding",
          "label": "Houding",
          "zone": "oorzaken",
          "role": "cause",
          "itemLayout": "column",
          "layout": {
            "x": 1703,
            "y": 680,
            "w": 170
          },
          "items": [
            {
              "id": "c-vrijheid-protest",
              "label": "Roken is een teken van vrijheid en protest",
              "valence": "negative"
            },
            {
              "id": "c-betutteling",
              "label": "Weerstand tegen \"betutteling\" en \"rokertje pesten\"",
              "valence": "negative"
            },
            {
              "id": "c-oudere-generatie",
              "label": "Oudere generatie: roken is normaal",
              "valence": "negative"
            },
            {
              "id": "c-gezond-willen",
              "label": "Zelf gezond(er) willen zijn of worden",
              "valence": "positive"
            }
          ]
        }
      ],
      "edges": [
        {
          "from": "handhaving",
          "to": "kern-rokende-fans",
          "direction": "forward"
        },
        {
          "from": "naleving",
          "to": "kern-rokende-fans",
          "direction": "forward"
        },
        {
          "from": "omgeving",
          "to": "kern-rokende-fans",
          "direction": "forward"
        },
        {
          "from": "maatschappelijke-opinie",
          "to": "kern-rokende-fans",
          "direction": "forward"
        },
        {
          "from": "empathie",
          "to": "kern-rokende-fans",
          "direction": "forward"
        },
        {
          "from": "verslaving",
          "to": "kern-rokende-fans",
          "direction": "forward"
        },
        {
          "from": "sociaal-emotioneel",
          "to": "kern-rokende-fans",
          "direction": "forward"
        },
        {
          "from": "houding",
          "to": "kern-rokende-fans",
          "direction": "forward"
        },
        {
          "from": "kern-rokende-fans",
          "to": "we-meeroken",
          "direction": "forward"
        },
        {
          "from": "kern-rokende-fans",
          "to": "we-minder-regels",
          "direction": "forward"
        },
        {
          "from": "kern-rokende-fans",
          "to": "ko-boetes",
          "direction": "forward",
          "waypoints": [
            [
              857,
              500
            ],
            [
              1636,
              500
            ],
            [
              1636,
              108
            ]
          ]
        },
        {
          "from": "we-meeroken",
          "to": "we-gezondheid",
          "direction": "forward"
        },
        {
          "from": "we-gezondheid",
          "to": "im-ongezond",
          "direction": "forward"
        },
        {
          "from": "we-meeroken",
          "to": "im-niet-geschikt",
          "direction": "forward"
        },
        {
          "from": "im-ongezond",
          "to": "im-niet-geschikt",
          "direction": "forward"
        },
        {
          "from": "im-niet-geschikt",
          "to": "vk-minder-families",
          "direction": "forward"
        },
        {
          "from": "vk-minder-families",
          "to": "vk-minder-mensen",
          "direction": "forward"
        },
        {
          "from": "we-minder-regels",
          "to": "im-gezellig",
          "direction": "forward"
        },
        {
          "from": "im-gezellig",
          "to": "vk-rokers-blijven",
          "direction": "forward"
        },
        {
          "from": "we-minder-regels",
          "to": "hv-vrijwilligers-blijven",
          "direction": "forward"
        },
        {
          "from": "we-minder-regels",
          "to": "hv-makkelijker",
          "direction": "forward"
        },
        {
          "from": "we-minder-regels",
          "to": "hv-minder-geld",
          "direction": "forward"
        }
      ]
    }
  ]
});
