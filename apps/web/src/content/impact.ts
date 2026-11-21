/**
 * Impact content for the home page.
 *
 * `metrics` intentionally ship without values. Fill in `value` only with
 * verified figures (e.g. "24"). While `value` is null, the UI shows "TBA".
 */
export const outcomes = [
  {
    title: "Skills",
    body: "Validation, prototyping, pitching and teamwork — learned by doing, not just listening.",
  },
  {
    title: "Network",
    body: "Peers who build, mentors who guide and founders who've been there.",
  },
  {
    title: "Exposure",
    body: "A front-row seat to the startup ecosystem beyond the classroom.",
  },
  {
    title: "Momentum",
    body: "Deadlines, demo days and a community that keeps your ideas moving.",
  },
];

export const metrics: { label: string; value: string | null }[] = [
  { label: "Events hosted", value: null },
  { label: "Students reached", value: null },
  { label: "Speakers & mentors", value: null },
  { label: "Student teams supported", value: null },
];
