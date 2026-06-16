export const GENITORE_1 = "LlGg";
export const GENITORE_2 = "LlGg";

export const FENOTIPI_INIZIALI = {
  "liscio giallo": 0,
  "liscio verde": 0,
  "rugoso giallo": 0,
  "rugoso verde": 0,
};

function scegliCasualmente(array) {
  return array[Math.floor(Math.random() * array.length)];
}

export function meiosi(genotipoDiploide) {
  const alleliForma = [genotipoDiploide[0], genotipoDiploide[1]];
  const alleliColore = [genotipoDiploide[2], genotipoDiploide[3]];

  return {
    alleliForma,
    alleliColore,
    gamete: scegliCasualmente(alleliForma) + scegliCasualmente(alleliColore),
  };
}

export function fecondazione(gamete1, gamete2) {
  const genotipoForma = gamete1[0] + gamete2[0];
  const genotipoColore = gamete1[1] + gamete2[1];

  return {
    forma: genotipoForma,
    colore: genotipoColore,
    completo: genotipoForma + genotipoColore,
  };
}

export const GAMETI = ["LG", "Lg", "lG", "lg"];

// Canonical genotype calculator: returns { forma, colore, completo }
// Shape alleles (L/l) are sorted uppercase-first; same for colour alleles (G/g).
export function calcolaGenotipoQuadrato(g1, g2) {
  const forma = [g1[0], g2[0]]
    .sort((a, b) => {
      if (a === b) return 0;
      return a === "L" ? -1 : 1;
    })
    .join("");

  const colore = [g1[1], g2[1]]
    .sort((a, b) => {
      if (a === b) return 0;
      return a === "G" ? -1 : 1;
    })
    .join("");

  return {
    forma,
    colore,
    completo: forma + colore,
  };
}

// Accepts the object returned by calcolaGenotipoQuadrato or fecondazione.
export function calcolaFenotipo(genotipo) {
  const forma = genotipo.forma.includes("L") ? "liscio" : "rugoso";
  const colore = genotipo.colore.includes("G") ? "giallo" : "verde";

  return `${forma} ${colore}`;
}

export function generaFiglio(numero) {
  const meiosi1 = meiosi(GENITORE_1);
  const meiosi2 = meiosi(GENITORE_2);

  const genotipo = fecondazione(meiosi1.gamete, meiosi2.gamete);
  const fenotipo = calcolaFenotipo(genotipo);

  return {
    numero,
    genitori: [GENITORE_1, GENITORE_2],
    meiosi1,
    meiosi2,
    genotipo,
    fenotipo,
  };
}

export function calcolaStatistiche(figli) {
  const conteggi = { ...FENOTIPI_INIZIALI };

  for (const figlio of figli) {
    conteggi[figlio.fenotipo]++
  }

  return conteggi;
}
