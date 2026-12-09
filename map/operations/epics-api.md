<!-- Generated file — do not edit; regenerated with the SDK. -->

# EpicsApi — operations

Accessor: `client.epicsApi` · Source: `src/resources/epics-api.ts` · 17 operations · Request and error types: namespace `EpicsApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `shortcut-software`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createEpic

- **Signature**: `createEpic(request: EpicsApi.CreateEpicRequest, options?: RequestOptions): ApiPromise<ApiV3EpicsResponse, EpicsApi.CreateEpicError>`
- **Wire**: `POST /api/v3/epics`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV3EpicsResponse`
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `EpicsApi.CreateEpicError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EpicsApi.CreateEpicRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreateEpic` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateEpic` | `createEpicSchema` | `src/models/create-epic.ts` |
| `ApiV3EpicsResponse` | `apiV3EpicsResponseSchema` | `src/models/api-v3-epics-response.ts` |

### createEpicComment

- **Signature**: `createEpicComment(request: EpicsApi.CreateEpicCommentRequest, options?: RequestOptions): ApiPromise<ApiV3EpicsCommentsResponse, EpicsApi.CreateEpicCommentError>`
- **Wire**: `POST /api/v3/epics/{epic-public-id}/comments`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV3EpicsCommentsResponse`
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `EpicsApi.CreateEpicCommentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EpicsApi.CreateEpicCommentRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `epicPublicId` | `path` | `epic-public-id` | `number` | yes |
| `body` | `body` | — | `CreateEpicComment` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateEpicComment` | `createEpicCommentSchema` | `src/models/create-epic-comment.ts` |
| `ApiV3EpicsCommentsResponse` | `apiV3EpicsCommentsResponseSchema` | `src/models/api-v3-epics-comments-response.ts` |

### createEpicCommentComment

- **Signature**: `createEpicCommentComment(request: EpicsApi.CreateEpicCommentCommentRequest, options?: RequestOptions): ApiPromise<ApiV3EpicsCommentsResponse, EpicsApi.CreateEpicCommentCommentError>`
- **Wire**: `POST /api/v3/epics/{epic-public-id}/comments/{comment-public-id}`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV3EpicsCommentsResponse`
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `EpicsApi.CreateEpicCommentCommentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EpicsApi.CreateEpicCommentCommentRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `epicPublicId` | `path` | `epic-public-id` | `number` | yes |
| `commentPublicId` | `path` | `comment-public-id` | `number` | yes |
| `body` | `body` | — | `CreateCommentComment` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateCommentComment` | `createCommentCommentSchema` | `src/models/create-comment-comment.ts` |
| `ApiV3EpicsCommentsResponse` | `apiV3EpicsCommentsResponseSchema` | `src/models/api-v3-epics-comments-response.ts` |

### createEpicHealth

- **Signature**: `createEpicHealth(request: EpicsApi.CreateEpicHealthRequest, options?: RequestOptions): ApiPromise<ApiV3EpicsHealthResponse, EpicsApi.CreateEpicHealthError>`
- **Wire**: `POST /api/v3/epics/{epic-public-id}/health`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV3EpicsHealthResponse`
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `EpicsApi.CreateEpicHealthError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EpicsApi.CreateEpicHealthRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `epicPublicId` | `path` | `epic-public-id` | `number` | yes |
| `body` | `body` | — | `CreateEpicHealth` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateEpicHealth` | `createEpicHealthSchema` | `src/models/create-epic-health.ts` |
| `ApiV3EpicsHealthResponse` | `apiV3EpicsHealthResponseSchema` | `src/models/api-v3-epics-health-response.ts` |

### deleteEpic

- **Signature**: `deleteEpic(request: EpicsApi.DeleteEpicRequest, options?: RequestOptions): ApiPromise<undefined, EpicsApi.DeleteEpicError>`
- **Wire**: `DELETE /api/v3/epics/{epic-public-id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `EpicsApi.DeleteEpicError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EpicsApi.DeleteEpicRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `epicPublicId` | `path` | `epic-public-id` | `number` | yes |

### deleteEpicComment

- **Signature**: `deleteEpicComment(request: EpicsApi.DeleteEpicCommentRequest, options?: RequestOptions): ApiPromise<undefined, EpicsApi.DeleteEpicCommentError>`
- **Wire**: `DELETE /api/v3/epics/{epic-public-id}/comments/{comment-public-id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `EpicsApi.DeleteEpicCommentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EpicsApi.DeleteEpicCommentRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `epicPublicId` | `path` | `epic-public-id` | `number` | yes |
| `commentPublicId` | `path` | `comment-public-id` | `number` | yes |

### getEpic

- **Signature**: `getEpic(request: EpicsApi.GetEpicRequest, options?: RequestOptions): ApiPromise<ApiV3EpicsResponse, EpicsApi.GetEpicError>`
- **Wire**: `GET /api/v3/epics/{epic-public-id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV3EpicsResponse`
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `EpicsApi.GetEpicError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EpicsApi.GetEpicRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `epicPublicId` | `path` | `epic-public-id` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV3EpicsResponse` | `apiV3EpicsResponseSchema` | `src/models/api-v3-epics-response.ts` |

### getEpicComment

- **Signature**: `getEpicComment(request: EpicsApi.GetEpicCommentRequest, options?: RequestOptions): ApiPromise<ApiV3EpicsCommentsResponse, EpicsApi.GetEpicCommentError>`
- **Wire**: `GET /api/v3/epics/{epic-public-id}/comments/{comment-public-id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV3EpicsCommentsResponse`
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `EpicsApi.GetEpicCommentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EpicsApi.GetEpicCommentRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `epicPublicId` | `path` | `epic-public-id` | `number` | yes |
| `commentPublicId` | `path` | `comment-public-id` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV3EpicsCommentsResponse` | `apiV3EpicsCommentsResponseSchema` | `src/models/api-v3-epics-comments-response.ts` |

### getEpicHealth

- **Signature**: `getEpicHealth(request: EpicsApi.GetEpicHealthRequest, options?: RequestOptions): ApiPromise<ApiV3EpicsHealthResponse, EpicsApi.GetEpicHealthError>`
- **Wire**: `GET /api/v3/epics/{epic-public-id}/health`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV3EpicsHealthResponse`
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `EpicsApi.GetEpicHealthError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EpicsApi.GetEpicHealthRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `epicPublicId` | `path` | `epic-public-id` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV3EpicsHealthResponse` | `apiV3EpicsHealthResponseSchema` | `src/models/api-v3-epics-health-response.ts` |

### listEpicComments

- **Signature**: `listEpicComments(request: EpicsApi.ListEpicCommentsRequest, options?: RequestOptions): ApiPromise<ThreadedComment[], EpicsApi.ListEpicCommentsError>`
- **Wire**: `GET /api/v3/epics/{epic-public-id}/comments`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ThreadedComment[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `EpicsApi.ListEpicCommentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EpicsApi.ListEpicCommentsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `epicPublicId` | `path` | `epic-public-id` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ThreadedComment` | `threadedCommentSchema` | `src/models/threaded-comment.ts` |

### listEpicDocuments

- **Signature**: `listEpicDocuments(request: EpicsApi.ListEpicDocumentsRequest, options?: RequestOptions): ApiPromise<DocSlim[], EpicsApi.ListEpicDocumentsError>`
- **Wire**: `GET /api/v3/epics/{epic-public-id}/documents`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DocSlim[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `EpicsApi.ListEpicDocumentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EpicsApi.ListEpicDocumentsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `epicPublicId` | `path` | `epic-public-id` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DocSlim` | `docSlimSchema` | `src/models/doc-slim.ts` |

### listEpicHealths

- **Signature**: `listEpicHealths(request: EpicsApi.ListEpicHealthsRequest, options?: RequestOptions): ApiPromise<Health[], EpicsApi.ListEpicHealthsError>`
- **Wire**: `GET /api/v3/epics/{epic-public-id}/health-history`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Health[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `EpicsApi.ListEpicHealthsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EpicsApi.ListEpicHealthsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `epicPublicId` | `path` | `epic-public-id` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Health` | `healthSchema` | `src/models/health.ts` |

### listEpicStories

- **Signature**: `listEpicStories(request: EpicsApi.ListEpicStoriesRequest, options?: RequestOptions): ApiPromise<StorySlim[], EpicsApi.ListEpicStoriesError>`
- **Wire**: `GET /api/v3/epics/{epic-public-id}/stories`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `StorySlim[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `EpicsApi.ListEpicStoriesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EpicsApi.ListEpicStoriesRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `epicPublicId` | `path` | `epic-public-id` | `number` | yes |
| `includesDescription` | `query` | `includes_description` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StorySlim` | `storySlimSchema` | `src/models/story-slim.ts` |

### listEpics

- **Signature**: `listEpics(request?: EpicsApi.ListEpicsRequest, options?: RequestOptions): ApiPromise<EpicSlim[], EpicsApi.ListEpicsError>`
- **Wire**: `GET /api/v3/epics`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `EpicSlim[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `EpicsApi.ListEpicsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EpicsApi.ListEpicsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `includesDescription` | `query` | `includes_description` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EpicSlim` | `epicSlimSchema` | `src/models/epic-slim.ts` |

### listEpicsPaginated

- **Signature**: `listEpicsPaginated(request?: EpicsApi.ListEpicsPaginatedRequest, options?: RequestOptions): ApiPromise<ApiV3EpicsPaginatedResponse, EpicsApi.ListEpicsPaginatedError>`
- **Wire**: `GET /api/v3/epics/paginated`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV3EpicsPaginatedResponse`
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `EpicsApi.ListEpicsPaginatedError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EpicsApi.ListEpicsPaginatedRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `includesDescription` | `query` | `includes_description` | `boolean` | no |
| `page` | `query` | — | `number` | no |
| `pageSize` | `query` | `page_size` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV3EpicsPaginatedResponse` | `apiV3EpicsPaginatedResponseSchema` | `src/models/api-v3-epics-paginated-response.ts` |

### updateEpic

- **Signature**: `updateEpic(request: EpicsApi.UpdateEpicRequest, options?: RequestOptions): ApiPromise<ApiV3EpicsResponse, EpicsApi.UpdateEpicError>`
- **Wire**: `PUT /api/v3/epics/{epic-public-id}`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV3EpicsResponse`
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `EpicsApi.UpdateEpicError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EpicsApi.UpdateEpicRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `epicPublicId` | `path` | `epic-public-id` | `number` | yes |
| `body` | `body` | — | `UpdateEpic` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateEpic` | `updateEpicSchema` | `src/models/update-epic.ts` |
| `ApiV3EpicsResponse` | `apiV3EpicsResponseSchema` | `src/models/api-v3-epics-response.ts` |

### updateEpicComment

- **Signature**: `updateEpicComment(request: EpicsApi.UpdateEpicCommentRequest, options?: RequestOptions): ApiPromise<ApiV3EpicsCommentsResponse, EpicsApi.UpdateEpicCommentError>`
- **Wire**: `PUT /api/v3/epics/{epic-public-id}/comments/{comment-public-id}`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV3EpicsCommentsResponse`
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `EpicsApi.UpdateEpicCommentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EpicsApi.UpdateEpicCommentRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `epicPublicId` | `path` | `epic-public-id` | `number` | yes |
| `commentPublicId` | `path` | `comment-public-id` | `number` | yes |
| `body` | `body` | — | `UpdateComment` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateComment` | `updateCommentSchema` | `src/models/update-comment.ts` |
| `ApiV3EpicsCommentsResponse` | `apiV3EpicsCommentsResponseSchema` | `src/models/api-v3-epics-comments-response.ts` |

