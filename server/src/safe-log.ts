// The server's only logger (CLAUDE.md R3; G5 exempts this file). It
// takes an event code and numbers, never a string: nothing from a night
// can reach a log. Lambda sends each line to CloudWatch, kept 7 days.

/** Every event the server may log. A new event is a new value here. */
export const LOG_EVENTS = [
  'notFound',
  'handlerFailed',
  // The front door (D71): a key given, a beta key refused, Soniox's
  // answer not a key (with its status), Parameter Store failing.
  'keyIssued',
  'keyRefused',
  'sonioxKeyFailed',
  'parameterFailed',
  // Feedback (D152): one kept; one refused (with its status, 400 or 413);
  // the bucket failing. Never a word of it (R3).
  'feedbackKept',
  'feedbackRefused',
  'feedbackFailed',
  // Every model call (head's message 34): its step and model (their places
  // in STEPS and CLAUDE_NAMES), its input, output, cache-read and cache-written
  // tokens, and its cost in millionths of a dollar. Numbers only.
  'modelUsage',
  // A model call that failed (D179): its step's and model's places, and
  // its code (models.ts ModelFailure). Never a word.
  'modelFailed',
  // A night's painting (D162): given (with its cost in millionths of a
  // dollar); refused (with its status, 400 or 413); failed (with its code,
  // painting.ts's PaintingFailure, -7 anything else). Never a word.
  'paintingGiven',
  'paintingRefused',
  'paintingFailed',
  // The mirror (D213): given (with its count of dreams, how many recordings
  // went back as spoken and how many words were left out); refused (with its status); failed (with its code).
  'mirrorGiven',
  'mirrorRefused',
  'mirrorFailed',
  // The correction at the mirror: given (with its count of operations and 1
  // when the answer failed whole, else 0); refused; failed. Never a word.
  'correctionGiven',
  'correctionRefused',
  'correctionFailed',
  // A turn of the night's conversation (D213): given (what was wanted, by its
  // place in WANTS, and the answer's kind: 0 questions, 1 readings, 2 reply,
  // with its count of questions or readings); refused (with its status);
  // failed (with a code, failure-code.ts). Never a word.
  'nightGiven',
  'nightRefused',
  'nightFailed',
  // The night script sent a request again after a connection error (no server
  // answer), once; and a night it could not finish (its place, the status).
  'connectionRetry',
  'routeFailed',
  'scriptEnd',
] as const;
export type LogEvent = (typeof LOG_EVENTS)[number];

type Sink = (line: string) => void;

const toConsole: Sink = (line) => {
  console.info(line);
};
let sink: Sink = toConsole;

/** Where lines go, for tests and the diagnosis. Returns a function that puts back where they went before. */
export function setSink(next: Sink): () => void {
  const before = sink;
  sink = next;
  return () => {
    sink = before;
  };
}

export function safeLog(code: LogEvent, numbers: readonly number[] = []): void {
  if (!(LOG_EVENTS as readonly string[]).includes(code)) {
    throw new TypeError('safe-log-code');
  }
  for (const n of numbers) {
    if (typeof n !== 'number' || !Number.isFinite(n)) {
      throw new TypeError('safe-log-number');
    }
  }
  sink([code, ...numbers.map(String)].join(' '));
}
