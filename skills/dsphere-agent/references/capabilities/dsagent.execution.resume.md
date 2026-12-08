# dsagent.execution.resume

**Resume from checkpoint** · risk `external-effect` · timeout 30000 ms · inline result ≤ 262144 bytes · concurrency `exclusive-browser`

Resume an incomplete execution from its local checkpoint in its original account and output table. Restores the recorded pagination and verifies the record page before continuing. Never restarts from scratch when a checkpoint is unavailable.

## Invocation

Call `dsagent_invoke` with this shape. Replace every placeholder with a value from the user or a preceding result; add `instanceId` when more than one browser is online. Opaque ids and revisions come only from results.

```json
{
  "method": "dsagent.execution.resume",
  "args": {
    "executionId": "<executionId: supply a value matching the schema>"
  },
  "idempotencyKey": "<fresh 8-128 character key you choose; reuse it only for an identical retry>"
}
```

## Inputs

Explicit request to continue the original execution from its local checkpoint.

| Field | Type | Required | Meaning |
|---|---|---|---|
| `executionId` | string (0–128 chars) | yes | Incomplete execution whose checkpoint should be resumed. |
| `taskDescription` | string (0–2000 chars) |  | The person’s request to continue this incomplete run. |

## Result fields (data.data)

Admission or typed refusal; running is not completion.

| Field | Type | Required | Meaning |
|---|---|---|---|
| `executionId` | string (0–128 chars) |  | The original execution, now running. |
| `status` | enum: running, unavailable |  | Whether the resume was admitted. |
| `reasonCode` | string (0–64 chars) |  | Typed refusal; no execution started. |
| `runToken` | string (0–128 chars) |  | Ownership token for subsequent reads and handoff actions. |

## Guidance

Planning rules for this method: [`guidance/dsagent.execution.md`](../guidance/dsagent.execution.md).

## Contract

The complete lossless descriptor (full input and output schemas, every field description) is [`contracts/dsagent.execution.resume.json`](../contracts/dsagent.execution.resume.json); the live Extension stays authoritative (`dsagent_list_capabilities` with this exact method and `detail=invoke`). Results arrive as ToolOutput: check `ok` and `error` first; `data.data` holds the business result.
