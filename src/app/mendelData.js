// All genotypes use canonical shape-first order (L/l before G/g),
// matching genetics.js and the Punnett square gametes (LG, Lg, lG, lg).

export const MENDEL_EXAMPLES = [
  {
    genotype: "LLGg",
    biologicalCase: "dominante/dominante",
    zygosity: "omozigote per entrambi",
    phenotype: "liscio giallo",
    explanation: "Entrambi i caratteri sono dominanti.",
  },

  {
    genotype: "LlGg",
    biologicalCase: "eterozigote/eterozigote",
    zygosity: "eterozigote per entrambi",
    phenotype: "liscio giallo",
    explanation: "L e G dominano sugli alleli recessivi l e g.",
  },

  {
    genotype: "LLgg",
    biologicalCase: "dominante/recessivo",
    zygosity: "omozigote recessivo per colore",
    phenotype: "liscio verde",
    explanation: "Il colore verde compare perché mancano alleli G dominanti.",
  },

  {
    genotype: "llGG",
    biologicalCase: "recessivo/dominante",
    zygosity: "omozigote recessivo per forma",
    phenotype: "rugoso giallo",
    explanation: "La forma rugosa compare perché mancano alleli L dominanti.",
  },

  {
    genotype: "llgg",
    biologicalCase: "recessivo/recessivo",
    zygosity: "omozigote recessivo per entrambi",
    phenotype: "rugoso verde",
    explanation: "Entrambi i caratteri recessivi si manifestano.",
  },
];

export const MENDEL_GENOTYPE_TABLE = [
  {
    genotype: "LLGG",
    count: 1,
    phenotype: "liscio giallo",
    dominanceCase: "dominante/dominante",
  },

  {
    genotype: "LLGg",
    count: 2,
    phenotype: "liscio giallo",
    dominanceCase: "dominante/dominante",
  },

  {
    genotype: "LlGG",
    count: 2,
    phenotype: "liscio giallo",
    dominanceCase: "dominante/dominante",
  },

  {
    genotype: "LlGg",
    count: 4,
    phenotype: "liscio giallo",
    dominanceCase: "eterozigote/eterozigote",
  },

  {
    genotype: "LLgg",
    count: 1,
    phenotype: "liscio verde",
    dominanceCase: "dominante/recessivo",
  },

  {
    genotype: "Llgg",
    count: 2,
    phenotype: "liscio verde",
    dominanceCase: "dominante/recessivo",
  },

  {
    genotype: "llGG",
    count: 1,
    phenotype: "rugoso giallo",
    dominanceCase: "recessivo/dominante",
  },

  {
    genotype: "llGg",
    count: 2,
    phenotype: "rugoso giallo",
    dominanceCase: "recessivo/dominante",
  },

  {
    genotype: "llgg",
    count: 1,
    phenotype: "rugoso verde",
    dominanceCase: "recessivo/recessivo",
  },
];

export const MENDEL_RULES = {
  dominant: {
    L: "liscio",
    G: "giallo",
  },

  recessive: {
    l: "rugoso",
    g: "verde",
  },

  explanation:
    "Un allele dominante basta da solo per determinare il fenotipo dominante. Il fenotipo recessivo compare solo quando entrambi gli alleli sono recessivi.",
};
