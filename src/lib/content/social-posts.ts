// Copy for the Automated Social Post page (app/automated-social-posts).
// Describe only what has shipped; AGENTS.md section 6 lists it.

/** "How it works": the three steps from setup to a scheduled post. */
export const STEPS = [
  {
    n: "1",
    title: "Tell it about your business",
    body: "Who's speaking, who you want to reach, and what you post about. It reads that every time it writes, so the posts come back sounding like you.",
  },
  {
    n: "2",
    title: "Give it an idea",
    body: "Type a line, or pick one of the suggestions from your topics. You get a post for each channel, written to suit it.",
  },
  {
    n: "3",
    title: "Approve and schedule",
    body: "Edit anything you want to change, approve it, then post now or drop it on the calendar for later.",
  },
];

/** "You stay in control": the safeguards. */
export const CONTROL = [
  {
    title: "Nothing goes out until you approve it",
    body: "Every post sits and waits for you to read it. Approving is the only thing that sends it anywhere.",
  },
  {
    title: "Claims get checked against your brand",
    body: "If an AI-written draft says something your brand details don't support, it's flagged before you can approve it.",
  },
  {
    title: "Drafts tell you they were written by AI",
    body: "Inside the app, an AI draft carries a line asking you to check it first, because it can get things wrong.",
  },
  {
    title: "Your content isn't training data",
    body: "Neither NegiFlow nor the AI providers behind it train models on what you write here.",
  },
];

/** "What's included": shipped features only. */
export const INCLUDED = [
  {
    title: "Your brand's voice",
    body: "Person or business, what you do, who you're talking to, and the topics you post about.",
  },
  {
    title: "A version per channel",
    body: "One idea becomes a post written for each channel, not the same text pasted three times.",
  },
  { title: "Tone and length", body: "Pick how it sounds and how long it runs before it writes." },
  { title: "Write it yourself", body: "Use the AI, or type the post and keep the scheduling." },
  {
    title: "Images, cropped per channel",
    body: "Add an image while you're reviewing, and crop it to the size each channel wants.",
  },
  { title: "A calendar", body: "Drag a post onto a time, move it later, and see the week in your own time zone." },
  { title: "More than one brand", body: "Run separate brands with their own voice and channels, on the paid plans." },
  { title: "Your own AI key", body: "Bring your own provider key on the paid plans if you'd rather use it." },
];

/** "Not yet": what customers might expect but can't do today. */
export const NOT_YET = [
  "LinkedIn Company Pages. Your own personal profile only for now.",
  "Personal Facebook profiles. Facebook Pages only.",
  "Images on LinkedIn. LinkedIn posts go out as text.",
  "Team members. One login per account at the moment.",
];
