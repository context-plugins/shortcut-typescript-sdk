<!-- Generated file — do not edit; regenerated with the SDK. -->

# Search — operations

Accessor: `client.search` · Source: `src/resources/search.ts` · 7 operations · Request and error types: namespace `Search`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `shortcut-software`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### search

- **Signature**: `search(request: Search.SearchRequest, options?: RequestOptions): ApiPromise<ApiV3SearchResponse, Search.SearchError>`
- **Wire**: `GET /api/v3/search`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV3SearchResponse`
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `Search.SearchError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiV3Search400ErrorSearch"` [400] `ApiV3Search400ErrorSearch` · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Search.SearchRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `query` | `query` | — | `string` | yes |
| `pageSize` | `query` | `page_size` | `number` | no |
| `detail` | `query` | — | `DetailVariantZatlyh` | no |
| `next` | `query` | — | `string` | no |
| `entityTypes` | `query` | `entity_types` | `EntityType[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetailVariantZatlyh` | `detailVariantZatlyhSchema` | `src/models/detail-variant-zatlyh.ts` |
| `EntityType` | `entityTypeSchema` | `src/models/entity-type.ts` |
| `ApiV3SearchResponse` | `apiV3SearchResponseSchema` | `src/models/api-v3-search-response.ts` |
| `ApiV3Search400ErrorSearch` | `apiV3Search400ErrorSearchSchema` | `src/models/api-v3-search400-error-search.ts` |

### searchDocuments

- **Signature**: `searchDocuments(request: Search.SearchDocumentsRequest, options?: RequestOptions): ApiPromise<ApiV3SearchDocumentsResponse, Search.SearchDocumentsError>`
- **Wire**: `GET /api/v3/search/documents`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV3SearchDocumentsResponse`
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `Search.SearchDocumentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiV3SearchDocuments400ErrorSearchDocuments"` [400] `ApiV3SearchDocuments400ErrorSearchDocuments` · `"disabledFeatureError"` [403] `DisabledFeatureError` · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Search.SearchDocumentsRequest` (6):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `title` | `query` | — | `string` | yes |
| `archived` | `query` | — | `boolean` | no |
| `createdByMe` | `query` | `created_by_me` | `boolean` | no |
| `followedByMe` | `query` | `followed_by_me` | `boolean` | no |
| `pageSize` | `query` | `page_size` | `number` | no |
| `next` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV3SearchDocumentsResponse` | `apiV3SearchDocumentsResponseSchema` | `src/models/api-v3-search-documents-response.ts` |
| `ApiV3SearchDocuments400ErrorSearchDocuments` | `apiV3SearchDocuments400ErrorSearchDocumentsSchema` | `src/models/api-v3-search-documents400-error-search-documents.ts` |
| `DisabledFeatureError` | `disabledFeatureErrorSchema` | `src/models/disabled-feature-error.ts` |

### searchEpics

- **Signature**: `searchEpics(request: Search.SearchEpicsRequest, options?: RequestOptions): ApiPromise<ApiV3SearchEpicsResponse, Search.SearchEpicsError>`
- **Wire**: `GET /api/v3/search/epics`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV3SearchEpicsResponse`
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `Search.SearchEpicsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiV3SearchEpics400ErrorSearchEpics"` [400] `ApiV3SearchEpics400ErrorSearchEpics` · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Search.SearchEpicsRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `query` | `query` | — | `string` | yes |
| `pageSize` | `query` | `page_size` | `number` | no |
| `detail` | `query` | — | `DetailVariantZatlyh` | no |
| `next` | `query` | — | `string` | no |
| `entityTypes` | `query` | `entity_types` | `EntityType[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetailVariantZatlyh` | `detailVariantZatlyhSchema` | `src/models/detail-variant-zatlyh.ts` |
| `EntityType` | `entityTypeSchema` | `src/models/entity-type.ts` |
| `ApiV3SearchEpicsResponse` | `apiV3SearchEpicsResponseSchema` | `src/models/api-v3-search-epics-response.ts` |
| `ApiV3SearchEpics400ErrorSearchEpics` | `apiV3SearchEpics400ErrorSearchEpicsSchema` | `src/models/api-v3-search-epics400-error-search-epics.ts` |

### searchIterations

- **Signature**: `searchIterations(request: Search.SearchIterationsRequest, options?: RequestOptions): ApiPromise<ApiV3SearchIterationsResponse, Search.SearchIterationsError>`
- **Wire**: `GET /api/v3/search/iterations`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV3SearchIterationsResponse`
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `Search.SearchIterationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiV3SearchIterations400ErrorSearchIterations"` [400] `ApiV3SearchIterations400ErrorSearchIterations` · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Search.SearchIterationsRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `query` | `query` | — | `string` | yes |
| `pageSize` | `query` | `page_size` | `number` | no |
| `detail` | `query` | — | `DetailVariantZatlyh` | no |
| `next` | `query` | — | `string` | no |
| `entityTypes` | `query` | `entity_types` | `EntityType[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetailVariantZatlyh` | `detailVariantZatlyhSchema` | `src/models/detail-variant-zatlyh.ts` |
| `EntityType` | `entityTypeSchema` | `src/models/entity-type.ts` |
| `ApiV3SearchIterationsResponse` | `apiV3SearchIterationsResponseSchema` | `src/models/api-v3-search-iterations-response.ts` |
| `ApiV3SearchIterations400ErrorSearchIterations` | `apiV3SearchIterations400ErrorSearchIterationsSchema` | `src/models/api-v3-search-iterations400-error-search-iterations.ts` |

### searchMilestones

- **Signature**: `searchMilestones(request: Search.SearchMilestonesRequest, options?: RequestOptions): ApiPromise<ApiV3SearchMilestonesResponse, Search.SearchMilestonesError>`
- **Wire**: `GET /api/v3/search/milestones`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV3SearchMilestonesResponse`
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `Search.SearchMilestonesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiV3SearchMilestones400ErrorSearchMilestones"` [400] `ApiV3SearchMilestones400ErrorSearchMilestones` · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Search.SearchMilestonesRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `query` | `query` | — | `string` | yes |
| `pageSize` | `query` | `page_size` | `number` | no |
| `detail` | `query` | — | `DetailVariantZatlyh` | no |
| `next` | `query` | — | `string` | no |
| `entityTypes` | `query` | `entity_types` | `EntityType[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetailVariantZatlyh` | `detailVariantZatlyhSchema` | `src/models/detail-variant-zatlyh.ts` |
| `EntityType` | `entityTypeSchema` | `src/models/entity-type.ts` |
| `ApiV3SearchMilestonesResponse` | `apiV3SearchMilestonesResponseSchema` | `src/models/api-v3-search-milestones-response.ts` |
| `ApiV3SearchMilestones400ErrorSearchMilestones` | `apiV3SearchMilestones400ErrorSearchMilestonesSchema` | `src/models/api-v3-search-milestones400-error-search-milestones.ts` |

### searchObjectives

- **Signature**: `searchObjectives(request: Search.SearchObjectivesRequest, options?: RequestOptions): ApiPromise<ApiV3SearchObjectivesResponse, Search.SearchObjectivesError>`
- **Wire**: `GET /api/v3/search/objectives`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV3SearchObjectivesResponse`
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `Search.SearchObjectivesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiV3SearchObjectives400ErrorSearchObjectives"` [400] `ApiV3SearchObjectives400ErrorSearchObjectives` · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Search.SearchObjectivesRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `query` | `query` | — | `string` | yes |
| `pageSize` | `query` | `page_size` | `number` | no |
| `detail` | `query` | — | `DetailVariantZatlyh` | no |
| `next` | `query` | — | `string` | no |
| `entityTypes` | `query` | `entity_types` | `EntityType[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetailVariantZatlyh` | `detailVariantZatlyhSchema` | `src/models/detail-variant-zatlyh.ts` |
| `EntityType` | `entityTypeSchema` | `src/models/entity-type.ts` |
| `ApiV3SearchObjectivesResponse` | `apiV3SearchObjectivesResponseSchema` | `src/models/api-v3-search-objectives-response.ts` |
| `ApiV3SearchObjectives400ErrorSearchObjectives` | `apiV3SearchObjectives400ErrorSearchObjectivesSchema` | `src/models/api-v3-search-objectives400-error-search-objectives.ts` |

### searchStories

- **Signature**: `searchStories(request: Search.SearchStoriesRequest, options?: RequestOptions): ApiPromise<ApiV3SearchStoriesResponse, Search.SearchStoriesError>`
- **Wire**: `GET /api/v3/search/stories`
- **Auth**: `apiToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV3SearchStoriesResponse`
- **Error**: `ShortcutSoftwareError` with `kind: "api"`, an instance of `Search.SearchStoriesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiV3SearchStories400ErrorSearchStories"` [400] `ApiV3SearchStories400ErrorSearchStories` · `"error404"` [404] no body · `"error422"` [422] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Search.SearchStoriesRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `query` | `query` | — | `string` | yes |
| `pageSize` | `query` | `page_size` | `number` | no |
| `detail` | `query` | — | `DetailVariantZatlyh` | no |
| `next` | `query` | — | `string` | no |
| `entityTypes` | `query` | `entity_types` | `EntityType[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetailVariantZatlyh` | `detailVariantZatlyhSchema` | `src/models/detail-variant-zatlyh.ts` |
| `EntityType` | `entityTypeSchema` | `src/models/entity-type.ts` |
| `ApiV3SearchStoriesResponse` | `apiV3SearchStoriesResponseSchema` | `src/models/api-v3-search-stories-response.ts` |
| `ApiV3SearchStories400ErrorSearchStories` | `apiV3SearchStories400ErrorSearchStoriesSchema` | `src/models/api-v3-search-stories400-error-search-stories.ts` |

