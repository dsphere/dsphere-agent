# Sign-in and verification walls

Sign-in and verification walls pause the task, never end it. Check `authentication.waitingOn` on every page result.

## `waitingOn: agent`

Handle the sign-in or CAPTCHA wall with normal authorized page interactions: inspect with `dsagent.page.visual.observe`,
read controls with observe/find, then click, drag or type where the tool permits. Challenge frames remain visible after
unsuccessful attempts and optional manual help. Other embedded documents and sensitive inputs keep their privacy masks.

`attemptsLeft` is advisory. Zero, elapsed time, `dsagent.page.notify` or a manual-assistance prompt does not revoke access.
The notification may return `manualAssistanceRequested:true`; it does not transfer task ownership. Manual operation remains
available at any time. Yield to `PERSON_ACTIVE_ON_PAGE` and its retry interval while the person is entering data; read again
after they stop. Explicit stop/cancellation and declined consent still stop the task.

For sign-in credentials, use the existing account sign-in owner; ordinary wall access does not expose passwords, OTPs or
session secrets or authorize account changes or consent. Continue the original task only after a fresh `no-wall` verdict.
Absence of an authentication field alone is not proof the monitor checked the page.

### A slider or puzzle CAPTCHA: measure, then drag once

A bot check scores the whole drag from press to release. A person drags a slider in one stroke of 1–2 seconds; a
knob nudged with `drag-press` / `drag-move` and looks in between is rejected even when the piece sits exactly over
the gap (live: "操作过快", or a new puzzle). Every answer on a challenge you hold goes as real browser input, the first
one too, so the first drag counts: measure before you answer.

1. Measure before touching it. The read that showed the wall usually names the puzzle's parts in `challenge`
   (`handleTargetId` the knob, `pictureTargetId` the picture); without it, `dsagent.page.find` them. Take
   `dsagent.page.visual.observe` of the picture's `targetId` with `ruler: true`: a crop is sharper than the viewport, and
   the ruler along its top counts CSS pixels from the picture's left edge. Read the piece's left edge and the gap's
   left edge on the ruler; the difference is the knob's `delta.dx` (the knob usually moves the piece 1:1). Without a
   ruler, convert image pixels to CSS pixels: multiply by the target's rect width ÷ `visual.width` (a viewport image:
   `pageMetrics.viewportWidth` ÷ `visual.width`).
2. Drag once, and wait for the verdict in the same call: `dsagent.page.action` `drag` on the knob with
   `delta {dx, dy: 0}` and `waitAfter {until: "authentication-cleared", timeoutMs: 3000}`. DSphere draws the hand: an
   approach, one stroke, a small overshoot and settle.
3. Read the receipt. `authentication` `no-wall` (or the wait met): continue the task. A new puzzle means a wrong place
   or a rejected drag: measure the new one and drag once again. Do not correct the same answer with more moves, and
   do not answer faster than a person would read the new puzzle.
4. Keep `drag-press` / `drag-move` / `drag-release` for a drop area that only shows where to go while something is
   dragged. Then use one or two moves with short looks: the button stays down the whole time and counts against you.

## `waitingOn: person`, or `businessCode=AUTHENTICATION_REQUIRED`

This is a caller-specific limitation, such as an internal Chat task, a browser-native HTTP authentication dialog,
or a server restriction. Follow the returned owner guidance. Browser-native prompts are not page controls; keep the tab
open for manual operation. Do not create another control session to evade a stop or permission refusal.

## Manual assistance and Resume

The person may help in the same browser page while the task remains live. Resume closes the optional assistance sheet
and returns control to the outside agent even if the wall still stands. It does not declare the wall absent or resume a
workflow past its authentication checkpoint. Read the page again and continue addressing the actual wall.

## A workflow run paused on a wall (`pause.kind: auth`)

The run pauses at its normal authentication checkpoint. Its starting outside agent can inspect and act on the paused page
(`pause.pageContextId`), subject to the ordinary ownership, credential and manual-input guards. Other agents do not acquire
its page. `pause.waitingOn`, page reads and task attention share the wall-access owner.

After a fresh check confirms the wall gone, the normal run watcher resumes it. `dsagent.execution.auth.resume` also verifies
that it is gone; it never skips the checkpoint. Keep the execution and its original limits. For a wizard, choose `detect-again`
after the wall clears. If its idle lease was released, adopt the existing wizard with `adoptActive:true`; preserve its main
and detail record limits (for example 3 records and at most 10 child records per record), fields and options.

## A page that only says its sign-in is missing (`notice: sign-in-missing`)

Some applications opened by their address show one line, such as "sign-in state is empty" or "Not signed in", or a short
error body, and no form. That page is no wall: `authentication` reads `{"status": "no-wall", "notice": "sign-in-missing"}`,
nothing waits on anyone and no sign-in sheet opens, while `browserSession.state` may read `sign-in-required` for the site.
Both are right: the site wants a sign-in, and the page offers no way to give it. Do not wait for a wall to clear, type
anything, or hand the page to the person. Go on through the application's own entrance (its home or sign-in address, or
the link the portal or merchant center opens it by), or through the account sign-in owner (`dsagent.page.open` with
`accountId`, or `dsagent.accounts.open`). Then read the page again. A page that only mentions signing in (a comment, a
guest feed with a sign-in button) carries no notice.

## A wall that is clearly wrong

DSphere can read a wall where none stands, for example a public home page whose box of links leads to separate
sign-in pages. When the page evidence shows it (`dsagent.page.markdown` or observe show the page's own content) or your
user tells you so, report it with `dsagent.page.auth.not-a-wall` `{pageContextId}`. Never use it to get past a sign-in
or check the task needs: normal authorization and credential protections still apply.

- `outcome: reported`: the wall is recorded as none for that page in that tab, until the tab moves to another address.
  A task or run paused there resumes by itself, as after any wall that went away (follow a run with
  `dsagent.execution.wait`). `cleared: false` means another kind of wall still stands there; handle it according to the new observation.
- `outcome: no-wall`: no wall stood when the page was read; nothing was recorded.
- A new page, or a different wall on the same page, is judged as before and still pauses.
- Refusals record nothing. `TARGET_BUSY` with `AUTHENTICATION_REQUIRED`: the browser's own sign-in dialog holds the
  page; ask the person to answer it. `TARGET_BUSY` with `SIGN_IN_UNVERIFIED`: the page could not be read; wait a moment,
  then call again. `TARGET_NOT_FOUND`: the tab shows no web page.
