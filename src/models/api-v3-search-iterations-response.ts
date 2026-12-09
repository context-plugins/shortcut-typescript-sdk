import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { iterationSlimInternalSchema, iterationSlimSchema, type IterationSlim } from "./iteration-slim.js";

export type ApiV3SearchIterationsResponse = {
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

const apiV3SearchIterationsResponseProperties: s.Shape<ApiV3SearchIterationsResponse> = {
  total: s.int(),
  data: s.array(s.lazy(() => iterationSlimInternalSchema)),
  next: s.nullable(s.string()),
};

export const apiV3SearchIterationsResponseInternalSchema: Schema<ApiV3SearchIterationsResponse> =
  s.object<ApiV3SearchIterationsResponse>(apiV3SearchIterationsResponseProperties, {
    additionalProperties: s.json(),
  });

export const apiV3SearchIterationsResponseSchema: Schema<ApiV3SearchIterationsResponse> = s.lazySchema(() =>
  s.object<ApiV3SearchIterationsResponse>(
    {
      ...apiV3SearchIterationsResponseProperties,
      data: s.array(s.lazy(() => iterationSlimSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
