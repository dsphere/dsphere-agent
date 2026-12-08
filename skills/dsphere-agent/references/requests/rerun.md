# Saved workflow sheet — run one with new values, or edit a step

Read this when a saved workflow fits the request but needs another value, has no input for it, or the person asks to change it.

**Workflow edits use DSphere MCP only.** An explicit request to change future runs permits supported workflow capabilities; it does not permit Computer Use or page actions/scripts to operate the node designer or change/save a workflow. Missing, disabled, refused or unsupported capabilities are a stopping point, never a reason to fall back to the designer.

- **Run it with a different keyword, date, or other value.** First call `dsagent_read` with `dsagent.workflow.inputs.get`. Match the requested input by its label or alias, check that `writable` is `true`, and send its `fieldId` and the new value in `dsagent.execution.run` → `fieldValues: [{fieldId, value}]`. The override applies to this run. `taskDescription` is only the visible task description. Follow the run with `dsagent_execution_wait`, then read artifacts if needed. [Worked call](#rerun-a-saved-workflow-with-a-new-value).
- **Run it at another address once.** The input with `fieldType: address` is the address the workflow opens first: send its `fieldId` and the full `http` or `https` address in `fieldValues`, as any other value, and leave it out to run at the recorded one. Never write the address into the step (`ADDRESS_IS_A_RUN_INPUT`). [Worked call](#rerun-a-saved-workflow-at-another-address).
- **The workflow asks for the address on each run.** The address input has `required: true`, or the run is refused with `RUN_ADDRESS_REQUIRED`: nothing started. Use the address of the request; without one, ask the person. Never guess it or reuse the recorded one.
- **The run waits for the person.** An address on another site than the recorded one is the person's decision: the run answers `status: paused`, `dispatch: waiting_for_person`, and a read of it shows `pause: {kind: confirmation, waitingOn: person, deadline}`. The side panel asks them; nothing is opened before they answer. Tell them once what to answer and where, then `dsagent_execution_wait`. Do not stop the run, ask again with `dsagent.page.ask`, start it again or open the page yourself. When it ends `stopped` because they declined or did not answer, report that and stop.
- **The request also needs steps the workflow does not have** (another field, another click, a check before the form is sent). Do not give up on the workflow and do not edit it: do those steps yourself inside the run. Read `dsagent.workflow.definition.get`, find the recorded step each of your steps belongs before or after, and name those boundaries in `dsagent.execution.run` → `agentSteps: [{nodeId, at}]` (`at`: `before` or `after`; not the trigger, a loop or a step inside a loop). The run pauses at each one with `pause.kind: agent-step`: nothing failed. Act on `pause.pageContextId` with `dsagent.page.*`, then answer `dsagent.execution.handoff.resume` with `answer: continue`; the recorded steps go on. If your steps cannot be done, `dsagent.execution.handoff.abort` stops the run (`status: stopped`, `stopSource: agent`), so the recorded steps do not go on without them. The saved workflow is not changed. [Worked call](#rerun-a-saved-workflow-with-steps-of-your-own).
- **No matching input.** If the read succeeds and the workflow has no matching writable input, name the missing input and ask whether to update or re-record the workflow. If several inputs match, ask which one. If the read fails, follow the error and distinguish that from a missing input. For a per-run change, never use the designer, Computer Use, or `dsagent.workflow.step.update`.
- **Change a saved step for future runs.** When explicitly requested, read `dsagent.workflow.definition.get`, then call `dsagent.workflow.step.update` with the returned `nodeId` and `definitionVersion` (when available) to change supported settings of that step. If the edit is denied, report the refusal and stop the edit. If the method is unavailable or the change requires adding, deleting, or moving steps that the exposed workflow capabilities do not support, explain the limit and stop the edit. Keep the saved workflow; do not open the designer as a fallback. [Step-edit rules](../guidance/dsagent.workflow.md).

## Resume an incomplete run from its checkpoint

When the person asks to continue a partial, failed or stopped execution, read `dsagent.execution.checkpoint.get` with its `executionId`. If `available` is true, call `dsagent.execution.resume` with that same ID and a fresh idempotency key; identical retries reuse that key. The original definition, inputs, account, output table and execution ID are preserved. No new account choice or input override is accepted.

```text
dsagent_read {"method":"dsagent.execution.checkpoint.get","args":{"executionId":"<incomplete executionId>"}}
dsagent_invoke {"method":"dsagent.execution.resume","args":{"executionId":"<incomplete executionId>","taskDescription":"Continue the incomplete run from its saved checkpoint"},"idempotencyKey":"resume-<uuid>"}
```

A `running` response means admission, not completion. Keep its `runToken` and follow the same execution with get/wait/stop and artifact reads. Recorded page navigation and pagination are restored and checked before unfinished records run. A repeated request with a new key must not be used to probe an uncertain outcome; read the execution first.

An unavailable response names why no resume started. Report the reason and keep existing results; never silently call execution.run from the beginning. Checkpoints stay on the original device, expire after seven days, and older runs may have already deleted them. Unsupported pagination, changed record order, unavailable ownership or uncertain external effects refuse safely. Successful runs have no resume checkpoint.

## Rerun a saved workflow with a new value

For “run the saved search workflow again, this time for desk lamps,” take the workflow ID from `dsagent.workflows.list` and read its inputs.

```text
dsagent_read {"method":"dsagent.workflow.inputs.get","args":{"workflowId":"<workflowId>"}}
```

Use the `fieldId` returned for the search input if its label or alias matches and `writable` is `true`.

```text
dsagent_invoke {"method":"dsagent.execution.run","args":{"workflowId":"<workflowId>","fieldValues":[{"fieldId":"<search fieldId>","value":"desk lamps"}],"taskDescription":"Run the saved search workflow for desk lamps"},"idempotencyKey":"run-<uuid>"}
```

## Rerun a saved workflow with steps of your own

For “run the saved listing workflow with this title, and also tick Gift Wrap before it is submitted,” read the inputs for the title and the definition for the step that submits.

```text
dsagent_read {"method":"dsagent.workflow.definition.get","args":{"workflowId":"<workflowId>"}}
dsagent_invoke {"method":"dsagent.execution.run","args":{"workflowId":"<workflowId>","fieldValues":[{"fieldId":"<title fieldId>","value":"Oak desk lamp"}],"agentSteps":[{"nodeId":"<nodeId of the submit step>","at":"before"}],"taskDescription":"Run the saved listing workflow with the title Oak desk lamp and tick Gift Wrap before submitting"},"idempotencyKey":"run-<uuid>"}
```

`dsagent_execution_wait` returns when the run reaches the boundary: `pause: {kind: "agent-step", stepPoint: "before", handoffId, pageContextId}`. The recorded steps before it are done and the submit step has not run. Do your step on that page, then let the run go on.

```text
dsagent_page_find {"pageContextId":"<pause.pageContextId>","query":"Gift Wrap","role":"checkbox"}
dsagent_page_act {"pageContextId":"<pause.pageContextId>","targetId":"<targetId>","action":"set-checkbox","checked":true,"idempotencyKey":"act-<uuid>"}
dsagent_invoke {"method":"dsagent.execution.handoff.resume","args":{"handoffId":"<pause.handoffId>","answer":"continue"},"idempotencyKey":"resume-<uuid>"}
```

Wait again with `dsagent_execution_wait` until the run is terminal. For steps after the last recorded step, name that step with `at: "after"`: the run pauses before its pages close.

## Rerun a saved workflow at another address

For “run the saved collection on https://shop.example/garden,” read the inputs and use the `fieldId` whose `fieldType` is `address`.

```text
dsagent_invoke {"method":"dsagent.execution.run","args":{"workflowId":"<workflowId>","fieldValues":[{"fieldId":"<address fieldId>","value":"https://shop.example/garden"}],"taskDescription":"Run the saved collection on https://shop.example/garden"},"idempotencyKey":"run-<uuid>"}
```

Follow the returned `executionId` with `dsagent_execution_wait`. If the input read succeeds but the expected field is absent, report which input is missing and ask whether to update or re-record the workflow.
