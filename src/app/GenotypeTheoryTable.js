import { MENDEL_GENOTYPE_TABLE } from "./mendelData";
import { styles } from "./styles";

export default function GenotypeTheoryTable() {
  return (
    <section style={styles.card}>
      <h2>Genotipi teorici su 16 combinazioni</h2>

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Genotipo</th>
            <th style={styles.th}>Quante volte su 16</th>
            <th style={styles.th}>Fenotipo</th>
            <th style={styles.th}>Caso biologico</th>
          </tr>
        </thead>

        <tbody>
          {MENDEL_GENOTYPE_TABLE.map((row) => (
            <tr key={row.genotype}>
              <td style={styles.td}>
                <strong style={styles.geneticsMono}>{row.genotype}</strong>
              </td>
              <td style={styles.td}>{row.count}</td>
              <td style={styles.td}>{row.phenotype}</td>
              <td style={styles.td}>
                <span style={styles.caseBadge}>{row.dominanceCase}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
