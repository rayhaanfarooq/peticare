import styles from "./Dachshund.module.css";

/**
 * A dachshund whose middle stretches to fill whatever width its parent gives it.
 * Size is set by the `--u` custom property (the dog is 130 units tall).
 * `--step` swings the front legs; the tail wags by itself.
 */
export function Dachshund({ carrying = false }: { carrying?: boolean }) {
  return (
    <div className={styles.dog} aria-hidden="true">
      <svg className={styles.rear} viewBox="0 0 100 130">
        <path className={styles.tail} d="M32 68C16 62 6 48 5 26" />
        <path
          className={styles.far}
          d="M62 84h17v32c6 0 10 3 10 8v6H62z"
        />
        <path
          className={styles.coat}
          d="M101 52H54C32 52 20 64 20 80c0 13 10 21 28 21h53z"
        />
        <path
          className={styles.near}
          d="M24 78c0-14 12-20 24-18 13 2 20 12 17 24-2 9-11 12-13 20v12c7 0 11 3 11 8v6H35v-26c-7-5-11-15-11-26z"
        />
      </svg>

      {/* Drawn as SVG, not a div, so its edges line up with both ends. */}
      <svg
        className={styles.middle}
        viewBox="0 0 10 130"
        preserveAspectRatio="none"
      >
        <path className={styles.coat} d="M0 52h10v49H0z" />
      </svg>

      <svg className={styles.front} viewBox="0 0 160 130">
        <path
          className={`${styles.far} ${styles.legB}`}
          d="M22 84h16v32c6 0 10 3 10 8v6H22z"
        />
        <path
          className={`${styles.near} ${styles.legA}`}
          d="M44 84h17v32c6 0 10 3 10 8v6H44z"
        />
        {carrying && (
          <g className={styles.paper}>
            <path d="M112 38l44-7 8 52-44 7z" />
            <path d="M121 52l28-4.500M123 62l28-4.500M125 72l17-2.700" />
          </g>
        )}
        <path
          className={styles.coat}
          d="M-1 52C20 52 34 48 42 36 48 18 62 8 80 8c13 0 21 6 29 14l30 8c8 2 10 13 2 17-13 6-30 7-45 6-9 2-13 9-15 19-4 18-14 29-33 29H-1z"
        />
        <path className={styles.collar} d="M42 41c8 13 21 22 39 25" />
        <circle className={styles.tag} cx="76" cy="75" r="6" />
        <path
          className={styles.ear}
          d="M66 14C52 15 43 32 44 52c1 14 13 17 20 8 9-12 15-33 2-46z"
        />
        <circle className={styles.eye} cx="91" cy="23" r="3.200" />
        <ellipse className={styles.nose} cx="143" cy="33" rx="6" ry="5.500" />
        <path className={styles.mouth} d="M139 44c-9 2-18 2-27-1" />
      </svg>
    </div>
  );
}
