# dsagent.sheet.export

**Export a local sheet** · risk `external-effect` · timeout 60000 ms · inline result ≤ 65536 bytes · concurrency `exclusive-browser`

Export up to 10000 rows and 8 MiB of local records. Report the actual saved file locations to the user. Requires an idempotency key. Repeat the same key only for identical arguments.

## Invocation

Call `dsagent_invoke` with this shape. Replace every placeholder with a value from the user or a preceding result; add `instanceId` when more than one browser is online. Opaque ids and revisions come only from results.

```json
{
  "method": "dsagent.sheet.export",
  "args": {
    "sheetId": "<sheetId: supply a value matching the schema>"
  },
  "idempotencyKey": "<fresh 8-128 character key you choose; reuse it only for an identical retry>"
}
```

## Inputs

Local sheet arguments for the signed-in member.

| Field | Type | Required | Meaning |
|---|---|---|---|
| `sheetId` | string (1–128 chars, pattern under Constraints) | yes | Local table ID from dsagent.sheet.list or create. |
| `format` | enum: csv, jsonl, xlsx |  | CSV or JSONL per logical table, or a single XLSX workbook. Default csv. |

## Input constraints

Complete value lists and id patterns for the fields above (the contract file is authoritative).

- `sheetId`: matches `^[a-zA-Z0-9_.:-]+$`

## Result fields (data.data)

Verified local exports.

| Field | Type | Required | Meaning |
|---|---|---|---|
| `files` | array of object {path, mediaType, sizeBytes, rowCount} (≤ 50) |  | Written files. |

## Contract

The complete lossless descriptor (full input and output schemas, every field description) is [`contracts/dsagent.sheet.export.json`](../contracts/dsagent.sheet.export.json); the live Extension stays authoritative (`dsagent_list_capabilities` with this exact method and `detail=invoke`). Results arrive as ToolOutput: check `ok` and `error` first; `data.data` holds the business result.
