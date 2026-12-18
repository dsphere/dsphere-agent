# dsagent.sheet.column.rename

**Rename a column** · risk `reversible-write` · timeout 60000 ms · inline result ≤ 65536 bytes · concurrency `exclusive-browser`

Rename a data source column and keep its existing workflow mappings. Requires an idempotency key. Repeat the same key only for identical arguments.

## Invocation

Call `dsagent_invoke` with this shape. Replace every placeholder with a value from the user or a preceding result; add `instanceId` when more than one browser is online. Opaque ids and revisions come only from results.

```json
{
  "method": "dsagent.sheet.column.rename",
  "args": {
    "sheetId": "<sheetId: supply a value matching the schema>",
    "columnId": "<columnId: supply a value matching the schema>",
    "name": "<name: supply a value matching the schema>"
  },
  "idempotencyKey": "<fresh 8-128 character key you choose; reuse it only for an identical retry>"
}
```

## Inputs

Local sheet arguments for the signed-in member.

| Field | Type | Required | Meaning |
|---|---|---|---|
| `sheetId` | string (1–128 chars, pattern under Constraints) | yes | Local table ID from dsagent.sheet.list or create. |
| `columnId` | string (1–128 chars, pattern under Constraints) | yes | Column ID from dsagent.sheet.read, independent of its display name. |
| `name` | string (1–128 chars) | yes | Nonblank display name without credentials, URLs or file paths. |

## Input constraints

Complete value lists and id patterns for the fields above (the contract file is authoritative).

- `sheetId`: matches `^[a-zA-Z0-9_.:-]+$`
- `columnId`: matches `^[a-zA-Z0-9_.:-]+$`

## Result fields (data.data)

The affected sheet. Read it again to see current values and IDs.

| Field | Type | Required | Meaning |
|---|---|---|---|
| `sheetId` | string (1–128 chars, pattern under Constraints) |  | Local table ID from dsagent.sheet.list or create. |

## Result constraints

Complete value lists and id patterns for the fields above (the contract file is authoritative).

- `sheetId`: matches `^[a-zA-Z0-9_.:-]+$`

## Contract

The complete lossless descriptor (full input and output schemas, every field description) is [`contracts/dsagent.sheet.column.rename.json`](../contracts/dsagent.sheet.column.rename.json); the live Extension stays authoritative (`dsagent_list_capabilities` with this exact method and `detail=invoke`). Results arrive as ToolOutput: check `ok` and `error` first; `data.data` holds the business result.
