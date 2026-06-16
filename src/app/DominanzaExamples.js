import { MENDEL_EXAMPLES } from "./mendelData";
import { styles } from "./styles";

export default function DominanzaExamples() {
  return (
    <section style={styles.card}>
      <h2>Esempi di dominanza</h2>

      <div style={styles.grid}>
        {MENDEL_EXAMPLES.map((item) => (
          <div key={item.genotype} style={styles.box}>
            <h3 style={styles.geneticsMono}>{item.genotype}</h3>

            <div style={styles.caseBadge}>{item.biologicalCase}</div>

            <p>
              <strong>Genotipo:</strong> {item.zygosity}
            </p>

            <p>
              <strong>Fenotipo:</strong> {item.phenotype}
            </p>

            <p>{item.explanation}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
