# dsagent.wizard.choose

**Answer the pending wizard choice** · risk `reversible-write` · timeout 60000 ms · inline result ≤ 65536 bytes · concurrency `exclusive-target`

Choose wizard options autonomously from the requested task and current wizard/page evidence. Reuse explicit scope, limits and fields; select relevant sources, pagination, fields, nested/detail data and output settings, and supply a concise task-based workflow name when none was given.

## Invocation

Call `dsagent_wizard_choose` with this shape: the arguments flat, no method/args wrapper. Replace every placeholder with a value from the user or a preceding result; add `instanceId` when more than one browser is online. Opaque ids and revisions come only from results.

```json
{
  "wizardId": "<wizardId: supply a value matching the schema>",
  "expectedRevision": "<expectedRevision: supply a value matching the schema>",
  "choiceId": "page-changes",
  "idempotencyKey": "<fresh 8-128 character key you choose; reuse it only for an identical retry>"
}
```

## Inputs

A task-grounded answer to the pending choice.

| Field | Type | Required | Meaning |
|---|---|---|---|
| `wizardId` | string (0–36 chars, pattern under Constraints) | yes | Opaque wizard id re… |
| `wizardToken` | string (16–128 chars, pattern under Constraints) |  | Ownership token ret… |
| `expectedRevision` | string (0–16 chars, pattern under Constraints) | yes | revision of the sta… |
| `choiceId` | enum (29 values, listed under Constraints) | yes | pendingChoice.choic… |
| `optionIds` | array of string (0–16 chars, pattern under Constraints) (≤ 200) |  | The opaque options… |
| `values` | object {pageScreenshot, collectHint, maxRecords, stopBefore, detailUrlSuffix, pageQueryParam, …} |  | Values listed in pe… |
| `auto` | object {maxRecords, detailPages, detailReveal, workflowName, workflowDescription, askAddress, …} |  | Auto mode for a lis… |

## Input constraints

Complete value lists and id patterns for the fields above (the contract file is authoritative).

- `wizardId`: matches `^wiz_[a-f0-9]{32}$`
- `wizardToken`: matches `^[A-Za-z0-9]{16,128}$`
- `expectedRevision`: matches `^[a-f0-9]{16}$`
- `choiceId`: one of `page-changes`, `pagination`, `pick-next-control`, `data-source`, `pick-sample-record`, `fields`, `nested-data`, `detail-pages`, `detail-pagination`, `detail-interactions`, `detail-pick-next-control`, `detail-data-source`, `detail-fields`, `detail-nested-data`, `page-content`, `detail-page-content`, `data-processing`, `after-scrape`, `recording-control`, `form-fields`, `upload-slots`, `repeat-items`, `repeat-item-actions`, `option-panel`, `option-groups`, `option-image`, `option-fields`, `option-preview`, `workflow-details`
- `optionIds[]`: matches `^opt_[a-f0-9]{12}$`
- `values.pageScreenshot.area`: one of `full-page`, `viewport`
- `values.pageScreenshot.frequency`: one of `every-pagination`, `once-per-detail-visit`
- `values.pageQueryParam`: matches `^[A-Za-z0-9_.\[\]-]{1,64}$`
- `values.fieldLabels[].optionId`: matches `^opt_[a-f0-9]{12}$`
- `values.fieldRules[].optionId`: matches `^opt_[a-f0-9]{12}$`
- `values.fieldRules[].rules[].match`: one of `contains`, `not-contains`
- `values.swapLabelValue[]`: matches `^opt_[a-f0-9]{12}$`
- `values.sampleUploads[].optionId`: matches `^opt_[a-f0-9]{12}$`
- `values.sampleUploads[].kind`: one of `image`, `text`
- `values.pageMarkdown.profile`: one of `balanced`, `minimal`, `aggressive`
- `values.pageMarkdown.links`: one of `inline`, `citations`, `none`
- `values.stepIds[]`: matches `^opt_[a-f0-9]{12}$`

## Result fields (data.data)

The wizard state after the answer (with auto, the state where auto ended).

| Field | Type | Required | Meaning |
|---|---|---|---|
| `wizardId` | string (0–36 chars, pattern under Constraints) |  | Opaque wizard id re… |
| `kind` | enum: scrape, record |  | Scrape wizard or re… |
| `revision` | string (0–16 chars, pattern under Constraints) |  | Digest of everythin… |
| `phase` | enum (8 values, listed under Constraints) |  | Where the wizard is… |
| `sidePanelStep` | integer (0…5) |  | The scrape wizard s… |
| `busy` | one of 2: object {activity, sinceMs} / null |  | Present while a ste… |
| `awaitingPerson` | one of 2: enum (13 values, listed under Constraints) / null |  | Something to do on… |
| `situation` | enum (13 values, listed under Constraints) |  | What unexpected hap… |
| `pagePick` | one of 2: object {pageContextId, includeText, includeImages} / null |  | The page on which y… |
| `pendingChoice` | one of 2: object {choiceId, selection, minSelected, maxSelected, options, values, …} / null |  | The one decision th… |
| `summary` | object {searchResultState, page, pagination, source, adFilter, repeatActions, …} |  | What the wizard has… |
| `nextActions` | array of object {tool, method, args} (≤ 3) |  | The calls that appl… |
| `nextSteps` | array of enum (7 values, listed under Constraints) (≤ 7) |  | Deprecated, kept fo… |
| `authentication` | object {status, type, confidence, waitingOn, sinceMs} |  | Present only while… |
| `workflowId` | string (0–128 chars) |  | Saved workflow id (… |
| `executionId` | string (0–128 chars) |  | Execution started b… |
| `lastError` | object {code, message} |  | The last step that… |
| `lastEndpoint` | object {endpoint, group, outcome, scope, reason, scrapeErrorCode, …} |  | The typed endpoint… |
| `warnings` | array of object {code, message, workflows, nextActions, nextSteps, repeated, …} (≤ 8) |  | What the saved work… |
| `personTookOver` | boolean |  | True when the perso… |
| `auto` | object {outcome, stoppedAt, executionId, reason, answered, preview, …} |  | Present when the ca… |

## Result constraints

Complete value lists and id patterns for the fields above (the contract file is authoritative).

- `wizardId`: matches `^wiz_[a-f0-9]{32}$`
- `revision`: matches `^[a-f0-9]{16}$`
- `phase`: one of `recording`, `pagination`, `data`, `detail-page`, `naming`, `ready-to-save`, `saved`, `canceled`
- `busy.activity`: one of `starting`, `detecting-pagination`, `detecting-data`, `reviewing-fields`, `applying-choice`, `opening-detail-page`, `detecting-detail-data`, `detecting-page-inputs`, `collecting-option-combinations`, `returning-to-list`, `stopping-recording`, `handing-over-to-scrape`, `resuming-recording`, `saving`, `starting-run`, `canceling`
- `awaitingPerson`: one of `click-next-page-control`, `click-one-record`, `click-one-detail-record`, `click-record-to-exclude`, `click-table`, `click-detail-fields`, `click-page-fields`, `click-block-fields`, `click-option-panel`, `click-option-group`, `click-product-image`, `perform-steps-on-page`, `pass-page-check`
- `situation`: one of `sign-in-wall`, `challenge`, `dialog-open`, `new-tab-opened`, `target-stale`, `no-effect`, `rate-limited`, `run-paused`, `run-ended-partial`, `run-ended`, `wizard-waiting`, `browser-reloading`, `task-ended`
- `pendingChoice.choiceId`: same values as input `choiceId`
- `pendingChoice.options[].optionId`: matches `^opt_[a-f0-9]{12}$`
- `pendingChoice.options[].kind`: one of `pagination-type`, `data-block`, `data-table`, `form-group`, `option-group`, `form-field`, `upload-slot`, `field`, `link-field`, `nested-scope`, `page-content`, `output-destination`, `action`
- `pendingChoice.options[].labelSource`: one of `page`, `role`, `shape`, `fallback`, `user`, `api`, `ai`
- `pendingChoice.values[].name`: one of `maxRecords`, `collectHint`, `stopBefore`, `detailUrlSuffix`, `pageQueryParam`, `fieldLabels`, `fieldRules`, `maxChildrenPerParent`, `maxConcurrency`, `maxItems`, `maxPages`, `swapLabelValue`, `sampleUploads`, `pageMarkdown`, `pageScreenshot`, `name`, `description`, `askAddress`, `stepIds`
- `pendingChoice.autoAnswer.optionIds[]`: matches `^opt_[a-f0-9]{12}$`
- `nextSteps[]`: one of `choose`, `pick`, `back`, `save`, `run`, `cancel`, `wait`
- `lastEndpoint.endpoint`: one of `page-unreadable`, `content-unavailable`, `wall`, `session-start-refused`, `page-not-scrapable`, `rendering-unavailable`, `structure-none`, `structure-search-empty`, `structure-detection-failed`, `structure-budget-exhausted`, `form-none`, `form-detection-failed`, `ai-model-unavailable`, `ai-detection-failed`, `ai-found-nothing`, `pagination-inconclusive`, `pagination-unavailable`, `url-query-not-advancing`, `nested-detection-timeout`, `nested-detection-failed`, `field-naming-timeout`, `field-review-model-unavailable`, `field-review-failed`, `field-mapping-model-unavailable`, `field-mapping-failed`, `region-unreadable`, `detail-sample-unavailable`, `sample-not-repeating`, `sample-invisible`, `field-pick-not-landed`, `next-control-not-taken`, `next-control-not-advancing`, `option-pick-not-taken`, `pick-not-dispatched`, `compile-rejected`, `save-duplicate`, `save-failed`, `plan-limit`, `step-rejected`, `step-crashed`
- `lastEndpoint.group`: one of `readiness`, `structure`, `form`, `ai-detection`, `pagination`, `follow-up`, `detail`, `pick`, `finishing`, `step`
- `lastEndpoint.reason`: one of `content-unavailable`, `main-frame-timed-out`, `main-frame-failed`, `processing-budget`, `all-frames-failed`, `content-error`, `no-session`, `low-confidence`, `unknown-kind`, `unmappable`, `document-replaced`, `no-model`, `snapshot-unavailable`, `model-failed`, `transport-error`, `invalid-review`, `fields-changed`, `invalid-mapping`, `timed-out`, `detector-error`, `samples-apart`, `exclusion-kept`, `records-dropped`, `no-tighter-record`, `no-looser-record`, `no-table`, `samples-lost`, `lease-cap`, `no-background-rendering`, `draft-removed`, `draft-kept`, `click-refused`, `click-failed`, `click-unanswered`, `no-navigation`, `target-expired`, `target-detached`, `target-scope-changed`, `target-context-changed`, `region-not-found`
- `lastEndpoint.scrapeErrorCode`: one of `NO_ACTIVE_SESSION`, `TAB_UNAVAILABLE`, `TAB_NOT_SCRAPABLE`, `RECORDING_CONFLICT`, `BROWSER_UPGRADE_REQUIRED`, `FIELD_NAME_IN_USE`, `FIELD_NOT_FOUND`, `NOT_URL_LINK_FIELD`, `NO_SAMPLE_URL`, `NEXT_DETAIL_SAMPLE_UNAVAILABLE`, `SUBPAGE_CONTEXT_FAILED`, `DETAIL_DOCUMENT_UNSUPPORTED`, `PICKER_NOT_ACTIVE`, `BLOCK_NOT_FOUND`, `INVALID_INPUT`, `OPERATION_FAILED`, `SUBPAGE_NAVIGATION_TIMEOUT`, `PAGINATION_NOT_SET`, `NEXT_PAGE_BUTTON_NOT_SELECTED`, `PAGE_QUERY_PARAM_NOT_SET`, `RECORD_LIMIT_NOT_SET`, `FIELDS_REQUIRED`, `SESSION_STOPPED_DURING_START`, `CONTENT_UNAVAILABLE`, `STRUCTURE_DETECTION_TIMED_OUT`, `STRUCTURE_DETECTION_FAILED`, `STRUCTURE_DETECTION_BUDGET_EXCEEDED`, `STRUCTURE_DETECTION_ALL_FRAMES_FAILED`, `NO_REPEATING_BLOCK`, `SAMPLE_ELEMENT_INVISIBLE`, `WORKFLOW_COMPILE_FAILED`, `FINISH_IN_PROGRESS`, `UPLOAD_PAGE_NOT_REPLAYABLE`
- `lastEndpoint.fallbacks[]`: one of `detect-again`, `detect-with-ai`, `detect-form-fields`, `pick-sample-record`, `pick-page-fields`, `pick-detail-fields`, `page-content-only`, `next-detail-sample`, `choose-pagination-type`, `pick-again`, `back`, `wait-for-person`, `reopen-page`, `retry-save`, `agent-read`, `pick-next-control`, `add-sample-record`, `exclude-record`, `pick-tighter-record`, `pick-looser-record`, `pick-table`, `review-fields-with-ai`
- `auto.stoppedAt`: same values as input `choiceId`
- `auto.reason`: one of `wall`, `awaiting-page`, `taken-over`, `step-failed`, `detection-endpoint`, `no-data`, `no-recommendation`, `ambiguous-source`, `no-fields`, `fields-truncated`, `detail-pages-requested`, `name-required`, `not-auto-choice`, `changed`, `no-progress`, `time-budget`, `link-by-click`, `fields-not-found`, `fields-ambiguous`, `region-mismatch`, `choose-source`
- `auto.answered[].choiceId`: same values as input `choiceId`
- `auto.preview.fields[].labelSource`: same values as `pendingChoice.options[].labelSource`

## Guidance

Planning rules for this method: [`guidance/dsagent.wizard.md`](../guidance/dsagent.wizard.md).

## Contract

The complete lossless descriptor (full input and output schemas, every field description) is [`contracts/dsagent.wizard.choose.json`](../contracts/dsagent.wizard.choose.json); the live Extension stays authoritative (`dsagent_list_capabilities` with this exact method and `detail=invoke`). Results arrive as ToolOutput: check `ok` and `error` first; `data.data` holds the business result.
