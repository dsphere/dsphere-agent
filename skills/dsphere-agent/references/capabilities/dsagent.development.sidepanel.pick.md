# dsagent.development.sidepanel.pick

**Complete an armed side-panel element pick** · risk `reversible-write` · timeout 15000 ms · inline result ≤ 48000 bytes · concurrency `exclusive-browser`

Deliver a click on one observed page target to an element picker armed by the side panel (for example after clicking Pick Element on a repair sheet). Refuses if no element picker is active on that page, or if the target was not shown by a prior page read. Requires an idempotency key.

## Invocation

Call `dsagent_invoke` with this shape. Replace every placeholder with a value from the user or a preceding result; add `instanceId` when more than one browser is online. Opaque ids and revisions come only from results.

```json
{
  "method": "dsagent.development.sidepanel.pick",
  "args": {
    "pageContextId": "<pageContextId: supply a value matching the schema>",
    "targetId": "<targetId: supply a value matching the schema>",
    "targetRevision": "<targetRevision: supply a value matching the schema>"
  },
  "idempotencyKey": "<fresh 8-128 character key you choose; reuse it only for an identical retry>"
}
```

## Inputs

Closed side-panel element pick input.

| Field | Type | Required | Meaning |
|---|---|---|---|
| `pageContextId` | string (2–128 chars) | yes | The page where the side panel armed its element picker. |
| `targetId` | string (1–128 chars) | yes | An opaque page target id from dsagent.page.observe or dsagent.page.find. |
| `targetRevision` | string (1–128 chars) | yes | The page revision that returned targetId. |

## Result fields (data.data)

Result of delivering a pick to an armed element picker during development side-panel verification.

| Field | Type | Required | Meaning |
|---|---|---|---|
| `picked` | boolean |  | Whether the click was delivered to the armed element picker. |
| `observation` | object {panelId, revision, view, blockedByDialog, truncated, viewport, …} |  | Bounded, current evidence from the actual extension side-panel document. Only registered public labels are exposed. |

## Guidance

Planning rules for this method: [`guidance/dsagent.development.md`](../guidance/dsagent.development.md).

## Contract

The complete lossless descriptor (full input and output schemas, every field description) is [`contracts/dsagent.development.sidepanel.pick.json`](../contracts/dsagent.development.sidepanel.pick.json); the live Extension stays authoritative (`dsagent_list_capabilities` with this exact method and `detail=invoke`). Results arrive as ToolOutput: check `ok` and `error` first; `data.data` holds the business result.
