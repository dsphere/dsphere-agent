# DSphere Agent — client-neutral MCP setup

For a compatible update of an existing managed installation, keep the same authorized Skill location, verify the new package, then run `node scripts/managed-upgrade.mjs --confirmed` from that Skill after the person approves the update. Do not repeat registration, change a matching MCP entry, restart any application or start a new conversation. The browser checks the package against the registered source, waits for idle and switches the running build. If the browser is offline, report verification pending.

On first installation or a one-time move from a direct path, first complete platform registration and readback. Run the same command after consent. It returns a pending descriptor. Wait for the browser to stage the launcher, then use that descriptor for the MCP client. The browser host uses the verified versioned executable. A missing launcher or mismatch is pending, never permission to guess a path. Keep existing trust restrictions and pinned entries. Only if a legacy host cannot reload its initial configuration in place, explain the specific limitation and request the minimum one-time host action.

```json
{
  "schemaVersion": 1,
  "name": "dsphere-agent",
  "transport": "stdio",
  "command": "<absolute selected MCP connector path>",
  "args": ["mcp", "serve", "--stdio"]
}
```

Use the current AI client's native MCP configuration API, settings page, or CLI. Do not rewrite the descriptor into an HTTP configuration. If the entry already matches, keep it in the current session; do not delete a valid service.

## Codex CLI

Inspect first:

```sh
codex mcp get dsphere-agent
```

Add when absent:

```sh
codex mcp add dsphere-agent -- "<descriptor.command>" mcp serve --stdio
```

Keep a matching entry. Migrate only an unambiguous old DSphere entry, preserving other options and user-managed settings. Stop for conflicting or pinned entries.

## OpenCode and other clients

Use the client's own local stdio MCP configuration mechanism. Register:

- name: `dsphere-agent`
- command: the descriptor's absolute `command`
- args: the descriptor's exact `args`
- environment: none unless the client requires an explicit empty object

Inspect before replacing. Migrate one unambiguous legacy-named entry whose command is a `dsphere-native-agent` executable to the stable `dsphere-agent` name; if more than one entry may be DSphere, ask the user before removing anything. If the client has no local stdio MCP support, report that limitation instead of inventing another transport.

## Activation

Keep the current task and previous verified package. If the tools are missing, report the affected client and whether the entry has been loaded. No retry of a business action is part of verification.

## Verification

Multiple `dsphere-native-agent.exe` processes can be normal: each MCP client/session starts a separate `mcp serve --stdio` connector. Each browser profile launches one runtime that holds that profile's lock (each browser profile appears as a separate instance; pass `instanceId` when more than one is online); a competing runtime for the same profile receives `AGENT_ALREADY_RUNNING`. Inspect command arguments and parent processes before diagnosing duplicates; do not terminate connectors merely because their executable names match. A bare CLI debug runtime does not use this browser-runtime singleton lock.

Only call:

- `dsagent_get_runtime_status` (running build verification after setup/update)
- `dsagent_list_instances`
- `dsagent_list_capabilities` with `detail=index` on that instance. Require a non-empty catalog before declaring success.

Do not run `dsagent_invoke` or `dsagent_read` during connection setup verification.

## Upgrade completion

Installation and upgrade completion also require the [full documentation read and memory rebuild](documentation-memory.md). Report its coverage and cache persistence separately from the runtime checks below; neither result substitutes for the other.

After install/update/rebinding, call `dsagent_get_runtime_status` through the client's **current MCP connection** and save its structured response. Never launch a fresh test Connector as proof that the current connection upgraded. Missing tools mean verification is pending.

Confirm the intended browser's online instanceId with `dsagent_list_instances`, then run:

```sh
node "<Skill>/scripts/check-runtime-version.mjs" --status "<saved MCP response.json>" --instance-id "<selected instanceId>"
```

The script compares both running builds with the validated bundled manifest's `nativeVersion/sourceCommit/builtAt`, not the Skill version. Report upgrade complete only with `verified=true` and successful configuration readback. Check the selected managed entry and binding if either build differs. Unsupported/unavailable, offline, ambiguous or missing evidence cannot pass. If Node is unavailable, compare the same fields exactly without skipping either side. Retain the old package and task; never kill processes or replay effects. Ordinary verified tasks need no repeated version check.
