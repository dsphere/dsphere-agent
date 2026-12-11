# dsagent.page.download.status

**Read a downloaded file's status** · risk `read-sensitive` · timeout 40000 ms · inline result ≤ 8192 bytes · concurrency `shared-read`

Read again the file an address answered with when dsagent.page.open opened it (downloadStarted), by the downloadHandle that open returned: whether it is saved yet and, once complete, its confirmed local path (tell the person where the file is).

## Invocation

Call `dsagent_read` with this shape (a read: no idempotencyKey, may run beside other reads; `dsagent_invoke` accepts it too). Replace every placeholder with a value from the user or a preceding result; add `instanceId` when more than one browser is online. Opaque ids and revisions come only from results.

```json
{
  "method": "dsagent.page.download.status",
  "args": {
    "downloadHandle": "<downloadHandle: supply a value matching the schema>"
  }
}
```

## Inputs

The handle of the file to read.

| Field | Type | Required | Meaning |
|---|---|---|---|
| `downloadHandle` | string (0–35 chars, pattern under Constraints) | yes | Opaque handle of the file for dsagent.page.download.status, where your catalog lists that method: only the agent connec… |
| `waitMs` | integer (0…30000) |  | How long to wait for a file still arriving to finish (within the call's time); 0 answers at once. |

## Input constraints

Complete value lists and id patterns for the fields above (the contract file is authoritative).

- `downloadHandle`: matches `^dl_[0-9a-f]{32}$`

## Result fields (data.data)

The file as the browser holds it now.

| Field | Type | Required | Meaning |
|---|---|---|---|
| `downloadHandle` | string (0–35 chars, pattern under Constraints) |  | Opaque handle of the file for dsagent.page.download.status, where your catalog lists that method: only the agent connec… |
| `downloadState` | enum: complete, in_progress, interrupted |  | complete (saved; downloadFilePath says where), in_progress (still arriving: not saved yet, never report a path; when yo… |
| `downloadFileName` | string (0–200 chars) |  | With downloadStarted: the name the browser saved the file under in the Downloads folder, with its numbering of duplicat… |
| `downloadFilePath` | string (0–4096 chars) |  | With a completed download: its confirmed absolute local path. Explicitly tell the person where this file resides; never… |
| `downloadSizeBytes` | integer (0…∞) |  | With downloadStarted: the file size in bytes (the bytes announced while it is still running). |
| `downloadMimeType` | string (0–100 chars) |  | With downloadStarted: the type the server sent the file as (text/csv, application/pdf). |
| `downloadInterruptReason` | string (0–64 chars) |  | With downloadState interrupted: the browser's reason for stopping it (a server error, a refused or cancelled download):… |
| `downloadWaitedMs` | integer (0…∞) |  | How long this read waited for the file to finish. |

## Result constraints

Complete value lists and id patterns for the fields above (the contract file is authoritative).

- `downloadHandle`: matches `^dl_[0-9a-f]{32}$`

## Guidance

Planning rules for this method: [`guidance/dsagent.page.md`](../guidance/dsagent.page.md).

## Contract

The complete lossless descriptor (full input and output schemas, every field description) is [`contracts/dsagent.page.download.status.json`](../contracts/dsagent.page.download.status.json); the live Extension stays authoritative (`dsagent_list_capabilities` with this exact method and `detail=invoke`). Results arrive as ToolOutput: check `ok` and `error` first; `data.data` holds the business result.
