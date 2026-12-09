import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { iterationSlimInternalSchema, iterationSlimSchema, type IterationSlim } from "./iteration-slim.js";

export type Iterations = {
  /**
   * The total number of matches for the search query. The first 1000 matches can be paged through
   * via the API.
   */
  total: number;
  /** A list of search results. */
  data: IterationSlim[];
  /** The URL path and query string for the next page of search results. */
  next: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const iterationsProperties: s.Shape<Iterations> = {
  total: s.int(),
  data: s.array(s.lazy(() => iterationSlimInternalSchema)),
  next: s.nullable(s.string()),
};

export const iterationsInternalSchema: Schema<Iterations> = s.object<Iterations>(iterationsProperties, {
  additionalProperties: s.json(),
});

export const iterationsSchema: Schema<Iterations> = s.lazySchema(() =>
  s.object<Iterations>(
    {
      ...iterationsProperties,
      data: s.array(s.lazy(() => iterationSlimSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
