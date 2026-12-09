import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  apiV3StoriesCommentsResponseSchema,
  type ApiV3StoriesCommentsResponse,
} from "../models/api-v3-stories-comments-response.js";
import {
  apiV3StoriesCommentsUnlinkFromSlackResponseSchema,
  type ApiV3StoriesCommentsUnlinkFromSlackResponse,
} from "../models/api-v3-stories-comments-unlink-from-slack-response.js";
import {
  apiV3StoriesFromTemplateRequestInternalSchema,
  type ApiV3StoriesFromTemplateRequest,
} from "../models/api-v3-stories-from-template-request.js";
import {
  apiV3StoriesFromTemplateResponseInternalSchema,
  type ApiV3StoriesFromTemplateResponse,
} from "../models/api-v3-stories-from-template-response.js";
import {
  apiV3StoriesRequestInternalSchema,
  type ApiV3StoriesRequest,
} from "../models/api-v3-stories-request.js";
import {
  apiV3StoriesResponseInternalSchema,
  type ApiV3StoriesResponse,
} from "../models/api-v3-stories-response.js";
import {
  apiV3StoriesTasksResponseSchema,
  type ApiV3StoriesTasksResponse,
} from "../models/api-v3-stories-tasks-response.js";
import { contentTypeSchema, type ContentType } from "../models/content-type.js";
import {
  createOrDeleteStoryReactionSchema,
  type CreateOrDeleteStoryReaction,
} from "../models/create-or-delete-story-reaction.js";
import { createStoriesInternalSchema, type CreateStories } from "../models/create-stories.js";
import { createStoryCommentInternalSchema, type CreateStoryComment } from "../models/create-story-comment.js";
import { createTaskInternalSchema, type CreateTask } from "../models/create-task.js";
import { historyInternalSchema, type History } from "../models/history.js";
import { searchStoriesInternalSchema, type SearchStories } from "../models/search-stories.js";
import { storyCommentSchema, type StoryComment } from "../models/story-comment.js";
import { storyReactionSchema, type StoryReaction } from "../models/story-reaction.js";
import { storySlimInternalSchema, type StorySlim } from "../models/story-slim.js";
import { updateStoriesInternalSchema, type UpdateStories } from "../models/update-stories.js";
import { updateStoryCommentInternalSchema, type UpdateStoryComment } from "../models/update-story-comment.js";
import { updateStoryInternalSchema, type UpdateStory } from "../models/update-story.js";
import { updateTaskInternalSchema, type UpdateTask } from "../models/update-task.js";
import type { Servers } from "../servers.js";

export class StoriesApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * createMultipleStories
   *
   * @remarks
   * Create Multiple Stories allows you to create multiple stories in a single request using the
   * same syntax as Create Story.
   *
   * @returns Resource
   *
   * @throws {@link StoriesApi.CreateMultipleStoriesError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link ShortcutSoftwareError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createMultipleStories(
    request: StoriesApi.CreateMultipleStoriesRequest,
    options?: RequestOptions,
  ): ApiPromise<StorySlim[], StoriesApi.CreateMultipleStoriesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v3/stories/bulk"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: createStoriesInternalSchema },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => storySlimInternalSchema)) },
        errorFactory: StoriesApi.CreateMultipleStoriesError,
      },
      options,
    );
  }

  /**
   * createStory
   *
   * @remarks
   * Create Story is used to add a new story to your Shortcut Workspace. This endpoint requires that
   * either **workflow_state_id** or **project_id** be provided, but will reject the request if both
   * or neither are specified. The workflow_state_id has been marked as required and is the
   * recommended field to specify because we are in the process of sunsetting Projects in Shortcut.
   *
   * @returns Resource
   *
   * @throws {@link StoriesApi.CreateStoryError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link ShortcutSoftwareError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createStory(
    request: StoriesApi.CreateStoryRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV3StoriesResponse, StoriesApi.CreateStoryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v3/stories"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: apiV3StoriesRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: apiV3StoriesResponseInternalSchema },
        errorFactory: StoriesApi.CreateStoryError,
      },
      options,
    );
  }

  /**
   * createStoryComment
   *
   * @remarks
   * Create Comment allows you to create a Comment on any Story.
   *
   * @returns Resource
   *
   * @throws {@link StoriesApi.CreateStoryCommentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ShortcutSoftwareError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createStoryComment(
    request: StoriesApi.CreateStoryCommentRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV3StoriesCommentsResponse, StoriesApi.CreateStoryCommentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v3/stories/{story-public-id}/comments"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "story-public-id", value: request.storyPublicId, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: createStoryCommentInternalSchema },
      },
      {
        success: { kind: "json", schema: apiV3StoriesCommentsResponseSchema },
        errorFactory: StoriesApi.CreateStoryCommentError,
      },
      options,
    );
  }

  /**
   * createStoryFromTemplate
   *
   * @remarks
   * Create Story From Template is used to add a new story derived from a template to your Shortcut
   * Workspace.
   *
   * @returns Resource
   *
   * @throws {@link StoriesApi.CreateStoryFromTemplateError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ShortcutSoftwareError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createStoryFromTemplate(
    request: StoriesApi.CreateStoryFromTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV3StoriesFromTemplateResponse, StoriesApi.CreateStoryFromTemplateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v3/stories/from-template"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: apiV3StoriesFromTemplateRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: apiV3StoriesFromTemplateResponseInternalSchema },
        errorFactory: StoriesApi.CreateStoryFromTemplateError,
      },
      options,
    );
  }

  /**
   * createStoryReaction
   *
   * @remarks
   * Create a reaction to a story comment.
   *
   * @returns Resource
   *
   * @throws {@link StoriesApi.CreateStoryReactionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ShortcutSoftwareError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createStoryReaction(
    request: StoriesApi.CreateStoryReactionRequest,
    options?: RequestOptions,
  ): ApiPromise<StoryReaction[], StoriesApi.CreateStoryReactionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/api/v3/stories/{story-public-id}/comments/{comment-public-id}/reactions",
        ),
        auth: this.#auth.apiToken,
        pathParams: [
          { name: "story-public-id", value: request.storyPublicId, schema: s.int() },
          { name: "comment-public-id", value: request.commentPublicId, schema: s.int() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: createOrDeleteStoryReactionSchema },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => storyReactionSchema)) },
        errorFactory: StoriesApi.CreateStoryReactionError,
      },
      options,
    );
  }

  /**
   * createTask
   *
   * @remarks
   * Create Task is used to create a new task in a Story.
   *
   * @returns Resource
   *
   * @throws {@link StoriesApi.CreateTaskError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link ShortcutSoftwareError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createTask(
    request: StoriesApi.CreateTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV3StoriesTasksResponse, StoriesApi.CreateTaskError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v3/stories/{story-public-id}/tasks"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "story-public-id", value: request.storyPublicId, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: createTaskInternalSchema },
      },
      {
        success: { kind: "json", schema: apiV3StoriesTasksResponseSchema },
        errorFactory: StoriesApi.CreateTaskError,
      },
      options,
    );
  }

  /**
   * deleteMultipleStories
   *
   * @remarks
   * Delete Multiple Stories allows you to delete multiple archived stories at once.
   *
   * @returns No Content
   *
   * @throws {@link StoriesApi.DeleteMultipleStoriesError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link ShortcutSoftwareError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteMultipleStories(
    request: StoriesApi.DeleteMultipleStoriesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, StoriesApi.DeleteMultipleStoriesError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/v3/stories/bulk"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [
          { name: "Content-Type", value: request.contentType, schema: contentTypeSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: StoriesApi.DeleteMultipleStoriesError,
      },
      options,
    );
  }

  /**
   * deleteStory
   *
   * @remarks
   * Delete Story can be used to delete any Story.
   *
   * @returns No Content
   *
   * @throws {@link StoriesApi.DeleteStoryError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link ShortcutSoftwareError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteStory(
    request: StoriesApi.DeleteStoryRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, StoriesApi.DeleteStoryError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/v3/stories/{story-public-id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "story-public-id", value: request.storyPublicId, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: StoriesApi.DeleteStoryError,
      },
      options,
    );
  }

  /**
   * deleteStoryComment
   *
   * @remarks
   * Delete a Comment from any story.
   *
   * @returns No Content
   *
   * @throws {@link StoriesApi.DeleteStoryCommentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ShortcutSoftwareError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteStoryComment(
    request: StoriesApi.DeleteStoryCommentRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, StoriesApi.DeleteStoryCommentError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/v3/stories/{story-public-id}/comments/{comment-public-id}"),
        auth: this.#auth.apiToken,
        pathParams: [
          { name: "story-public-id", value: request.storyPublicId, schema: s.int() },
          { name: "comment-public-id", value: request.commentPublicId, schema: s.int() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: StoriesApi.DeleteStoryCommentError,
      },
      options,
    );
  }

  /**
   * deleteStoryReaction
   *
   * @remarks
   * Delete a reaction from any story comment.
   *
   * @returns No Content
   *
   * @throws {@link StoriesApi.DeleteStoryReactionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ShortcutSoftwareError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteStoryReaction(
    request: StoriesApi.DeleteStoryReactionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, StoriesApi.DeleteStoryReactionError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/api/v3/stories/{story-public-id}/comments/{comment-public-id}/reactions",
        ),
        auth: this.#auth.apiToken,
        pathParams: [
          { name: "story-public-id", value: request.storyPublicId, schema: s.int() },
          { name: "comment-public-id", value: request.commentPublicId, schema: s.int() },
        ],
        query: [],
        headers: [
          { name: "Content-Type", value: request.contentType, schema: contentTypeSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: StoriesApi.DeleteStoryReactionError,
      },
      options,
    );
  }

  /**
   * deleteTask
   *
   * @remarks
   * Delete Task can be used to delete any previously created Task on a Story.
   *
   * @returns No Content
   *
   * @throws {@link StoriesApi.DeleteTaskError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link ShortcutSoftwareError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteTask(
    request: StoriesApi.DeleteTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, StoriesApi.DeleteTaskError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/v3/stories/{story-public-id}/tasks/{task-public-id}"),
        auth: this.#auth.apiToken,
        pathParams: [
          { name: "story-public-id", value: request.storyPublicId, schema: s.int() },
          { name: "task-public-id", value: request.taskPublicId, schema: s.int() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: StoriesApi.DeleteTaskError,
      },
      options,
    );
  }

  /**
   * getStory
   *
   * @remarks
   * Get Story returns information about a chosen Story.
   *
   * @returns Resource
   *
   * @throws {@link StoriesApi.GetStoryError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ShortcutSoftwareError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getStory(
    request: StoriesApi.GetStoryRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV3StoriesResponse, StoriesApi.GetStoryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v3/stories/{story-public-id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "story-public-id", value: request.storyPublicId, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiV3StoriesResponseInternalSchema },
        errorFactory: StoriesApi.GetStoryError,
      },
      options,
    );
  }

  /**
   * getStoryComment
   *
   * @remarks
   * Get Comment is used to get Comment information.
   *
   * @returns Resource
   *
   * @throws {@link StoriesApi.GetStoryCommentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ShortcutSoftwareError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getStoryComment(
    request: StoriesApi.GetStoryCommentRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV3StoriesCommentsResponse, StoriesApi.GetStoryCommentError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v3/stories/{story-public-id}/comments/{comment-public-id}"),
        auth: this.#auth.apiToken,
        pathParams: [
          { name: "story-public-id", value: request.storyPublicId, schema: s.int() },
          { name: "comment-public-id", value: request.commentPublicId, schema: s.int() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiV3StoriesCommentsResponseSchema },
        errorFactory: StoriesApi.GetStoryCommentError,
      },
      options,
    );
  }

  /**
   * getTask
   *
   * @remarks
   * Returns information about a chosen Task.
   *
   * @returns Resource
   *
   * @throws {@link StoriesApi.GetTaskError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ShortcutSoftwareError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getTask(
    request: StoriesApi.GetTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV3StoriesTasksResponse, StoriesApi.GetTaskError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v3/stories/{story-public-id}/tasks/{task-public-id}"),
        auth: this.#auth.apiToken,
        pathParams: [
          { name: "story-public-id", value: request.storyPublicId, schema: s.int() },
          { name: "task-public-id", value: request.taskPublicId, schema: s.int() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiV3StoriesTasksResponseSchema },
        errorFactory: StoriesApi.GetTaskError,
      },
      options,
    );
  }

  /**
   * listStoryComment
   *
   * @remarks
   * Lists Comments associated with a Story
   *
   * @returns Resource
   *
   * @throws {@link StoriesApi.ListStoryCommentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ShortcutSoftwareError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listStoryComment(
    request: StoriesApi.ListStoryCommentRequest,
    options?: RequestOptions,
  ): ApiPromise<StoryComment[], StoriesApi.ListStoryCommentError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v3/stories/{story-public-id}/comments"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "story-public-id", value: request.storyPublicId, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => storyCommentSchema)) },
        errorFactory: StoriesApi.ListStoryCommentError,
      },
      options,
    );
  }

  /**
   * listStorySubTasks
   *
   * @remarks
   * List Story Sub tasks returns a list of all Sub-task Stories for a given parent Story.
   *
   * @returns Resource
   *
   * @throws {@link StoriesApi.ListStorySubTasksError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ShortcutSoftwareError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listStorySubTasks(
    request: StoriesApi.ListStorySubTasksRequest,
    options?: RequestOptions,
  ): ApiPromise<StorySlim[], StoriesApi.ListStorySubTasksError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v3/stories/{story-public-id}/sub-tasks"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "story-public-id", value: request.storyPublicId, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => storySlimInternalSchema)) },
        errorFactory: StoriesApi.ListStorySubTasksError,
      },
      options,
    );
  }

  /**
   * queryStories
   *
   * @remarks
   * Search Stories lets you search Stories based on desired parameters.
   *
   * @returns Resource
   *
   * @throws {@link StoriesApi.QueryStoriesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link ShortcutSoftwareError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  queryStories(
    request: StoriesApi.QueryStoriesRequest,
    options?: RequestOptions,
  ): ApiPromise<StorySlim[], StoriesApi.QueryStoriesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v3/stories/search"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: searchStoriesInternalSchema },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => storySlimInternalSchema)) },
        errorFactory: StoriesApi.QueryStoriesError,
      },
      options,
    );
  }

  /**
   * storyHistory
   *
   * @returns Resource
   *
   * @throws {@link StoriesApi.StoryHistoryError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link ShortcutSoftwareError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  storyHistory(
    request: StoriesApi.StoryHistoryRequest,
    options?: RequestOptions,
  ): ApiPromise<History[], StoriesApi.StoryHistoryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v3/stories/{story-public-id}/history"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "story-public-id", value: request.storyPublicId, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => historyInternalSchema)) },
        errorFactory: StoriesApi.StoryHistoryError,
      },
      options,
    );
  }

  /**
   * unlinkCommentThreadFromSlack
   *
   * @remarks
   * Unlinks a Comment from its linked Slack thread (Comment replies and Slack replies will no
   * longer be synced)
   *
   * @returns Resource
   *
   * @throws {@link StoriesApi.UnlinkCommentThreadFromSlackError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ShortcutSoftwareError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  unlinkCommentThreadFromSlack(
    request: StoriesApi.UnlinkCommentThreadFromSlackRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV3StoriesCommentsUnlinkFromSlackResponse, StoriesApi.UnlinkCommentThreadFromSlackError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/api/v3/stories/{story-public-id}/comments/{comment-public-id}/unlink-from-slack",
        ),
        auth: this.#auth.apiToken,
        pathParams: [
          { name: "story-public-id", value: request.storyPublicId, schema: s.int() },
          { name: "comment-public-id", value: request.commentPublicId, schema: s.int() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiV3StoriesCommentsUnlinkFromSlackResponseSchema },
        errorFactory: StoriesApi.UnlinkCommentThreadFromSlackError,
      },
      options,
    );
  }

  /**
   * updateMultipleStories
   *
   * @remarks
   * Update Multiple Stories allows you to make changes to numerous stories at once.
   *
   * @returns Resource
   *
   * @throws {@link StoriesApi.UpdateMultipleStoriesError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link ShortcutSoftwareError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateMultipleStories(
    request: StoriesApi.UpdateMultipleStoriesRequest,
    options?: RequestOptions,
  ): ApiPromise<StorySlim[], StoriesApi.UpdateMultipleStoriesError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/v3/stories/bulk"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: updateStoriesInternalSchema },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => storySlimInternalSchema)) },
        errorFactory: StoriesApi.UpdateMultipleStoriesError,
      },
      options,
    );
  }

  /**
   * updateStory
   *
   * @remarks
   * Update Story can be used to update Story properties.
   *
   * @returns Resource
   *
   * @throws {@link StoriesApi.UpdateStoryError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link ShortcutSoftwareError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateStory(
    request: StoriesApi.UpdateStoryRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV3StoriesResponse, StoriesApi.UpdateStoryError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/v3/stories/{story-public-id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "story-public-id", value: request.storyPublicId, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: updateStoryInternalSchema },
      },
      {
        success: { kind: "json", schema: apiV3StoriesResponseInternalSchema },
        errorFactory: StoriesApi.UpdateStoryError,
      },
      options,
    );
  }

  /**
   * updateStoryComment
   *
   * @remarks
   * Update Comment replaces the text of the existing Comment.
   *
   * @returns Resource
   *
   * @throws {@link StoriesApi.UpdateStoryCommentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ShortcutSoftwareError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateStoryComment(
    request: StoriesApi.UpdateStoryCommentRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV3StoriesCommentsResponse, StoriesApi.UpdateStoryCommentError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/v3/stories/{story-public-id}/comments/{comment-public-id}"),
        auth: this.#auth.apiToken,
        pathParams: [
          { name: "story-public-id", value: request.storyPublicId, schema: s.int() },
          { name: "comment-public-id", value: request.commentPublicId, schema: s.int() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: updateStoryCommentInternalSchema },
      },
      {
        success: { kind: "json", schema: apiV3StoriesCommentsResponseSchema },
        errorFactory: StoriesApi.UpdateStoryCommentError,
      },
      options,
    );
  }

  /**
   * updateTask
   *
   * @remarks
   * Update Task can be used to update Task properties.
   *
   * @returns Resource
   *
   * @throws {@link StoriesApi.UpdateTaskError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link ShortcutSoftwareError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateTask(
    request: StoriesApi.UpdateTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV3StoriesTasksResponse, StoriesApi.UpdateTaskError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/v3/stories/{story-public-id}/tasks/{task-public-id}"),
        auth: this.#auth.apiToken,
        pathParams: [
          { name: "story-public-id", value: request.storyPublicId, schema: s.int() },
          { name: "task-public-id", value: request.taskPublicId, schema: s.int() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: updateTaskInternalSchema },
      },
      {
        success: { kind: "json", schema: apiV3StoriesTasksResponseSchema },
        errorFactory: StoriesApi.UpdateTaskError,
      },
      options,
    );
  }
}

export namespace StoriesApi {
  export type CreateMultipleStoriesRequest = {
    body: CreateStories;
  };

  export class CreateMultipleStoriesError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error422", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateMultipleStoriesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 422, kind: "error422", decode: { kind: "empty" } },
    ];
  }

  export type CreateStoryRequest = {
    /** Request parameters for creating a story. */
    body: ApiV3StoriesRequest;
  };

  export class CreateStoryError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error422", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateStoryError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 422, kind: "error422", decode: { kind: "empty" } },
    ];
  }

  export type CreateStoryCommentRequest = {
    /** The ID of the Story that the Comment is in. */
    storyPublicId: number;
    body: CreateStoryComment;
  };

  export class CreateStoryCommentError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error422", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateStoryCommentError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 422, kind: "error422", decode: { kind: "empty" } },
    ];
  }

  export type CreateStoryFromTemplateRequest = {
    /**
     * Request parameters for creating a story from a story template. These parameters are merged
     * with the values derived from the template.
     */
    body: ApiV3StoriesFromTemplateRequest;
  };

  export class CreateStoryFromTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error422", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateStoryFromTemplateError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 422, kind: "error422", decode: { kind: "empty" } },
    ];
  }

  export type CreateStoryReactionRequest = {
    /** The ID of the Story that the Comment is in. */
    storyPublicId: number;
    /** The ID of the Comment. */
    commentPublicId: number;
    body: CreateOrDeleteStoryReaction;
  };

  export class CreateStoryReactionError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error422", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateStoryReactionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 422, kind: "error422", decode: { kind: "empty" } },
    ];
  }

  export type CreateTaskRequest = {
    /** The ID of the Story that the Task will be in. */
    storyPublicId: number;
    body: CreateTask;
  };

  export class CreateTaskError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error422", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateTaskError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 422, kind: "error422", decode: { kind: "empty" } },
    ];
  }

  export type DeleteMultipleStoriesRequest = {
    contentType: ContentType;
  };

  export class DeleteMultipleStoriesError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error422", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteMultipleStoriesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 422, kind: "error422", decode: { kind: "empty" } },
    ];
  }

  export type DeleteStoryRequest = {
    /** The ID of the Story. */
    storyPublicId: number;
  };

  export class DeleteStoryError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error422", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteStoryError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 422, kind: "error422", decode: { kind: "empty" } },
    ];
  }

  export type DeleteStoryCommentRequest = {
    /** The ID of the Story that the Comment is in. */
    storyPublicId: number;
    /** The ID of the Comment. */
    commentPublicId: number;
  };

  export class DeleteStoryCommentError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error422", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteStoryCommentError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 422, kind: "error422", decode: { kind: "empty" } },
    ];
  }

  export type DeleteStoryReactionRequest = {
    /** The ID of the Story that the Comment is in. */
    storyPublicId: number;
    /** The ID of the Comment. */
    commentPublicId: number;
    contentType: ContentType;
  };

  export class DeleteStoryReactionError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error422", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteStoryReactionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 422, kind: "error422", decode: { kind: "empty" } },
    ];
  }

  export type DeleteTaskRequest = {
    /** The unique ID of the Story this Task is associated with. */
    storyPublicId: number;
    /** The unique ID of the Task. */
    taskPublicId: number;
  };

  export class DeleteTaskError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error422", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteTaskError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 422, kind: "error422", decode: { kind: "empty" } },
    ];
  }

  export type GetStoryRequest = {
    /** The ID of the Story. */
    storyPublicId: number;
  };

  export class GetStoryError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error422", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetStoryError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 422, kind: "error422", decode: { kind: "empty" } },
    ];
  }

  export type GetStoryCommentRequest = {
    /** The ID of the Story that the Comment is in. */
    storyPublicId: number;
    /** The ID of the Comment. */
    commentPublicId: number;
  };

  export class GetStoryCommentError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error422", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetStoryCommentError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 422, kind: "error422", decode: { kind: "empty" } },
    ];
  }

  export type GetTaskRequest = {
    /** The unique ID of the Story this Task is associated with. */
    storyPublicId: number;
    /** The unique ID of the Task. */
    taskPublicId: number;
  };

  export class GetTaskError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error422", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetTaskError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 422, kind: "error422", decode: { kind: "empty" } },
    ];
  }

  export type ListStoryCommentRequest = {
    /** The ID of the Story that the Comment is in. */
    storyPublicId: number;
  };

  export class ListStoryCommentError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error422", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListStoryCommentError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 422, kind: "error422", decode: { kind: "empty" } },
    ];
  }

  export type ListStorySubTasksRequest = {
    /** The ID of the Story. */
    storyPublicId: number;
  };

  export class ListStorySubTasksError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error422", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListStorySubTasksError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 422, kind: "error422", decode: { kind: "empty" } },
    ];
  }

  export type QueryStoriesRequest = {
    body: SearchStories;
  };

  export class QueryStoriesError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error422", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<QueryStoriesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 422, kind: "error422", decode: { kind: "empty" } },
    ];
  }

  export type StoryHistoryRequest = {
    /** The ID of the Story. */
    storyPublicId: number;
  };

  export class StoryHistoryError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error422", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<StoryHistoryError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 422, kind: "error422", decode: { kind: "empty" } },
    ];
  }

  export type UnlinkCommentThreadFromSlackRequest = {
    /** The ID of the Story to unlink. */
    storyPublicId: number;
    /** The ID of the Comment to unlink. */
    commentPublicId: number;
  };

  export class UnlinkCommentThreadFromSlackError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error422", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UnlinkCommentThreadFromSlackError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 422, kind: "error422", decode: { kind: "empty" } },
    ];
  }

  export type UpdateMultipleStoriesRequest = {
    body: UpdateStories;
  };

  export class UpdateMultipleStoriesError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error422", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateMultipleStoriesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 422, kind: "error422", decode: { kind: "empty" } },
    ];
  }

  export type UpdateStoryRequest = {
    /** The unique identifier of this story. */
    storyPublicId: number;
    body: UpdateStory;
  };

  export class UpdateStoryError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error422", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateStoryError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 422, kind: "error422", decode: { kind: "empty" } },
    ];
  }

  export type UpdateStoryCommentRequest = {
    /** The ID of the Story that the Comment is in. */
    storyPublicId: number;
    /** The ID of the Comment */
    commentPublicId: number;
    body: UpdateStoryComment;
  };

  export class UpdateStoryCommentError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error422", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateStoryCommentError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 422, kind: "error422", decode: { kind: "empty" } },
    ];
  }

  export type UpdateTaskRequest = {
    /** The unique identifier of the parent Story. */
    storyPublicId: number;
    /** The unique identifier of the Task you wish to update. */
    taskPublicId: number;
    body: UpdateTask;
  };

  export class UpdateTaskError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error422", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateTaskError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 422, kind: "error422", decode: { kind: "empty" } },
    ];
  }
}
