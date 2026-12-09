import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  createCategoryParamsInternalSchema,
  createCategoryParamsSchema,
  type CreateCategoryParams,
} from "./create-category-params.js";
import { stateSchema, type State } from "./state.js";

export type CreateMilestone = {
  /** The name of the Milestone. */
  name: string;
  /** The Milestone's description. */
  description?: string;
  state?: State;
  /** A manual override for the time/date the Milestone was started. */
  startedAtOverride?: Date;
  /** A manual override for the time/date the Milestone was completed. */
  completedAtOverride?: Date;
  /** An array of IDs of Categories attached to the Milestone. */
  categories?: CreateCategoryParams[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createMilestoneProperties: s.Shape<CreateMilestone> = {
  name: s.string(),
  description: s.optional(s.string()),
  state: s.optional(s.lazy(() => stateSchema)),
  startedAtOverride: s.optional(s.dateTime()),
  completedAtOverride: s.optional(s.dateTime()),
  categories: s.optional(s.array(s.lazy(() => createCategoryParamsInternalSchema))),
  _keysMap: {
    startedAtOverride: "started_at_override",
    completedAtOverride: "completed_at_override",
  },
};

export const createMilestoneInternalSchema: Schema<CreateMilestone> = s.object<CreateMilestone>(
  createMilestoneProperties,
  { additionalProperties: s.json() },
);

export const createMilestoneSchema: Schema<CreateMilestone> = s.lazySchema(() =>
  s.object<CreateMilestone>(
    {
      ...createMilestoneProperties,
      name: s.string().check(s.minLength(1), s.maxLength(256)),
      description: s.optional(s.string().check(s.maxLength(100000))),
      categories: s.optional(s.array(s.lazy(() => createCategoryParamsSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
