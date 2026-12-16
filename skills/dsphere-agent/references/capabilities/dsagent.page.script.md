# dsagent.page.script

**Run a short script of page actions** · risk `external-effect` · timeout 290000 ms · inline result ≤ 131072 bytes · concurrency `exclusive-target`

Runs a short JavaScript program in a sandbox in the extension on one page you have read. It provides page.* functions (each with the single call's checks), input, log and sleep. It has no network, cookies, storage or timers. Returns status, value, logs, step receipts and the ended page.

## Invocation

Call `dsagent_page_script` with this shape: the arguments flat, no method/args wrapper. Replace every placeholder with a value from the user or a preceding result; add `instanceId` when more than one browser is online. Opaque ids and revisions come only from results.

```json
{
  "pageContextId": "<pageContextId: supply a value matching the schema>",
  "description": "<description: supply a value matching the schema>",
  "source": "<source: supply a value matching the schema>",
  "idempotencyKey": "<fresh 8-128 character key you choose; reuse it only for an identical retry>"
}
```

## Inputs

The page, what the script does in words, its source and optional input and limits.

| Field | Type | Required | Meaning |
|---|---|---|---|
| `taskDescription` | string (1–2000 chars) |  | The person’s full request is required when starting work on a task. Describe what to do, where and with which data. DSp… |
| `taskMode` | enum: auto, continue |  | continue for your own skill, workflow or plan of several steps; auto (the default) for a request of one step. With cont… |
| `taskSteps` | array of string (1–160 chars) (≤ 30) |  | With taskMode continue: your steps in order. Name them as your skill lists them; DSphere shows them as the task checkli… |
| `taskSpeed` | enum: fast, standard |  | fast: this one result only, no workflow kept. Choose it when the person wants the result quickly; the task is not asked… |
| `pageContextId` | string (2–128 chars) | yes | Opaque page context from dsagent.pages.list or dsagent.page.open. The script works on this page only; it cannot open pa… |
| `description` | string (1–120 chars) | yes | Describe this script for the activity card and page, and also pass taskDescription if this starts a task. For example,… |
| `source` | string (1–16384 chars) | yes | An async function body: ≤16384 UTF-8 bytes, t=(await page.find(words, {role})).matches[0], await page.click(t), page.in… |
| `input` | object |  | Optional JSON object (at most 8192 bytes), available read-only as the global input. |
| `maxSteps` | integer (1…200) |  | Most page calls: default 30, at most 60, or 200 in a fast-mode task. One more ends it with step-limit; a standard task… |
| `timeoutMs` | integer (1000…280000) |  | Script time: default 60000, at most 120000, or 280000 in a fast-mode task. A page call already sent finishes first; a s… |

## Result fields (data.data)

How the script ended, its value, logs, step receipts and the ended page.

| Field | Type | Required | Meaning |
|---|---|---|---|
| `status` | enum (7 values, listed under Constraints) |  | completed: it returned; failed: a page call failed and the script did not catch it; script-error: the code itself faile… |
| `pageContextId` | string (0–128 chars) |  | The page the script ran on. |
| `outcomeUnknown` | boolean |  | An earlier operation may still take effect, even when completed. Never repeat it. Verify with a read or ask the person… |
| `value` | any |  | On completed: the returned JSON value (at most 32768 bytes). |
| `logs` | array of string (≤ 100) |  | log() lines in order (at most 100 lines and 8192 bytes; a last line says when more were cut). |
| `steps` | array of object {index, call, action, targetId, outcome, code, …} (≤ 200) |  | One receipt per page call, in order. |
| `error` | object {code, businessCode, reason, name, message, line, …} |  | Present unless status is completed. |
| `final` | object {revision, url, title, change, semanticText, semanticTextKind, …} |  | The compact view of the page when the script ended; plan the next call from it. In a fast-mode task only where the page… |
| `taskNotice` | object {code, previousTaskId, hint} |  | Present when this call's new taskDescription started a separate task on a page your other running task holds. |
| `task` | object {speed, speedSetBy, warnings} |  | Present on the call that starts your task, and when a taskSpeed you passed did not apply: the speed the task runs at. |

## Result constraints

Complete value lists and id patterns for the fields above (the contract file is authoritative).

- `status`: one of `completed`, `failed`, `script-error`, `stopped`, `needs-person`, `timed-out`, `step-limit`
- `steps[].call`: one of `find`, `act`, `actions`, `click`, `input`, `press`, `select`, `scroll`, `hover`, `waitFor`, `observe`, `readText`, `dom`, `saveRows`, `evaluate`
- `steps[].reason`: one of `not-fast-mode`, `switch-off`, `product-page`, `not-task-page`, `wall`, `dialog`, `browser`, `page-policy`
- `error.reason`: same values as `steps[].reason`
- `final.targets.added[].capabilities[]`: one of `click`, `detect-form-fields`, `handle-dialog`, `dismiss`, `drag`, `drag-move`, `drag-press`, `drag-release`, `edit-text`, `fill-form`, `history-back`, `history-forward`, `hover`, `input`, `paste`, `press-key`, `scroll`, `select`, `set-checkbox`, `set-radio`, `reload`, `upload-file`, `load-options`, `detect-marquees`, `detect-videos`, `pause-marquees`, `pause-videos`, `play-videos`, `resume-marquees`, `detect-ads`, `remove-ads`
- `final.targets.changed[].capabilities[]`: same values as `final.targets.added[].capabilities[]`

## Guidance

Planning rules for this method: [`guidance/dsagent.page.md`](../guidance/dsagent.page.md).

## Contract

The complete lossless descriptor (full input and output schemas, every field description) is [`contracts/dsagent.page.script.json`](../contracts/dsagent.page.script.json); the live Extension stays authoritative (`dsagent_list_capabilities` with this exact method and `detail=invoke`). Results arrive as ToolOutput: check `ok` and `error` first; `data.data` holds the business result.
