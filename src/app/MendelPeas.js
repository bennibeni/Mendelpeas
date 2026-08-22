"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { calcolaStatistiche, generaFiglio } from "./genetics";
import { styles } from "./styles";

import DominanzaExamples from "./DominanzaExamples";
import GameteSvg from "./GameteSvg";
import GenotypeTheoryTable from "./GenotypeTheoryTable";
import PeaPhenotypeSvg from "./PeaPhenotypeSvg";
import PunnettSquare from "./PunnettSquare";
import StatisticheCumulative from "./StatisticheCumulative";
import StoricoIndividui from "./StoricoIndividui";

function interpretaDominanza(
  coppia,
  dominante,
  recessivo,
  fenotipoDominante,
  fenotipoRecessivo,
) {
  const contieneDominante = coppia.includes(dominante);

  return contieneDominante
    ? `${dominante} è presente: domina su ${recessivo} → ${fenotipoDominante}`
    : `manca ${dominante}: ${recessivo}${recessivo} → ${fenotipoRecessivo}`;
}

function SpiegazioneDominanza({ genotipo }) {
  return (
    <div style={styles.dominanceBox}>
      <h4 style={styles.dominanceTitle}>Dominanza osservata</h4>

      <p style={styles.dominanceText}>
        <strong>Forma:</strong>{" "}
        <span style={styles.geneticsMono}>
          {interpretaDominanza(genotipo.forma, "L", "l", "liscio", "rugoso")}
        </span>
      </p>

      <p style={styles.dominanceText}>
        <strong>Colore:</strong>{" "}
        <span style={styles.geneticsMono}>
          {interpretaDominanza(genotipo.colore, "G", "g", "giallo", "verde")}
        </span>
      </p>

      <p style={styles.dominanceNote}>
        Un allele dominante basta da solo per determinare il fenotipo dominante;
        il fenotipo recessivo compare solo quando entrambi gli alleli sono
        recessivi.
      </p>
    </div>
  );
}

export default function MendelPeas() {
  const [figli, setFigli] = useState([]);

  const ultimoFiglio = figli[figli.length - 1] ?? null;

  const statistiche = useMemo(() => {
    return calcolaStatistiche(figli);
  }, [figli]);

  function prossimoPasso() {
    setFigli((prev) => [...prev, generaFiglio(prev.length + 1)]);
  }

  function reset() {
    setFigli([]);
  }

  return (
    <main style={styles.page}>
      <header style={styles.heroHeader}>
        <h1 style={styles.heroTitle}>Simulazione mendeliana passo per passo</h1>

        {/* <div style={styles.heroImageFrame}> */}
        <Image
          src="/images/micro-header-mendeliano.svg"
          alt="Schema mendeliano"
          width={1100}
          height={240}
          priority
          loading="eager"
          style={styles.heroImage}
        />
        {/* </div> */}
      </header>

      <section style={styles.counterCard}>
        <div style={styles.counterInfo}>
          <h2 style={styles.counterTitle}>Passi completati</h2>

          <p style={styles.bigNumber}>{figli.length}</p>
        </div>

        <div style={styles.counterControls}>
          <button onClick={prossimoPasso} style={styles.button}>
            Genera prossimo individuo
          </button>

          <button onClick={reset} style={styles.secondaryButton}>
            Reset
          </button>
        </div>
      </section>

      {ultimoFiglio && (
        <section style={styles.card}>
          <h2>Ultimo individuo generato</h2>

          <div style={styles.grid}>
            <div style={styles.box}>
              <h3>Genitore 1</h3>
              <p style={styles.genotype}>{ultimoFiglio.genitori[0]}</p>

              <p>
                Meiosi:{" "}
                <span style={styles.geneticsMono}>
                  {ultimoFiglio.meiosi1.alleliForma.join("/")}
                </span>{" "}
                +{" "}
                <span style={styles.geneticsMono}>
                  {ultimoFiglio.meiosi1.alleliColore.join("/")}
                </span>
              </p>

              <div style={styles.gameteRow}>
                <span>
                  Gamete prodotto:{" "}
                  <strong style={styles.geneticsMono}>
                    {ultimoFiglio.meiosi1.gamete}
                  </strong>
                </span>

                <GameteSvg gamete={ultimoFiglio.meiosi1.gamete} size={58} />
              </div>
            </div>

            <div style={styles.box}>
              <h3>Genitore 2</h3>
              <p style={styles.genotype}>{ultimoFiglio.genitori[1]}</p>

              <p>
                Meiosi:{" "}
                <span style={styles.geneticsMono}>
                  {ultimoFiglio.meiosi2.alleliForma.join("/")}
                </span>{" "}
                +{" "}
                <span style={styles.geneticsMono}>
                  {ultimoFiglio.meiosi2.alleliColore.join("/")}
                </span>
              </p>

              <div style={styles.gameteRow}>
                <span>
                  Gamete prodotto:{" "}
                  <strong style={styles.geneticsMono}>
                    {ultimoFiglio.meiosi2.gamete}
                  </strong>
                </span>

                <GameteSvg gamete={ultimoFiglio.meiosi2.gamete} size={58} />
              </div>
            </div>
          </div>

          <div style={styles.childBox}>
            <div style={styles.childLayout}>
              <div style={styles.childInfo}>
                <h3>Figlio #{ultimoFiglio.numero}</h3>

                <p>
                  Fecondazione:{" "}
                  <strong style={styles.geneticsMono}>
                    {ultimoFiglio.meiosi1.gamete}
                  </strong>{" "}
                  +{" "}
                  <strong style={styles.geneticsMono}>
                    {ultimoFiglio.meiosi2.gamete}
                  </strong>
                </p>

                <p>
                  Genotipo forma:{" "}
                  <span style={styles.geneticsMono}>
                    <strong>{ultimoFiglio.genotipo.forma}</strong>
                  </span>
                </p>

                <p>
                  Genotipo colore:{" "}
                  <span style={styles.geneticsMono}>
                    <strong>{ultimoFiglio.genotipo.colore}</strong>
                  </span>
                </p>

                <p>
                  Genotipo completo:{" "}
                  <span
                    style={{
                      ...styles.genotype,
                      ...styles.geneticsMono,
                    }}
                  >
                    {ultimoFiglio.genotipo.completo}
                  </span>
                </p>

                <p style={styles.phenotype}>
                  Fenotipo: {ultimoFiglio.fenotipo}
                </p>
              </div>

              <div style={styles.svgBox}>
                <PeaPhenotypeSvg fenotipo={ultimoFiglio.fenotipo} />
              </div>

              <SpiegazioneDominanza genotipo={ultimoFiglio.genotipo} />
            </div>
          </div>
        </section>
      )}

      <PunnettSquare
        evidenzia={
          ultimoFiglio
            ? `${ultimoFiglio.meiosi1.gamete}-${ultimoFiglio.meiosi2.gamete}`
            : null
        }
      />

      <DominanzaExamples />

      <GenotypeTheoryTable />

      <StatisticheCumulative statistiche={statistiche} totale={figli.length} />

      <StoricoIndividui figli={figli} />

      <footer className="projects-footer">
        <a href="https://links-page-bennibeni.vercel.app/">← All projects</a>
      </footer>
    </main>
  );
}
