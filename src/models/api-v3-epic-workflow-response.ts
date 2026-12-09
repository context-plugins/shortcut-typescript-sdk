import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { epicStateInternalSchema, epicStateSchema, type EpicState } from "./epic-state.js";

export type ApiV3EpicWorkflowResponse = {
  /** A string description of this resource. */
  entityType: string;
  /** The unique ID of the Epic Workflow. */
  id: number;
  /** The date the Epic Workflow was created. */
  createdAt: Date;
  /** The date the Epic Workflow was updated. */
  updatedAt: Date;
  /** The unique ID of the default Epic State that new Epics are assigned by default. */
  defaultEpicStateId: number;
  /** A map of the Epic States in this Epic Workflow. */
  epicStates: EpicState[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV3EpicWorkflowResponseProperties: s.Shape<ApiV3EpicWorkflowResponse> = {
  entityType: s.string(),
  id: s.int(),
  createdAt: s.dateTime(),
  updatedAt: s.dateTime(),
  defaultEpicStateId: s.int(),
  epicStates: s.array(s.lazy(() => epicStateInternalSchema)),
  _keysMap: {
    entityType: "entity_type",
    createdAt: "created_at",
    updatedAt: "updated_at",
    defaultEpicStateId: "default_epic_state_id",
    epicStates: "epic_states",
  },
};

export const apiV3EpicWorkflowResponseInternalSchema: Schema<ApiV3EpicWorkflowResponse> =
  s.object<ApiV3EpicWorkflowResponse>(apiV3EpicWorkflowResponseProperties, {
    additionalProperties: s.json(),
  });

export const apiV3EpicWorkflowResponseSchema: Schema<ApiV3EpicWorkflowResponse> = s.lazySchema(() =>
  s.object<ApiV3EpicWorkflowResponse>(
    {
      ...apiV3EpicWorkflowResponseProperties,
      epicStates: s.array(s.lazy(() => epicStateSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
