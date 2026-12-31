// Shared public questions and limits. Applicant answers never belong in this file.
/**
 * @typedef {Object} AwaraOpenCall
 * @property {string} id Stable internal identifier for this particular call.
 * @property {string} title Public project/event name.
 * @property {string} summary The brief and what the group will make.
 * @property {string[]} roles The actual contributions needed.
 * @property {string} when Dates and expected time commitment.
 * @property {string} where Location or remote arrangements.
 * @property {string} support Clear payment/expenses arrangements.
 * @property {string} closesAt ISO date/time with timezone.
 */

// No standing intake. Set a complete, owner-approved project brief to open a call.
/** @type {AwaraOpenCall | null} */
export const awaraOpenCall = null;

/** @param {AwaraOpenCall | null} call @param {number} [now] */
export function isAwaraCallOpen(call, now = Date.now()) {
  return !!call && [call.id, call.title, call.summary, call.when, call.where, call.support].every(value => typeof value === "string" && value.trim().length > 0 && !/[\r\n]/.test(value))
    && Array.isArray(call.roles) && call.roles.length > 0 && call.roles.every(role => typeof role === "string" && role.trim().length > 0)
    && typeof call.closesAt === "string" && /(?:Z|[+-]\d{2}:\d{2})$/.test(call.closesAt)
    && Number.isFinite(Date.parse(call.closesAt)) && Date.parse(call.closesAt) > now;
}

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
    id: "exchange", number: "03", title: "What connects you to this project—and what would you bring?",
    hint: "Refer to the brief. Tell us where your practice could contribute and what support or working conditions you would need.",
    minLength: 40, maxLength: 700,
  },
  {
    id: "possibility", number: "04", title: "What would you want to understand before we begin?",
    hint: "A question you would ask, something you would clarify, or a first step you could take. You don’t need to create new work or a finished pitch for this application.",
    minLength: 40, maxLength: 700,
  },
];

export const awaraAvailability = [
  "A few hours a month",
  "A few hours a week",
  "It depends on the project",
  "I’m still figuring that out",
];
