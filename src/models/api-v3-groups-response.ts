import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { displayIconSchema, type DisplayIcon } from "./display-icon.js";

export type ApiV3GroupsResponse = {
  /** The Shortcut application url for the Group. */
  appUrl: string;
  /** The description of the Group. */
  description: string;
  /** Whether or not the Group is archived. */
  archived: boolean;
  /** A string description of this resource. */
  entityType: string;
  cardAgingMode: unknown;
  /** The hex color to be displayed with the Group (for example, "#ff0000"). */
  color: string | null;
  /**
   * The number of days an in-progress Story can go without activity before it is considered stale.
   */
  cardAgingThresholdDays: number | null;
  /** The number of stories assigned to the group which are in a started workflow state. */
  numStoriesStarted: number;
  /** The mention name of the Group. */
  mentionName: string;
  /** The name of the Group. */
  name: string;
  globalId: string;
  colorKey: unknown;
  /** The total number of stories assigned to the group. */
  numStories: number;
  /** The number of epics assigned to the group which are in the started workflow state. */
  numEpicsStarted: number;
  /** The last instant when this group was updated. */
  updatedAt: Date;
  /** The number of stories assigned to the group which are in a backlog workflow state. */
  numStoriesBacklog: number;
  /** The id of the Group. */
  id: string;
  displayIcon: DisplayIcon;
  /** The ID of the default workflow for stories created in this group. */
  defaultWorkflowId?: number | null;
  /** The Member IDs contain within the Group. */
  memberIds: string[];
  /** The Workflow IDs contained within the Group. */
  workflowIds: number[];
  /** The instant when this group was created. */
  createdAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV3GroupsResponseProperties: s.Shape<ApiV3GroupsResponse> = {
  appUrl: s.string(),
  description: s.string(),
  archived: s.boolean(),
  entityType: s.string(),
  cardAgingMode: s.unknown(),
  color: s.nullable(s.string()),
  cardAgingThresholdDays: s.nullable(s.int()),
  numStoriesStarted: s.int(),
  mentionName: s.string(),
  name: s.string(),
  globalId: s.string(),
  colorKey: s.unknown(),
  numStories: s.int(),
  numEpicsStarted: s.int(),
  updatedAt: s.dateTime(),
  numStoriesBacklog: s.int(),
  id: s.string(),
  displayIcon: displayIconSchema,
  defaultWorkflowId: s.optionalNullable(s.int()),
  memberIds: s.array(s.string()),
  workflowIds: s.array(s.int()),
  createdAt: s.dateTime(),
  _keysMap: {
    appUrl: "app_url",
    entityType: "entity_type",
    cardAgingMode: "card_aging_mode",
    cardAgingThresholdDays: "card_aging_threshold_days",
    numStoriesStarted: "num_stories_started",
    mentionName: "mention_name",
    globalId: "global_id",
    colorKey: "color_key",
    numStories: "num_stories",
    numEpicsStarted: "num_epics_started",
    updatedAt: "updated_at",
    numStoriesBacklog: "num_stories_backlog",
    displayIcon: "display_icon",
    defaultWorkflowId: "default_workflow_id",
    memberIds: "member_ids",
    workflowIds: "workflow_ids",
    createdAt: "created_at",
  },
};

export const apiV3GroupsResponseInternalSchema: Schema<ApiV3GroupsResponse> = s.object<ApiV3GroupsResponse>(
  apiV3GroupsResponseProperties,
  { additionalProperties: s.json() },
);

export const apiV3GroupsResponseSchema: Schema<ApiV3GroupsResponse> = s.lazySchema(() =>
  s.object<ApiV3GroupsResponse>(
    {
      ...apiV3GroupsResponseProperties,
      color: s.nullable(s.string().check(s.minLength(1), s.pattern("^#[a-fA-F0-9]{6}$"))),
      mentionName: s.string().check(s.minLength(1), s.pattern("^[a-z0-9\\-\\_\\.]+$")),
    },
    { additionalProperties: s.json() },
  ),
);
