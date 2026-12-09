import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { epicsInternalSchema, epicsSchema, type Epics } from "./epics.js";
import { iterationsInternalSchema, iterationsSchema, type Iterations } from "./iterations.js";
import { milestonesInternalSchema, milestonesSchema, type Milestones } from "./milestones.js";
import { storiesInternalSchema, storiesSchema, type Stories } from "./stories.js";

export type ApiV3SearchResponse = {
  epics?: Epics;
  stories?: Stories;
  iterations?: Iterations;
  milestones?: Milestones;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV3SearchResponseProperties: s.Shape<ApiV3SearchResponse> = {
  epics: s.optional(s.lazy(() => epicsInternalSchema)),
  stories: s.optional(s.lazy(() => storiesInternalSchema)),
  iterations: s.optional(s.lazy(() => iterationsInternalSchema)),
  milestones: s.optional(s.lazy(() => milestonesInternalSchema)),
};

export const apiV3SearchResponseInternalSchema: Schema<ApiV3SearchResponse> = s.object<ApiV3SearchResponse>(
  apiV3SearchResponseProperties,
  { additionalProperties: s.json() },
);

export const apiV3SearchResponseSchema: Schema<ApiV3SearchResponse> = s.lazySchema(() =>
  s.object<ApiV3SearchResponse>(
    {
      ...apiV3SearchResponseProperties,
      epics: s.optional(s.lazy(() => epicsSchema)),
      stories: s.optional(s.lazy(() => storiesSchema)),
      iterations: s.optional(s.lazy(() => iterationsSchema)),
      milestones: s.optional(s.lazy(() => milestonesSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
