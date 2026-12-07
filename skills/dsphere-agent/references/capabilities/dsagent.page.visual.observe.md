# dsagent.page.visual.observe

**Observe browser page visually** · risk `read-sensitive` · timeout 20000 ms · inline result ≤ 16384 bytes · concurrency `shared-read`

Return one bounded JPEG of the viewport or one opaque target as MCP image content. No watermark by default; external agents may explicitly select watermark.fields. Use only when text evidence is insufficient; never use the image as an action coordinate source.

## Invocation

Call `dsagent_read` with this shape (a read: no idempotencyKey, may run beside other reads; `dsagent_invoke` accepts it too). Replace every placeholder with a value from the user or a preceding result; add `instanceId` when more than one browser is online. Opaque ids and revisions come only from results.

```json
{
  "method": "dsagent.page.visual.observe",
  "args": {
    "pageContextId": "<pageContextId: supply a value matching the schema>"
  }
}
```

## Inputs

Revision-bound request for one owner-controlled viewport or target image.

| Field | Type | Required | Meaning |
|---|---|---|---|
| `pageContextId` | string (2–128 chars) | yes | Page context from dsagent.page.open, dsagent.pages.list or a receipt's destinationPageContextId. |
| `expectedRevision` | string (1–128 chars) |  | Optional revision the image is bound to; omitted, your newest read (listing targetId, if given), else the current page. |
| `targetId` | string (1–128 chars) |  | Optional target id a reply gave you. When present, the Extension computes a target-local crop; callers cannot provide c… |
| `ruler` | boolean |  | Optional, default false; only with targetId (refused without one). True draws a thin semi-transparent ruler along the t… |
| `watermark` | one of 2: enum: false / object {fields} |  | External agents only. Omit or false for the original image. Example: {"fields":["timestamp"]} displays only the millise… |

## Input constraints

Complete value lists and id patterns for the fields above (the contract file is authoritative).

- `watermark.fields[]`: one of `timestamp`, `time`, `timezone`, `ip`, `location`, `url`, `user`, `organization`, `browser`, `os`, `baseVersion`, `bizVersion`, `agentVersion`, `dimensions`, `id`, `logo`

## Result fields (data.data)

Structured receipt paired with exactly one MCP ImageContent block.

| Field | Type | Required | Meaning |
|---|---|---|---|
| `pageContextId` | string (0–128 chars) |  | Opaque observed page context. |
| `revision` | string (0–128 chars) |  | Revision shared by the structured receipt and image content. |
| `scope` | enum: viewport, target |  | Whether the image contains the current viewport or an owner-controlled target crop. |
| `targetId` | string (0–128 chars) |  | Opaque target ID for a target-scoped image. |
| `visual` | object {mediaType, sourceVerified, geometryVerified, width, height, sizeBytes, …} |  | Bounded quality receipt for the separately returned MCP image content. |
| `authentication` | object {status, type, confidence, retryAfterMs, waitingOn, attemptsLeft, …} |  | The sign-in monitor's verdict on the page: status no-wall when it checked and found none (absent when it could not chec… |

## Guidance

Planning rules for this method: [`guidance/dsagent.page.md`](../guidance/dsagent.page.md).

## Contract

The complete lossless descriptor (full input and output schemas, every field description) is [`contracts/dsagent.page.visual.observe.json`](../contracts/dsagent.page.visual.observe.json); the live Extension stays authoritative (`dsagent_list_capabilities` with this exact method and `detail=invoke`). Results arrive as ToolOutput: check `ok` and `error` first; `data.data` holds the business result.
