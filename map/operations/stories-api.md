<!-- Generated file — do not edit; regenerated with the SDK. -->

# StoriesApi — operations

Accessor: `client.storiesApi` · Source: `src/resources/stories-api.ts` · 23 operations · Request and error types: namespace `StoriesApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `shortcut-software`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createMultipleStories

- **Signature**: `createMultipleStories(request: StoriesApi.CreateMultipleStoriesRequest, options?: RequestOptions): ApiPromise<StorySlim[], StoriesApi.CreateMultipleStoriesError>`
- **Wire**: `POST /api/v3/stories/bulk`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StorySlim[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `StoriesApi.CreateMultipleStoriesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StoriesApi.CreateMultipleStoriesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreateStories` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateStories` | `createStoriesSchema` | `src/models/create-stories.ts` |
| `StorySlim` | `storySlimSchema` | `src/models/story-slim.ts` |

### createStory

- **Signature**: `createStory(request: StoriesApi.CreateStoryRequest, options?: RequestOptions): ApiPromise<ApiV3StoriesResponse, StoriesApi.CreateStoryError>`
- **Wire**: `POST /api/v3/stories`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV3StoriesResponse`
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `StoriesApi.CreateStoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StoriesApi.CreateStoryRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ApiV3StoriesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV3StoriesRequest` | `apiV3StoriesRequestSchema` | `src/models/api-v3-stories-request.ts` |
| `ApiV3StoriesResponse` | `apiV3StoriesResponseSchema` | `src/models/api-v3-stories-response.ts` |

### createStoryComment

- **Signature**: `createStoryComment(request: StoriesApi.CreateStoryCommentRequest, options?: RequestOptions): ApiPromise<ApiV3StoriesCommentsResponse, StoriesApi.CreateStoryCommentError>`
- **Wire**: `POST /api/v3/stories/{story-public-id}/comments`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV3StoriesCommentsResponse`
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `StoriesApi.CreateStoryCommentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StoriesApi.CreateStoryCommentRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `storyPublicId` | `path` | `story-public-id` | `number` | yes |
| `body` | `body` | — | `CreateStoryComment` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateStoryComment` | `createStoryCommentSchema` | `src/models/create-story-comment.ts` |
| `ApiV3StoriesCommentsResponse` | `apiV3StoriesCommentsResponseSchema` | `src/models/api-v3-stories-comments-response.ts` |

### createStoryFromTemplate

- **Signature**: `createStoryFromTemplate(request: StoriesApi.CreateStoryFromTemplateRequest, options?: RequestOptions): ApiPromise<ApiV3StoriesFromTemplateResponse, StoriesApi.CreateStoryFromTemplateError>`
- **Wire**: `POST /api/v3/stories/from-template`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV3StoriesFromTemplateResponse`
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `StoriesApi.CreateStoryFromTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StoriesApi.CreateStoryFromTemplateRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ApiV3StoriesFromTemplateRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV3StoriesFromTemplateRequest` | `apiV3StoriesFromTemplateRequestSchema` | `src/models/api-v3-stories-from-template-request.ts` |
| `ApiV3StoriesFromTemplateResponse` | `apiV3StoriesFromTemplateResponseSchema` | `src/models/api-v3-stories-from-template-response.ts` |

### createStoryReaction

- **Signature**: `createStoryReaction(request: StoriesApi.CreateStoryReactionRequest, options?: RequestOptions): ApiPromise<StoryReaction[], StoriesApi.CreateStoryReactionError>`
- **Wire**: `POST /api/v3/stories/{story-public-id}/comments/{comment-public-id}/reactions`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StoryReaction[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `StoriesApi.CreateStoryReactionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StoriesApi.CreateStoryReactionRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `storyPublicId` | `path` | `story-public-id` | `number` | yes |
| `commentPublicId` | `path` | `comment-public-id` | `number` | yes |
| `body` | `body` | — | `CreateOrDeleteStoryReaction` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateOrDeleteStoryReaction` | `createOrDeleteStoryReactionSchema` | `src/models/create-or-delete-story-reaction.ts` |
| `StoryReaction` | `storyReactionSchema` | `src/models/story-reaction.ts` |

### createTask

- **Signature**: `createTask(request: StoriesApi.CreateTaskRequest, options?: RequestOptions): ApiPromise<ApiV3StoriesTasksResponse, StoriesApi.CreateTaskError>`
- **Wire**: `POST /api/v3/stories/{story-public-id}/tasks`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV3StoriesTasksResponse`
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `StoriesApi.CreateTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StoriesApi.CreateTaskRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `storyPublicId` | `path` | `story-public-id` | `number` | yes |
| `body` | `body` | — | `CreateTask` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateTask` | `createTaskSchema` | `src/models/create-task.ts` |
| `ApiV3StoriesTasksResponse` | `apiV3StoriesTasksResponseSchema` | `src/models/api-v3-stories-tasks-response.ts` |

### deleteMultipleStories

- **Signature**: `deleteMultipleStories(request: StoriesApi.DeleteMultipleStoriesRequest, options?: RequestOptions): ApiPromise<undefined, StoriesApi.DeleteMultipleStoriesError>`
- **Wire**: `DELETE /api/v3/stories/bulk`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `StoriesApi.DeleteMultipleStoriesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StoriesApi.DeleteMultipleStoriesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `contentType` | `header` | `Content-Type` | `ContentType` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContentType` | `contentTypeSchema` | `src/models/content-type.ts` |

### deleteStory

- **Signature**: `deleteStory(request: StoriesApi.DeleteStoryRequest, options?: RequestOptions): ApiPromise<undefined, StoriesApi.DeleteStoryError>`
- **Wire**: `DELETE /api/v3/stories/{story-public-id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `StoriesApi.DeleteStoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StoriesApi.DeleteStoryRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `storyPublicId` | `path` | `story-public-id` | `number` | yes |

### deleteStoryComment

- **Signature**: `deleteStoryComment(request: StoriesApi.DeleteStoryCommentRequest, options?: RequestOptions): ApiPromise<undefined, StoriesApi.DeleteStoryCommentError>`
- **Wire**: `DELETE /api/v3/stories/{story-public-id}/comments/{comment-public-id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `StoriesApi.DeleteStoryCommentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StoriesApi.DeleteStoryCommentRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `storyPublicId` | `path` | `story-public-id` | `number` | yes |
| `commentPublicId` | `path` | `comment-public-id` | `number` | yes |

### deleteStoryReaction

- **Signature**: `deleteStoryReaction(request: StoriesApi.DeleteStoryReactionRequest, options?: RequestOptions): ApiPromise<undefined, StoriesApi.DeleteStoryReactionError>`
- **Wire**: `DELETE /api/v3/stories/{story-public-id}/comments/{comment-public-id}/reactions`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `StoriesApi.DeleteStoryReactionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StoriesApi.DeleteStoryReactionRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `storyPublicId` | `path` | `story-public-id` | `number` | yes |
| `commentPublicId` | `path` | `comment-public-id` | `number` | yes |
| `contentType` | `header` | `Content-Type` | `ContentType` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContentType` | `contentTypeSchema` | `src/models/content-type.ts` |

### deleteTask

- **Signature**: `deleteTask(request: StoriesApi.DeleteTaskRequest, options?: RequestOptions): ApiPromise<undefined, StoriesApi.DeleteTaskError>`
- **Wire**: `DELETE /api/v3/stories/{story-public-id}/tasks/{task-public-id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `StoriesApi.DeleteTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StoriesApi.DeleteTaskRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `storyPublicId` | `path` | `story-public-id` | `number` | yes |
| `taskPublicId` | `path` | `task-public-id` | `number` | yes |

### getStory

- **Signature**: `getStory(request: StoriesApi.GetStoryRequest, options?: RequestOptions): ApiPromise<ApiV3StoriesResponse, StoriesApi.GetStoryError>`
- **Wire**: `GET /api/v3/stories/{story-public-id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV3StoriesResponse`
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `StoriesApi.GetStoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StoriesApi.GetStoryRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `storyPublicId` | `path` | `story-public-id` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV3StoriesResponse` | `apiV3StoriesResponseSchema` | `src/models/api-v3-stories-response.ts` |

### getStoryComment

- **Signature**: `getStoryComment(request: StoriesApi.GetStoryCommentRequest, options?: RequestOptions): ApiPromise<ApiV3StoriesCommentsResponse, StoriesApi.GetStoryCommentError>`
- **Wire**: `GET /api/v3/stories/{story-public-id}/comments/{comment-public-id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV3StoriesCommentsResponse`
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `StoriesApi.GetStoryCommentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StoriesApi.GetStoryCommentRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `storyPublicId` | `path` | `story-public-id` | `number` | yes |
| `commentPublicId` | `path` | `comment-public-id` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV3StoriesCommentsResponse` | `apiV3StoriesCommentsResponseSchema` | `src/models/api-v3-stories-comments-response.ts` |

### getTask

- **Signature**: `getTask(request: StoriesApi.GetTaskRequest, options?: RequestOptions): ApiPromise<ApiV3StoriesTasksResponse, StoriesApi.GetTaskError>`
- **Wire**: `GET /api/v3/stories/{story-public-id}/tasks/{task-public-id}`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV3StoriesTasksResponse`
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `StoriesApi.GetTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StoriesApi.GetTaskRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `storyPublicId` | `path` | `story-public-id` | `number` | yes |
| `taskPublicId` | `path` | `task-public-id` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV3StoriesTasksResponse` | `apiV3StoriesTasksResponseSchema` | `src/models/api-v3-stories-tasks-response.ts` |

### listStoryComment

- **Signature**: `listStoryComment(request: StoriesApi.ListStoryCommentRequest, options?: RequestOptions): ApiPromise<StoryComment[], StoriesApi.ListStoryCommentError>`
- **Wire**: `GET /api/v3/stories/{story-public-id}/comments`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `StoryComment[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `StoriesApi.ListStoryCommentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StoriesApi.ListStoryCommentRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `storyPublicId` | `path` | `story-public-id` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `StoryComment` | `storyCommentSchema` | `src/models/story-comment.ts` |

### listStorySubTasks

- **Signature**: `listStorySubTasks(request: StoriesApi.ListStorySubTasksRequest, options?: RequestOptions): ApiPromise<StorySlim[], StoriesApi.ListStorySubTasksError>`
- **Wire**: `GET /api/v3/stories/{story-public-id}/sub-tasks`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `StorySlim[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `StoriesApi.ListStorySubTasksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StoriesApi.ListStorySubTasksRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `storyPublicId` | `path` | `story-public-id` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `StorySlim` | `storySlimSchema` | `src/models/story-slim.ts` |

### queryStories

- **Signature**: `queryStories(request: StoriesApi.QueryStoriesRequest, options?: RequestOptions): ApiPromise<StorySlim[], StoriesApi.QueryStoriesError>`
- **Wire**: `POST /api/v3/stories/search`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StorySlim[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `StoriesApi.QueryStoriesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StoriesApi.QueryStoriesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SearchStories` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SearchStories` | `searchStoriesSchema` | `src/models/search-stories.ts` |
| `StorySlim` | `storySlimSchema` | `src/models/story-slim.ts` |

### storyHistory

- **Signature**: `storyHistory(request: StoriesApi.StoryHistoryRequest, options?: RequestOptions): ApiPromise<History[], StoriesApi.StoryHistoryError>`
- **Wire**: `GET /api/v3/stories/{story-public-id}/history`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `History[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `StoriesApi.StoryHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StoriesApi.StoryHistoryRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `storyPublicId` | `path` | `story-public-id` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `History` | `historySchema` | `src/models/history.ts` |

### unlinkCommentThreadFromSlack

- **Signature**: `unlinkCommentThreadFromSlack(request: StoriesApi.UnlinkCommentThreadFromSlackRequest, options?: RequestOptions): ApiPromise<ApiV3StoriesCommentsUnlinkFromSlackResponse, StoriesApi.UnlinkCommentThreadFromSlackError>`
- **Wire**: `POST /api/v3/stories/{story-public-id}/comments/{comment-public-id}/unlink-from-slack`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV3StoriesCommentsUnlinkFromSlackResponse`
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `StoriesApi.UnlinkCommentThreadFromSlackError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StoriesApi.UnlinkCommentThreadFromSlackRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `storyPublicId` | `path` | `story-public-id` | `number` | yes |
| `commentPublicId` | `path` | `comment-public-id` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV3StoriesCommentsUnlinkFromSlackResponse` | `apiV3StoriesCommentsUnlinkFromSlackResponseSchema` | `src/models/api-v3-stories-comments-unlink-from-slack-response.ts` |

### updateMultipleStories

- **Signature**: `updateMultipleStories(request: StoriesApi.UpdateMultipleStoriesRequest, options?: RequestOptions): ApiPromise<StorySlim[], StoriesApi.UpdateMultipleStoriesError>`
- **Wire**: `PUT /api/v3/stories/bulk`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StorySlim[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `StoriesApi.UpdateMultipleStoriesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StoriesApi.UpdateMultipleStoriesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UpdateStories` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateStories` | `updateStoriesSchema` | `src/models/update-stories.ts` |
| `StorySlim` | `storySlimSchema` | `src/models/story-slim.ts` |

### updateStory

- **Signature**: `updateStory(request: StoriesApi.UpdateStoryRequest, options?: RequestOptions): ApiPromise<ApiV3StoriesResponse, StoriesApi.UpdateStoryError>`
- **Wire**: `PUT /api/v3/stories/{story-public-id}`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV3StoriesResponse`
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `StoriesApi.UpdateStoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StoriesApi.UpdateStoryRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `storyPublicId` | `path` | `story-public-id` | `number` | yes |
| `body` | `body` | — | `UpdateStory` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateStory` | `updateStorySchema` | `src/models/update-story.ts` |
| `ApiV3StoriesResponse` | `apiV3StoriesResponseSchema` | `src/models/api-v3-stories-response.ts` |

### updateStoryComment

- **Signature**: `updateStoryComment(request: StoriesApi.UpdateStoryCommentRequest, options?: RequestOptions): ApiPromise<ApiV3StoriesCommentsResponse, StoriesApi.UpdateStoryCommentError>`
- **Wire**: `PUT /api/v3/stories/{story-public-id}/comments/{comment-public-id}`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV3StoriesCommentsResponse`
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `StoriesApi.UpdateStoryCommentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StoriesApi.UpdateStoryCommentRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `storyPublicId` | `path` | `story-public-id` | `number` | yes |
| `commentPublicId` | `path` | `comment-public-id` | `number` | yes |
| `body` | `body` | — | `UpdateStoryComment` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateStoryComment` | `updateStoryCommentSchema` | `src/models/update-story-comment.ts` |
| `ApiV3StoriesCommentsResponse` | `apiV3StoriesCommentsResponseSchema` | `src/models/api-v3-stories-comments-response.ts` |

### updateTask

- **Signature**: `updateTask(request: StoriesApi.UpdateTaskRequest, options?: RequestOptions): ApiPromise<ApiV3StoriesTasksResponse, StoriesApi.UpdateTaskError>`
- **Wire**: `PUT /api/v3/stories/{story-public-id}/tasks/{task-public-id}`
- **Auth**: `apiToken`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV3StoriesTasksResponse`
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `StoriesApi.UpdateTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StoriesApi.UpdateTaskRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `storyPublicId` | `path` | `story-public-id` | `number` | yes |
| `taskPublicId` | `path` | `task-public-id` | `number` | yes |
| `body` | `body` | — | `UpdateTask` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateTask` | `updateTaskSchema` | `src/models/update-task.ts` |
| `ApiV3StoriesTasksResponse` | `apiV3StoriesTasksResponseSchema` | `src/models/api-v3-stories-tasks-response.ts` |

