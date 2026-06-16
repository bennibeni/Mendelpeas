import { styles } from "./styles";

// Fix #7: N is a single constant that drives both slice() and the heading,
// so changing one automatically updates the other.
const STORICO_N = 4;

export default function StoricoIndividui({ figli }) {
  if (figli.length === 0) {
    return (
      <section style={styles.card}>
        <h2>Storico individui</h2>

        <p style={styles.emptyState}>
          La simulazione inizierà quando verrà generato il primo figlio.
        </p>
      </section>
    );
  }

  const ultimiFigli = figli.slice(-STORICO_N).reverse();

  return (
    <section style={styles.card}>
      <h2>Storico individui (ultimi {STORICO_N})</h2>

      <div style={styles.history}>
        {ultimiFigli.map((figlio) => (
          <div key={figlio.numero} style={styles.historyItem}>
            <strong>#{figlio.numero}</strong>{" "}
            <span style={styles.geneticsMono}>{figlio.meiosi1.gamete}</span> ×{" "}
            <span style={styles.geneticsMono}>{figlio.meiosi2.gamete}</span> →{" "}
            <span style={styles.geneticsMono}>{figlio.genotipo.completo}</span> →{" "}
            {figlio.fenotipo}
          </div>
        ))}
      </div>
    </section>
  );
}
