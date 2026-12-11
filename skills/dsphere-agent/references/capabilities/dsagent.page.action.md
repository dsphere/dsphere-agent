# dsagent.page.action

**Act on browser page target** · risk `external-effect` · timeout 45000 ms · inline result ≤ 131072 bytes · concurrency `exclusive-target`

Execute one planned atomic action (see the action enum: click, input, hover, scroll, press-key, select, …) on an opaque target you read; expectedRevision is optional. A target that changed since your read is refused before dispatch; the receipt carries the page delta to plan the next step from.

## Invocation

Call `dsagent_page_act` with this shape: the arguments flat, no method/args wrapper. Replace every placeholder with a value from the user or a preceding result; add `instanceId` when more than one browser is online. Opaque ids and revisions come only from results.

```json
{
  "pageContextId": "<pageContextId>",
  "targetId": "<targetId>",
  "action": "click",
  "idempotencyKey": "<fresh 8-128 character key you choose; reuse it only for an identical retry>"
}
```

## Inputs

Opaque target binding, optional revision, and bounded parameters for one external atomic page action.

| Field | Type | Required | Meaning |
|---|---|---|---|
| `taskDescription` | string (1–2000 chars) |  | The person’s reques… |
| `taskMode` | enum: auto, continue |  | continue for your o… |
| `taskSteps` | array of string (1–160 chars) (≤ 30) |  | With taskMode conti… |
| `taskSpeed` | enum: fast, standard |  | fast: this one resu… |
| `recording` | enum: create-workflow, continue-without-recording |  | Your own answer to… |
| `pageContextId` | string (2–128 chars) | yes | Page context from d… |
| `targetId` | string (1–128 chars) |  | A target id a reply… |
| `expectedRevision` | string (1–128 chars) |  | Optional. The revis… |
| `action` | enum (31 values, listed under Constraints) | yes | A target capability… |
| `waitAfter` | object {until, timeoutMs, targetId, text, surfaceId} |  | Optional: a dsagent… |
| `expect` | enum (8 values, listed under Constraints) |  | Optional effect the… |
| `clickType` | enum: click, dblclick, rightclick, middleclick |  | Optional click vari… |
| `modifiers` | object {ctrl, shift, alt, meta} |  | Optional modifier k… |
| `offset` | object {dx, dy} |  | Optional point insi… |
| `dialogAction` | enum: accept, dismiss, native |  | How the page's next… |
| `promptText` | string (0–2000 chars) |  | With handle-dialog,… |
| `kind` | enum: page, unload |  | page (default): ale… |
| `scope` | enum: next, session |  | next (default): the… |
| `dropTargetId` | string (1–128 chars) |  | With drag: a target… |
| `delta` | object {dx, dy} |  | With drag: the pixe… |
| `find` | string (1–2000 chars) |  | With edit-text: The… |
| `occurrence` | integer (1…1000) |  | Which match of find… |
| `operation` | enum (8 values, listed under Constraints) |  | replace: put text i… |
| `lineBreaks` | enum: auto, paragraphs, soft |  | In a rich editor (a… |
| `format` | object {bold, italic, underline} |  | With set-format: th… |
| `text` | string (0–8000 chars) |  | With edit-text: The… |
| `formFields` | array of object {fieldId, targetId, value, checked, selections} (≤ 30) |  | With fill-form: the… |
| `value` | string (0–8000 chars) |  | With input: Text va… |
| `uploadId` | string (36–36 chars, pattern under Constraints) |  | With upload-file: t… |
| `html` | string (1–100000 chars) |  | With paste: rich te… |
| `plainText` | string (1–100000 chars) |  | With paste, optiona… |
| `key` | enum (65 values, listed under Constraints) |  | Key or modifier cho… |
| … | 14 more fields in the contract | | |

## Input constraints

Complete value lists and id patterns for the fields above (the contract file is authoritative).

- `action`: one of `click`, `detect-form-fields`, `handle-dialog`, `dismiss`, `drag`, `drag-move`, `drag-press`, `drag-release`, `edit-text`, `fill-form`, `history-back`, `history-forward`, `hover`, `input`, `paste`, `press-key`, `scroll`, `select`, `set-checkbox`, `set-radio`, `reload`, `upload-file`, `load-options`, `detect-marquees`, `detect-videos`, `pause-marquees`, `pause-videos`, `play-videos`, `resume-marquees`, `detect-ads`, `remove-ads`
- `waitAfter.until`: one of `revision-changed`, `target-present`, `target-absent`, `target-enabled`, `target-disabled`, `text-present`, `text-absent`, `url-changed`, `settled`, `surface-closed`, `authentication-cleared`, `download`
- `expect`: one of `navigates`, `opens-panel`, `closes-panel`, `value-set`, `list-grows`, `text-present`, `target-gone`, `download-starts`
- `operation`: one of `replace`, `insert-before`, `insert-after`, `delete`, `select`, `place-caret-before`, `place-caret-after`, `set-format`
- `formFields[].fieldId`: matches `^fld-[0-9a-f]{12}$`
- `uploadId`: matches `^upl_[0-9a-f]{32}$`
- `key`: one of `Enter`, `Escape`, `Tab`, `Backspace`, `Delete`, `Space`, `ArrowUp`, `ArrowDown`, `ArrowLeft`, `ArrowRight`, `Home`, `End`, `PageUp`, `PageDown`, `Control+0`, `Control+1`, `Control+2`, `Control+3`, `Control+4`, `Control+5`, `Control+6`, `Control+7`, `Control+8`, `Control+9`, `Meta+0`, `Meta+1`, `Meta+2`, `Meta+3`, `Meta+4`, `Meta+5`, `Meta+6`, `Meta+7`, `Meta+8`, `Meta+9`, `Shift+Tab`, `Control+a`, `Control+c`, `Control+v`, `Control+x`, `Control+z`, `Control+Enter`, `Shift+Enter`, `Shift+ArrowLeft`, `Shift+ArrowRight`, `Shift+ArrowUp`, `Shift+ArrowDown`, `Shift+Home`, `Shift+End`, `Control+ArrowLeft`, `Control+ArrowRight`, `Control+Home`, `Control+End`, `Control+Shift+ArrowLeft`, `Control+Shift+ArrowRight`, `Control+Shift+Home`, `Control+Shift+End`, `Control+Backspace`, `Control+Delete`, `Control+b`, `Control+i`, `Control+u`, `Control+Shift+z`, `Control+y`, `/`, `?`
- `scrollTo`: one of `top`, `bottom`, `next-viewport`, `previous-viewport`
- `axis`: one of `y`, `x`
- `selectBy`: one of `value`, `text`, `index`
- `uploadIds[]`: matches `^upl_[0-9a-f]{32}$`
- `slotEffect`: one of `replace`
- `level`: one of `basic`, `standard`, `aggressive`

## Result fields (data.data)

Verified action receipt: a delta of the page the action left in place, or the compact view of the page it navigated to…

| Field | Type | Required | Meaning |
|---|---|---|---|
| `pageSurfaces` | object {sequence, surfaces} |  | Live surface eviden… |
| `motion` | object {scope, animationCount, marqueeCount, carouselCount, heldCount, unpausableCount, …} |  | Current motion stat… |
| `focusedCaret` | object {surface, textLength, selectionStart, selectionEnd, caret, selectedText, …} |  | Where the caret sta… |
| `framePageSurfaces` | array of object {frameId, observed} (≤ 8) |  | Admitted child-fram… |
| `pageSurfacesUnchanged` | enum: true |  | The open surfaces a… |
| `timing` | object {startedAt, durationMs, stages} |  | Measured shared own… |
| `operationResult` | one of 13: object {fields, fieldCount, truncated} / object {filled, requiredEmpty, fieldCount} / object {pasted, handledBy, caretPlacement, elementsAdded, imagesInserted, textAdded, …} / object {uploadState, path, fileDelivery, fileName, sizeBytes, fileCount, …} / object {options, reclassifyAs} / object {operation, animationCount, marqueeCount, carouselCount, heldCount, runningCount, …} / object {operation, videoCount, playingCount, truncated} / object {operation, animationCount, marqueeCount, carouselCount, heldCount, runningCount, …} / object {operation, videoCount, playingCount, pausedCount, truncated} / object {operation, videoCount, playingCount, playedCount, truncated} / object {operation, animationCount, marqueeCount, carouselCount, heldCount, runningCount, …} / object {operation, count, protectedSkips, truncated} / object {operation, removedCount, remaining, protectedSkips, truncated, persistent, …} |  | Bounded result publ… |
| `pageContextId` | string (0–128 chars) |  | Page context on whi… |
| `targetId` | string (0–128 chars) |  | Opaque target selec… |
| `action` | enum (31 values, listed under Constraints) |  | Atomic action that… |
| `success` | boolean |  | Whether the Extensi… |
| `verdict` | enum: achieved, not-achieved, unknown |  | Whether the goal wa… |
| `why` | string (0–160 chars) |  | The verdict in one… |
| `nextActions` | array of object {tool, method, args} (≤ 3) |  | With not-achieved o… |
| `situation` | enum (13 values, listed under Constraints) |  | What unexpected hap… |
| `detail` | string (0–1000 chars) |  | Bounded action rece… |
| `previousRevision` | string (0–128 chars) |  | Revision verified i… |
| `revision` | string (0–128 chars) |  | Page revision obser… |
| `change` | enum: full, delta, unchanged |  | Observed page chang… |
| `url` | string (0–2048 chars) |  | Sanitized page URL… |
| `title` | string (0–300 chars) |  | Bounded page title… |
| `semanticText` | string (0–6000 chars) |  | Already collected b… |
| `semanticTextKind` | enum: page-prose, control-labels, surface |  | With a new page's c… |
| `semanticTextTruncated` | enum: true |  | With a new page's c… |
| `activeSurface` | object {kind, label, closeTargetId} |  | Present when a dial… |
| `visibleRecordCount` | integer (0…∞) |  | Records the page sh… |
| `challenge` | object {kind, handleTargetId, pictureTargetId, panelTargetId} |  | Present when the pa… |
| `pageMessages` | array of string (0–160 chars) (≤ 4) |  | What the page says… |
| `documentStatus` | integer (100…599) |  | HTTP status of the… |
| `pageMetrics` | object {viewportWidth, viewportHeight, scrollX, scrollY, pixelsAbove, pixelsBelow} |  | With a new page's c… |
| `contentVerified` | boolean |  | Optional receipt fl… |
| `effect` | object {kind, confidence, evidence, surfaceId, closeTargetId, message} |  | What the page did a… |
| … | 37 more fields in the contract | | |

## Result constraints

Complete value lists and id patterns for the fields above (the contract file is authoritative).

- `pageSurfaces.surfaces[].broughtBy.eventType`: one of `press`, `click`, `double-click`, `context-click`, `hover`, `focus`, `key`, `input`, `drag`, `drop`, `wheel`
- `focusedCaret.formatting.block`: one of `p`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `li`, `blockquote`, `pre`, `td`, `th`, `div`, `section`
- `framePageSurfaces[].observed.surfaces[].broughtBy.eventType`: same values as `pageSurfaces.surfaces[].broughtBy.eventType`
- `operationResult.fields[].fieldId`: matches `^fld-[0-9a-f]{12}$`
- `action`: same values as input `action`
- `situation`: one of `sign-in-wall`, `challenge`, `dialog-open`, `new-tab-opened`, `target-stale`, `no-effect`, `rate-limited`, `run-paused`, `run-ended-partial`, `run-ended`, `wizard-waiting`, `browser-reloading`, `task-ended`
- `effect.kind`: one of `navigated`, `surface-opened`, `surface-closed`, `region-shown`, `region-hidden`, `value-changed`, `state-changed`, `media`, `download`, `message-shown`, `none`
- `pageUnchanged`: one of `true`
- `pageSettled`: one of `false`
- `backgroundRendering`: one of `unavailable`
- `writes`: one of `true`
- `playbackResumed`: one of `true`
- `disclosureChange`: one of `target-removed`, `state-changed`, `label-changed`, `content-expanded`, `content-collapsed`, `content-changed`
- `downloadState`: one of `complete`, `in_progress`, `interrupted`
- `waitAfter.until`: same values as input `waitAfter.until`
- `wizardStep`: one of `not-recorded`
- `targets.added[].capabilities[]`: same values as input `action`
- `targets.changed[].capabilities[]`: same values as input `action`

## Guidance

Planning rules for this method: [`guidance/dsagent.page.md`](../guidance/dsagent.page.md).

## Contract

The complete lossless descriptor (full input and output schemas, every field description) is [`contracts/dsagent.page.action.json`](../contracts/dsagent.page.action.json); the live Extension stays authoritative (`dsagent_list_capabilities` with this exact method and `detail=invoke`). Results arrive as ToolOutput: check `ok` and `error` first; `data.data` holds the business result.
