"use client";

import { useState } from "react";
import { leashJobs, leashSettings } from "@/content/site";
import { Dachshund } from "./Dachshund";
import styles from "./Leash.module.css";

export function Leash() {
  const [setting, setSetting] = useState(0);
  const waiting = leashJobs.filter((j) => j.status[setting].waiting).length;

  return (
    <section className={styles.section} id="control">
      <div className="wrap">
        <div className={styles.head}>
          <h2>You choose how long the leash is</h2>
          <p>
            Start with Peticare asking before every step. Give it more room as
            you come to trust it, one kind of job at a time.
          </p>
        </div>

        <div className={styles.walk} data-setting={setting} aria-hidden="true">
          <svg className={styles.post} viewBox="0 0 24 130">
            <path d="M12 6v124" />
            <circle cx="12" cy="8" r="8" />
          </svg>
          <svg
            className={styles.lead}
            viewBox="0 0 100 60"
            preserveAspectRatio="none"
          >
            <path d="M0 4C20 62 74 62 100 30" vectorEffect="non-scaling-stroke" />
          </svg>
          <div className={styles.dog}>
            <Dachshund />
          </div>
        </div>

        <fieldset className={styles.options}>
          <legend className="visually-hidden">Leash length</legend>
          {leashSettings.map((option, i) => (
            <label key={option.name} className={styles.option}>
              <input
                type="radio"
                name="leash"
                checked={setting === i}
                onChange={() => setSetting(i)}
              />
              <span className={styles.name}>{option.name}</span>
              <span className={styles.text}>{option.text}</span>
            </label>
          ))}
        </fieldset>

        <div className={styles.result}>
          <p className={styles.waiting} aria-live="polite">
            <strong>{waiting}</strong> {waiting === 1 ? "job needs" : "jobs need"}{" "}
            a person
          </p>
          <ul className={styles.jobs}>
            {leashJobs.map(({ job, status }) => (
              <li key={job}>
                <span>{job}</span>
                <span
                  className={styles.status}
                  data-waiting={status[setting].waiting}
                >
                  {status[setting].text}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
