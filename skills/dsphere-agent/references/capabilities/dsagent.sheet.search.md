# dsagent.sheet.search

**Search local sheet fields and rows** · risk `read-sensitive` · timeout 60000 ms · inline result ≤ 65536 bytes · concurrency `shared-read`

Find column names or current rows by text, regex or filters. Protected content never matches. Offset counts matches. Use returned IDs with cell.update or delete.prepare after checking current data. Scans at most 100000 rows within time and size limits.

## Invocation

Call `dsagent_read` with this shape (a read: no idempotencyKey, may run beside other reads; `dsagent_invoke` accepts it too). Replace every placeholder with a value from the user or a preceding result; add `instanceId` when more than one browser is online. Opaque ids and revisions come only from results.

```json
{
  "method": "dsagent.sheet.search",
  "args": {
    "sheetId": "<sheetId>",
    "target": "columns",
    "query": "price"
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
| `target` | enum: rows, columns |  | Default rows. Use columns with query to find labels and IDs without reading any rows. |
| `columnIds` | array of string (1–128 chars, pattern under Constraints) (≤ 200) |  | Restrict search and returned values to these distinct column IDs. Omit for all columns. |
| `query` | string (1–256 chars) |  | Text or RE2 pattern without delimiters. Required unless filtering rows. |
| `match` | enum: contains, exact, startsWith, endsWith, regex |  | Text query mode, default contains. Patterns use RE2 syntax without lookaround or backreferences. |
| `caseSensitive` | boolean |  | Match case for text and regex predicates. Default false. |
| `logic` | enum: and, or |  | Combine filters with and (default) or or. A supplied query must also match. |
| `filters` | array of object {columnId, operator, value, to} (≤ 10) |  | Row predicates. Supply query, filters or both. |

## Input constraints

Complete value lists and id patterns for the fields above (the contract file is authoritative).

- `sheetId`: matches `^[a-zA-Z0-9_.:-]+$`
- `columnIds[]`: matches `^[a-zA-Z0-9_.:-]+$`
- `filters[].columnId`: matches `^[a-zA-Z0-9_.:-]+$`
- `filters[].operator`: one of `contains`, `exact`, `startsWith`, `endsWith`, `regex`, `eq`, `ne`, `gt`, `gte`, `lt`, `lte`, `dateBetween`, `empty`, `notEmpty`

## Result fields (data.data)

Matching columns or rows. One result per column or row, including the exact count before pagination.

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
| `rows` | array of object {rowId, tableKey, parentRowId, values, matchedColumnIds} (≤ 100) |  | Rows matching the requested filters. |
| `matchCount` | integer (0…∞) |  | Total distinct matching columns or rows before pagination. |

## Result constraints

Complete value lists and id patterns for the fields above (the contract file is authoritative).

- `sheetId`: matches `^[a-zA-Z0-9_.:-]+$`
- `columns[].columnId`: matches `^[a-zA-Z0-9_.:-]+$`
- `rows[].rowId`: matches `^[a-zA-Z0-9_.:-]+$`
- `rows[].tableKey`: matches `^[a-zA-Z0-9_.:-]+$`
- `rows[].parentRowId`: matches `^[a-zA-Z0-9_.:-]+$`
- `rows[].matchedColumnIds[]`: matches `^[a-zA-Z0-9_.:-]+$`

## Contract

The complete lossless descriptor (full input and output schemas, every field description) is [`contracts/dsagent.sheet.search.json`](../contracts/dsagent.sheet.search.json); the live Extension stays authoritative (`dsagent_list_capabilities` with this exact method and `detail=invoke`). Results arrive as ToolOutput: check `ok` and `error` first; `data.data` holds the business result.
