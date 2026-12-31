// Shared public questions and limits. Applicant answers never belong in this file.
export const awaraQuestions = [
  {
    id: "made", number: "01", title: "Tell us about something you made or helped make.",
    hint: "What was it, what part was yours, and what did you actually do? Something small, unfinished, or made outside paid work counts.",
    minLength: 40, maxLength: 900,
  },
  {
    id: "process", number: "02", title: "Tell us about a moment when making it got difficult.",
    hint: "A disagreement, a constraint, feedback you resisted, or something that failed. What did you do next, and what would you handle differently? Working alone counts, too.",
    minLength: 40, maxLength: 900,
  },
  {
    id: "exchange", number: "03", title: "Why Awara—and what would you give as well as receive?",
    hint: "Tell us what connects you to this collective. Be specific about something you could contribute and something you would need from the group.",
    minLength: 40, maxLength: 700,
  },
  {
    id: "possibility", number: "04", title: "What is one small thing we could try together?",
    hint: "An idea, who you would like to work with, and a first step you could realistically take. It can be a rough thought; it doesn’t need to be a pitch.",
    minLength: 40, maxLength: 700,
  },
];

export const awaraAvailability = [
  "A few hours a month",
  "A few hours a week",
  "It depends on the project",
  "I’m still figuring that out",
];
