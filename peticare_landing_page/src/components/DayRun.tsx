"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { papers } from "@/content/site";
import { Cat, Parrot, Rabbit, Tortoise } from "./Animals";
import { Ball } from "./Ball";
import { Dachshund } from "./Dachshund";
import styles from "./DayRun.module.css";

const OPENING = 7 * 60;
const DAY = 11 * 60; // 7 AM to 6 PM, in minutes
const TIDY_FOR = 62; // minutes a paper spends sorting itself out
const PLAY_MS = 12000;

const hours = Array.from({ length: 12 }, (_, i) => i);
const labelled = new Map([
  [0, "7 AM"],
  [2, "9"],
  [5, "Noon"],
  [8, "3"],
  [11, "6 PM"],
]);

const riders = [Cat, Rabbit, Tortoise, Parrot];

function clock(minutes: number) {
  const total = OPENING + minutes;
  const hour = Math.floor(total / 60);
  const minute = String(total % 60).padStart(2, "0");
  return `${hour % 12 || 12}:${minute} ${hour < 12 ? "AM" : "PM"}`;
}

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ease = (n: number) => (n < 0.5 ? 4 * n ** 3 : 1 - (-2 * n + 2) ** 3 / 2);

/**
 * The hero: a clinic day you can drag. The range input holds the time; the dog,
 * ball and papers follow it through CSS custom properties set once per frame.
 */
export function DayRun({ children }: { children: ReactNode }) {
  const stage = useRef<HTMLOListElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const range = useRef<HTMLInputElement>(null);
  const motion = useRef({ shown: 0, target: 0, last: 0, frame: 0, auto: false });

  const [minute, setMinute] = useState(0);
  const [playing, setPlaying] = useState(false);

  const paint = useCallback((p: number) => {
    const t = track.current;
    const s = stage.current;
    if (!t || !s) return;

    const unit = parseFloat(getComputedStyle(t).getPropertyValue("--u")) || 1;
    const travelled = p * (t.clientWidth - 322 * unit);
    const rolled = travelled / (20 * unit);

    // Each waiting animal hops up once the flat of the dog's back reaches it.
    const backEnd = travelled + 142 * unit;
    const waiting = [...t.querySelectorAll<HTMLElement>("[data-rider]")];
    const hops = waiting.map((el) =>
      clamp((backEnd - el.offsetLeft + 20 * unit) / (50 * unit)),
    );
    waiting.forEach((el, i) => {
      const height = 75 * hops[i] + 26 * Math.sin(Math.PI * hops[i]);
      el.style.setProperty("--height", height.toFixed(2));
    });

    t.style.setProperty("--p", p.toFixed(4));
    t.style.setProperty("--roll", `${rolled.toFixed(3)}rad`);
    t.style.setProperty("--step", Math.sin(rolled * 1.6).toFixed(3));

    papers.forEach((paper, i) => {
      const start = paper.finishedAt - TIDY_FOR;
      const k = ease(clamp((p * DAY - start) / TIDY_FOR));
      (s.children[i] as HTMLElement).style.setProperty("--k", k.toFixed(4));
    });

    setMinute(Math.floor((p * DAY + 0.01) / 5) * 5);
  }, []);

  const run = useCallback(() => {
    const m = motion.current;
    cancelAnimationFrame(m.frame);
    m.last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(64, now - m.last);
      m.last = now;

      if (m.auto) {
        m.target = clamp(m.target + dt / PLAY_MS);
        m.shown = m.target;
        if (range.current) range.current.value = String(m.target * DAY);
        if (m.target >= 1) {
          m.auto = false;
          setPlaying(false);
        }
      } else {
        // Glide towards wherever the ball was dragged.
        m.shown += (m.target - m.shown) * (1 - Math.exp(-dt / 70));
        if (Math.abs(m.target - m.shown) < 0.0006) m.shown = m.target;
      }

      paint(m.shown);
      if (m.auto || m.shown !== m.target) m.frame = requestAnimationFrame(tick);
    };
    m.frame = requestAnimationFrame(tick);
  }, [paint]);

  const play = useCallback(() => {
    const m = motion.current;
    if (m.target >= 1) m.target = 0;
    m.auto = true;
    setPlaying(true);
    run();
  }, [run]);

  const pause = () => {
    motion.current.auto = false;
    motion.current.target = motion.current.shown;
    setPlaying(false);
  };

  const drag = (value: number) => {
    const m = motion.current;
    m.auto = false;
    setPlaying(false);
    m.target = value / DAY;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      m.shown = m.target;
    }
    run();
  };

  // Play the day once, when the papers first come into view.
  useEffect(() => {
    const m = motion.current;
    const el = stage.current;
    if (!el) return;

    let timer = 0;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        seen.disconnect();
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
          m.shown = m.target = 1;
          if (range.current) range.current.value = String(DAY);
          paint(1);
        } else {
          timer = window.setTimeout(() => {
            if (m.target === 0) play();
          }, 1100);
        }
      },
      { threshold: 0.35 },
    );
    seen.observe(el);

    return () => {
      seen.disconnect();
      clearTimeout(timer);
      cancelAnimationFrame(m.frame);
    };
  }, [paint, play]);

  const finished = papers.filter((p) => minute >= p.finishedAt).length;

  return (
    <section className={styles.hero}>
      <div className={`wrap ${styles.top}`}>
        <div className={styles.copy}>{children}</div>

        <ol className={styles.stage} ref={stage} aria-label="Example paperwork">
          {papers.map((paper) => {
            const done = minute >= paper.finishedAt;
            return (
              <li
                key={paper.form}
                className={styles.paper}
                data-tint={paper.tint}
                data-done={done}
                style={
                  {
                    "--mx": paper.mess.x,
                    "--my": paper.mess.y,
                    "--turn": paper.mess.turn,
                  } as CSSProperties
                }
              >
                <span className={styles.form}>{paper.form}</span>
                <strong className={styles.patient}>{paper.patient}</strong>
                <span className={styles.line}>{paper.lines[0]}</span>
                <span className={styles.line}>{paper.lines[1]}</span>
                <span className={styles.stamp}>
                  {done
                    ? `${paper.done}, ${clock(paper.finishedAt).replace(/ .M/, "")}`
                    : "To do"}
                </span>
              </li>
            );
          })}
        </ol>
      </div>

      <div className={styles.ground}>
        <div className="wrap">
          <div className={styles.track} ref={track}>
            {riders.map((Animal, i) => (
              <div key={i} className={styles.rider} data-rider={i}>
                <Animal />
              </div>
            ))}
            <div className={styles.dog}>
              <Dachshund />
            </div>
            <input
              ref={range}
              className={styles.range}
              type="range"
              min={0}
              max={DAY}
              step={5}
              defaultValue={0}
              aria-label="Time of day"
              aria-valuetext={`${clock(minute)}, ${finished} of ${papers.length} jobs done`}
              onChange={(e) => drag(Number(e.target.value))}
            />
            <Ball className={styles.ball} />

            <div className={styles.ticks} aria-hidden="true">
              {hours.map((h) => (
                <span
                  key={h}
                  className={styles.tick}
                  style={{ "--at": h / 11 } as CSSProperties}
                >
                  {labelled.get(h)}
                </span>
              ))}
            </div>
          </div>

          <div className={styles.readout}>
            <span className={styles.time}>{clock(minute)}</span>
            <span className={styles.count}>
              {finished} of {papers.length} done
            </span>
            <button
              type="button"
              className={styles.play}
              onClick={playing ? pause : play}
            >
              {playing ? "Pause" : minute >= DAY ? "Play again" : "Play the day"}
            </button>
            <span className={styles.hint}>or drag the ball</span>
          </div>
        </div>
      </div>
    </section>
  );
}
