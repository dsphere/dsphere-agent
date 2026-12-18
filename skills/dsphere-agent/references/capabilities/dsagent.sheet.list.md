# dsagent.sheet.list

**List local sheets** · risk `read-sensitive` · timeout 60000 ms · inline result ≤ 65536 bytes · concurrency `shared-read`

Discover local data sources and outputs without an execution ID. Pass sheetId to dsagent.sheet.read.

## Invocation

Call `dsagent_read` with this shape (a read: no idempotencyKey, may run beside other reads; `dsagent_invoke` accepts it too). Replace every placeholder with a value from the user or a preceding result; add `instanceId` when more than one browser is online. Opaque ids and revisions come only from results.

```json
{
  "method": "dsagent.sheet.list",
  "args": {}
}
```

## Inputs

Local sheet arguments for the signed-in member.

| Field | Type | Required | Meaning |
|---|---|---|---|
| `offset` | integer (0…100000000) |  | Zero-based start, default 0. Use nextOffset to continue. |
| `limit` | integer (1…100) |  | Maximum entries, default 25. A byte limit can shorten a page. |

## Result fields (data.data)

Current member’s local sheets.

| Field | Type | Required | Meaning |
|---|---|---|---|
| `sheets` | array of object {sheetId, name, kind, rowCount, bindingCount, schemaRevision, …} (≤ 100) |  | Most recently updated first. |
| `nextOffset` | integer (0…∞) |  | Start of the next page. Absent when complete. |

## Result constraints

Complete value lists and id patterns for the fields above (the contract file is authoritative).

- `sheets[].sheetId`: matches `^[a-zA-Z0-9_.:-]+$`

## Contract

The complete lossless descriptor (full input and output schemas, every field description) is [`contracts/dsagent.sheet.list.json`](../contracts/dsagent.sheet.list.json); the live Extension stays authoritative (`dsagent_list_capabilities` with this exact method and `detail=invoke`). Results arrive as ToolOutput: check `ok` and `error` first; `data.data` holds the business result.
