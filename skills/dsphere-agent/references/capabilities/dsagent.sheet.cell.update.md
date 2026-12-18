# dsagent.sheet.cell.update

**Update a cell** · risk `reversible-write` · timeout 60000 ms · inline result ≤ 65536 bytes · concurrency `exclusive-browser`

Set one nonempty value. Use dsagent.sheet.delete.prepare with target cell to clear it. Requires an idempotency key. Repeat the same key only for identical arguments.

## Invocation

Call `dsagent_invoke` with this shape. Replace every placeholder with a value from the user or a preceding result; add `instanceId` when more than one browser is online. Opaque ids and revisions come only from results.

```json
{
  "method": "dsagent.sheet.cell.update",
  "args": {
    "sheetId": "<sheetId: supply a value matching the schema>",
    "rowId": "<rowId: supply a value matching the schema>",
    "columnId": "<columnId: supply a value matching the schema>",
    "value": "<value: supply a value matching the schema>"
  },
  "idempotencyKey": "<fresh 8-128 character key you choose; reuse it only for an identical retry>"
}
```

## Inputs

Local sheet arguments for the signed-in member.

| Field | Type | Required | Meaning |
|---|---|---|---|
| `sheetId` | string (1–128 chars, pattern under Constraints) | yes | Local table ID from dsagent.sheet.list or create. |
| `rowId` | string (1–128 chars, pattern under Constraints) | yes | Row ID from dsagent.sheet.read or row.add. |
| `columnId` | string (1–128 chars, pattern under Constraints) | yes | Column ID from dsagent.sheet.read, independent of its display name. |
| `value` | string,number,boolean (1–4000 chars) | yes | Plain cell value. No paths, URLs or credentials. Use delete.prepare for clearing. |

## Input constraints

Complete value lists and id patterns for the fields above (the contract file is authoritative).

- `sheetId`: matches `^[a-zA-Z0-9_.:-]+$`
- `rowId`: matches `^[a-zA-Z0-9_.:-]+$`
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

The complete lossless descriptor (full input and output schemas, every field description) is [`contracts/dsagent.sheet.cell.update.json`](../contracts/dsagent.sheet.cell.update.json); the live Extension stays authoritative (`dsagent_list_capabilities` with this exact method and `detail=invoke`). Results arrive as ToolOutput: check `ok` and `error` first; `data.data` holds the business result.
