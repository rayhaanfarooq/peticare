import { Cat, Parrot, Rabbit, Tortoise } from "@/components/Animals";
import { Ball } from "@/components/Ball";
import { Dachshund } from "@/components/Dachshund";
import { DayRun } from "@/components/DayRun";
import { JoinForm } from "@/components/JoinForm";
import { Leash } from "@/components/Leash";
import { handover, questions, vetOnly } from "@/content/site";
import styles from "./page.module.css";

function Wordmark() {
  return (
    <span className={styles.wordmark}>
      <span className="visually-hidden">Peticare</span>
      <span aria-hidden="true">
        Pet
        <span className={styles.dotless}>
          ı<Ball className={styles.dot} />
        </span>
        care
      </span>
    </span>
  );
}

export default function Home() {
  return (
    <>
      <header className={styles.header}>
        <div className={`wrap ${styles.bar}`}>
          <Wordmark />
          <nav className={styles.nav} aria-label="Main">
            <a href="#jobs">What it handles</a>
            <a href="#control">Staying in control</a>
            <a href="#questions">Questions</a>
          </nav>
          <a className={`button ${styles.join}`} href="#join">
            Get early access
          </a>
        </div>
      </header>

      <main>
        <DayRun>
          <h1 className={styles.title}>Let the paperwork fetch itself</h1>
          <p className={styles.lede}>
            Peticare takes the reminders, refill requests, insurance claims and
            records chasing off your clinic’s desk. Your team gets to be with
            the animals.
          </p>
          <a className="button" href="#join">
            Join the early list
          </a>
        </DayRun>

        <section className={styles.jobs} id="jobs">
          <div className="wrap">
            <div className={styles.jobsHead}>
              <h2>Six jobs that can leave your desk</h2>
              <p>
                Every visit leaves a trail of forms, calls and follow-ups, and
                they usually land on someone who trained to look after animals.
                Here is who does what once Peticare is in the building.
              </p>
            </div>

            <div className={styles.sheet}>
              <div className={styles.sheetCat}>
                <Cat hanging />
              </div>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th scope="col">
                      <span className="visually-hidden">Job</span>
                    </th>
                    <th scope="col">Peticare does</th>
                    <th scope="col">You do</th>
                  </tr>
                </thead>
                <tbody>
                  {handover.map((row) => (
                    <tr key={row.job}>
                      <th scope="row">{row.job}</th>
                      <td>{row.peticare}</td>
                      <td data-label="You do">{row.you}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <Leash />

        <section className={styles.vetOnly}>
          <div className="wrap">
            <h2>The medicine stays with the vet</h2>
            <dl className={styles.limits}>
              {vetOnly.map(({ topic, text }) => (
                <div key={topic}>
                  <dt>{topic}</dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className={styles.questions} id="questions">
          <div className={`wrap ${styles.questionsGrid}`}>
            <h2>Fair questions</h2>
            <div className={styles.questionList}>
              <div className={styles.perch}>
                <Parrot />
              </div>
              {questions.map(({ q, a }) => (
                <details key={q} className={styles.question}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.close} id="join">
          <div className={`wrap ${styles.closeGrid}`}>
            <div>
              <h2>Go be with the animals</h2>
              <p>
                Join the early list and we’ll write when Peticare is ready for
                clinics to try.
              </p>
            </div>
            <JoinForm />
          </div>
          <div className={styles.longDog}>
            <div className={styles.riders}>
              <Tortoise />
              <Rabbit />
              <Cat />
              <Parrot />
            </div>
            <Dachshund carrying />
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={`wrap ${styles.footerBar}`}>
          <Wordmark />
          <p>Back-office automation for vet clinics.</p>
        </div>
      </footer>
    </>
  );
}
