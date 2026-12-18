# dsagent.sheet.import

**Import local sheets** · risk `reversible-write` · timeout 60000 ms · inline result ≤ 65536 bytes · concurrency `exclusive-browser`

Import a workbook as normalized worksheets in one transaction, up to 500 total rows. Supply data directly, never a filesystem path or page collection. Requires an idempotency key. Repeat the same key only for identical arguments.

## Invocation

Call `dsagent_invoke` with this shape. Replace every placeholder with a value from the user or a preceding result; add `instanceId` when more than one browser is online. Opaque ids and revisions come only from results.

```json
{
  "method": "dsagent.sheet.import",
  "args": {
    "sheets": [
      {
        "name": "<name: supply a value matching the schema>",
        "columns": [
          "<columns: supply a value matching the schema>"
        ]
      }
    ]
  },
  "idempotencyKey": "<fresh 8-128 character key you choose; reuse it only for an identical retry>"
}
```

## Inputs

Local sheet arguments for the signed-in member.

| Field | Type | Required | Meaning |
|---|---|---|---|
| `sheets` | array of object {name, columns, rows} (≤ 10) | yes | Worksheets in order. |

## Result fields (data.data)

Created data sources.

| Field | Type | Required | Meaning |
|---|---|---|---|
| `sheetIds` | array of string (1–128 chars, pattern under Constraints) (≤ 10) |  | IDs in input order. |

## Result constraints

Complete value lists and id patterns for the fields above (the contract file is authoritative).

- `sheetIds[]`: matches `^[a-zA-Z0-9_.:-]+$`

## Contract

The complete lossless descriptor (full input and output schemas, every field description) is [`contracts/dsagent.sheet.import.json`](../contracts/dsagent.sheet.import.json); the live Extension stays authoritative (`dsagent_list_capabilities` with this exact method and `detail=invoke`). Results arrive as ToolOutput: check `ok` and `error` first; `data.data` holds the business result.
