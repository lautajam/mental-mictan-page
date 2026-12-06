import { LOGO_VIEWBOX, logoParts } from "./logoParts";
import styles from "./Splash.module.css";

/** Letters (|dy| = 10) come apart after the brain pieces (|dy| = 14) */
function exitDelay(part: { delay: number; dy: number }) {
  return Math.abs(part.dy) === 10 ? 0.45 + (0.5 - part.delay) : 0.38 - part.delay;
}

/** Entry animation: the logo builds piece by piece and then comes apart. Pure CSS. */
export function Splash() {
  return (
    <div className={styles.splash} aria-hidden="true">
      <div className={styles.backdrop} />
      <svg viewBox={LOGO_VIEWBOX} className={styles.logo} fill="#fff">
        {logoParts.map((part, i) => (
          <path
            key={i}
            d={part.d}
            className={styles.part}
            style={
              {
                "--delay": `${part.delay}s`,
                "--dy": `${part.dy}px`,
                "--out": `${exitDelay(part)}s`,
              } as React.CSSProperties
            }
          />
        ))}
      </svg>
    </div>
  );
}
