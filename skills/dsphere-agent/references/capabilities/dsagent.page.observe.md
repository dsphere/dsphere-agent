# dsagent.page.observe

**Observe browser page** · risk `read-sensitive` · timeout 35000 ms · inline result ≤ 196608 bytes · concurrency `shared-read`

Read bounded live evidence for the browser steps you plan. Consume the targets and revision already returned by page.action before reading again. For a needed refresh, pass that revision as baseRevision; unchanged means retain the prior targets and semantic text.

## Invocation

Call `dsagent_page_observe` with this shape: the arguments flat, no method/args wrapper. Replace every placeholder with a value from the user or a preceding result; add `instanceId` when more than one browser is online. Opaque ids and revisions come only from results.

```json
{
  "pageContextId": "<pageContextId: supply a value matching the schema>"
}
```

## Inputs

Opaque page context and observation mode for a bounded live page read.

| Field | Type | Required | Meaning |
|---|---|---|---|
| `pageContextId` | string (2–128 chars) | yes | Page context from dsagent.page.… |
| `observationMode` | enum: compact, dom |  | Use compact for semantic target… |
| `targetId` | string (1–128 chars) |  | Optional region: a target id a… |
| `expectedRevision` | string (1–128 chars) |  | The revision the targetId was p… |
| `baseRevision` | string (1–128 chars) |  | Optional prior revision used to… |
| `diagnostics` | array of enum: omitted-candidates (≤ 4) |  | omitted-candidates adds up to 4… |
| `detail` | enum: compact, full |  | full adds hidden same-origin li… |

## Input constraints

Complete value lists and id patterns for the fields above (the contract file is authoritative).

- `diagnostics[]`: one of `omitted-candidates`

## Result fields (data.data)

Bounded live page state and opaque semantic targets.

| Field | Type | Required | Meaning |
|---|---|---|---|
| `pageContextId` | string (0–128 chars) |  | Opaque observed page context. |
| `revision` | string (0–128 chars) |  | Current immutable page revision… |
| `baseRevision` | string (0–128 chars) |  | Base revision used to produce a… |
| `change` | enum: full, delta, unchanged |  | Whether the observation is a fu… |
| `url` | string (0–2048 chars) |  | Sanitized current page URL. |
| `title` | string (0–300 chars) |  | Bounded current page title. |
| `semanticText` | string (0–6000 chars) |  | Bounded visible semantic summar… |
| `semanticTextKind` | enum: page-prose, control-labels, surface |  | What semanticText is: the page'… |
| `challenge` | object {kind, handleTargetId, pictureTargetId, panelTargetId} |  | Present when the page shows a s… |
| `activeSurface` | object {kind, label, closeTargetId} |  | Present when a dialog or panel… |
| `omittedCandidates` | array of object {reason, hiddenBy, tag, text, inViewport} (≤ 40) |  | With diagnostics omitted-candid… |
| `backgroundControlCount` | integer (0…∞) |  | With activeSurface: declared co… |
| `visibleRecordCount` | integer (0…∞) |  | Records the page shows (list it… |
| `pageMessages` | array of string (0–160 chars) (≤ 4) |  | What the page says in its alert… |
| `documentStatus` | integer (100…599) |  | HTTP status of the loaded docum… |
| `dialogs` | array of object {kind, decision, policySource, at} (≤ 8) |  | The page's recent alert, confir… |
| `console` | object {errors, uncaught, rejections} |  | Page script error counts, diagn… |
| `truncation` | object {targets, extractable, semanticText, frames, detailDropped} |  | What the bounds cut from this o… |
| `hiddenLinks` | array of object {label, url} (≤ 20) |  | With detail full: same-origin n… |
| `tables` | array of object {id, kind, label, columns, columnCount, rowCount, …} (≤ 4) |  | With detail full: the page's da… |
| `pageSurfaces` | object {sequence, surfaces} |  | Live surface evidence from the… |
| `motion` | object {scope, animationCount, marqueeCount, carouselCount, heldCount, unpausableCount, …} |  | Current motion state; successfu… |
| `focusedCaret` | object {surface, textLength, selectionStart, selectionEnd, caret, selectedText, …} |  | Where the caret stands in the f… |
| `framePageSurfaces` | array of object {frameId, observed} (≤ 8) |  | Admitted child-frame surface mo… |
| `siteKnowledge` | object {site, controls, reading, pitfalls, states, personNote, …} |  | What earlier runs learned about… |
| `mediaPlayback` | object {scope, videoCount, playingCount, truncated} |  | Read-only playback state withou… |
| `pageMetrics` | object {viewportWidth, viewportHeight, scrollX, scrollY, pixelsAbove, pixelsBelow} |  | Viewport and scroll metrics use… |
| `targets` | object {mode, added, changed, removedTargetIds, commonCapabilities, groups} |  | Opaque semantic target snapshot… |
| `structure` | object {landmarks, headings, truncated} |  | The page outline (landmarks and… |
| `dom` | object {format, mode, baseRevision, content, truncated, scope, …} |  | Optional bounded sanitized DOM… |
| `region` | object {targetId, targets} |  | Present for a compact read limi… |
| `warnings` | array of object {code, message, nextActions, repeated, count, nextSteps} (≤ 2) |  | REPEATED_RECORDS_USE_WIZARD: sw… |
| … | 5 more fields in the contract | | |

## Result constraints

Complete value lists and id patterns for the fields above (the contract file is authoritative).

- `omittedCandidates[].hiddenBy`: one of `excluded`, `detached`, `css-hidden`, `no-box`, `hidden-attribute`, `aria-hidden`, `display-none`, `transparent`, `content-hidden`, `clipped`
- `pageSurfaces.surfaces[].broughtBy.eventType`: one of `press`, `click`, `double-click`, `context-click`, `hover`, `focus`, `key`, `input`, `drag`, `drop`, `wheel`
- `focusedCaret.formatting.block`: one of `p`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `li`, `blockquote`, `pre`, `td`, `th`, `div`, `section`
- `framePageSurfaces[].observed.surfaces[].broughtBy.eventType`: same values as `pageSurfaces.surfaces[].broughtBy.eventType`
- `siteKnowledge.pitfalls[].type`: one of `consent-wall`, `sign-in-wall`, `challenge-handoff`, `popup-overlay`, `search-needs-enter`, `hover-menu`, `opens-new-tab`, `lazy-load`, `infinite-scroll`, `slow-load`, `rate-limit`, `region-block`, `iframe`, `shadow-dom`, `date-picker`, `other`
- `targets.added[].capabilities[]`: one of `click`, `detect-form-fields`, `handle-dialog`, `dismiss`, `drag`, `drag-move`, `drag-press`, `drag-release`, `edit-text`, `fill-form`, `history-back`, `history-forward`, `hover`, `input`, `paste`, `press-key`, `scroll`, `select`, `set-checkbox`, `set-radio`, `reload`, `upload-file`, `load-options`, `detect-marquees`, `detect-videos`, `pause-marquees`, `pause-videos`, `play-videos`, `resume-marquees`, `detect-ads`, `remove-ads`
- `targets.changed[].capabilities[]`: same values as `targets.added[].capabilities[]`
- `structure.landmarks[].role`: one of `main`, `navigation`, `banner`, `contentinfo`, `complementary`, `search`, `form`, `region`, `dialog`, `tablist`
- `liveScript`: one of `allowed`, `not-allowed`
- `liveScriptReason`: one of `not-fast-mode`, `switch-off`, `product-page`, `not-task-page`, `wall`, `dialog`, `browser`, `page-policy`

## Guidance

Planning rules for this method: [`guidance/dsagent.page.md`](../guidance/dsagent.page.md).

## Contract

The complete lossless descriptor (full input and output schemas, every field description) is [`contracts/dsagent.page.observe.json`](../contracts/dsagent.page.observe.json); the live Extension stays authoritative (`dsagent_list_capabilities` with this exact method and `detail=invoke`). Results arrive as ToolOutput: check `ok` and `error` first; `data.data` holds the business result.
