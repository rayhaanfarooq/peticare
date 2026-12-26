/**
 * All of the page's product claims live here, so they can be edited in one place
 * as the product takes shape.
 */

export type Tint = "white" | "canary" | "pink";

export type Paper = {
  form: string;
  patient: string;
  lines: [string, string];
  /** Shown once the job is finished, followed by the time. */
  done: string;
  /** Minutes after 7:00 AM at which the job is finished. */
  finishedAt: number;
  tint: Tint;
  /** How the paper lies before it is dealt with: % of its own size, and degrees. */
  mess: { x: number; y: number; turn: number };
};

/** The hero's example day. Order here is the order papers sit in once tidy. */
export const papers: Paper[] = [
  {
    form: "Vaccine reminder",
    patient: "Miso",
    lines: ["Cat, 4 years", "Rabies due Jan 14"],
    done: "Owner texted",
    finishedAt: 65,
    tint: "white",
    mess: { x: 22, y: 58, turn: -16 },
  },
  {
    form: "Refill request",
    patient: "Biscuit",
    lines: ["Beagle, 9 years", "Carprofen 25 mg"],
    done: "Sent to the vet",
    finishedAt: 140,
    tint: "canary",
    mess: { x: -34, y: -6, turn: 12 },
  },
  {
    form: "Lab result",
    patient: "Juno",
    lines: ["Greyhound, 6 years", "CBC and chemistry"],
    done: "In the chart",
    finishedAt: 225,
    tint: "white",
    mess: { x: -16, y: 46, turn: 24 },
  },
  {
    form: "Insurance claim",
    patient: "Otis",
    lines: ["Bulldog, 5 years", "Dental extractions"],
    done: "Claim filled in",
    finishedAt: 330,
    tint: "pink",
    mess: { x: 62, y: -16, turn: 14 },
  },
  {
    form: "Records request",
    patient: "Pepper",
    lines: ["Rabbit, new patient", "From previous clinic"],
    done: "Records filed",
    finishedAt: 460,
    tint: "white",
    mess: { x: 34, y: 12, turn: -22 },
  },
  {
    form: "Low stock",
    patient: "Gauze, 4 × 4",
    lines: ["Treatment room 2", "2 packs left"],
    done: "Order drafted",
    finishedAt: 595,
    tint: "canary",
    mess: { x: -6, y: -58, turn: -9 },
  },
];

export const handover = [
  {
    job: "Reminders",
    peticare: "Finds the pets coming due, texts their owners and offers open times.",
    you: "Set the wording and the schedule.",
  },
  {
    job: "Refill requests",
    peticare: "Puts the request, last exam, recent bloodwork and prescription history on one page.",
    you: "A vet approves or declines. Always.",
  },
  {
    job: "Insurance claims",
    peticare: "Gathers the invoice and records, then fills in the insurer’s form.",
    you: "Look over anything unusual.",
  },
  {
    job: "Records requests",
    peticare: "Asks the previous clinic, follows up, and files what comes back.",
    you: "Step in only if they never reply.",
  },
  {
    job: "Lab results",
    peticare: "Matches each result to its patient and brings it to the vet on the case.",
    you: "Read it and make the call.",
  },
  {
    job: "Stock",
    peticare: "Notices what is running low and drafts the order.",
    you: "Confirm the order.",
  },
];

export const leashSettings = [
  {
    name: "Short leash",
    text: "Peticare prepares everything and sends nothing until someone approves it.",
  },
  {
    name: "Long leash",
    text: "Routine jobs go out by themselves. Anything out of the ordinary waits for you.",
  },
  {
    name: "Off leash",
    text: "Peticare finishes the job and shows you what it did at the end of the day.",
  },
] as const;

/** One status per leash setting. `waiting` means a person still has to act. */
export const leashJobs: {
  job: string;
  status: { text: string; waiting: boolean }[];
}[] = [
  {
    job: "Rabies reminder for Miso",
    status: [
      { text: "Waiting for you", waiting: true },
      { text: "Sent", waiting: false },
      { text: "Sent", waiting: false },
    ],
  },
  {
    job: "Gauze order",
    status: [
      { text: "Waiting for you", waiting: true },
      { text: "Ordered", waiting: false },
      { text: "Ordered", waiting: false },
    ],
  },
  {
    job: "Dental claim for Otis",
    status: [
      { text: "Waiting for you", waiting: true },
      { text: "Large claim, waiting for you", waiting: true },
      { text: "Submitted", waiting: false },
    ],
  },
  {
    job: "Carprofen refill for Biscuit",
    status: [
      { text: "Waiting for a vet", waiting: true },
      { text: "Waiting for a vet", waiting: true },
      { text: "Waiting for a vet, on every setting", waiting: true },
    ],
  },
];

export const vetOnly = [
  {
    topic: "Diagnosis",
    text: "Peticare never suggests one. Results reach the vet exactly as the lab sent them.",
  },
  {
    topic: "Prescriptions",
    text: "No refill goes out without a vet’s approval, on any leash setting.",
  },
  {
    topic: "Accountability",
    text: "Every job shows what was done, when, and who approved it.",
  },
];

export const questions = [
  {
    q: "Is it only for cats and dogs?",
    a: "No. A tortoise’s records request looks much like a beagle’s. Peticare is being built for whichever species your clinic sees.",
  },
  {
    q: "Do we have to replace our practice software?",
    a: "That isn’t the plan. Peticare is being built to work alongside the system you already use. Tell us which one when you join the list, because it helps us decide what to connect first.",
  },
  {
    q: "Who is it for?",
    a: "Vet clinics where the same few people answer the phone, chase the records and hold the patients.",
  },
  {
    q: "When can we use it, and what will it cost?",
    a: "Peticare is still being built and pricing isn’t set. Clinics on the early list will hear about both first.",
  },
];
