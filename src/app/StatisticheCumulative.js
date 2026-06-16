import { styles } from "./styles";
import PeaPhenotypeSvg from "./PeaPhenotypeSvg";

export default function StatisticheCumulative({ statistiche, totale }) {
  const teoria = {
    "liscio giallo": "9/16 = 56.25%",
    "liscio verde": "3/16 = 18.75%",
    "rugoso giallo": "3/16 = 18.75%",
    "rugoso verde": "1/16 = 6.25%",
  };

  return (
    <section style={styles.card}>
      <h2>Statistiche cumulative</h2>

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Fenotipo</th>
            <th style={styles.th}>Immagine</th>
            <th style={styles.th}>Conteggio</th>
            <th style={styles.th}>Percentuale</th>
            <th style={styles.th}>Teoria</th>
          </tr>
        </thead>

        <tbody>
          {Object.entries(statistiche).map(([fenotipo, count]) => {
            const percentuale =
              totale === 0 ? "0.00" : ((count / totale) * 100).toFixed(2);

            return (
              <tr key={fenotipo}>
                <td style={styles.td}>{fenotipo}</td>

                <td style={styles.td}>
                  <div style={styles.smallSvgBox}>
                    <PeaPhenotypeSvg fenotipo={fenotipo} size={64} />
                  </div>
                </td>

                <td style={styles.td}>{count}</td>
                <td style={styles.td}>{percentuale}%</td>
                <td style={styles.td}>{teoria[fenotipo]}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </section>
  );
}
