"use client";

import { useState } from "react";
import PeaPhenotypeSvg from "./PeaPhenotypeSvg";
import { styles } from "./styles";
import { GAMETI, calcolaGenotipoQuadrato, calcolaFenotipo } from "./genetics";

// Fix #1/#2: removed duplicate local calcolaGenotipoQuadrato and calcolaFenotipo;
// now imported from genetics.js. Both expect/return the canonical { forma, colore, completo }
// object shape — the flat-string version that previously lived here is gone.

const FENOTIPO_COLORI = {
  "liscio giallo": "#FAC775",
  "liscio verde": "#9FE1CB",
  "rugoso giallo": "#F0997B",
  "rugoso verde": "#B5D4F4",
};

const TEORIA_RAPPORTO = {
  "liscio giallo": "9/16",
  "liscio verde": "3/16",
  "rugoso giallo": "3/16",
  "rugoso verde": "1/16",
};

export default function PunnettSquare({ evidenzia = null }) {
  // evidenzia is a string of the form "${gamete1}-${gamete2}" where each gamete
  // is a two-character string like "LG". This key matches the cell key `${g1}-${g2}`
  // built in the render loop below. Keep the two in sync if the gamete format changes.
  const [selected, setSelected] = useState(null);
  const [showPunnett, setShowPunnett] = useState(true);

  return (
    <section style={styles.card}>
      <div style={styles.sectionHeader}>
        <h2 style={styles.sectionTitle}>Quadrato di Punnett</h2>

        <button
          onClick={() => setShowPunnett((v) => !v)}
          style={styles.secondaryButton}
        >
          {showPunnett ? "Nascondi" : "Mostra"}
        </button>
      </div>

      {showPunnett && (
        <>
          <p style={styles.subtitle}>
            Tutti i 16 possibili incroci{" "}
            <strong style={styles.geneticsMono}>LlGg × LlGg</strong>.
          </p>
          <div style={{ overflowX: "auto" }}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.corner}>♀ \ ♂</th>
                  {GAMETI.map((g) => (
                    <th
                      key={g}
                      style={{
                        ...styles.headerCell,
                        ...styles.geneticsMono,
                      }}
                    >
                      {g}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {GAMETI.map((g1) => (
                  <tr key={g1}>
                    <th
                      style={{
                        ...styles.rowHeader,
                        ...styles.geneticsMono,
                      }}
                    >
                      {g1}
                    </th>
                    {GAMETI.map((g2) => {
                      const genotipo = calcolaGenotipoQuadrato(g1, g2);
                      const pheno = calcolaFenotipo(genotipo);
                      const key = `${g1}-${g2}`;
                      const isSelected = selected === key;
                      const isEvidenzia =
                        evidenzia !== null && key === evidenzia;

                      return (
                        <td
                          key={g2}
                          onClick={() => setSelected(isSelected ? null : key)}
                          style={{
                            ...styles.cell,
                            background: FENOTIPO_COLORI[pheno],
                            outline: isSelected
                              ? "3px solid #111"
                              : isEvidenzia
                                ? "2px dashed #555"
                                : "none",
                            opacity:
                              evidenzia !== null && !isEvidenzia ? 0.45 : 1,
                          }}
                        >
                          <div
                            style={{
                              ...styles.geno,
                              ...styles.geneticsMono,
                            }}
                          >
                            {genotipo.completo}
                          </div>
                          <div style={styles.pheno}>{pheno}</div>
                          <div style={styles.rapporto}>
                            {TEORIA_RAPPORTO[pheno]}
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <section style={styles.theoryPanel}>
            <h3 style={styles.theoryTitle}>
              Rapporto teorico mendeliano (9:3:3:1)
            </h3>

            <p style={styles.subtitle}>
              Nell&apos;incrocio{" "}
              <strong style={styles.geneticsMono}>LlGg × LlGg</strong>, dopo
              molti individui generati, le frequenze tendono a questo rapporto.
            </p>

            <div style={styles.theoryGrid}>
              {[
                {
                  fenotipo: "liscio giallo",
                  genotipo: "L_ G_",
                  rapporto: "9/16",
                  percentuale: "56.25%",
                },
                {
                  fenotipo: "liscio verde",
                  genotipo: "L_ gg",
                  rapporto: "3/16",
                  percentuale: "18.75%",
                },
                {
                  fenotipo: "rugoso giallo",
                  genotipo: "ll G_",
                  rapporto: "3/16",
                  percentuale: "18.75%",
                },
                {
                  fenotipo: "rugoso verde",
                  genotipo: "ll gg",
                  rapporto: "1/16",
                  percentuale: "6.25%",
                },
              ].map((item) => (
                <div key={item.fenotipo} style={styles.theoryCard}>
                  <PeaPhenotypeSvg fenotipo={item.fenotipo} size={72} />

                  <div style={styles.theoryCardBody}>
                    <div style={styles.theoryPhenotype}>{item.fenotipo}</div>

                    <div
                      style={{
                        ...styles.theoryGenotype,
                        ...styles.geneticsMono,
                      }}
                    >
                      {item.genotipo}
                    </div>
                    <div style={styles.theoryRatio}>{item.rapporto}</div>

                    <div style={styles.theoryPercent}>{item.percentuale}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </section>
  );
}
