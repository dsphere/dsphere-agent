# Saved workflow sheet — run one with new values, or edit a step

Read this when a saved workflow fits the request but needs another value, has no input for it, or the person asks to change it.

- **Run it with a different keyword, date, or other value.** First call `dsagent_read` with `dsagent.workflow.inputs.get`. Match the requested input by its label or alias, check that `writable` is `true`, and send its `fieldId` and the new value in `dsagent.execution.run` → `fieldValues: [{fieldId, value}]`. The override applies to this run. `taskDescription` is only the visible task description. Follow the run with `dsagent_execution_wait`, then read artifacts if needed. [Worked call](#rerun-a-saved-workflow-with-a-new-value).
- **No matching input.** If the read succeeds and the workflow has no matching writable input, name the missing input and ask whether to update or re-record the workflow. If several inputs match, ask which one. If the read fails, follow the error and distinguish that from a missing input. For a per-run change, never use the designer, Computer Use, or `dsagent.workflow.step.update`.
- **Change a saved step for future runs.** When explicitly requested, read `dsagent.workflow.definition.get`, then call `dsagent.workflow.step.update` with the returned `nodeId` and `definitionVersion` (when available) to change supported settings of that step. If the edit is denied, report the refusal and stop the edit. If the method is unavailable or the change requires adding, deleting, or moving steps, explain the limit and ask how to proceed before opening the designer. [Step-edit rules](../guidance/dsagent.workflow.md).

## Rerun a saved workflow with a new value

For “run the saved search workflow again, this time for desk lamps,” take the workflow ID from `dsagent.workflows.list` and read its inputs.

```text
dsagent_read {"method":"dsagent.workflow.inputs.get","args":{"workflowId":"<workflowId>"}}
```

Use the `fieldId` returned for the search input if its label or alias matches and `writable` is `true`.

```text
dsagent_invoke {"method":"dsagent.execution.run","args":{"workflowId":"<workflowId>","fieldValues":[{"fieldId":"<search fieldId>","value":"desk lamps"}],"taskDescription":"Run the saved search workflow for desk lamps"},"idempotencyKey":"run-<uuid>"}
```

Follow the returned `executionId` with `dsagent_execution_wait`. If the input read succeeds but the expected field is absent, report which input is missing and ask whether to update or re-record the workflow.
