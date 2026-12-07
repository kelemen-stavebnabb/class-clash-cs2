/* VÝSLEDKY TURNAJA – upravuješ len tento súbor, nie index.html */
window.TURNAJ = {

  /* Výsledky: "číslo zápasu": [skóre prvého tímu, skóre druhého tímu]
     Prvý tím je ten, ktorý je v zápase uvedený hore.
     Príklad: "I": [13, 8]  znamená, že v zápase I. vyhral T12 (13:8) nad T1.
     Víťaz postúpi do ďalšieho zápasu sám. */
  vysledky: {
     "I": [0, 7],
     "II": [7, 1],
    "III": [1, 7],
    "IV": [2, 7],
    "V": [7, 6],
    "VI": [3, 7],
    "VII": [7, 4],
    "VIII": [3, 7],
    "IX": [7, 4],
    "X": [1, 7],
    "XI": [7, 1],
    "XII": [7, 4],
    "XIII": [10, 3],
   // "XIV": [7, 1],
  },

  /* Skutočný čas začiatku, ak sa líši od plánu. Príklad: "V": "9:35" */
  zaciatok: {
     "III": "8:55",
    "IV": "9:25",
    "XI": "12:45",
    "XII": "13:10",
    "XIV": "14:10",
  },

  /* Zápasy, ktoré sa práve hrajú (zobrazia sa červeno). Príklad: ["V"] */
  prebieha: [
    // "V",
  ],

  /* Mapy: "číslo zápasu": "názov mapy". Zobrazí sa na karte zápasu. (vyžrebované) */
  mapy: {
    "I": "Cache",
    "II": "Vertigo",
    "III": "Dust2",
    "IV": "Inferno",
    "V": "Vertigo",
    "VI": "Inferno",
    "VII": "Nuke",
    "VIII": "Inferno",
    "IX": "Mirage",
    "X": "Vertigo",
    "XI": "Mirage",
    "XII": "Anubis",
    "XIII": "Mirage",
    "XIV": "Dust2",
  },

  /* Livestream: vlož odkaz na YouTube video/prenos (napr. "https://www.youtube.com/watch?v=XXXXXXXXXXX")
     alebo len ID videa. Ak necháš prázdne "", zobrazí sa text, že livestream ešte nebeží. */
  livestream: "https://www.youtube.com/live/5VXUigUh9I4?si=8X_2U4FjHIXy6Q93"
};
