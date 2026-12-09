import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { archivedSchema, type Archived } from "./archived.js";
import { blockedSchema, type Blocked } from "./blocked.js";
import { blockerSchema, type Blocker } from "./blocker.js";
import { branchIdsSchema, type BranchIds } from "./branch-ids.js";
import { commitIdsSchema, type CommitIds } from "./commit-ids.js";
import { completedSchema, type Completed } from "./completed.js";
import { customFieldValueIdsSchema, type CustomFieldValueIds } from "./custom-field-value-ids.js";
import { deadlineSchema, type Deadline } from "./deadline.js";
import { descriptionSchema, type Description } from "./description.js";
import { epicIdSchema, type EpicId } from "./epic-id.js";
import { estimateSchema, type Estimate } from "./estimate.js";
import { followerIdsSchema, type FollowerIds } from "./follower-ids.js";
import { groupIdSchema, type GroupId } from "./group-id.js";
import { iterationIdSchema, type IterationId } from "./iteration-id.js";
import { labelIdsSchema, type LabelIds } from "./label-ids.js";
import { mentionIdsSchema, type MentionIds } from "./mention-ids.js";
import { nameSchema, type Name } from "./name.js";
import { objectStoryLinkIdsSchema, type ObjectStoryLinkIds } from "./object-story-link-ids.js";
import { ownerIdsSchema, type OwnerIds } from "./owner-ids.js";
import { parentStoryIdSchema, type ParentStoryId } from "./parent-story-id.js";
import { projectIdSchema, type ProjectId } from "./project-id.js";
import { requestedByIdSchema, type RequestedById } from "./requested-by-id.js";
import { startedSchema, type Started } from "./started.js";
import { storyTypeWithOldSchema, type StoryTypeWithOld } from "./story-type-with-old.js";
import { subjectStoryLinkIdsSchema, type SubjectStoryLinkIds } from "./subject-story-link-ids.js";
import { taskIdsSchema, type TaskIds } from "./task-ids.js";
import { workflowStateIdSchema, type WorkflowStateId } from "./workflow-state-id.js";

/** The changes that have occurred as a result of the action. */
export type HistoryChangesStory = {
  description?: Description;
  archived?: Archived;
  started?: Started;
  taskIds?: TaskIds;
  mentionIds?: MentionIds;
  storyType?: StoryTypeWithOld;
  name?: Name;
  completed?: Completed;
  blocker?: Blocker;
  epicId?: EpicId;
  branchIds?: BranchIds;
  commitIds?: CommitIds;
  requestedById?: RequestedById;
  iterationId?: IterationId;
  labelIds?: LabelIds;
  groupId?: GroupId;
  workflowStateId?: WorkflowStateId;
  objectStoryLinkIds?: ObjectStoryLinkIds;
  followerIds?: FollowerIds;
  ownerIds?: OwnerIds;
  customFieldValueIds?: CustomFieldValueIds;
  parentStoryId?: ParentStoryId;
  estimate?: Estimate;
  subjectStoryLinkIds?: SubjectStoryLinkIds;
  blocked?: Blocked;
  projectId?: ProjectId;
  deadline?: Deadline;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const historyChangesStorySchema: Schema<HistoryChangesStory> = s.object<HistoryChangesStory>(
  {
    description: s.optional(s.lazy(() => descriptionSchema)),
    archived: s.optional(s.lazy(() => archivedSchema)),
    started: s.optional(s.lazy(() => startedSchema)),
    taskIds: s.optional(s.lazy(() => taskIdsSchema)),
    mentionIds: s.optional(s.lazy(() => mentionIdsSchema)),
    storyType: s.optional(s.lazy(() => storyTypeWithOldSchema)),
    name: s.optional(s.lazy(() => nameSchema)),
    completed: s.optional(s.lazy(() => completedSchema)),
    blocker: s.optional(s.lazy(() => blockerSchema)),
    epicId: s.optional(s.lazy(() => epicIdSchema)),
    branchIds: s.optional(s.lazy(() => branchIdsSchema)),
    commitIds: s.optional(s.lazy(() => commitIdsSchema)),
    requestedById: s.optional(s.lazy(() => requestedByIdSchema)),
    iterationId: s.optional(s.lazy(() => iterationIdSchema)),
    labelIds: s.optional(s.lazy(() => labelIdsSchema)),
    groupId: s.optional(s.lazy(() => groupIdSchema)),
    workflowStateId: s.optional(s.lazy(() => workflowStateIdSchema)),
    objectStoryLinkIds: s.optional(s.lazy(() => objectStoryLinkIdsSchema)),
    followerIds: s.optional(s.lazy(() => followerIdsSchema)),
    ownerIds: s.optional(s.lazy(() => ownerIdsSchema)),
    customFieldValueIds: s.optional(s.lazy(() => customFieldValueIdsSchema)),
    parentStoryId: s.optional(s.lazy(() => parentStoryIdSchema)),
    estimate: s.optional(s.lazy(() => estimateSchema)),
    subjectStoryLinkIds: s.optional(s.lazy(() => subjectStoryLinkIdsSchema)),
    blocked: s.optional(s.lazy(() => blockedSchema)),
    projectId: s.optional(s.lazy(() => projectIdSchema)),
    deadline: s.optional(s.lazy(() => deadlineSchema)),
    _keysMap: {
      taskIds: "task_ids",
      mentionIds: "mention_ids",
      storyType: "story_type",
      epicId: "epic_id",
      branchIds: "branch_ids",
      commitIds: "commit_ids",
      requestedById: "requested_by_id",
      iterationId: "iteration_id",
      labelIds: "label_ids",
      groupId: "group_id",
      workflowStateId: "workflow_state_id",
      objectStoryLinkIds: "object_story_link_ids",
      followerIds: "follower_ids",
      ownerIds: "owner_ids",
      customFieldValueIds: "custom_field_value_ids",
      parentStoryId: "parent_story_id",
      subjectStoryLinkIds: "subject_story_link_ids",
      projectId: "project_id",
    },
  },
  { additionalProperties: s.json() },
);
