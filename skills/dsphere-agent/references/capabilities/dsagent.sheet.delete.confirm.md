# dsagent.sheet.delete.confirm

**Confirm local sheet deletion** · risk `external-effect` · timeout 60000 ms · inline result ≤ 65536 bytes · concurrency `exclusive-browser`

Only after explicit user authorization, repeat the exact preview target and impactToken. Deletion is permanent. A changed target or impact requires a fresh preview. Requires an idempotency key. Repeat the same key only for identical arguments.

## Invocation

Call `dsagent_invoke` with this shape. Replace every placeholder with a value from the user or a preceding result; add `instanceId` when more than one browser is online. Opaque ids and revisions come only from results.

```json
{
  "method": "dsagent.sheet.delete.confirm",
  "args": {
    "target": "cell",
    "sheetId": "<sheetId>",
    "rowId": "<rowId>",
    "columnId": "<columnId>",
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
| `target` | enum: cell, row, column, table | yes | Cell clears a value, row includes descendants, column removes a source column, table removes the whole local sheet. |
| `rowId` | string (1–128 chars, pattern under Constraints) |  | Row ID from dsagent.sheet.read or row.add. |
| `columnId` | string (1–128 chars, pattern under Constraints) |  | Column ID from dsagent.sheet.read, independent of its display name. |
| `impactToken` | string (1–128 chars) | yes | Opaque confirmation for this exact target and current impact from dsagent.sheet.delete.prepare. |

## Input constraints

Complete value lists and id patterns for the fields above (the contract file is authoritative).

- `sheetId`: matches `^[a-zA-Z0-9_.:-]+$`
- `rowId`: matches `^[a-zA-Z0-9_.:-]+$`
- `columnId`: matches `^[a-zA-Z0-9_.:-]+$`

## Result fields (data.data)

Deletion receipt. Cell deletion stores the empty string.

| Field | Type | Required | Meaning |
|---|---|---|---|
| `sheetId` | string (1–128 chars, pattern under Constraints) |  | Local table ID from dsagent.sheet.list or create. |
| `deleted` | boolean |  | True on committed deletion. |
| `affectedRows` | integer (0…∞) |  | Rows affected, including any descendants. |
| `impactedWorkflowCount` | integer (0…∞) |  | Workflows losing mappings or bindings. |
| `impactedFieldMappingCount` | integer (0…∞) |  | Mappings lost with a column. |
| `serverFallbackCount` | integer (0…∞) |  | Workflows reverting to a server source. |
| `unboundCount` | integer (0…∞) |  | Workflows losing their source. |

## Result constraints

Complete value lists and id patterns for the fields above (the contract file is authoritative).

- `sheetId`: matches `^[a-zA-Z0-9_.:-]+$`

## Contract

The complete lossless descriptor (full input and output schemas, every field description) is [`contracts/dsagent.sheet.delete.confirm.json`](../contracts/dsagent.sheet.delete.confirm.json); the live Extension stays authoritative (`dsagent_list_capabilities` with this exact method and `detail=invoke`). Results arrive as ToolOutput: check `ok` and `error` first; `data.data` holds the business result.
