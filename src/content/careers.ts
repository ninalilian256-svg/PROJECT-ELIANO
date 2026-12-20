/**
 * CAREERS — editable.
 * `openings` is intentionally empty: no vacancies are published until real.
 * When empty, the page shows an open-application invitation.
 */
export type Opening = { id: string; title: string; type: string; location: string; summary: string };

export const openings: Opening[] = [];

export const culture = [
  { title: "Craft over volume", text: "We prefer doing fewer things exceptionally well. Quality is a shared responsibility." },
  { title: "Curiosity", text: "We stay close to new tools and ideas, and adopt them when they genuinely help." },
  { title: "Direct communication", text: "Honest feedback, delivered with respect, keeps teams and projects healthy." },
  { title: "Autonomy with ownership", text: "Clear goals and the freedom to decide how to reach them." },
];

/** Benefits are shown only when confirmed. Leave empty to hide the section. */
export const benefits: string[] = [];

export const opportunities = [
  "Work on diverse products across industries",
  "Collaborate closely with design, engineering and clients",
  "Contribute to decisions about tools and practices",
  "Grow your skills through real, challenging projects",
];
