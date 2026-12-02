# Optional screenshot watermarks

Use the existing `dsagent_read` gateway with `method: "dsagent.page.visual.observe"`. Take the `pageContextId` from `dsagent.page.open` or `dsagent.pages.list`; use an observed `targetId` only for a target crop. Screenshots are read-sensitive and need no idempotency key.

## Default: no watermark

```json
{
  "method": "dsagent.page.visual.observe",
  "args": { "pageContextId": "<pageContextId from a preceding result>" }
}
```

Omit `watermark` or set it to `false`. Never turn it on for ordinary observation or add branding or parameters automatically. Each request is independent.

## Only a millisecond timestamp

```json
{
  "method": "dsagent.page.visual.observe",
  "args": {
    "pageContextId": "<pageContextId from a preceding result>",
    "watermark": { "fields": ["timestamp"] }
  }
}
```

This displays only the timestamp, with no logo, URL, user, IP or plugin versions.

## Explicit logo and selected metadata

```json
{
  "method": "dsagent.page.visual.observe",
  "args": {
    "pageContextId": "<pageContextId from a preceding result>",
    "watermark": { "fields": ["logo", "time", "ip"] }
  }
}
```

`["logo"]` displays only the logo. Every other field is equally optional. Select only the fields the task asks to show; their values come from the browser environment, not caller-supplied text. An unavailable requested value shows `未知`, never a fabricated value.

## Field meanings

| Field | Displayed value |
| --- | --- |
| `timestamp` | Capture time as Unix milliseconds |
| `time` | Local capture date and time |
| `timezone` | Local UTC offset |
| `ip` | Captured webpage's verifiable proxy exit IP |
| `location` | Location of that exit IP |
| `url` | Page origin and path, excluding credentials, query and fragment |
| `user` | Current signed-in username or account |
| `organization` | Current organization name, or its ID when the name is unavailable |
| `browser` | DSphere browser version |
| `os` | Operating system type, without an inferred OS version |
| `baseVersion` | Enabled Base extension version |
| `bizVersion` | Enabled Biz extension version |
| `agentVersion` | Running Agent extension version, not the Native Agent or Skill version |
| `dimensions` | Original image width and height in pixels |
| `id` | Locally generated screenshot identifier |
| `logo` | Official DSphere AI logo |

The supported field names and constraints are generated from the Extension: [method reference](capabilities/dsagent.page.visual.observe.md), [lossless input contract](contracts/dsagent.page.visual.observe.json). Use the declared `watermark.fields` enum; do not invent aliases. `true`, an empty selection, duplicate fields and unknown fields are rejected.

The watermark uses a frosted overlay inside the original bottom edge. An explicitly selected logo is centered, with selected text on its sides. Image width, height, CSS scale and target rectangle remain unchanged. Existing page redaction remains in force. IP and location mean the captured webpage's verifiable proxy exit, not the host machine's IP.

If the connected Extension rejects `watermark` as unsupported, report that limitation. Do not silently discard requested fields, claim an unwatermarked image is watermarked, or switch to a different screenshot route. Old Extensions can still take ordinary screenshots without this optional argument.
