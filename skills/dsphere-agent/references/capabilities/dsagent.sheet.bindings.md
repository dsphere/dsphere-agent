# dsagent.sheet.bindings

**List bound workflows** · risk `read-sensitive` · timeout 60000 ms · inline result ≤ 65536 bytes · concurrency `shared-read`

Inspect local workflow bindings. Use dsagent.settings.get or update with workflow-sheet-binding to manage mappings. File mappings remain person-only.

## Invocation

Call `dsagent_read` with this shape (a read: no idempotencyKey, may run beside other reads; `dsagent_invoke` accepts it too). Replace every placeholder with a value from the user or a preceding result; add `instanceId` when more than one browser is online. Opaque ids and revisions come only from results.

```json
{
  "method": "dsagent.sheet.bindings",
  "args": {
    "sheetId": "<sheetId: supply a value matching the schema>"
  }
}
```

## Inputs

Local sheet arguments for the signed-in member.

| Field | Type | Required | Meaning |
|---|---|---|---|
| `sheetId` | string (1–128 chars, pattern under Constraints) | yes | Local table ID from dsagent.sheet.list or create. |
| `offset` | integer (0…100000000) |  | Zero-based start, default 0. Use nextOffset to continue. |
| `limit` | integer (1…100) |  | Maximum entries, default 25. A byte limit can shorten a page. |

## Input constraints

Complete value lists and id patterns for the fields above (the contract file is authoritative).

- `sheetId`: matches `^[a-zA-Z0-9_.:-]+$`

## Result fields (data.data)

Local binding page.

| Field | Type | Required | Meaning |
|---|---|---|---|
| `workflows` | array of object {workflowId, status, mappedFieldCount, invalidMappingCount} (≤ 100) |  | Bound workflows. |
| `nextOffset` | integer (0…∞) |  | Start of the next page. Absent when complete. |

## Result constraints

Complete value lists and id patterns for the fields above (the contract file is authoritative).

- `workflows[].workflowId`: matches `^[a-zA-Z0-9_.:-]+$`

## Contract

The complete lossless descriptor (full input and output schemas, every field description) is [`contracts/dsagent.sheet.bindings.json`](../contracts/dsagent.sheet.bindings.json); the live Extension stays authoritative (`dsagent_list_capabilities` with this exact method and `detail=invoke`). Results arrive as ToolOutput: check `ok` and `error` first; `data.data` holds the business result.
