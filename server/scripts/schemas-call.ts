// The schema test call (head's message 54, item 1): each schema in schemas.json is sent once, as the structured
// output of the first Cohort 0 step that names it, to the model that step's setting names, before any night relies
// on it. A request the API refuses (a 400) is the schema refused: reported by schema and code, and the build adapts,
// never the schema. A reply that came back (even one cut at its limit) is the schema accepted. The prompt is a
// placeholder with no instruction in it (R7); what a model answers is never kept, and the report holds names and
// codes only (R3). Run through run.ts with --live.
import { type Caller, ModelFailure } from '../src/models.ts';
import { safeLog } from '../src/safe-log.ts';
import type { Schemas } from '../src/schemas.ts';
import type { TableStep } from '../src/steps-table.ts';

export type SchemaOutcome = 'accepted' | 'refused' | 'unknown';

export interface SchemaResult {
  readonly schema: string;
  /** Every Cohort 0 step that names this schema. */
  readonly steps: readonly string[];
  readonly model: string;
  readonly outcome: SchemaOutcome;
  /** 0 for a plain answer; otherwise the failure code (400 refused; -3 cut; 529 and the like unknown). */
  readonly code: number;
}

export interface SchemasReport {
  readonly results: readonly SchemaResult[];
  readonly refused: readonly string[];
  readonly unknown: readonly string[];
  /** Schemas a step names that the file does not hold: not sent. */
  readonly missing: readonly string[];
}

export interface SchemasCallDeps {
  readonly caller: Caller;
  readonly table: readonly TableStep[];
  readonly schemas: Schemas;
  readonly which: 'A' | 'B';
}

/** Each schema once; the order is the table's. */
export async function callSchemas(deps: SchemasCallDeps): Promise<SchemasReport> {
  const groups = new Map<string, TableStep[]>();
  for (const step of deps.table) {
    if (!step.cohort0 || step.schema === null) continue;
    groups.set(step.schema, [...(groups.get(step.schema) ?? []), step]);
  }
  const results: SchemaResult[] = [];
  const missing: string[] = [];
  for (const [name, steps] of groups) {
    const schema = deps.schemas[name];
    if (schema === undefined) {
      missing.push(name);
      continue;
    }
    const first = steps[0] as TableStep;
    const setting = first.setups[deps.which];
    let outcome: SchemaOutcome = 'accepted';
    let code = 0;
    let why: number | undefined;
    try {
      await deps.caller(
        { model: setting.model, effort: setting.effort, maxOutputTokens: first.maxOutputTokens },
        { fixed: ['placeholder'], words: 'placeholder', schema },
        false,
      );
    } catch (error) {
      if (!(error instanceof ModelFailure)) throw error;
      code = error.code;
      why = error.why;
      // A refused request is a 400; a reply that came (cut, refused by the model) proves the schema was taken.
      outcome = error.code === 400 ? 'refused' : error.code < 0 ? 'accepted' : 'unknown';
    }
    safeLog('schemaCalled', [results.length, code, ...(why === undefined ? [] : [why])]);
    results.push({ schema: name, steps: steps.map((s) => s.id), model: setting.model, outcome, code });
  }
  return {
    results,
    refused: results.filter((r) => r.outcome === 'refused').map((r) => r.schema),
    unknown: results.filter((r) => r.outcome === 'unknown').map((r) => r.schema),
    missing,
  };
}
