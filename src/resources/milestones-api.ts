import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  apiV3MilestonesResponseInternalSchema,
  type ApiV3MilestonesResponse,
} from "../models/api-v3-milestones-response.js";
import { createMilestoneInternalSchema, type CreateMilestone } from "../models/create-milestone.js";
import { epicSlimInternalSchema, type EpicSlim } from "../models/epic-slim.js";
import { milestoneInternalSchema, type Milestone } from "../models/milestone.js";
import {
  unusableEntitlementErrorInternalSchema,
  type UnusableEntitlementError,
} from "../models/unusable-entitlement-error.js";
import { updateMilestoneInternalSchema, type UpdateMilestone } from "../models/update-milestone.js";
import type { Servers } from "../servers.js";

export class MilestonesApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * createMilestone
   *
   * @remarks
   * (Deprecated: Use 'Create Objective') Create Milestone allows you to create a new Milestone in
   * Shortcut.
   *
   * @returns Resource
   *
   * @throws {@link MilestonesApi.CreateMilestoneError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ShortcutSoftwareError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   *
   * @deprecated
   */
  createMilestone(
    request: MilestonesApi.CreateMilestoneRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV3MilestonesResponse, MilestonesApi.CreateMilestoneError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v3/milestones"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: createMilestoneInternalSchema },
      },
      {
        success: { kind: "json", schema: apiV3MilestonesResponseInternalSchema },
        errorFactory: MilestonesApi.CreateMilestoneError,
      },
      options,
    );
  }

  /**
   * deleteMilestone
   *
   * @remarks
   * (Deprecated: Use 'Delete Objective') Delete Milestone can be used to delete any Milestone.
   *
   * @returns No Content
   *
   * @throws {@link MilestonesApi.DeleteMilestoneError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ShortcutSoftwareError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   *
   * @deprecated
   */
  deleteMilestone(
    request: MilestonesApi.DeleteMilestoneRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, MilestonesApi.DeleteMilestoneError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/v3/milestones/{milestone-public-id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "milestone-public-id", value: request.milestonePublicId, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: MilestonesApi.DeleteMilestoneError,
      },
      options,
    );
  }

  /**
   * getMilestone
   *
   * @remarks
   * (Deprecated: Use 'Get Objective') Get Milestone returns information about a chosen Milestone.
   *
   * @returns Resource
   *
   * @throws {@link MilestonesApi.GetMilestoneError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ShortcutSoftwareError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   *
   * @deprecated
   */
  getMilestone(
    request: MilestonesApi.GetMilestoneRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV3MilestonesResponse, MilestonesApi.GetMilestoneError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v3/milestones/{milestone-public-id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "milestone-public-id", value: request.milestonePublicId, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiV3MilestonesResponseInternalSchema },
        errorFactory: MilestonesApi.GetMilestoneError,
      },
      options,
    );
  }

  /**
   * listMilestoneEpics
   *
   * @remarks
   * (Deprecated: Use 'List Objective Epics') List all of the Epics within the Milestone.
   *
   * @returns Resource
   *
   * @throws {@link MilestonesApi.ListMilestoneEpicsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link ShortcutSoftwareError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   *
   * @deprecated
   */
  listMilestoneEpics(
    request: MilestonesApi.ListMilestoneEpicsRequest,
    options?: RequestOptions,
  ): ApiPromise<EpicSlim[], MilestonesApi.ListMilestoneEpicsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v3/milestones/{milestone-public-id}/epics"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "milestone-public-id", value: request.milestonePublicId, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => epicSlimInternalSchema)) },
        errorFactory: MilestonesApi.ListMilestoneEpicsError,
      },
      options,
    );
  }

  /**
   * listMilestones
   *
   * @remarks
   * (Deprecated: Use 'List Objectives') List Milestones returns a list of all Milestones and their
   * attributes.
   *
   * @returns Resource
   *
   * @throws {@link MilestonesApi.ListMilestonesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ShortcutSoftwareError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   *
   * @deprecated
   */
  listMilestones(options?: RequestOptions): ApiPromise<Milestone[], MilestonesApi.ListMilestonesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v3/milestones"),
        auth: this.#auth.apiToken,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => milestoneInternalSchema)) },
        errorFactory: MilestonesApi.ListMilestonesError,
      },
      options,
    );
  }

  /**
   * updateMilestone
   *
   * @remarks
   * (Deprecated: Use 'Update Objective') Update Milestone can be used to update Milestone
   * properties.
   *
   * @returns Resource
   *
   * @throws {@link MilestonesApi.UpdateMilestoneError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ShortcutSoftwareError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   *
   * @deprecated
   */
  updateMilestone(
    request: MilestonesApi.UpdateMilestoneRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV3MilestonesResponse, MilestonesApi.UpdateMilestoneError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/v3/milestones/{milestone-public-id}"),
        auth: this.#auth.apiToken,
        pathParams: [{ name: "milestone-public-id", value: request.milestonePublicId, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: updateMilestoneInternalSchema },
      },
      {
        success: { kind: "json", schema: apiV3MilestonesResponseInternalSchema },
        errorFactory: MilestonesApi.UpdateMilestoneError,
      },
      options,
    );
  }
}

export namespace MilestonesApi {
  export type CreateMilestoneRequest = {
    body: CreateMilestone;
  };

  export class CreateMilestoneError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"unusableEntitlementError", UnusableEntitlementError>
      | Declared<"error404", undefined>
      | Declared<"error422", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateMilestoneError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      {
        on: 403,
        kind: "unusableEntitlementError",
        decode: { kind: "json", schema: unusableEntitlementErrorInternalSchema },
      },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 422, kind: "error422", decode: { kind: "empty" } },
    ];
  }

  export type DeleteMilestoneRequest = {
    /** The ID of the Milestone. */
    milestonePublicId: number;
  };

  export class DeleteMilestoneError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error422", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteMilestoneError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 422, kind: "error422", decode: { kind: "empty" } },
    ];
  }

  export type GetMilestoneRequest = {
    /** The ID of the Milestone. */
    milestonePublicId: number;
  };

  export class GetMilestoneError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error422", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetMilestoneError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 422, kind: "error422", decode: { kind: "empty" } },
    ];
  }

  export type ListMilestoneEpicsRequest = {
    /** The ID of the Milestone. */
    milestonePublicId: number;
  };

  export class ListMilestoneEpicsError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error422", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListMilestoneEpicsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 422, kind: "error422", decode: { kind: "empty" } },
    ];
  }

  export class ListMilestonesError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error422", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListMilestonesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 422, kind: "error422", decode: { kind: "empty" } },
    ];
  }

  export type UpdateMilestoneRequest = {
    /** The ID of the Milestone. */
    milestonePublicId: number;
    body: UpdateMilestone;
  };

  export class UpdateMilestoneError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error422", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateMilestoneError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 422, kind: "error422", decode: { kind: "empty" } },
    ];
  }
}
