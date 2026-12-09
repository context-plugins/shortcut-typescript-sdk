<!-- Generated file — do not edit; regenerated with the SDK. -->

# MilestonesApi — operations

Accessor: `client.milestonesApi` · Source: `src/resources/milestones-api.ts` · 6 operations · Request and error types: namespace `MilestonesApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `shortcut-software`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createMilestone

- **Signature**: `createMilestone(request: MilestonesApi.CreateMilestoneRequest, options?: RequestOptions): ApiPromise<ApiV3MilestonesResponse, MilestonesApi.CreateMilestoneError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `POST /api/v3/milestones`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV3MilestonesResponse`
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `MilestonesApi.CreateMilestoneError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"unusableEntitlementError"` [403] `UnusableEntitlementError` · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MilestonesApi.CreateMilestoneRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreateMilestone` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateMilestone` | `createMilestoneSchema` | `src/models/create-milestone.ts` |
| `ApiV3MilestonesResponse` | `apiV3MilestonesResponseSchema` | `src/models/api-v3-milestones-response.ts` |
| `UnusableEntitlementError` | `unusableEntitlementErrorSchema` | `src/models/unusable-entitlement-error.ts` |

### deleteMilestone

- **Signature**: `deleteMilestone(request: MilestonesApi.DeleteMilestoneRequest, options?: RequestOptions): ApiPromise<undefined, MilestonesApi.DeleteMilestoneError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `DELETE /api/v3/milestones/{milestone-public-id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `MilestonesApi.DeleteMilestoneError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MilestonesApi.DeleteMilestoneRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `milestonePublicId` | `path` | `milestone-public-id` | `number` | yes |

### getMilestone

- **Signature**: `getMilestone(request: MilestonesApi.GetMilestoneRequest, options?: RequestOptions): ApiPromise<ApiV3MilestonesResponse, MilestonesApi.GetMilestoneError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `GET /api/v3/milestones/{milestone-public-id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV3MilestonesResponse`
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `MilestonesApi.GetMilestoneError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MilestonesApi.GetMilestoneRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `milestonePublicId` | `path` | `milestone-public-id` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV3MilestonesResponse` | `apiV3MilestonesResponseSchema` | `src/models/api-v3-milestones-response.ts` |

### listMilestoneEpics

- **Signature**: `listMilestoneEpics(request: MilestonesApi.ListMilestoneEpicsRequest, options?: RequestOptions): ApiPromise<EpicSlim[], MilestonesApi.ListMilestoneEpicsError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `GET /api/v3/milestones/{milestone-public-id}/epics`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `EpicSlim[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `MilestonesApi.ListMilestoneEpicsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MilestonesApi.ListMilestoneEpicsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `milestonePublicId` | `path` | `milestone-public-id` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `EpicSlim` | `epicSlimSchema` | `src/models/epic-slim.ts` |

### listMilestones

- **Signature**: `listMilestones(options?: RequestOptions): ApiPromise<Milestone[], MilestonesApi.ListMilestonesError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `GET /api/v3/milestones`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Milestone[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `MilestonesApi.ListMilestonesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `Milestone` | `milestoneSchema` | `src/models/milestone.ts` |

### updateMilestone

- **Signature**: `updateMilestone(request: MilestonesApi.UpdateMilestoneRequest, options?: RequestOptions): ApiPromise<ApiV3MilestonesResponse, MilestonesApi.UpdateMilestoneError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `PUT /api/v3/milestones/{milestone-public-id}`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV3MilestonesResponse`
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `MilestonesApi.UpdateMilestoneError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MilestonesApi.UpdateMilestoneRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `milestonePublicId` | `path` | `milestone-public-id` | `number` | yes |
| `body` | `body` | — | `UpdateMilestone` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateMilestone` | `updateMilestoneSchema` | `src/models/update-milestone.ts` |
| `ApiV3MilestonesResponse` | `apiV3MilestonesResponseSchema` | `src/models/api-v3-milestones-response.ts` |

