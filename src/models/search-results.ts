import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { epicsInternalSchema, epicsSchema, type Epics } from "./epics.js";
import { iterationsInternalSchema, iterationsSchema, type Iterations } from "./iterations.js";
import { milestonesInternalSchema, milestonesSchema, type Milestones } from "./milestones.js";
import { storiesInternalSchema, storiesSchema, type Stories } from "./stories.js";

/** The results of the multi-entity search query. */
export type SearchResults = {
  epics?: Epics;
  stories?: Stories;
  iterations?: Iterations;
  milestones?: Milestones;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const searchResultsProperties: s.Shape<SearchResults> = {
  epics: s.optional(s.lazy(() => epicsInternalSchema)),
  stories: s.optional(s.lazy(() => storiesInternalSchema)),
  iterations: s.optional(s.lazy(() => iterationsInternalSchema)),
  milestones: s.optional(s.lazy(() => milestonesInternalSchema)),
};

export const searchResultsInternalSchema: Schema<SearchResults> = s.object<SearchResults>(
  searchResultsProperties,
  { additionalProperties: s.json() },
);

export const searchResultsSchema: Schema<SearchResults> = s.lazySchema(() =>
  s.object<SearchResults>(
    {
      ...searchResultsProperties,
      epics: s.optional(s.lazy(() => epicsSchema)),
      stories: s.optional(s.lazy(() => storiesSchema)),
      iterations: s.optional(s.lazy(() => iterationsSchema)),
      milestones: s.optional(s.lazy(() => milestonesSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
