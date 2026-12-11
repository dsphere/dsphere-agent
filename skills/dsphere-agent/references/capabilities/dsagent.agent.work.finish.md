# dsagent.agent.work.finish

**Finish my browser task** · risk `reversible-write` · timeout 30000 ms · inline result ≤ 65536 bytes · concurrency `exclusive-target`

Ends your task with its verified outcome, and with keep closes its pages in the same call: pass keep [] to close every page the task opened, or name the pages to leave open for the person.

## Invocation

Call `dsagent_invoke` with this shape. Replace every placeholder with a value from the user or a preceding result; add `instanceId` when more than one browser is online. Opaque ids and revisions come only from results.

```json
{
  "method": "dsagent.agent.work.finish",
  "args": {
    "pageContextId": "<pageContextId>",
    "status": "succeeded",
    "keep": []
  },
  "idempotencyKey": "<fresh 8-128 character key you choose; reuse it only for an identical retry>"
}
```

## Inputs

The page identifying your task, its verified terminal outcome, and the pages to keep.

| Field | Type | Required | Meaning |
|---|---|---|---|
| `pageContextId` | string (1–128 chars) |  | A page of the task you are finishing. Required whenever the task holds a page; leave it out only when your latest task,… |
| `status` | enum: succeeded, failed, cancelled, completed | yes | The outcome you verified for this task: succeeded, failed or cancelled (a deliberate pause or a stop the person asked f… |
| `keep` | array of string (1–128 chars) (≤ 32) |  | Close the task's other pages now: [] closes them all, listed pages stay open for the person. Omit for the 60-second cou… |
| `reason` | enum (19 values, listed under Constraints) |  | With status failed: what stopped the task, the closest of these. run-failed is only for a DSphere workflow run this tas… |
| `missingArea` | enum: accounts, page, wizard, files, workflows, settings |  | With status failed, mostly beside reason not-supported: the DSphere area you found missing (accounts and sign-in, page… |
| `compileRun` | boolean |  | Return run: this task's verified page steps compiled into Playwright-style scripts for dsagent.page.script, one per pag… |

## Input constraints

Complete value lists and id patterns for the fields above (the contract file is authoritative).

- `reason`: one of `sign-in-required`, `verification-required`, `site-error`, `site-refused`, `permission-missing`, `control-not-found`, `action-no-effect`, `unexpected-result`, `data-not-found`, `data-incomplete`, `wizard-failed`, `run-failed`, `file-failed`, `call-refused`, `browser-unavailable`, `limit-reached`, `input-missing`, `not-supported`, `other`

## Result fields (data.data)

The recorded terminal outcome of this task, and what keep closed.

| Field | Type | Required | Meaning |
|---|---|---|---|
| `status` | enum: succeeded, failed, cancelled, interrupted |  | The terminal status recorded for this task. |
| `closedPages` | integer (0…∞) |  | With keep: how many of the task's pages this call closed. |
| `keptPages` | array of string (0–128 chars) (≤ 32) |  | With keep: the kept pages that are this task's and still open; a name that is not one is left out. |
| `run` | object {pages, steps, notes} |  | With compileRun: the task's verified steps as replay scripts. |
| `siteKnowledgeAsk` | object {note, sites} |  | Present (on the reply that hands the task its data, and on the finish) when this task used a site no earlier run taught… |
| `hint` | string (0–160 chars) |  | Present only on a failed finish whose reason was missing or not a listed word, or was not-supported without missingArea… |
| `wallNote` | string (0–80 chars) |  | Present only when this task reported the finished page not a wall (dsagent.page.auth.not-a-wall): when it did. The fini… |
| `heldPages` | array of string (0–128 chars) (≤ 64) |  | With keep, when any: the task's pages left open because something still holds them, such as a sign-in or verification w… |
| `retryNote` | string (0–200 chars) |  | Present only when a call of this task was refused shortly before this finish with a refusal the reply marked retryable,… |
| `signInNote` | string (0–160 chars) |  | Present only on a failed finish with reason sign-in-required of a page whose open said signed in with no wall, when no… |

## Guidance

Planning rules for this method: [`guidance/dsagent.agent.md`](../guidance/dsagent.agent.md).

## Contract

The complete lossless descriptor (full input and output schemas, every field description) is [`contracts/dsagent.agent.work.finish.json`](../contracts/dsagent.agent.work.finish.json); the live Extension stays authoritative (`dsagent_list_capabilities` with this exact method and `detail=invoke`). Results arrive as ToolOutput: check `ok` and `error` first; `data.data` holds the business result.
