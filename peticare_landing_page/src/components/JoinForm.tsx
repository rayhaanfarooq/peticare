"use client";

import { useActionState } from "react";
import { joinList, type JoinState } from "@/app/actions";
import styles from "./JoinForm.module.css";

const initial: JoinState = { status: "idle" };

export function JoinForm() {
  const [state, action, pending] = useActionState(joinList, initial);

  if (state.status === "joined") {
    return (
      <p className={styles.joined} role="status">
        You’re on the list. We’ll write to {state.email} when there’s something
        to try.
      </p>
    );
  }

  return (
    <form className={styles.form} action={action}>
      <label className={styles.field}>
        <span>Work email</span>
        <input
          type="email"
          name="email"
          autoComplete="email"
          required
          defaultValue={state.email}
          aria-describedby={state.message ? "join-error" : undefined}
        />
      </label>
      <label className={styles.field}>
        <span>Practice software you use (optional)</span>
        <input type="text" name="software" defaultValue={state.software} />
      </label>
      <label className="visually-hidden" aria-hidden="true">
        Leave this empty
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <button className="button" type="submit" disabled={pending}>
        {pending ? "Joining…" : "Join the early list"}
      </button>
      {state.message && (
        <p className={styles.error} id="join-error" role="alert">
          {state.message}
        </p>
      )}
    </form>
  );
}
