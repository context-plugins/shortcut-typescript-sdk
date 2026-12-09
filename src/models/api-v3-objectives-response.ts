import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { categoryInternalSchema, categorySchema, type Category } from "./category.js";
import { statsSchema, type Stats } from "./stats.js";

export type ApiV3ObjectivesResponse = {
  /** The Shortcut application url for the Objective. */
  appUrl: string;
  /** The Objective's description. */
  description: string;
  /** A boolean indicating whether the Objective has been archived or not. */
  archived: boolean;
  /** A true/false boolean indicating if the Objective has been started. */
  started: boolean;
  /** A string description of this resource. */
  entityType: string;
  /** A manual override for the time/date the Objective was completed. */
  completedAtOverride: Date | null;
  /** The time/date the Objective was started. */
  startedAt: Date | null;
  /** The time/date the Objective was completed. */
  completedAt: Date | null;
  /** The name of the Objective. */
  name: string;
  globalId: string;
  /** A true/false boolean indicating if the Objectivehas been completed. */
  completed: boolean;
  /** The workflow state that the Objective is in. */
  state: string;
  /** A manual override for the time/date the Objective was started. */
  startedAtOverride: Date | null;
  /** The time/date the Objective was updated. */
  updatedAt: Date;
  /** An array of Categories attached to the Objective. */
  categories: Category[];
  /** The unique ID of the Objective. */
  id: number;
  /** The IDs of the Key Results associated with the Objective. */
  keyResultIds: string[];
  /**
   * A number representing the position of the Objective in relation to every other Objective within
   * the Workspace.
   */
  position: number;
  stats: Stats;
  /** The time/date the Objective was created. */
  createdAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV3ObjectivesResponseProperties: s.Shape<ApiV3ObjectivesResponse> = {
  appUrl: s.string(),
  description: s.string(),
  archived: s.boolean(),
  started: s.boolean(),
  entityType: s.string(),
  completedAtOverride: s.nullable(s.dateTime()),
  startedAt: s.nullable(s.dateTime()),
  completedAt: s.nullable(s.dateTime()),
  name: s.string(),
  globalId: s.string(),
  completed: s.boolean(),
  state: s.string(),
  startedAtOverride: s.nullable(s.dateTime()),
  updatedAt: s.dateTime(),
  categories: s.array(s.lazy(() => categoryInternalSchema)),
  id: s.int(),
  keyResultIds: s.array(s.string()),
  position: s.int(),
  stats: statsSchema,
  createdAt: s.dateTime(),
  _keysMap: {
    appUrl: "app_url",
    entityType: "entity_type",
    completedAtOverride: "completed_at_override",
    startedAt: "started_at",
    completedAt: "completed_at",
    globalId: "global_id",
    startedAtOverride: "started_at_override",
    updatedAt: "updated_at",
    keyResultIds: "key_result_ids",
    createdAt: "created_at",
  },
};

export const apiV3ObjectivesResponseInternalSchema: Schema<ApiV3ObjectivesResponse> =
  s.object<ApiV3ObjectivesResponse>(apiV3ObjectivesResponseProperties, { additionalProperties: s.json() });

export const apiV3ObjectivesResponseSchema: Schema<ApiV3ObjectivesResponse> = s.lazySchema(() =>
  s.object<ApiV3ObjectivesResponse>(
    {
      ...apiV3ObjectivesResponseProperties,
      categories: s.array(s.lazy(() => categorySchema)),
    },
    { additionalProperties: s.json() },
  ),
);
