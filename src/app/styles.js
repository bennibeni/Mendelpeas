const GENETICS_FONT =
  "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', monospace";

export const styles = {
  page: {
    maxWidth: "1000px",
    margin: "0 auto",
    padding: "32px",
    fontFamily: "system-ui, sans-serif",
    lineHeight: 1.5,
  },

  card: {
    border: "1px solid #ddd",
    borderRadius: "12px",
    padding: "20px",
    marginBottom: "20px",
    background: "#fff",
  },

  controls: {
    display: "flex",
    gap: "12px",
    marginBottom: "20px",
    flexWrap: "wrap",
  },

  button: {
    padding: "10px 16px",
    borderRadius: "8px",
    border: "1px solid #111",
    background: "#111",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "600",
  },

  secondaryButton: {
    padding: "10px 16px",
    borderRadius: "8px",
    border: "1px solid #aaa",
    background: "#f5f5f5",
    cursor: "pointer",
  },

  geneticsMono: {
    fontFamily: GENETICS_FONT,
    fontVariantLigatures: "none",
    letterSpacing: "0.02em",
  },

  geneticStrong: {
    fontFamily: GENETICS_FONT,
    fontVariantLigatures: "none",
    letterSpacing: "0.02em",
    fontWeight: "700",
  },

  heroHeader: {
    marginBottom: "18px",
    textAlign: "center",
  },

  heroTitle: {
    margin: "0 0 14px",
    fontSize: "clamp(1.45rem, 2.2vw, 2.1rem)",
    fontWeight: "750",
    lineHeight: 1.15,
    letterSpacing: "-0.02em",
  },

  heroImageFrame: {
    width: "100%",
    border: "1px solid #e8e8e8",
    borderRadius: "18px",
    background: "#fafafa",
    padding: "16px 20px",
    boxSizing: "border-box",
    boxShadow: "0 8px 24px rgba(0,0,0,0.04)",
  },

  heroImage: {
    display: "block",
    width: "100%",
    height: "auto",
    minHeight: "170px",
    maxHeight: "220px",
    objectFit: "contain",
  },

  counterCard: {
    display: "grid",
    gridTemplateColumns: "auto 1fr",
    alignItems: "center",
    columnGap: "28px",
    border: "1px solid #ddd",
    borderRadius: "12px",
    padding: "18px 20px",
    marginBottom: "20px",
    background: "#fff",
  },

  counterInfo: {
    display: "flex",
    flexDirection: "column",
    gap: "2px",
  },

  counterTitle: {
    margin: "0 0 6px",
  },

  counterControls: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "12px",
    flexWrap: "wrap",
  },

  bigNumber: {
    fontSize: "40px",
    fontWeight: "700",
    margin: 0,
  },

  sectionHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "12px",
    flexWrap: "wrap",
  },

  sectionTitle: {
    margin: 0,
  },

  subtitle: {
    fontSize: "14px",
    color: "#666",
    margin: "10px 0 16px",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
  },

  th: {
    borderBottom: "2px solid #ddd",
    textAlign: "left",
    padding: "8px",
  },

  td: {
    borderBottom: "1px solid #eee",
    padding: "8px",
  },

  corner: {
    border: "1px solid #ddd",
    padding: "10px 12px",
    background: "#eee",
    fontSize: "12px",
    color: "#888",
    fontWeight: "500",
    textAlign: "center",
    minWidth: "56px",
  },

  headerCell: {
    border: "1px solid #ddd",
    padding: "10px 8px",
    background: "#f5f5f5",
    fontSize: "13px",
    fontWeight: "700",
    textAlign: "center",
    letterSpacing: "0.04em",
    minWidth: "100px",
    fontFamily: GENETICS_FONT,
    fontVariantLigatures: "none",
  },

  rowHeader: {
    border: "1px solid #ddd",
    padding: "10px 12px",
    background: "#f5f5f5",
    fontSize: "13px",
    fontWeight: "700",
    textAlign: "center",
    letterSpacing: "0.04em",
    fontFamily: GENETICS_FONT,
    fontVariantLigatures: "none",
  },

  cell: {
    border: "1px solid #ddd",
    textAlign: "center",
    padding: "10px 6px",
    cursor: "pointer",
    transition: "opacity 0.2s, outline 0.15s",
    verticalAlign: "middle",
  },

  geno: {
    fontSize: "14px",
    fontWeight: "700",
    letterSpacing: "0.04em",
    color: "#111",
    fontFamily: GENETICS_FONT,
    fontVariantLigatures: "none",
  },

  pheno: {
    fontSize: "11px",
    color: "#444",
    marginTop: "3px",
  },

  rapporto: {
    marginTop: "6px",
    fontSize: "15px",
    fontWeight: "800",
    color: "#222",
    letterSpacing: "0.01em",
  },

  usedCellLabel: {
    marginTop: "6px",
    display: "inline-block",
    padding: "2px 6px",
    border: "1px solid rgba(0,0,0,0.25)",
    background: "rgba(255,255,255,0.75)",
    fontSize: "10px",
    fontWeight: "700",
    color: "#111",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "16px",
  },

  box: {
    border: "1px solid #eee",
    borderRadius: "10px",
    padding: "16px",
    background: "#fafafa",
  },

  gameteRow: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginTop: "8px",
  },

  childBox: {
    marginTop: "16px",
    border: "2px solid #111",
    borderRadius: "10px",
    padding: "16px",
  },

  childLayout: {
    display: "flex",
    gap: "24px",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
  },

  childInfo: {
    flex: "1 1 320px",
    minWidth: 280,
  },

  svgBox: {
    flex: "0 0 220px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  genotype: {
    fontSize: "28px",
    fontWeight: "700",
    letterSpacing: "0.04em",
    fontFamily: GENETICS_FONT,
    fontVariantLigatures: "none",
  },

  phenotype: {
    fontSize: "24px",
    fontWeight: "700",
  },

  smallSvgBox: {
    width: "72px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  theoryPanel: {
    marginTop: "18px",
    paddingTop: "18px",
    borderTop: "1px solid #eee",
  },

  theoryTitle: {
    margin: "0 0 8px",
    fontSize: "18px",
  },

  theoryGrid: {
    display: "flex",
    justifyContent: "center",
    alignItems: "stretch",
    gap: "12px",
    overflowX: "auto",
    flexWrap: "nowrap",
    paddingBottom: "6px",
  },

  theoryCard: {
    flex: "0 0 200px",
    display: "flex",
    gap: "12px",
    alignItems: "center",
    border: "1px solid #e8e8e8",
    borderRadius: "12px",
    padding: "12px",
    background: "#fafafa",
  },

  theoryCardBody: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
  },

  theoryPhenotype: {
    fontWeight: "700",
    fontSize: "15px",
  },

  theoryGenotype: {
    fontFamily: GENETICS_FONT,
    fontVariantLigatures: "none",
    letterSpacing: "0.02em",
    color: "#666",
  },

  theoryRatio: {
    fontSize: "20px",
    fontWeight: "700",
  },

  theoryPercent: {
    color: "#666",
    fontSize: "13px",
  },

  dominanceBox: {
    marginTop: "14px",
    padding: "12px 14px",
    border: "1px solid #e5e5e5",
    borderRadius: "10px",
    background: "#fafafa",
  },

  dominanceTitle: {
    margin: "0 0 8px",
    fontSize: "15px",
  },

  dominanceText: {
    margin: "4px 0",
    fontSize: "14px",
  },

  dominanceNote: {
    margin: "10px 0 0",
    fontSize: "13px",
    color: "#666",
  },

  caseBadge: {
    display: "inline-block",
    marginBottom: "12px",
    padding: "6px 12px",
    borderRadius: "2px",
    borderLeft: "4px solid #4f6fae",
    background: "#f7f9fc",
    fontSize: "15px",
    fontWeight: "700",
    lineHeight: 1.3,
    color: "#223",
  },

  history: {
    display: "grid",
    gap: "8px",
  },

  historyItem: {
    padding: "8px 10px",
    borderRadius: "8px",
    background: "#f7f7f7",
  },

  emptyState: {
    margin: "12px 0 0",
    color: "#666",
    fontSize: "15px",
    fontStyle: "italic",
  },

  projectsFooter: {
    boxSizing: "border-box",
    width: "min(680px, 100%)",
    margin: "18px auto 0",
    padding: "14px 18px",
    border: "1px solid #b9cee8",
    borderRadius: "8px",
    background: "var(--accent-soft)",

    "& a": {
      color: "var(--accent)",
      fontSize: "0.9rem",
      fontWeight: 700,
      textDecoration: "none",
    },

    "& a:hover, & a:focus-visible": {
      color: "var(--ink)",
      textDecoration: "underline",
    },
  },
};
