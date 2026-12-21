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
  // A night's readings (head's message 33): given (with their count);
  // refused (with its status, 400 or 413); failed (with a code, failure-code.ts:
  // the model's, or the build's place in its list). Never a word.
  'readingGiven',
  'readingRefused',
  'readingFailed',
  // The lens given a night's second paragraph (ruling 7): its place in the
  // lenses, a number only.
  'secondParagraphDrawn',
  // Every model call (head's message 34): its step and model (their places
  // in STEPS and MODELS), its input, output, cache-read and cache-written
  // tokens, and its cost in millionths of a dollar. Numbers only.
  'modelUsage',
  // A night's painting (D162): given (with its cost in millionths of a
  // dollar); refused (with its status, 400 or 413); failed (with its code,
  // painting.ts's PaintingFailure, -7 anything else). Never a word.
  'paintingGiven',
  'paintingRefused',
  'paintingFailed',
  // The instructions' status, once a cold start reads them (head's message
  // 35 c): its place in INSTRUCTIONS_STATUSES (0 awaiting, 1 draft, 2
  // approved).
  'instructionsStatus',
  // The mirror (D164): given (with its count of dreams); refused (with its
  // status, 400 or 413); the model failing. Never a word.
  'mirrorGiven',
  'mirrorRefused',
  'mirrorFailed',
  // The opening (D164): a turn given (with the count of turns answered and
  // the next kind's place in NEXT_KINDS); refused (with its status); the
  // model failing. Never a word.
  'openingGiven',
  'openingRefused',
  'openingFailed',
  // The close's reflection (D171): given (with the count already given in
  // its budget); refused (with its status, 400 or 413); the model failing.
  // Never a word.
  'reflectionGiven',
  'reflectionRefused',
  'reflectionFailed',
  // The reflection left out after two tries failed a rule or its check (D196): the tries made. The close goes on.
  'reflectionLeftOut',
  // A build-side override of the filed table (provisional.ts, D197) changed an entry: the step's place. Once a table load.
  'tableOverride',
  // The correction at the mirror (step B; head's message 42): given (with
  // its count of operations and 1 when the answer failed whole, else 0);
  // refused (with its status, 400 or 413); the model failing. Never a word.
  'correctionGiven',
  'correctionRefused',
  'correctionFailed',
  // The scripts for the day AWS opens (D170 item 4): one model call (the
  // entry's place in the table, the model's place in the Claude names, the
  // night's place, its input and output tokens and its cost), and the end
  // of a known-bad run (shown, missing, not shown). Numbers only.
  'scriptStep',
  'scriptEnd',
  // The night script sent a request again after a connection error (no server answer), once: the route's place.
  'connectionRetry',
  // A model call that failed (D179): its step's and model's places, and
  // its code (models.ts ModelFailure). Never a word.
  'modelFailed',
  // The whole-night script (D187): a route that did not answer whole (its
  // place in the routes, the night's place, its status; 0 where none came).
  'routeFailed',
  // Why a reading has the traditions it has (D188): what G's markers became
  // (attempt, shaped, images, offered, placed, dropped for the inventory, the
  // shape, the evidence) and the readings' plan (depth score, unresolved
  // images, chain, the second paragraph's tradition or -1, weaker fits among the three). Numbers only.
  'markersPlaced',
  'readingPlan',
  // A try the build refused (D190): the step's place in STEPS, then 0 its answer
  // was no object, 1 its shape or rules refused it, 2 a check's verdict was
  // unreadable, 3 a check said no; kind 0 adds the text's length and its first and last
  // character's code. Numbers only.
  'answerRefused',
  // What K ranked (head's message 54): the entries at each degree (strong,
  // some, little, none), those the exact check and then K-check turned to none,
  // and whether K-check was asked (0 no, 1 read, 2 unreadable); the night's
  // order and degrees (each tradition's place in the order, then its degree);
  // how each try of a tradition's reading ended (its place, the attempt, the
  // outcome, its place in the order: 0 passed, 1 the build's own check refused
  // it, 2 N-check refused it, 3 an error not the model's in a replacement, never
  // the rule); the replacements tried (places composed beyond the three, their
  // cost, how many show); the night's end (readings shown, places composed, the
  // replacements among them, 1 where the ceiling was reached, the N calls used);
  // and the milliseconds from the request to the readings ready to show. Numbers only.
  'rankingRead',
  'readingOrder',
  'readingTried',
  'readingReplaced',
  'readingEnd',
  'readingTimed',
  // The schema test call (scripts/schemas-call.ts): the schema's place, the failure code (0 none). Numbers only.
  'schemaCalled',
  // The reflective questions (head's message 66): given (with 1 where three were composed, 0 where none), refused (with
  // its status), failed (with the failure's code), left out after two tries (the tries). Numbers only.
  'questionsGiven',
  'questionsRefused',
  'questionsFailed',
  'questionsLeftOut',
  // The kept-longer choice (head's message 72): given (with how many ids), refused (its status), failed (the code).
  'keptGiven',
  'keptRefused',
  'keptFailed',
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
