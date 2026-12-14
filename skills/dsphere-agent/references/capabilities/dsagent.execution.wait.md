# dsagent.execution.wait

**Wait for execution** · risk `read-sensitive` · timeout 35000 ms · inline result ≤ 262144 bytes · concurrency `shared-read`

Bounded wait (at most 30 s) until the run ends or pauses for you. Check terminal, pause and nextActions before waiting again. For your agent-repair pause, read dsagent.execution.handoff.get now instead of waiting, even on timedOut. A bounded wait ending is not a node failure.

## Invocation

Call `dsagent_execution_wait` with this shape: the arguments flat, no method/args wrapper. Replace every placeholder with a value from the user or a preceding result; add `instanceId` when more than one browser is online. Opaque ids and revisions come only from results.

```json
{
  "executionId": "<executionId: supply a value matching the schema>"
}
```

## Inputs

Execution and maximum duration for one bounded status wait.

| Field | Type | Required | Meaning |
|---|---|---|---|
| `executionId` | string (0–128 chars) | yes | Opaque workflow exe… |
| `timeoutMs` | integer (100…30000) |  | Bounded wait durati… |
| `runToken` | string (0–128 chars, pattern under Constraints) |  | The run's ownership… |

## Input constraints

Complete value lists and id patterns for the fields above (the contract file is authoritative).

- `runToken`: matches `^[A-Za-z0-9_-]{16,128}$`

## Result fields (data.data)

Execution state after the bounded wait; a terminal run with a local dataset carries its first rows.

| Field | Type | Required | Meaning |
|---|---|---|---|
| `executionId` | string (0–128 chars) |  | Opaque workflow exe… |
| `workflowId` | string (0–128 chars) |  | Opaque workflow ide… |
| `workflowName` | string (0–500 chars) |  | Optional workflow d… |
| `status` | string (0–100 chars) |  | Current execution s… |
| `startedAt` | string (0–100 chars) |  | Optional execution… |
| `finishedAt` | string (0–100 chars) |  | Optional execution… |
| `durationMs` | integer (0…∞) |  | Optional execution… |
| `error` | string (0–500 chars) |  | Optional bounded ex… |
| `endpoint` | enum (59 values, listed under Constraints) |  | The typed place the… |
| `endpointFallback` | enum: none, recovery, agent-handoff, person |  | The last fallback t… |
| `endpointDetails` | object {kind, surface, planRestriction, authReason, wallType, failureClass, …} |  | Bounded, value-free… |
| `endpointProvenance` | enum: typed, code, message |  | How the endpoint wa… |
| `collectionRecovery` | object {shortfallKind, blankFieldCause, unsavedRecordReason, rowsSaved, guidance} |  | COLLECTION_PARTIAL… |
| `fileRequest` | enum: missing, unreadable |  | Why the file was un… |
| `inputGuidance` | string (0–500 chars) |  | Read-only checks fo… |
| `authGuidance` | string (0–500 chars) |  | Read-only checks af… |
| `timeoutGuidance` | string (0–500 chars) |  | Read-only checks fo… |
| `unknownGuidance` | string (0–500 chars) |  | Read-only guidance… |
| `effectGuidance` | string (0–500 chars) |  | Read-only checks fo… |
| `errorCode` | string (0–100 chars) |  | The terminal error… |
| `errorNodeId` | string (0–128 chars) |  | The workflow node t… |
| `outcomeSource` | enum: local, backend |  | Where how-it-ended… |
| `stopSource` | enum (7 values, listed under Constraints) |  | A stopped run: who… |
| `handoffEnding` | enum: aborted, timed-out, budget-exhausted, handoff-disabled, handoff-occupied, superseded-by-schedule |  | How a run that took… |
| `recovery` | object {decline} |  | The in-run recovery… |
| `coverage` | object {rowsSaved, rowsUnsaved, rowsRecovered, readsMerged, recordCheck, shortfallKind, …} |  | What the run collec… |
| `siteResponsiveness` | object {verdict, reason, host, medianWaitMs, stalledRequests, failedRequests, …} |  | Present only while… |
| `toleratedFailures` | object {count, inputFailure, firstError} |  | Failures the polici… |
| `hasResult` | boolean |  | Whether at least on… |
| `artifactCount` | integer (0…∞) |  | Number of listed ar… |
| `savedFiles` | array of object {artifactId, filePath} (≤ 50) |  | Confirmed local fil… |
| `state` | enum (7 values, listed under Constraints) |  | The one run state t… |
| … | 17 more fields in the contract | | |

## Result constraints

Complete value lists and id patterns for the fields above (the contract file is authoritative).

- `endpoint`: one of `target-not-found`, `target-ambiguous`, `target-stale`, `target-out-of-range`, `target-covered`, `recorded-target-unreached`, `list-unbound`, `click-not-dispatched`, `loop-no-elements`, `wait-timeout`, `readiness-deadline`, `readiness-target-missing`, `readiness-wrong-document`, `readiness-unresolved`, `block-timeout`, `navigation-failed`, `navigation-not-observed`, `new-tab-not-opened`, `new-tab-url-rejected`, `new-tab-open-failed`, `tab-unavailable`, `effect-unverified`, `detail-visit-unverified`, `media-state-unverified`, `nested-identity-conflict`, `continuation-source-changed`, `traversal-budget-exhausted`, `record-limit-not-reached`, `list-load-incomplete`, `records-not-saved`, `config-invalid`, `input-data-unavailable`, `execution-state-invalid`, `api-request-failed`, `browser-operation-failed`, `local-save-failed`, `script-error`, `permission-denied`, `person-declined`, `auth-required`, `execution-stopped`, `parallel-group-timeout`, `workflow-invalid`, `engine-error`, `dataset-save-unconfirmed`, `plan-restricted`, `plan-check-unavailable`, `browser-upgrade-required`, `run-ownership-conflict`, `recovery-replay-forbidden`, `run-tab-group-closed`, `recovery-reopen-unavailable`, `recovery-attempts-exhausted`, `recovery-snapshot-missing`, `unclassified`, `confirmation-declined`, `confirmation-expired`, `upload-not-placed`, `account-not-available`
- `endpointDetails.startEndpoint`: same values as `endpoint`
- `collectionRecovery.shortfallKind`: one of `list-stopped-short`, `records-not-saved`, `parents-not-visited`, `visits-unresolved`, `visits-failed`, `visits-short`, `records-skipped`, `field-blank`, `replies-unresolved`
- `stopSource`: one of `person`, `agent`, `tab-closed`, `server`, `chat-task`, `plan`, `unspecified`
- `recovery.decline`: one of `ineligible`, `execution-stopped`, `fallback-disabled`, `effect-outcome-unknown`, `model-unavailable`, `evidence-empty`, `decision-invalid`, `low-confidence`, `model-give-up`, `action-not-allowed`, `selector-update-invalid`, `probe-incomplete`, `identity-not-preserved`, `identity-unverifiable`, `cardinality-mismatch`, `list-setting-unrepaired`, `zero-matches`, `target-gone`, `target-unaddressable`, `blocker-not-dismissed`, `retry-failed`, `prerequisite-unavailable`, `prerequisite-unaddressable`, `prerequisite-replay-failed`, `prerequisite-target-absent`, `model-request-failed`, `revision-changed`, `recovery-unavailable`, `triaged-out:resource-budget`, `triaged-out:nested-identity-conflict`, `triaged-out:permission`, `triaged-out:script-error`, `triaged-out:network-navigation`, `triaged-out:wrong-document`, `triaged-out:document-changed`, `triaged-out:content-absent`, `recovery-queue-full`, `recovery-execution-closed`, `recovery-execution-budget`, `recovery-already-attempted`, `recovery-admission-unavailable`, `recovery-cancelled`, `recovery-deadline`, `recovery-model-budget`, `recovery-settled`, `recovery-page-evidence-timeout`, `recovery-disabled`, `recovery-not-offered`, `no-tab`, `recovery-error`, `contributor-error`, `no-semantic-owner`, `not-semantic-replay`, `semantic-replay-ineligible`, `semantic-owner-failed`, `semantic-cleanup-unrecovered`, `execution-state-not-page`, `relayed-item-failure`, `deterministic-unrecovered`, `upload-file-missing`
- `coverage.shortfallKind`: same values as `collectionRecovery.shortfallKind`
- `coverage.collectionFulfillment.nestedCoverage.unresolvedReasons[].reason`: one of `not-visited`, `parent-identity-unavailable`, `parent-identity-ambiguous`, `parent-identity-mismatch`, `parent-unresolved`, `parent-unavailable`, `parent-identity-shifted`, `parent-binding-unavailable`, `parent-not-accepted`, `child-readiness-unresolved`, `rows-unresolved`, `identity-ambiguous`, `control-absent`, `child-payload-incomplete`, `child-page-cycle`, `child-rows-unaccepted`, `child-pagination-pending`, `evidence-limit`, `parent-time-slice-budget`, `parent-no-progress-budget`, `revisit-no-progress`, `visit-ceiling-reached`, `bounded-revisit-exhausted`, `other`
- `coverage.degradedOutcomes[].kind`: one of `kept-unreached`, `zero-iterations`, `continued-unverified`, `pagination-shortfall`, `rows-not-saved`, `rows-unverified`, `detail-field-missing`, `item-skipped`, `field-empty-all-rows`, `field-identity-refused`, `field-read-blanked`, `chart-sweep-incomplete`, `parent-not-accepted`, `records-read-not-saved`, `parents-not-visited`, `records-not-saved`, `response-filled-empty`, `response-filled-truncated`, `response-differs`, `response-records-unchecked`, `response-structure-changed`, `response-field-not-read`, `field-not-found`
- `coverage.degradedOutcomes[].endpoint`: same values as `endpoint`
- `state`: one of `pending`, `running`, `paused`, `completed`, `partial`, `failed`, `stopped`
- `lifecycle`: same values as `state`
- `situation`: one of `sign-in-wall`, `challenge`, `dialog-open`, `new-tab-opened`, `target-stale`, `no-effect`, `rate-limited`, `run-paused`, `run-ended-partial`, `run-ended`, `wizard-waiting`, `browser-reloading`, `task-ended`
- `resultDelivery`: one of `pending`
- `nextActionIds[]`: one of `dsagent.execution.wait`, `dsagent.execution.checkpoint.get`, `dsagent.execution.handoff.get`, `dsagent.execution.handoff.resume`, `dsagent.execution.handoff.abort`, `dsagent.execution.auth.resume`, `dsagent.artifact.read`, `dsagent.execution.data.export`, `dsagent.artifacts.list`, `dsagent.page.visual.observe`, `dsagent.page.observe`
- `warnings[].nextActionIds[]`: same values as `nextActionIds[]`

## Guidance

Planning rules for this method: [`guidance/dsagent.execution.md`](../guidance/dsagent.execution.md).

## Contract

The complete lossless descriptor (full input and output schemas, every field description) is [`contracts/dsagent.execution.wait.json`](../contracts/dsagent.execution.wait.json); the live Extension stays authoritative (`dsagent_list_capabilities` with this exact method and `detail=invoke`). Results arrive as ToolOutput: check `ok` and `error` first; `data.data` holds the business result.
