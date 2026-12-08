# dsagent.execution.checkpoint.get

**Inspect saved checkpoint** · risk `read-sensitive` · timeout 10000 ms · inline result ≤ 262144 bytes · concurrency `shared-read`

Check whether an incomplete execution can resume from its local checkpoint. No page content, variables or record values are returned.

## Invocation

Call `dsagent_read` with this shape (a read: no idempotencyKey, may run beside other reads; `dsagent_invoke` accepts it too). Replace every placeholder with a value from the user or a preceding result; add `instanceId` when more than one browser is online. Opaque ids and revisions come only from results.

```json
{
  "method": "dsagent.execution.checkpoint.get",
  "args": {
    "executionId": "<executionId: supply a value matching the schema>"
  }
}
```

## Inputs

Incomplete execution whose local checkpoint should be inspected.

| Field | Type | Required | Meaning |
|---|---|---|---|
| `executionId` | string (0–128 chars) | yes | Incomplete execution on this device. |

## Result fields (data.data)

Bounded checkpoint availability and position metadata.

| Field | Type | Required | Meaning |
|---|---|---|---|
| `available` | boolean |  | Whether a saved checkpoint is usable. |
| `reasonCode` | string (0–64 chars) |  | Typed reason when unavailable. |
| `savedAt` | number |  | Local checkpoint timestamp. |
| `nextRecordIndex` | integer (0…∞) |  | Zero-based next record in the saved loop. |

## Contract

The complete lossless descriptor (full input and output schemas, every field description) is [`contracts/dsagent.execution.checkpoint.get.json`](../contracts/dsagent.execution.checkpoint.get.json); the live Extension stays authoritative (`dsagent_list_capabilities` with this exact method and `detail=invoke`). Results arrive as ToolOutput: check `ok` and `error` first; `data.data` holds the business result.
