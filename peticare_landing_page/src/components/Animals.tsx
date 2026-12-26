import styles from "./Animals.module.css";

/*
 * The other patients. Like the dachshund, they are sized by `--u` (one viewBox
 * unit = one `--u`), face right, and stand on the bottom edge of their box.
 */

function size(width: number, height: number) {
  return {
    viewBox: `0 0 ${width} ${height}`,
    className: styles.animal,
    style: {
      width: `calc(${width} * var(--u, 1px))`,
      height: `calc(${height} * var(--u, 1px))`,
    },
    "aria-hidden": true,
  } as const;
}

/** `hanging` drops the tail below the edge the cat is sitting on. */
export function Cat({ hanging = false }: { hanging?: boolean }) {
  return (
    <svg {...size(80, 96)}>
      <path
        className={hanging ? styles.catTailHanging : styles.catTail}
        d={
          hanging
            ? "M22 89C8 88 7 100 9 114c2 12-3 19-11 17"
            : "M22 90C6 93-2 82 3 68"
        }
      />
      <path
        className={styles.cat}
        d="M24 96C9 96 8 79 14 64c6-15 16-20 19-30h29c1 10 5 22 5 36v26z"
      />
      <path className={styles.white} d="M44 42h16c4 12 3 24-3 33-8-6-14-19-13-33z" />
      <path
        className={styles.white}
        d="M46 96c-2-7 2-9 7-9 4 0 6 2 6 4 1-3 3-4 6-4 6 0 8 4 7 9z"
      />
      <path className={styles.cat} d="M31 24L30 2l15 9h12L72 2l-1 22c0 12-9 20-20 20s-20-8-20-20z" />
      <path className={styles.pink} d="M34 14l0-6 6 4zM68 14l0-6-6 4z" />
      <ellipse className={styles.white} cx="51" cy="35" rx="9" ry="6" />
      <path className={styles.pink} d="M48 31h6l-3 3.500z" />
      <ellipse className={styles.catEye} cx="42.500" cy="24" rx="4.200" ry="4.600" />
      <ellipse className={styles.catEye} cx="59.500" cy="24" rx="4.200" ry="4.600" />
      <ellipse className={styles.ink} cx="43.200" cy="24" rx="1.500" ry="3.800" />
      <ellipse className={styles.ink} cx="60.200" cy="24" rx="1.500" ry="3.800" />
    </svg>
  );
}

export function Rabbit() {
  return (
    <svg {...size(76, 84)}>
      <g className={styles.ear}>
        <path className={styles.rabbitShade} d="M46 36C34 26 30 10 36 2c9 2 16 18 17 32z" />
      </g>
      <path className={styles.white} d="M51 34C44 22 45 6 53 0c8 6 9 22 6 34z" />
      <path className={styles.pink} d="M53 30c-3-8-3-18 0-24 4 6 4 16 2 24z" />
      <circle className={styles.rabbitShade} cx="9" cy="66" r="8" />
      <path
        className={styles.white}
        d="M18 84C4 82 4 58 18 50c12-7 28-4 36 8 6 9 7 19 5 26z"
      />
      <ellipse className={styles.white} cx="56" cy="44" rx="17" ry="14" />
      <path className={styles.haunch} d="M20 74c-2-12 14-18 22-7" />
      <path className={styles.rabbitShade} d="M16 84c0-6 4-8 10-8h12c5 0 7 4 7 8z" />
      <path className={styles.rabbitShade} d="M50 84c0-5 3-7 7-7s7 3 7 7z" />
      <circle className={styles.ink} cx="61" cy="41" r="2.800" />
      <ellipse className={styles.pink} cx="72" cy="45" rx="2.800" ry="2.200" />
    </svg>
  );
}

export function Tortoise() {
  return (
    <svg {...size(116, 62)}>
      <path className={styles.tortoiseSkin} d="M12 48L1 54l13 2z" />
      <g className={styles.tortoiseHead}>
        <path
          className={styles.tortoiseSkin}
          d="M78 50c8-2 11-10 13-17 3-9 21-9 23 1 1 8-6 11-13 11-3 8-10 13-19 13z"
        />
        <circle className={styles.ink} cx="105" cy="33" r="2.200" />
        <path className={styles.smile} d="M112 39c-3 1-6 1-8 0" />
      </g>
      <path className={styles.tortoiseSkin} d="M18 48h18v14H20c-3 0-3-4-2-6zM64 48h18l2 9c1 3 0 5-3 5H64z" />
      <path className={styles.shell} d="M10 50C10 20 30 5 50 5s40 15 40 45z" />
      <path
        className={styles.shellLines}
        d="M36 20h28l8 16-9 13H37l-9-13zM36 20L30 11M64 20l6-9M28 36H13M72 36h15"
      />
      <path className={styles.shellRim} d="M9 46h82c5 0 5 8 0 8H9c-5 0-5-8 0-8z" />
    </svg>
  );
}

/** An African grey. */
export function Parrot() {
  return (
    <svg {...size(62, 76)}>
      <path className={styles.parrotTail} d="M20 54L1 72l9 4 21-13z" />
      <path className={styles.feet} d="M28 66v8h6M37 66v8h6" />
      <path
        className={styles.parrot}
        d="M22 20C12 34 11 54 20 64c9 8 24 4 28-12 3-12 1-24-4-34z"
      />
      <path
        className={styles.parrotWing}
        d="M20 30c-8 12-9 26-1 36 12-3 20-18 16-33-2-7-10-9-15-3z"
      />
      <g className={styles.parrotHead}>
        <circle className={styles.parrot} cx="35" cy="17" r="15" />
        <path className={styles.ink} d="M46 9c11 0 14 11 8 20-2-5-6-8-11-8z" />
        <ellipse className={styles.white} cx="40" cy="16" rx="8" ry="7.500" />
        <circle className={styles.parrotEye} cx="41" cy="15" r="3.800" />
        <circle className={styles.ink} cx="41.500" cy="15" r="2" />
      </g>
    </svg>
  );
}
