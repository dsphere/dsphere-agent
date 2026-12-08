# dsagent.execution.data.export

**Export execution data** · risk `reversible-write` · timeout 120000 ms · inline result ≤ 65536 bytes · concurrency `shared-read`

Write the records a finished execution collected (for example one started by dsagent.wizard.run, once dsagent.execution.wait reports it terminal) as local files in the user export directory through the DSphere file API, falling back to a browser download only when that is unavailable; the result…

## Invocation

Call `dsagent_invoke` with this shape. Replace every placeholder with a value from the user or a preceding result; add `instanceId` when more than one browser is online. Opaque ids and revisions come only from results.

```json
{
  "method": "dsagent.execution.data.export",
  "args": {
    "executionId": "<executionId: supply a value matching the schema>"
  },
  "idempotencyKey": "<fresh 8-128 character key you choose; reuse it only for an identical retry>"
}
```

## Inputs

Input for exporting one terminal execution's collected records as local files.

| Field | Type | Required | Meaning |
|---|---|---|---|
| `executionId` | string (1–128 chars) | yes | Opaque workflow execution identifier returned by dsagent.wizard.run or dsagent.execution.run; the execution must be ter… |
| `format` | enum: csv, jsonl, xlsx |  | File format; omitted, csv: csv one CSV file per table, jsonl one JSON Lines file per table, xlsx one workbook with a wo… |

## Result fields (data.data)

Local file references for one terminal execution.

| Field | Type | Required | Meaning |
|---|---|---|---|
| `executionId` | string (1–128 chars) |  | Workflow execution whose records were exported. |
| `files` | array of object {path, mediaType, sizeBytes, rowCount, table, sourceArtifactId, …} (≤ 50) |  | Files written for the execution in table order: one per dataset table for csv and jsonl, one workbook for xlsx. |

## Guidance

Planning rules for this method: [`guidance/dsagent.execution.md`](../guidance/dsagent.execution.md).

## Contract

The complete lossless descriptor (full input and output schemas, every field description) is [`contracts/dsagent.execution.data.export.json`](../contracts/dsagent.execution.data.export.json); the live Extension stays authoritative (`dsagent_list_capabilities` with this exact method and `detail=invoke`). Results arrive as ToolOutput: check `ok` and `error` first; `data.data` holds the business result.
