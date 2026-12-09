<!-- Generated file — do not edit; regenerated with the SDK. -->

# IterationsApi — operations

Accessor: `client.iterationsApi` · Source: `src/resources/iterations-api.ts` · 8 operations · Request and error types: namespace `IterationsApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `shortcut-software`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createIteration

- **Signature**: `createIteration(request: IterationsApi.CreateIterationRequest, options?: RequestOptions): ApiPromise<ApiV3IterationsResponse, IterationsApi.CreateIterationError>`
- **Wire**: `POST /api/v3/iterations`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV3IterationsResponse`
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `IterationsApi.CreateIterationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `IterationsApi.CreateIterationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreateIteration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateIteration` | `createIterationSchema` | `src/models/create-iteration.ts` |
| `ApiV3IterationsResponse` | `apiV3IterationsResponseSchema` | `src/models/api-v3-iterations-response.ts` |

### deleteIteration

- **Signature**: `deleteIteration(request: IterationsApi.DeleteIterationRequest, options?: RequestOptions): ApiPromise<undefined, IterationsApi.DeleteIterationError>`
- **Wire**: `DELETE /api/v3/iterations/{iteration-public-id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `IterationsApi.DeleteIterationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `IterationsApi.DeleteIterationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `iterationPublicId` | `path` | `iteration-public-id` | `number` | yes |

### disableIterations

- **Signature**: `disableIterations(options?: RequestOptions): ApiPromise<undefined, IterationsApi.DisableIterationsError>`
- **Wire**: `PUT /api/v3/iterations/disable`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `IterationsApi.DisableIterationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

### enableIterations

- **Signature**: `enableIterations(options?: RequestOptions): ApiPromise<undefined, IterationsApi.EnableIterationsError>`
- **Wire**: `PUT /api/v3/iterations/enable`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `IterationsApi.EnableIterationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

### getIteration

- **Signature**: `getIteration(request: IterationsApi.GetIterationRequest, options?: RequestOptions): ApiPromise<ApiV3IterationsResponse, IterationsApi.GetIterationError>`
- **Wire**: `GET /api/v3/iterations/{iteration-public-id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV3IterationsResponse`
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `IterationsApi.GetIterationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `IterationsApi.GetIterationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `iterationPublicId` | `path` | `iteration-public-id` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV3IterationsResponse` | `apiV3IterationsResponseSchema` | `src/models/api-v3-iterations-response.ts` |

### listIterationStories

- **Signature**: `listIterationStories(request: IterationsApi.ListIterationStoriesRequest, options?: RequestOptions): ApiPromise<StorySlim[], IterationsApi.ListIterationStoriesError>`
- **Wire**: `GET /api/v3/iterations/{iteration-public-id}/stories`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `StorySlim[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `IterationsApi.ListIterationStoriesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `IterationsApi.ListIterationStoriesRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `iterationPublicId` | `path` | `iteration-public-id` | `number` | yes |
| `includesDescription` | `query` | `includes_description` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StorySlim` | `storySlimSchema` | `src/models/story-slim.ts` |

### listIterations

- **Signature**: `listIterations(options?: RequestOptions): ApiPromise<IterationSlim[], IterationsApi.ListIterationsError>`
- **Wire**: `GET /api/v3/iterations`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `IterationSlim[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `IterationsApi.ListIterationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `IterationSlim` | `iterationSlimSchema` | `src/models/iteration-slim.ts` |

### updateIteration

- **Signature**: `updateIteration(request: IterationsApi.UpdateIterationRequest, options?: RequestOptions): ApiPromise<ApiV3IterationsResponse, IterationsApi.UpdateIterationError>`
- **Wire**: `PUT /api/v3/iterations/{iteration-public-id}`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV3IterationsResponse`
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `IterationsApi.UpdateIterationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `IterationsApi.UpdateIterationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `iterationPublicId` | `path` | `iteration-public-id` | `number` | yes |
| `body` | `body` | — | `UpdateIteration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateIteration` | `updateIterationSchema` | `src/models/update-iteration.ts` |
| `ApiV3IterationsResponse` | `apiV3IterationsResponseSchema` | `src/models/api-v3-iterations-response.ts` |

