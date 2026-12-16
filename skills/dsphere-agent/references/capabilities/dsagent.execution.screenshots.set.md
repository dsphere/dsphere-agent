# dsagent.execution.screenshots.set

**Change screenshots in a running workflow** · risk `reversible-write` · timeout 10000 ms · inline result ≤ 2048 bytes · concurrency `exclusive-target`

Change future screenshots at an existing save-page-screenshot node of your active run. Read screenshots.get first and pass expectedRevision; stale updates are refused. Requires an idempotency key.

## Invocation

Call `dsagent_invoke` with this shape. Replace every placeholder with a value from the user or a preceding result; add `instanceId` when more than one browser is online. Opaque ids and revisions come only from results.

```json
{
  "method": "dsagent.execution.screenshots.set",
  "args": {
    "executionId": "<executionId: supply a value matching the schema>",
    "nodeId": "<nodeId: supply a value matching the schema>",
    "expectedRevision": 0,
    "policy": {}
  },
  "idempotencyKey": "<fresh 8-128 character key you choose; reuse it only for an identical retry>"
}
```

## Inputs

An owned execution and its existing screenshot checkpoint.

| Field | Type | Required | Meaning |
|---|---|---|---|
| `executionId` | string (0–128 chars, pattern under Constraints) | yes | Execution returned by execution.run or wizard.run. |
| `nodeId` | string (0–128 chars, pattern under Constraints) | yes | Existing save-page-screenshot node ID from this workflow or execution progress. |
| `runToken` | string (0–128 chars, pattern under Constraints) |  | The run's ownership token, as dsagent.execution.run or dsagent.wizard.run returned it (shown once). Pass it when your b… |
| `expectedRevision` | integer (0…∞) | yes | Revision returned by screenshots.get or the last successful set. |
| `policy` | object {enabled, area, frequency} | yes | Nonempty partial update. Omitted settings remain unchanged. |

## Input constraints

Complete value lists and id patterns for the fields above (the contract file is authoritative).

- `executionId`: matches `^[A-Za-z0-9_.:-]{1,128}$`
- `nodeId`: matches `^[A-Za-z0-9_.:-]{1,128}$`
- `runToken`: matches `^[A-Za-z0-9_-]{16,128}$`
- `policy.area`: one of `full-page`, `viewport`
- `policy.frequency`: one of `every-pagination`, `once-per-detail-visit`

## Result fields (data.data)

Effective settings at one capture checkpoint in the active execution.

| Field | Type | Required | Meaning |
|---|---|---|---|
| `executionId` | string (0–128 chars, pattern under Constraints) |  | The active execution. |
| `nodeId` | string (0–128 chars, pattern under Constraints) |  | The existing screenshot checkpoint. |
| `revision` | integer (0…∞) |  | Use this revision for the next update. |
| `detail` | boolean |  | Whether once-per-detail-visit is supported here. |
| `policy` | object {enabled, area, frequency} |  | Effective policy for future captures. |

## Result constraints

Complete value lists and id patterns for the fields above (the contract file is authoritative).

- `executionId`: matches `^[A-Za-z0-9_.:-]{1,128}$`
- `nodeId`: matches `^[A-Za-z0-9_.:-]{1,128}$`

## Guidance

Planning rules for this method: [`guidance/dsagent.execution.md`](../guidance/dsagent.execution.md).

## Contract

The complete lossless descriptor (full input and output schemas, every field description) is [`contracts/dsagent.execution.screenshots.set.json`](../contracts/dsagent.execution.screenshots.set.json); the live Extension stays authoritative (`dsagent_list_capabilities` with this exact method and `detail=invoke`). Results arrive as ToolOutput: check `ok` and `error` first; `data.data` holds the business result.
