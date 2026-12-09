import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApiV3StoryLinksResponse = {
  /** A string description of this resource. */
  entityType: string;
  /** The unique identifier of the Story Link. */
  id: number;
  /** The ID of the subject Story. */
  subjectId: number;
  /** The workflow state of the "subject" story. */
  subjectWorkflowStateId: number;
  /**
   * How the subject Story acts on the object Story. This can be "blocks", "duplicates", or "relates
   * to".
   */
  verb: string;
  /** The ID of the object Story. */
  objectId: number;
  /** The time/date when the Story Link was created. */
  createdAt: Date;
  /** The time/date when the Story Link was last updated. */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiV3StoryLinksResponseSchema: Schema<ApiV3StoryLinksResponse> =
  s.object<ApiV3StoryLinksResponse>(
    {
      entityType: s.string(),
      id: s.int(),
      subjectId: s.int(),
      subjectWorkflowStateId: s.int(),
      verb: s.string(),
      objectId: s.int(),
      createdAt: s.dateTime(),
      updatedAt: s.dateTime(),
      _keysMap: {
        entityType: "entity_type",
        subjectId: "subject_id",
        subjectWorkflowStateId: "subject_workflow_state_id",
        objectId: "object_id",
        createdAt: "created_at",
        updatedAt: "updated_at",
      },
    },
    { additionalProperties: s.json() },
  );
