# dsagent.sheet.read

**Read a local sheet** · risk `read-sensitive` · timeout 60000 ms · inline result ≤ 65536 bytes · concurrency `shared-read`

Read local sheet columns and a page of rows. Sensitive values are masked. Omit executionId for current editable values. Use matching rowId and columnId to update or clear cells.

## Invocation

Call `dsagent_read` with this shape (a read: no idempotencyKey, may run beside other reads; `dsagent_invoke` accepts it too). Replace every placeholder with a value from the user or a preceding result; add `instanceId` when more than one browser is online. Opaque ids and revisions come only from results.

```json
{
  "method": "dsagent.sheet.read",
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
| `tableKey` | string (1–128 chars, pattern under Constraints) |  | Logical table to read within a hierarchical output. |
| `parentRowId` | string (1–128 chars, pattern under Constraints) |  | Row ID from dsagent.sheet.read or row.add. |
| `executionId` | string (1–128 chars, pattern under Constraints) |  | Optional execution snapshot to read. |

## Input constraints

Complete value lists and id patterns for the fields above (the contract file is authoritative).

- `sheetId`: matches `^[a-zA-Z0-9_.:-]+$`
- `tableKey`: matches `^[a-zA-Z0-9_.:-]+$`
- `parentRowId`: matches `^[a-zA-Z0-9_.:-]+$`
- `executionId`: matches `^[a-zA-Z0-9_.:-]+$`

## Result fields (data.data)

Sheet metadata and a bounded row page.

| Field | Type | Required | Meaning |
|---|---|---|---|
| `sheetId` | string (1–128 chars, pattern under Constraints) |  | Local table ID from dsagent.sheet.list or create. |
| `name` | string (1–256 chars) |  | Display name, possibly masked. |
| `kind` | enum: data-output, data-source |  | Only data sources support schema changes and appending. |
| `rowCount` | integer (0…∞) |  | Total rows in the sheet before filtering. |
| `bindingCount` | integer (0…∞) |  | Number of local workflow bindings. |
| `schemaRevision` | integer (0…∞) |  | Current column revision. |
| `dataRevision` | integer (0…∞) |  | Current data revision. |
| `source` | string (1–128 chars) |  | Present for agent-read and script-read captures. |
| `replayable` | boolean |  | False for non-workflow captures. |
| `coverage` | object {recordsSaved, pagesVisited, expectedRecords, stoppedBecause} |  | Coverage reported by the capture. |
| `nextOffset` | integer (0…∞) |  | Start of the next page. Absent when complete. |
| `columns` | array of object {columnId, name} (≤ 1000) |  | Columns in display order. |
| `rows` | array of object {rowId, tableKey, parentRowId, values} (≤ 100) |  | Rows matching the requested filters. |

## Result constraints

Complete value lists and id patterns for the fields above (the contract file is authoritative).

- `sheetId`: matches `^[a-zA-Z0-9_.:-]+$`
- `columns[].columnId`: matches `^[a-zA-Z0-9_.:-]+$`
- `rows[].rowId`: matches `^[a-zA-Z0-9_.:-]+$`
- `rows[].tableKey`: matches `^[a-zA-Z0-9_.:-]+$`
- `rows[].parentRowId`: matches `^[a-zA-Z0-9_.:-]+$`

## Contract

The complete lossless descriptor (full input and output schemas, every field description) is [`contracts/dsagent.sheet.read.json`](../contracts/dsagent.sheet.read.json); the live Extension stays authoritative (`dsagent_list_capabilities` with this exact method and `detail=invoke`). Results arrive as ToolOutput: check `ok` and `error` first; `data.data` holds the business result.
