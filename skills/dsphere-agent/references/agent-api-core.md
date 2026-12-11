# Core browser API

Generated from Extension contracts. This is an optional quick reference, not a new API or a required read before every task. Call each method through the tool named under it: its step tool, or the named gateway. Read SKILL.md for routing, ownership and consent rules.

## Request and result

A step tool takes the arguments flat, with instanceId and idempotencyKey beside them; the gateway takes method, args, instanceId and idempotencyKey beside each other. Omit instanceId only with one online browser. An effect needs a fresh 8–128 character idempotencyKey; only an identical retry reuses it. Never retry an uncertain effect automatically.

Prefer structuredContent. Keep the complete {ok,data|error} envelope: operationId and status are in data; the business result is data.data. Do not recursively unwrap a business field named data. Preserve warnings, taskNote, authentication, dispatchStatus, hint and nextActions. A reply carries taskNote {state, changes, nextActions} once when your task changed since your last call (dsagent.agent.work.state has its shape); act on it before your next step. A successful transport is not proof that the user task finished.

## Handle provenance

- instanceId: dsagent_list_instances; pageContextId: page.open or pages.list.
- expectedRevision: the latest revision returned for that same page.
- targetId: that observation's targets.added/changed or find's matches[].target.id. Never invent a handle.
- Reuse evidence returned by actions; request observe with baseRevision only when a refresh is needed. A missing delta base requires a full observation. Removed targets stay removed.

## Methods

Templates below are non-executable shapes: replace every angle-bracket placeholder using the user request or an earlier result. The first enum value is illustrative, never a recommendation. Open the linked reference for optional fields, action-specific requirements and complete constraints.

### dsagent.pages.list

List browser pages. Gateway: `dsagent_read`; risk: `read-sensitive`; concurrency: `shared-read`.

```json
{"method":"dsagent.pages.list","args":{}}
```

Result preview: `pages`, `total`; complete result in the linked contract.

[Options and constraints](capabilities/dsagent.pages.list.md) · [Lossless contract](contracts/dsagent.pages.list.json)

### dsagent.page.open

Open a web page. Tool: `dsagent_page_open` (arguments flat); risk: `reversible-write`; concurrency: `exclusive-target`.

```json
{"url":"<url>","idempotencyKey":"<fresh-key>"}
```

Result preview: `pageContextId`, `url`, `title`, `downloadStarted`; complete result in the linked contract.

[Options and constraints](capabilities/dsagent.page.open.md) · [Lossless contract](contracts/dsagent.page.open.json)

### dsagent.page.observe

Observe browser page. Tool: `dsagent_page_observe` (arguments flat); risk: `read-sensitive`; concurrency: `shared-read`.

```json
{"pageContextId":"<pageContextId>"}
```

Result preview: `pageContextId`, `revision`, `baseRevision`, `change`; complete result in the linked contract.

[Options and constraints](capabilities/dsagent.page.observe.md) · [Lossless contract](contracts/dsagent.page.observe.json)

### dsagent.page.find

Find browser page targets. Tool: `dsagent_page_find` (arguments flat); risk: `read-sensitive`; concurrency: `shared-read`.

```json
{"pageContextId":"<pageContextId>","query":"<label>"}
```

Result preview: `pageContextId`, `revision`, `query`, `surfaceMissing`; complete result in the linked contract.

[Options and constraints](capabilities/dsagent.page.find.md) · [Lossless contract](contracts/dsagent.page.find.json)

### dsagent.page.markdown

Read browser page as Markdown. Tool: `dsagent_page_markdown` (arguments flat); risk: `read-sensitive`; concurrency: `shared-read`.

```json
{"pageContextId":"<pageContextId>"}
```

Result preview: `siteKnowledgeAsk`, `pageContextId`, `revision`, `url`; complete result in the linked contract.

[Options and constraints](capabilities/dsagent.page.markdown.md) · [Lossless contract](contracts/dsagent.page.markdown.json)

### dsagent.page.action

Act on browser page target. Tool: `dsagent_page_act` (arguments flat); risk: `external-effect`; concurrency: `exclusive-target`.

```json
{"pageContextId":"<pageContextId>","targetId":"<targetId>","action":"click","idempotencyKey":"<fresh-key>"}
```

Result preview: `pageSurfaces`, `motion`, `focusedCaret`, `framePageSurfaces`; complete result in the linked contract.

[Options and constraints](capabilities/dsagent.page.action.md) · [Lossless contract](contracts/dsagent.page.action.json)

### dsagent.page.actions

Act on browser page targets in sequence. Tool: `dsagent_page_act_many` (arguments flat); risk: `external-effect`; concurrency: `exclusive-target`.

```json
{"pageContextId":"<pageContextId>","actions":[{"targetId":"<targetId>","action":"click"}],"idempotencyKey":"<fresh-key>"}
```

Result preview: `pageContextId`, `previousRevision`, `revision`, `executed`; complete result in the linked contract.

[Options and constraints](capabilities/dsagent.page.actions.md) · [Lossless contract](contracts/dsagent.page.actions.json)

### dsagent.page.wait

Wait for a page condition. Tool: `dsagent_page_wait` (arguments flat); risk: `read-sensitive`; concurrency: `shared-read`.

```json
{"pageContextId":"<pageContextId>","until":"settled"}
```

Result preview: `pageContextId`, `until`, `outcome`, `waitedMs`; complete result in the linked contract.

[Options and constraints](capabilities/dsagent.page.wait.md) · [Lossless contract](contracts/dsagent.page.wait.json)

### dsagent.agent.work.finish

Finish my browser task. Gateway: `dsagent_invoke`; risk: `reversible-write`; concurrency: `exclusive-target`.

```json
{"method":"dsagent.agent.work.finish","args":{"pageContextId":"<pageContextId>","status":"succeeded","keep":[]},"idempotencyKey":"<fresh-key>"}
```

Result preview: `status`, `closedPages`, `keptPages`, `run`; complete result in the linked contract.

[Options and constraints](capabilities/dsagent.agent.work.finish.md) · [Lossless contract](contracts/dsagent.agent.work.finish.json)

### dsagent.page.close

Close a page opened for you. Gateway: `dsagent_invoke`; risk: `reversible-write`; concurrency: `exclusive-target`.

```json
{"method":"dsagent.page.close","args":{"pageContextId":"<pageContextId>"},"idempotencyKey":"<fresh-key>"}
```

Result preview: `pageContextId`, `closed`, `alreadyClosed`; complete result in the linked contract.

[Options and constraints](capabilities/dsagent.page.close.md) · [Lossless contract](contracts/dsagent.page.close.json)

## When the core is insufficient

Repeated records always use the [wizard](guidance/dsagent.wizard.md), including small lists. Do not build a read/scroll collection loop. [Page guidance](guidance/dsagent.page.md) covers forms, visual inspection, uploads and downloads. [Accounts](account-management.md), [saved workflows](wizard-mode.en.md), and the [full index](capability-index.md) retain the wider API.

Known methods use shipped references directly. An INVALID_REQUEST hint names the wrong field, what it accepts and corrected args: fix them and call once more; discover the exact live contract only when it names no field, or after CAPABILITY_UNAVAILABLE. Omit expectedGeneration. Discovery never authorizes resending an effect.

Caller bookkeeping: [guide](atomic-caller-state.md) and [optional helpers](../scripts/atomic-client-state.mjs). They do not select targets, dispatch or retry.
