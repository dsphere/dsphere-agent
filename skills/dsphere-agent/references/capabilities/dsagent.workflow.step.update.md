# dsagent.workflow.step.update

**Edit a step of a saved workflow** · risk `reversible-write` · timeout 20000 ms · inline result ≤ 8192 bytes · concurrency `exclusive-target`

Replace named settings of one step of a saved workflow and save it through the normal save (a new definition version), as the person can in the workflow editor.

## Invocation

Call `dsagent_invoke` with this shape. Replace every placeholder with a value from the user or a preceding result; add `instanceId` when more than one browser is online. Opaque ids and revisions come only from results.

```json
{
  "method": "dsagent.workflow.step.update",
  "args": {
    "workflowId": "<workflowId: supply a value matching the schema>",
    "nodeId": "<nodeId: supply a value matching the schema>",
    "settings": [
      {
        "path": "<path: supply a value matching the schema>",
        "value": "<value: supply a value matching the schema>"
      }
    ]
  },
  "idempotencyKey": "<fresh 8-128 character key you choose; reuse it only for an identical retry>"
}
```

## Inputs

The step and the settings to replace.

| Field | Type | Required | Meaning |
|---|---|---|---|
| `workflowId` | string (1–128 chars) | yes | Opaque workflow identifier returned by dsagent.workflows.list, dsagent.wizard.save or a run. |
| `nodeId` | string (1–200 chars) | yes | The step, as dsagent.workflow.definition.get names its blocks (nodeId). |
| `settings` | array of object {path, value} (≤ 20) | yes | The settings to replace, each named once. |
| `definitionVersion` | integer (0…1000000000) |  | The definitionVersion dsagent.workflow.definition.get returned; the edit is refused (STALE_DEFINITION) when the workflo… |

## Result fields (data.data)

What was changed and saved.

| Field | Type | Required | Meaning |
|---|---|---|---|
| `workflowId` | string (1–128 chars) |  | Opaque workflow identifier returned by dsagent.workflows.list, dsagent.wizard.save or a run. |
| `nodeId` | string (1–200 chars) |  | The step, as dsagent.workflow.definition.get names its blocks (nodeId). |
| `blockType` | string (0–100 chars) |  | The step's block type (event-click, forms, get-text, ...). |
| `changed` | array of string (1–200 chars) (≤ 20) |  | The settings whose value changed. An edit that wrote the value already there is not listed. |
| `saved` | boolean |  | The workflow was saved; false when nothing changed. |

## Guidance

Planning rules for this method: [`guidance/dsagent.workflow.md`](../guidance/dsagent.workflow.md).

## Contract

The complete lossless descriptor (full input and output schemas, every field description) is [`contracts/dsagent.workflow.step.update.json`](../contracts/dsagent.workflow.step.update.json); the live Extension stays authoritative (`dsagent_list_capabilities` with this exact method and `detail=invoke`). Results arrive as ToolOutput: check `ok` and `error` first; `data.data` holds the business result.
