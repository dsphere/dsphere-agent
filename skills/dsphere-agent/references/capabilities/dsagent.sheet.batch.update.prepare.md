# dsagent.sheet.batch.update.prepare

**Preview local sheet batch update** · risk `read-sensitive` · timeout 60000 ms · inline result ≤ 65536 bytes · concurrency `shared-read`

Preview a batch update for all search matches or selected row IDs. Review counts and samples. Confirm with the same arguments plus impactToken only after authorization. Up to 100000 scanned rows, 8 MiB of rewritten rows and 4000 characters per replacement result.

## Invocation

Call `dsagent_read` with this shape (a read: no idempotencyKey, may run beside other reads; `dsagent_invoke` accepts it too). Replace every placeholder with a value from the user or a preceding result; add `instanceId` when more than one browser is online. Opaque ids and revisions come only from results.

```json
{
  "method": "dsagent.sheet.batch.update.prepare",
  "args": {
    "sheetId": "<sheetId>",
    "search": {
      "query": "pending",
      "match": "exact"
    },
    "changes": [
      {
        "columnId": "<columnId>",
        "op": "set",
        "value": "Reviewed"
      }
    ]
  }
}
```

## Inputs

Local sheet arguments for the signed-in member.

| Field | Type | Required | Meaning |
|---|---|---|---|
| `sheetId` | string (1–128 chars, pattern under Constraints) | yes | Local table ID from dsagent.sheet.list or create. |
| `search` | object {query, match, caseSensitive, logic, filters, columnIds} |  | All rows matching these sheet.search conditions, across pages. No pagination or label mode. |
| `rowIds` | array of string (1–128 chars, pattern under Constraints) (≤ 1000) |  | Limit to these distinct current row IDs. If search is supplied every ID must match it. Supply search, rowIds or both. |
| `changes` | array of object {columnId, op, value, pattern, replacement, caseSensitive} (≤ 20) | yes | Set, clear or transform up to twenty distinct columns in each selected row. |

## Input constraints

Complete value lists and id patterns for the fields above (the contract file is authoritative).

- `sheetId`: matches `^[a-zA-Z0-9_.:-]+$`
- `search.match`: one of `contains`, `exact`, `startsWith`, `endsWith`, `regex`
- `search.logic`: one of `and`, `or`
- `search.filters[].columnId`: matches `^[a-zA-Z0-9_.:-]+$`
- `search.filters[].operator`: one of `contains`, `exact`, `startsWith`, `endsWith`, `regex`, `eq`, `ne`, `gt`, `gte`, `lt`, `lte`, `dateBetween`, `empty`, `notEmpty`
- `search.columnIds[]`: matches `^[a-zA-Z0-9_.:-]+$`
- `rowIds[]`: matches `^[a-zA-Z0-9_.:-]+$`
- `changes[].columnId`: matches `^[a-zA-Z0-9_.:-]+$`
- `changes[].op`: one of `set`, `clear`, `replace`, `regex`

## Result fields (data.data)

Review counts and samples with the user before confirming. No data was changed.

| Field | Type | Required | Meaning |
|---|---|---|---|
| `sheetId` | string (1–128 chars, pattern under Constraints) |  | Local table ID from dsagent.sheet.list or create. |
| `matchedRows` | integer (0…∞) |  | Distinct rows in the requested selection before any cascade. |
| `affectedRows` | integer (0…∞) |  | Distinct changed or deleted rows, including descendants. Unchanged rows are excluded. |
| `affectedCells` | integer (0…∞) |  | Cells changed or cleared. Zero for whole-row deletion. |
| `descendantRows` | integer (0…∞) |  | Extra descendants removed beyond directly selected rows. |
| `impactToken` | string (1–128 chars) |  | Token binding this exact batch to the caller and current sheet contents. Refresh the preview after a change. |
| `samples` | array of object {rowId, columnId, before, after} (≤ 5) |  | Up to five changed cells or selected row IDs for a row deletion. |

## Result constraints

Complete value lists and id patterns for the fields above (the contract file is authoritative).

- `sheetId`: matches `^[a-zA-Z0-9_.:-]+$`
- `samples[].rowId`: matches `^[a-zA-Z0-9_.:-]+$`
- `samples[].columnId`: matches `^[a-zA-Z0-9_.:-]+$`

## Contract

The complete lossless descriptor (full input and output schemas, every field description) is [`contracts/dsagent.sheet.batch.update.prepare.json`](../contracts/dsagent.sheet.batch.update.prepare.json); the live Extension stays authoritative (`dsagent_list_capabilities` with this exact method and `detail=invoke`). Results arrive as ToolOutput: check `ok` and `error` first; `data.data` holds the business result.
