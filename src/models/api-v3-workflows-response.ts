import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { workflowStateInternalSchema, workflowStateSchema, type WorkflowState } from "./workflow-state.js";

export type ApiV3WorkflowsResponse = {
  /** A description of the workflow. */
  description: string;
  /** A string description of this resource. */
  entityType: string;
  /** An array of IDs of projects within the Workflow. */
  projectIds: number[];
  /** A map of the states in this Workflow. */
  states: WorkflowState[];
  /** The name of the workflow. */
  name: string;
  /** The date the Workflow was updated. */
  updatedAt: Date;
  /** Indicates if an owner is automatically assigned when an unowned story is started. */
  autoAssignOwner: boolean;
  /** The unique ID of the Workflow. */
  id: number;
  /** The ID of the team the workflow belongs to. */
  teamId: number;
  /** The date the Workflow was created. */
  createdAt: Date;
  /** The unique ID of the default state that new Stories are entered into. */
  defaultStateId: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV3WorkflowsResponseProperties: s.Shape<ApiV3WorkflowsResponse> = {
  description: s.string(),
  entityType: s.string(),
  projectIds: s.array(s.float64()),
  states: s.array(s.lazy(() => workflowStateInternalSchema)),
  name: s.string(),
  updatedAt: s.dateTime(),
  autoAssignOwner: s.boolean(),
  id: s.int(),
  teamId: s.int(),
  createdAt: s.dateTime(),
  defaultStateId: s.int(),
  _keysMap: {
    entityType: "entity_type",
    projectIds: "project_ids",
    updatedAt: "updated_at",
    autoAssignOwner: "auto_assign_owner",
    teamId: "team_id",
    createdAt: "created_at",
    defaultStateId: "default_state_id",
  },
};

export const apiV3WorkflowsResponseInternalSchema: Schema<ApiV3WorkflowsResponse> =
  s.object<ApiV3WorkflowsResponse>(apiV3WorkflowsResponseProperties, { additionalProperties: s.json() });

export const apiV3WorkflowsResponseSchema: Schema<ApiV3WorkflowsResponse> = s.lazySchema(() =>
  s.object<ApiV3WorkflowsResponse>(
    {
      ...apiV3WorkflowsResponseProperties,
      states: s.array(s.lazy(() => workflowStateSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
