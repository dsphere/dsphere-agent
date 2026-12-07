# dsagent.page.open

**Open a web page** · risk `reversible-write` · timeout 150000 ms · inline result ≤ 49152 bytes · concurrency `exclusive-target`

Use the default user session for every agent task, preserving the person's existing website sign-ins.

## Invocation

Call `dsagent_page_open` with this shape: the arguments flat, no method/args wrapper. Replace every placeholder with a value from the user or a preceding result; add `instanceId` when more than one browser is online. Opaque ids and revisions come only from results.

```json
{
  "url": "<url: supply a value matching the schema>",
  "idempotencyKey": "<fresh 8-128 character key you choose; reuse it only for an identical retry>"
}
```

## Inputs

The page to open and where.

| Field | Type | Required | Meaning |
|---|---|---|---|
| `url` | string (8–2048 chars, pattern under Constraints) | yes | Only the exact HTTP(S) URL supplied by the user… |
| `pageContextId` | string (2–128 chars) |  | Optional page from dsagent.pages.list whose win… |
| `sessionGroup` | enum: default, new, previous |  | Which browser session the page opens in. defaul… |
| `sessionName` | string (0–40 chars, pattern under Constraints) |  | The session's name: lowercase letters, digits a… |
| `windowPlacement` | enum: shared-window, new-window |  | Where a named session's tab group opens with it… |
| `accountId` | string (0–128 chars, pattern under Constraints) |  | Account id from dsagent.app.accounts.list or ds… |
| `taskDescription` | string (1–2000 chars) |  | The person’s request in detail, as you would te… |
| `taskKind` | enum: browser, collection |  | browser (default) or collection; both ask wheth… |
| `recording` | enum: create-workflow, continue-without-recording |  | Your own answer to the keep-a-workflow question… |
| `taskMode` | enum: auto, continue |  | continue for your own skill, workflow or plan o… |
| `taskSteps` | array of string (1–160 chars) (≤ 30) |  | With taskMode continue: your steps in order. Na… |
| `taskSpeed` | enum: fast, standard |  | fast: this one result only, no workflow kept. C… |
| `waitUntil` | enum: settled |  | Optional: settled waits up to 10 s, as dsagent.… |

## Input constraints

Complete value lists and id patterns for the fields above (the contract file is authoritative).

- `url`: matches `^https?://`
- `sessionName`: matches `^[a-z0-9][a-z0-9-]{0,39}$`
- `accountId`: matches `^acct_[0-9a-f]{16,128}$`

## Result fields (data.data)

The opened page and its first compact view (absent when the page could not be read, or on a replayed key after a restar…

| Field | Type | Required | Meaning |
|---|---|---|---|
| `pageContextId` | string (0–128 chars) |  | Opaque context of the opened page, accepted by… |
| `url` | string (0–2048 chars) |  | Sanitized URL the page loaded (after redirects)… |
| `title` | string (0–300 chars) |  | Bounded page title. |
| `sessionName` | string (0–40 chars) |  | The named session the page opened in (sessionGr… |
| `accountId` | string (0–128 chars) |  | The application account whose session the page… |
| `accountSite` | enum: own, other |  | With accountId: own (the account's site; also w… |
| `revision` | string (0–128 chars) |  | The revision of the opened page from the read t… |
| `rendered` | boolean |  | False when the browser is not drawing the page… |
| `settled` | boolean |  | With waitUntil settled: whether the page went q… |
| `recording` | object {status, keepWorkflow, answeredBy, endedBy, requestId, wizardId, …} |  | Task recording choice. While pending or startin… |
| `browserSession` | object {session, site, state, accountLabel, observedAccountLabel, otherSignedInSessions, …} |  | The browser session this page opened in and the… |
| `nextActions` | array of object {tool, method, args} (≤ 3) |  | Only when browserSession says this session need… |
| `siteKnowledge` | object {site, controls, reading, pitfalls, states, personNote, …} |  | What earlier runs learned about this site: know… |
| `change` | enum: full, delta, unchanged |  | full: the targets are the page's whole on-scree… |
| `semanticText` | string (0–6000 chars) |  | The start of the page's visible text (up to 200… |
| `semanticTextKind` | enum: page-prose, control-labels, surface |  | What semanticText is: the page's prose, the lab… |
| `semanticTextTruncated` | enum: true |  | Present when the page has more text than semant… |
| `activeSurface` | object {kind, label, closeTargetId} |  | Present when a dialog or panel bounds the targe… |
| `visibleRecordCount` | integer (0…∞) |  | Records the page shows (list items, rows, repea… |
| `challenge` | object {kind, handleTargetId, pictureTargetId, panelTargetId} |  | Present when the page shows a slider check, fou… |
| `pageMessages` | array of string (0–160 chars) (≤ 4) |  | What the page says in its alert, status and liv… |
| `documentStatus` | integer (100…599) |  | HTTP status of the loaded document (404, 429, 5… |
| `pageMetrics` | object {viewportWidth, viewportHeight, scrollX, scrollY, pixelsAbove, pixelsBelow} |  | Viewport and scroll metrics used for bounded na… |
| `targets` | object {mode, added, changed, removedTargetIds, commonCapabilities, groups} |  | Opaque semantic targets of the page. |
| `omittedTargets` | integer (1…∞) |  | Present when the page has more targets than are… |
| `warnings` | array of object {code, message, nextActions} (≤ 1) |  | Typed advice from DSphere, never page text. STE… |
| `taskNotice` | object {code, previousTaskId, hint} |  | Present when this call's new taskDescription st… |
| `task` | object {speed, speedSetBy, warnings} |  | Present on the call that starts your task, and… |
| `authentication` | object {status, type, confidence, retryAfterMs, waitingOn, attemptsLeft, …} |  | The sign-in monitor's verdict on the page: stat… |
| `liveScript` | enum: allowed, not-allowed |  | Fast-mode tasks only: whether page.evaluate() i… |
| `liveScriptReason` | enum (8 values, listed under Constraints) |  | With liveScript not-allowed: why. switch-off: t… |
| `siteResponsiveness` | object {verdict, reason, host, medianWaitMs, stalledRequests, failedRequests, …} |  | Present only while something is wrong with how… |

## Result constraints

Complete value lists and id patterns for the fields above (the contract file is authoritative).

- `siteKnowledge.pitfalls[].type`: one of `consent-wall`, `sign-in-wall`, `challenge-handoff`, `popup-overlay`, `search-needs-enter`, `hover-menu`, `opens-new-tab`, `lazy-load`, `infinite-scroll`, `slow-load`, `rate-limit`, `region-block`, `iframe`, `shadow-dom`, `date-picker`, `other`
- `targets.added[].capabilities[]`: one of `click`, `detect-form-fields`, `handle-dialog`, `dismiss`, `drag`, `drag-move`, `drag-press`, `drag-release`, `edit-text`, `fill-form`, `history-back`, `history-forward`, `hover`, `input`, `paste`, `press-key`, `scroll`, `select`, `set-checkbox`, `set-radio`, `reload`, `upload-file`, `load-options`, `detect-marquees`, `detect-videos`, `pause-marquees`, `pause-videos`, `play-videos`, `resume-marquees`, `detect-ads`, `remove-ads`
- `targets.changed[].capabilities[]`: same values as `targets.added[].capabilities[]`
- `liveScriptReason`: one of `not-fast-mode`, `switch-off`, `product-page`, `not-task-page`, `wall`, `dialog`, `browser`, `page-policy`

## Guidance

Planning rules for this method: [`guidance/dsagent.page.md`](../guidance/dsagent.page.md).

## Contract

The complete lossless descriptor (full input and output schemas, every field description) is [`contracts/dsagent.page.open.json`](../contracts/dsagent.page.open.json); the live Extension stays authoritative (`dsagent_list_capabilities` with this exact method and `detail=invoke`). Results arrive as ToolOutput: check `ok` and `error` first; `data.data` holds the business result.
