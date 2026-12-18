# dsagent.sheet.batch.update.confirm

**Confirm local sheet batch update** · risk `external-effect` · timeout 60000 ms · inline result ≤ 65536 bytes · concurrency `exclusive-browser`

Commit a reviewed batch update in one transaction. Repeat the exact preview arguments plus impactToken in the same session. A stale preview requires another review. Check current state on unknown outcome. Requires an idempotency key. Repeat the same key only for identical arguments.

## Invocation

Call `dsagent_invoke` with this shape. Replace every placeholder with a value from the user or a preceding result; add `instanceId` when more than one browser is online. Opaque ids and revisions come only from results.

```json
{
  "method": "dsagent.sheet.batch.update.confirm",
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
    ],
    "impactToken": "<impactToken>"
  },
  "idempotencyKey": "<fresh 8-128 character key you choose; reuse it only for an identical retry>"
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
| `impactToken` | string (1–128 chars) | yes | Token binding this exact batch to the caller and current sheet contents. Refresh the preview after a change. |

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

Receipt from one committed local transaction.

| Field | Type | Required | Meaning |
|---|---|---|---|
| `sheetId` | string (1–128 chars, pattern under Constraints) |  | Local table ID from dsagent.sheet.list or create. |
| `matchedRows` | integer (0…∞) |  | Distinct rows in the requested selection before any cascade. |
| `affectedRows` | integer (0…∞) |  | Distinct changed or deleted rows, including descendants. Unchanged rows are excluded. |
| `affectedCells` | integer (0…∞) |  | Cells changed or cleared. Zero for whole-row deletion. |
| `descendantRows` | integer (0…∞) |  | Extra descendants removed beyond directly selected rows. |
| `committed` | boolean |  | True after commit, including an empty batch. |

## Result constraints

Complete value lists and id patterns for the fields above (the contract file is authoritative).

- `sheetId`: matches `^[a-zA-Z0-9_.:-]+$`

## Contract

The complete lossless descriptor (full input and output schemas, every field description) is [`contracts/dsagent.sheet.batch.update.confirm.json`](../contracts/dsagent.sheet.batch.update.confirm.json); the live Extension stays authoritative (`dsagent_list_capabilities` with this exact method and `detail=invoke`). Results arrive as ToolOutput: check `ok` and `error` first; `data.data` holds the business result.
