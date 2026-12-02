import styles from "./ZoneMap.module.css";

/**
 * Mapa esquemático (no a escala) con las zonas de trabajo:
 * Capital Federal y Zonas Norte, Oeste y Sur del Gran Buenos Aires.
 */
export function ZoneMap() {
  return (
    <svg
      viewBox="-32 -28 230 198"
      className={styles.map}
      role="img"
      aria-label="Mapa de la zona de trabajo: Capital Federal, Zona Norte, Zona Oeste y Zona Sur"
    >
      <path
        className={styles.gba}
        d="M84 14 L60 31 L36 59 L2 44 L-18 14 L-4 -10 L32 -22 L62 -6 Z"
      />
      <path
        className={styles.gba}
        d="M36 59 L39 84 L66 109 L54 128 L20 140 L-14 118 L-26 82 L-18 48 L2 44 Z"
      />
      <path
        className={styles.gba}
        d="M66 109 L81 99 L97 91 L114 83 L134 76 L152 84 L171 99 L193 117 L173 141 L141 159 L101 165 L71 150 L54 128 Z"
      />
      {/* Capital Federal: costa del río, Riachuelo y General Paz */}
      <path
        className={styles.capital}
        d="M84 14 L106 29 L122 45 L127 62 L134 76 L114 83 L97 91 L81 99 L66 109 L39 84 L36 59 L60 31 Z"
      />

      <text x="82" y="64" className={styles.label}>CAPITAL</text>
      <text x="26" y="17" className={styles.label}>NORTE</text>
      <text x="12" y="98" className={styles.label}>OESTE</text>
      <text x="122" y="127" className={styles.label}>SUR</text>
      <text x="136" y="20" className={styles.river} transform="rotate(38 136 20)">
        Río de la Plata
      </text>
    </svg>
  );
}
