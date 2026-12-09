import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  apiV3EpicsCommentsResponseSchema,
  type ApiV3EpicsCommentsResponse,
} from "../models/api-v3-epics-comments-response.js";
import {
  apiV3EpicsHealthResponseSchema,
  type ApiV3EpicsHealthResponse,
} from "../models/api-v3-epics-health-response.js";
import {
  apiV3EpicsPaginatedResponseInternalSchema,
  type ApiV3EpicsPaginatedResponse,
} from "../models/api-v3-epics-paginated-response.js";
import {
  apiV3EpicsResponseInternalSchema,
  type ApiV3EpicsResponse,
} from "../models/api-v3-epics-response.js";
import {
  createCommentCommentInternalSchema,
  type CreateCommentComment,
} from "../models/create-comment-comment.js";
import { createEpicCommentInternalSchema, type CreateEpicComment } from "../models/create-epic-comment.js";
import { createEpicHealthSchema, type CreateEpicHealth } from "../models/create-epic-health.js";
import { createEpicInternalSchema, type CreateEpic } from "../models/create-epic.js";
import { docSlimSchema, type DocSlim } from "../models/doc-slim.js";
import { epicSlimInternalSchema, type EpicSlim } from "../models/epic-slim.js";
import { healthSchema, type Health } from "../models/health.js";
import { storySlimInternalSchema, type StorySlim } from "../models/story-slim.js";
import { threadedCommentSchema, type ThreadedComment } from "../models/threaded-comment.js";
import { updateCommentSchema, type UpdateComment } from "../models/update-comment.js";
import { updateEpicInternalSchema, type UpdateEpic } from "../models/update-epic.js";
import type { Servers } from "../servers.js";

export class EpicsApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * createEpic
   *
   * @remarks
   * Create Epic allows you to create a new Epic in Shortcut.
   *
   * @returns Resource
   *
   * @throws {@link EpicsApi.CreateEpicError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ShortcutSoftwareError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createEpic(
    request: EpicsApi.CreateEpicRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV3EpicsResponse, EpicsApi.CreateEpicError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v3/epics"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: createEpicInternalSchema },
      },
      {
        success: { kind: "json", schema: apiV3EpicsResponseInternalSchema },
        errorFactory: EpicsApi.CreateEpicError,
      },
      options,
    );
  }

  /**
   * createEpicComment
   *
   * @remarks
   * This endpoint allows you to create a threaded Comment on an Epic.
   *
   * @returns Resource
   *
   * @throws {@link EpicsApi.CreateEpicCommentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ShortcutSoftwareError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createEpicComment(
    request: EpicsApi.CreateEpicCommentRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV3EpicsCommentsResponse, EpicsApi.CreateEpicCommentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v3/epics/{epic-public-id}/comments"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "epic-public-id", value: request.epicPublicId, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: createEpicCommentInternalSchema },
      },
      {
        success: { kind: "json", schema: apiV3EpicsCommentsResponseSchema },
        errorFactory: EpicsApi.CreateEpicCommentError,
      },
      options,
    );
  }

  /**
   * createEpicCommentComment
   *
   * @remarks
   * This endpoint allows you to create a nested Comment reply to an existing Epic Comment.
   *
   * @returns Resource
   *
   * @throws {@link EpicsApi.CreateEpicCommentCommentError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ShortcutSoftwareError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createEpicCommentComment(
    request: EpicsApi.CreateEpicCommentCommentRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV3EpicsCommentsResponse, EpicsApi.CreateEpicCommentCommentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v3/epics/{epic-public-id}/comments/{comment-public-id}"),
        auth: this.#auth.apiToken,
        pathParams: [
          { name: "epic-public-id", value: request.epicPublicId, schema: s.int() },
          { name: "comment-public-id", value: request.commentPublicId, schema: s.int() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: createCommentCommentInternalSchema },
      },
      {
        success: { kind: "json", schema: apiV3EpicsCommentsResponseSchema },
        errorFactory: EpicsApi.CreateEpicCommentCommentError,
      },
      options,
    );
  }

  /**
   * createEpicHealth
   *
   * @remarks
   * Create a new health status for the specified Epic.
   *
   * @returns Resource
   *
   * @throws {@link EpicsApi.CreateEpicHealthError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ShortcutSoftwareError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createEpicHealth(
    request: EpicsApi.CreateEpicHealthRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV3EpicsHealthResponse, EpicsApi.CreateEpicHealthError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v3/epics/{epic-public-id}/health"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "epic-public-id", value: request.epicPublicId, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: createEpicHealthSchema },
      },
      {
        success: { kind: "json", schema: apiV3EpicsHealthResponseSchema },
        errorFactory: EpicsApi.CreateEpicHealthError,
      },
      options,
    );
  }

  /**
   * deleteEpic
   *
   * @remarks
   * Delete Epic can be used to delete the Epic. The only required parameter is Epic ID.
   *
   * @returns No Content
   *
   * @throws {@link EpicsApi.DeleteEpicError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ShortcutSoftwareError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteEpic(
    request: EpicsApi.DeleteEpicRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, EpicsApi.DeleteEpicError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/v3/epics/{epic-public-id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "epic-public-id", value: request.epicPublicId, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: EpicsApi.DeleteEpicError,
      },
      options,
    );
  }

  /**
   * deleteEpicComment
   *
   * @remarks
   * This endpoint allows you to delete a Comment from an Epic.
   *
   * @returns No Content
   *
   * @throws {@link EpicsApi.DeleteEpicCommentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ShortcutSoftwareError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteEpicComment(
    request: EpicsApi.DeleteEpicCommentRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, EpicsApi.DeleteEpicCommentError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/v3/epics/{epic-public-id}/comments/{comment-public-id}"),
        auth: this.#auth.apiToken,
        pathParams: [
          { name: "epic-public-id", value: request.epicPublicId, schema: s.int() },
          { name: "comment-public-id", value: request.commentPublicId, schema: s.int() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: EpicsApi.DeleteEpicCommentError,
      },
      options,
    );
  }

  /**
   * getEpic
   *
   * @remarks
   * Get Epic returns information about the selected Epic.
   *
   * @returns Resource
   *
   * @throws {@link EpicsApi.GetEpicError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ShortcutSoftwareError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getEpic(
    request: EpicsApi.GetEpicRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV3EpicsResponse, EpicsApi.GetEpicError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v3/epics/{epic-public-id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "epic-public-id", value: request.epicPublicId, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiV3EpicsResponseInternalSchema },
        errorFactory: EpicsApi.GetEpicError,
      },
      options,
    );
  }

  /**
   * getEpicComment
   *
   * @remarks
   * This endpoint returns information about the selected Epic Comment.
   *
   * @returns Resource
   *
   * @throws {@link EpicsApi.GetEpicCommentError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link ShortcutSoftwareError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getEpicComment(
    request: EpicsApi.GetEpicCommentRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV3EpicsCommentsResponse, EpicsApi.GetEpicCommentError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v3/epics/{epic-public-id}/comments/{comment-public-id}"),
        auth: this.#auth.apiToken,
        pathParams: [
          { name: "epic-public-id", value: request.epicPublicId, schema: s.int() },
          { name: "comment-public-id", value: request.commentPublicId, schema: s.int() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiV3EpicsCommentsResponseSchema },
        errorFactory: EpicsApi.GetEpicCommentError,
      },
      options,
    );
  }

  /**
   * getEpicHealth
   *
   * @remarks
   * Get the current health for the specified Epic.
   *
   * @returns Resource
   *
   * @throws {@link EpicsApi.GetEpicHealthError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link ShortcutSoftwareError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getEpicHealth(
    request: EpicsApi.GetEpicHealthRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV3EpicsHealthResponse, EpicsApi.GetEpicHealthError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v3/epics/{epic-public-id}/health"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "epic-public-id", value: request.epicPublicId, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiV3EpicsHealthResponseSchema },
        errorFactory: EpicsApi.GetEpicHealthError,
      },
      options,
    );
  }

  /**
   * listEpicComments
   *
   * @remarks
   * Get a list of all Comments on an Epic.
   *
   * @returns Resource
   *
   * @throws {@link EpicsApi.ListEpicCommentsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ShortcutSoftwareError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listEpicComments(
    request: EpicsApi.ListEpicCommentsRequest,
    options?: RequestOptions,
  ): ApiPromise<ThreadedComment[], EpicsApi.ListEpicCommentsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v3/epics/{epic-public-id}/comments"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "epic-public-id", value: request.epicPublicId, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => threadedCommentSchema)) },
        errorFactory: EpicsApi.ListEpicCommentsError,
      },
      options,
    );
  }

  /**
   * listEpicDocuments
   *
   * @remarks
   * Get a list of all Documents related to this Epic.
   *
   * @returns Resource
   *
   * @throws {@link EpicsApi.ListEpicDocumentsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ShortcutSoftwareError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listEpicDocuments(
    request: EpicsApi.ListEpicDocumentsRequest,
    options?: RequestOptions,
  ): ApiPromise<DocSlim[], EpicsApi.ListEpicDocumentsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v3/epics/{epic-public-id}/documents"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "epic-public-id", value: request.epicPublicId, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => docSlimSchema)) },
        errorFactory: EpicsApi.ListEpicDocumentsError,
      },
      options,
    );
  }

  /**
   * listEpicHealths
   *
   * @remarks
   * List the history of health statuses for the specified Epic, most recent first.
   *
   * @returns Resource
   *
   * @throws {@link EpicsApi.ListEpicHealthsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ShortcutSoftwareError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listEpicHealths(
    request: EpicsApi.ListEpicHealthsRequest,
    options?: RequestOptions,
  ): ApiPromise<Health[], EpicsApi.ListEpicHealthsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v3/epics/{epic-public-id}/health-history"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "epic-public-id", value: request.epicPublicId, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => healthSchema)) },
        errorFactory: EpicsApi.ListEpicHealthsError,
      },
      options,
    );
  }

  /**
   * listEpicStories
   *
   * @remarks
   * Get a list of all Stories in an Epic.
   *
   * @returns Resource
   *
   * @throws {@link EpicsApi.ListEpicStoriesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ShortcutSoftwareError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listEpicStories(
    request: EpicsApi.ListEpicStoriesRequest,
    options?: RequestOptions,
  ): ApiPromise<StorySlim[], EpicsApi.ListEpicStoriesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v3/epics/{epic-public-id}/stories"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "epic-public-id", value: request.epicPublicId, schema: s.int() }],
        query: [
          {
            name: "includes_description",
            value: request.includesDescription,
            schema: s.optional(s.boolean()),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => storySlimInternalSchema)) },
        errorFactory: EpicsApi.ListEpicStoriesError,
      },
      options,
    );
  }

  /**
   * listEpics
   *
   * @remarks
   * List Epics returns a list of all Epics and their attributes.
   *
   * @returns Resource
   *
   * @throws {@link EpicsApi.ListEpicsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ShortcutSoftwareError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listEpics(
    request: EpicsApi.ListEpicsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<EpicSlim[], EpicsApi.ListEpicsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v3/epics"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [
          {
            name: "includes_description",
            value: request.includesDescription,
            schema: s.optional(s.boolean()),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => epicSlimInternalSchema)) },
        errorFactory: EpicsApi.ListEpicsError,
      },
      options,
    );
  }

  /**
   * listEpicsPaginated
   *
   * @remarks
   * List Epics with pagination returns a paginated list of Epics and their attributes.
   *
   * @returns Resource
   *
   * @throws {@link EpicsApi.ListEpicsPaginatedError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ShortcutSoftwareError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listEpicsPaginated(
    request: EpicsApi.ListEpicsPaginatedRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ApiV3EpicsPaginatedResponse, EpicsApi.ListEpicsPaginatedError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v3/epics/paginated"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [
          {
            name: "includes_description",
            value: request.includesDescription,
            schema: s.optional(s.boolean()),
          },
          { name: "page", value: request.page, schema: s.optional(s.int()) },
          { name: "page_size", value: request.pageSize, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiV3EpicsPaginatedResponseInternalSchema },
        errorFactory: EpicsApi.ListEpicsPaginatedError,
      },
      options,
    );
  }

  /**
   * updateEpic
   *
   * @remarks
   * Update Epic can be used to update numerous fields in the Epic. The only required parameter is
   * Epic ID, which can be found in the Shortcut UI.
   *
   * @returns Resource
   *
   * @throws {@link EpicsApi.UpdateEpicError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ShortcutSoftwareError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateEpic(
    request: EpicsApi.UpdateEpicRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV3EpicsResponse, EpicsApi.UpdateEpicError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/v3/epics/{epic-public-id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "epic-public-id", value: request.epicPublicId, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: updateEpicInternalSchema },
      },
      {
        success: { kind: "json", schema: apiV3EpicsResponseInternalSchema },
        errorFactory: EpicsApi.UpdateEpicError,
      },
      options,
    );
  }

  /**
   * updateEpicComment
   *
   * @remarks
   * This endpoint allows you to update a threaded Comment on an Epic.
   *
   * @returns Resource
   *
   * @throws {@link EpicsApi.UpdateEpicCommentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ShortcutSoftwareError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateEpicComment(
    request: EpicsApi.UpdateEpicCommentRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV3EpicsCommentsResponse, EpicsApi.UpdateEpicCommentError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/v3/epics/{epic-public-id}/comments/{comment-public-id}"),
        auth: this.#auth.apiToken,
        pathParams: [
          { name: "epic-public-id", value: request.epicPublicId, schema: s.int() },
          { name: "comment-public-id", value: request.commentPublicId, schema: s.int() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: updateCommentSchema },
      },
      {
        success: { kind: "json", schema: apiV3EpicsCommentsResponseSchema },
        errorFactory: EpicsApi.UpdateEpicCommentError,
      },
      options,
    );
  }
}

export namespace EpicsApi {
  export type CreateEpicRequest = {
    body: CreateEpic;
  };

  export class CreateEpicError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error422", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateEpicError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 422, kind: "error422", decode: { kind: "empty" } },
    ];
  }

  export type CreateEpicCommentRequest = {
    /** The ID of the associated Epic. */
    epicPublicId: number;
    body: CreateEpicComment;
  };

  export class CreateEpicCommentError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error422", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateEpicCommentError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 422, kind: "error422", decode: { kind: "empty" } },
    ];
  }

  export type CreateEpicCommentCommentRequest = {
    /** The ID of the associated Epic. */
    epicPublicId: number;
    /** The ID of the parent Epic Comment. */
    commentPublicId: number;
    body: CreateCommentComment;
  };

  export class CreateEpicCommentCommentError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error422", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateEpicCommentCommentError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 422, kind: "error422", decode: { kind: "empty" } },
    ];
  }

  export type CreateEpicHealthRequest = {
    /** The unique ID of the Epic. */
    epicPublicId: number;
    body: CreateEpicHealth;
  };

  export class CreateEpicHealthError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error422", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateEpicHealthError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 422, kind: "error422", decode: { kind: "empty" } },
    ];
  }

  export type DeleteEpicRequest = {
    /** The unique ID of the Epic. */
    epicPublicId: number;
  };

  export class DeleteEpicError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error422", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteEpicError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 422, kind: "error422", decode: { kind: "empty" } },
    ];
  }

  export type DeleteEpicCommentRequest = {
    /** The ID of the associated Epic. */
    epicPublicId: number;
    /** The ID of the Comment. */
    commentPublicId: number;
  };

  export class DeleteEpicCommentError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error422", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteEpicCommentError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 422, kind: "error422", decode: { kind: "empty" } },
    ];
  }

  export type GetEpicRequest = {
    /** The unique ID of the Epic. */
    epicPublicId: number;
  };

  export class GetEpicError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error422", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetEpicError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 422, kind: "error422", decode: { kind: "empty" } },
    ];
  }

  export type GetEpicCommentRequest = {
    /** The ID of the associated Epic. */
    epicPublicId: number;
    /** The ID of the Comment. */
    commentPublicId: number;
  };

  export class GetEpicCommentError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error422", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetEpicCommentError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 422, kind: "error422", decode: { kind: "empty" } },
    ];
  }

  export type GetEpicHealthRequest = {
    /** The unique ID of the Epic. */
    epicPublicId: number;
  };

  export class GetEpicHealthError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error422", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetEpicHealthError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 422, kind: "error422", decode: { kind: "empty" } },
    ];
  }

  export type ListEpicCommentsRequest = {
    /** The unique ID of the Epic. */
    epicPublicId: number;
  };

  export class ListEpicCommentsError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error422", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListEpicCommentsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 422, kind: "error422", decode: { kind: "empty" } },
    ];
  }

  export type ListEpicDocumentsRequest = {
    /** The unique ID of the Epic. */
    epicPublicId: number;
  };

  export class ListEpicDocumentsError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error422", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListEpicDocumentsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 422, kind: "error422", decode: { kind: "empty" } },
    ];
  }

  export type ListEpicHealthsRequest = {
    /** The unique ID of the Epic. */
    epicPublicId: number;
  };

  export class ListEpicHealthsError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error422", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListEpicHealthsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 422, kind: "error422", decode: { kind: "empty" } },
    ];
  }

  export type ListEpicStoriesRequest = {
    /** The unique ID of the Epic. */
    epicPublicId: number;
    /** A true/false boolean indicating whether to return Stories with their descriptions. */
    includesDescription?: boolean;
  };

  export class ListEpicStoriesError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error422", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListEpicStoriesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 422, kind: "error422", decode: { kind: "empty" } },
    ];
  }

  export type ListEpicsRequest = {
    /** A true/false boolean indicating whether to return Epics with their descriptions. */
    includesDescription?: boolean;
  };

  export class ListEpicsError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error422", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListEpicsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 422, kind: "error422", decode: { kind: "empty" } },
    ];
  }

  export type ListEpicsPaginatedRequest = {
    /** A true/false boolean indicating whether to return Epics with their descriptions. */
    includesDescription?: boolean;
    /** The page number to return, starting with 1. Defaults to 1. */
    page?: number;
    /** The number of Epics to return per page. Minimum 1, maximum 250, default 10. */
    pageSize?: number;
  };

  export class ListEpicsPaginatedError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error422", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListEpicsPaginatedError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 422, kind: "error422", decode: { kind: "empty" } },
    ];
  }

  export type UpdateEpicRequest = {
    /** The unique ID of the Epic. */
    epicPublicId: number;
    body: UpdateEpic;
  };

  export class UpdateEpicError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error422", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateEpicError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 422, kind: "error422", decode: { kind: "empty" } },
    ];
  }

  export type UpdateEpicCommentRequest = {
    /** The ID of the associated Epic. */
    epicPublicId: number;
    /** The ID of the Comment. */
    commentPublicId: number;
    body: UpdateComment;
  };

  export class UpdateEpicCommentError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error422", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateEpicCommentError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 422, kind: "error422", decode: { kind: "empty" } },
    ];
  }
}
