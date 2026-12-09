import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  apiV3IterationsResponseInternalSchema,
  type ApiV3IterationsResponse,
} from "../models/api-v3-iterations-response.js";
import { createIterationInternalSchema, type CreateIteration } from "../models/create-iteration.js";
import { iterationSlimInternalSchema, type IterationSlim } from "../models/iteration-slim.js";
import { storySlimInternalSchema, type StorySlim } from "../models/story-slim.js";
import { updateIterationInternalSchema, type UpdateIteration } from "../models/update-iteration.js";
import type { Servers } from "../servers.js";

export class IterationsApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * createIteration
   *
   * @returns Resource
   *
   * @throws {@link IterationsApi.CreateIterationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ShortcutSoftwareError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createIteration(
    request: IterationsApi.CreateIterationRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV3IterationsResponse, IterationsApi.CreateIterationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v3/iterations"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: createIterationInternalSchema },
      },
      {
        success: { kind: "json", schema: apiV3IterationsResponseInternalSchema },
        errorFactory: IterationsApi.CreateIterationError,
      },
      options,
    );
  }

  /**
   * deleteIteration
   *
   * @returns No Content
   *
   * @throws {@link IterationsApi.DeleteIterationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ShortcutSoftwareError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteIteration(
    request: IterationsApi.DeleteIterationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, IterationsApi.DeleteIterationError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/v3/iterations/{iteration-public-id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "iteration-public-id", value: request.iterationPublicId, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: IterationsApi.DeleteIterationError,
      },
      options,
    );
  }

  /**
   * disableIterations
   *
   * @remarks
   * Disables Iterations for the current workspace
   *
   * @returns No Content
   *
   * @throws {@link IterationsApi.DisableIterationsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link ShortcutSoftwareError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  disableIterations(options?: RequestOptions): ApiPromise<undefined, IterationsApi.DisableIterationsError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/v3/iterations/disable"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: IterationsApi.DisableIterationsError,
      },
      options,
    );
  }

  /**
   * enableIterations
   *
   * @remarks
   * Enables Iterations for the current workspace
   *
   * @returns No Content
   *
   * @throws {@link IterationsApi.EnableIterationsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ShortcutSoftwareError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  enableIterations(options?: RequestOptions): ApiPromise<undefined, IterationsApi.EnableIterationsError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/v3/iterations/enable"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: IterationsApi.EnableIterationsError,
      },
      options,
    );
  }

  /**
   * getIteration
   *
   * @returns Resource
   *
   * @throws {@link IterationsApi.GetIterationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ShortcutSoftwareError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getIteration(
    request: IterationsApi.GetIterationRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV3IterationsResponse, IterationsApi.GetIterationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v3/iterations/{iteration-public-id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "iteration-public-id", value: request.iterationPublicId, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiV3IterationsResponseInternalSchema },
        errorFactory: IterationsApi.GetIterationError,
      },
      options,
    );
  }

  /**
   * listIterationStories
   *
   * @remarks
   * Get a list of all Stories in an Iteration.
   *
   * @returns Resource
   *
   * @throws {@link IterationsApi.ListIterationStoriesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ShortcutSoftwareError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listIterationStories(
    request: IterationsApi.ListIterationStoriesRequest,
    options?: RequestOptions,
  ): ApiPromise<StorySlim[], IterationsApi.ListIterationStoriesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v3/iterations/{iteration-public-id}/stories"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "iteration-public-id", value: request.iterationPublicId, schema: s.int() }],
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
        errorFactory: IterationsApi.ListIterationStoriesError,
      },
      options,
    );
  }

  /**
   * listIterations
   *
   * @returns Resource
   *
   * @throws {@link IterationsApi.ListIterationsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ShortcutSoftwareError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listIterations(options?: RequestOptions): ApiPromise<IterationSlim[], IterationsApi.ListIterationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v3/iterations"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => iterationSlimInternalSchema)) },
        errorFactory: IterationsApi.ListIterationsError,
      },
      options,
    );
  }

  /**
   * updateIteration
   *
   * @returns Resource
   *
   * @throws {@link IterationsApi.UpdateIterationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ShortcutSoftwareError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateIteration(
    request: IterationsApi.UpdateIterationRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV3IterationsResponse, IterationsApi.UpdateIterationError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/v3/iterations/{iteration-public-id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "iteration-public-id", value: request.iterationPublicId, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: updateIterationInternalSchema },
      },
      {
        success: { kind: "json", schema: apiV3IterationsResponseInternalSchema },
        errorFactory: IterationsApi.UpdateIterationError,
      },
      options,
    );
  }
}

export namespace IterationsApi {
  export type CreateIterationRequest = {
    body: CreateIteration;
  };

  export class CreateIterationError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error422", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateIterationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 422, kind: "error422", decode: { kind: "empty" } },
    ];
  }

  export type DeleteIterationRequest = {
    /** The unique ID of the Iteration. */
    iterationPublicId: number;
  };

  export class DeleteIterationError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error422", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteIterationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 422, kind: "error422", decode: { kind: "empty" } },
    ];
  }

  export class DisableIterationsError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error422", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisableIterationsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 422, kind: "error422", decode: { kind: "empty" } },
    ];
  }

  export class EnableIterationsError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error422", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<EnableIterationsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 422, kind: "error422", decode: { kind: "empty" } },
    ];
  }

  export type GetIterationRequest = {
    /** The unique ID of the Iteration. */
    iterationPublicId: number;
  };

  export class GetIterationError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error422", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetIterationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 422, kind: "error422", decode: { kind: "empty" } },
    ];
  }

  export type ListIterationStoriesRequest = {
    /** The unique ID of the Iteration. */
    iterationPublicId: number;
    /** A true/false boolean indicating whether to return Stories with their descriptions. */
    includesDescription?: boolean;
  };

  export class ListIterationStoriesError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error422", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListIterationStoriesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 422, kind: "error422", decode: { kind: "empty" } },
    ];
  }

  export class ListIterationsError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error422", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListIterationsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 422, kind: "error422", decode: { kind: "empty" } },
    ];
  }

  export type UpdateIterationRequest = {
    /** The unique ID of the Iteration. */
    iterationPublicId: number;
    body: UpdateIteration;
  };

  export class UpdateIterationError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error422", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateIterationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 422, kind: "error422", decode: { kind: "empty" } },
    ];
  }
}
