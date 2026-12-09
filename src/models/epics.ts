import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  epicSearchResultInternalSchema,
  epicSearchResultSchema,
  type EpicSearchResult,
} from "./epic-search-result.js";

export type Epics = {
  /**
   * The total number of matches for the search query. The first 1000 matches can be paged through
   * via the API.
   */
  total: number;
  /** A list of search results. */
  data: EpicSearchResult[];
  /** The URL path and query string for the next page of search results. */
  next: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const epicsProperties: s.Shape<Epics> = {
  total: s.int(),
  data: s.array(s.lazy(() => epicSearchResultInternalSchema)),
  next: s.nullable(s.string()),
};

export const epicsInternalSchema: Schema<Epics> = s.object<Epics>(epicsProperties, {
  additionalProperties: s.json(),
});

export const epicsSchema: Schema<Epics> = s.lazySchema(() =>
  s.object<Epics>(
    {
      ...epicsProperties,
      data: s.array(s.lazy(() => epicSearchResultSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
