# Fast mode sheet — `taskSpeed: "fast"`

Fast mode is for a task that wants only this one result, quickly. Nothing is kept for replay.

## When to choose it

| The person wants | Use |
|---|---|
| One read of a page or a few pages, as fast as possible ("just get me the list", "quickly", a one-off) | Fast mode |
| A workflow to run again, on a schedule or for several accounts | Standard task, the scrape wizard |
| Records nested inside records, or values from each record's own detail page with the wizard's checks | Standard task, the scrape wizard |

You may choose fast mode yourself when the request reads like the first row. The person can turn fast mode off:
the task then starts as a standard one and its reply carries the warning `FAST_MODE_DISABLED`; use the wizard.

## What changes in a fast task

- `taskSpeed: "fast"` goes on the task's first call, beside `taskDescription`. The reply says
  `task: {speed: "fast", speedSetBy}`. The speed is fixed for the task; a later call cannot change it.
- The keep-a-workflow question is not asked and no workflow is kept. Do not pass `recording: "create-workflow"` or
  `auto.keepWorkflow: true`: the call is refused.
- A script (`dsagent_page_script`) gets two more page functions, below. In a standard task both throw
  `FAST_MODE_REQUIRED`.
- A fast task's script may make up to 200 page calls (`maxSteps`) and run up to 280,000 ms (`timeoutMs`); a
  standard task's bounds stay 60 and 120,000.
- A script's reply carries a brief `final`: where the page stands (revision, address, title, counts), not its
  targets. Take the result from the script's `value`; call `dsagent_page_observe` when the next step needs targets.
- Site knowledge on `dsagent_page_open` leaves out a wizard reading method: a fast task reads with its script.

## Reading a page with a script

```js
const doc = await page.dom()
const rows = [...doc.querySelectorAll('.item')].map(el => ({
  title: el.querySelector('h3').textContent,
  price: el.querySelector('.price').textContent,
  link: el.querySelector('a').href,
}))
return await page.saveRows(rows, { name: 'Items' })
```

- `page.dom()` returns a cleaned, inert copy of the page as a Document. Read it synchronously with
  `querySelectorAll`, `querySelector`, `closest`, `children`, `nextElementSibling`, `textContent`, `getAttribute`,
  `dataset`, `href`, `outerHTML`, table `rows` and `cells`.
- The copy holds no scripts, input values, cookies or storage, and has no layout or events (`NOT_IN_COPY`). It does
  not follow the page: after a click or a navigation take a new copy.
- Look before you write selectors. If the view `dsagent_page_open` returned does not show the structure, run a
  short script first that returns `doc.querySelector('<a record>').outerHTML.slice(0, 800)`.
- `page.dom({ region: target })` copies one region; use it when the page is refused with `COPY_TOO_LARGE`.
- `doc.copyInfo.omitted` names what the copy lacks (`cross-origin-frame`, `canvas`). Records that live there, or
  that load only on scroll, need the wizard.

## Saving the rows

- `await page.saveRows(rows, { name })` saves row objects as a local data sheet marked "script read" and returns
  `{ artifactId, capture, rowCount, columns, rows, rowsTruncated, warnings }`: the first 50 rows inline, the rest
  through `dsagent.artifact.read`.
- One save takes at most 500 rows. For more, save in batches and pass the first reply's handle:
  `page.saveRows(next, { capture })`.
- Read `warnings`. `EMPTY_COLUMN` names a column no row has a value for: usually a selector that matched nothing.
  Fix it and save again, or tell the person the page shows none.
- Before any `page.dom()` in the same script, `page.saveRows` throws `NO_PAGE_READ`.

## Several pages

```js
const all = []
for (let i = 0; i < 20; i++) {
  const doc = await page.dom()
  all.push(...[...doc.querySelectorAll('.item')].map(el => ({ title: el.querySelector('h3').textContent })))
  if (!doc.querySelector('a.next')) break
  const next = await page.find('Next', { role: 'link' })
  if (!next.matches.length) break
  await page.click(next.matches[0])
  await page.waitFor({ until: 'url-changed' })
}
return await page.saveRows(all, { name: 'Items' })
```

Act on the page with the page functions (`page.find`, `page.click`, `page.waitFor`). In a fast task a click that
loads another page answers as soon as the new page is read, before it has gone quiet: wait for what you need
(`page.waitFor`) and take a new copy before reading. An element of the newest copy is
a target too: `await page.click(el)`, and `page.act`, `page.hover`, `page.select`, `page.input`, `page.press` and
`page.scroll` take one. The copy must still match the page: after a navigation, a scroll or a change, or for an
older copy, the call throws `STALE_OBSERVATION`; take a new copy and find the element again.

## Running code in the page

`page.dom()` cannot see what only the page's own code knows (a value in a script variable, a computed state). For
that, a fast task's script may run one function in the page itself:

```js
const total = await page.evaluate(() => window.__STATE__?.list?.total)
const prices = await page.evaluate(sel => [...document.querySelectorAll(sel)].map(el => el.textContent), '.price')
```

- `page.evaluate(fn, arg)` runs `fn` (a function, or an expression as a string) in the top frame of a page this
  task opened and
  returns its JSON result, credentials and card numbers redacted: at most 256 KiB and 15 s a call. `arg` must be JSON. It counts as one page call and as a
  page read for `page.saveRows`.
- Prefer `page.dom()`: it is the cleaned copy. Use `page.evaluate` only for what the copy does not hold, and read
  only what the task asks for.
- It is refused with `LIVE_SCRIPT_NOT_ALLOWED` and a `reason` before any code runs: `not-fast-mode`, `switch-off`
  (the person turned it off; do not ask them to turn it on, read with `page.dom()`), `product-page`,
  `not-task-page` (a page this task did not open: open it with `dsagent_page_open` first), `wall` (a
  sign-in or verification wall: see User control), `dialog` (a page dialog is open), `browser` and `page-policy`
  (this browser or this page cannot run it; read with `page.dom()`).
- In a fast task `dsagent_page_open` answers `liveScript: "allowed"` or `"not-allowed"` with `liveScriptReason`.
  `allowed` says the gate admits it; a page's own policy shows only when a call meets it. After a `page-policy`
  refusal the answer for that page is `not-allowed`, and a further call there is refused without being sent.
- After a reload, check the new document again even when its address did not change.
- A script may catch `EVALUATE_TIMEOUT` and finish with `status: "completed"` while code is still running in the page.
  Always inspect `outcomeUnknown`. When true, do not replay the operation. Verify the effect with a read or ask the person
  before continuing. Later writes and evaluations in that script are blocked. A timeout step's `pageResponsive`
  reports only whether the page answered a probe. It cannot confirm the effect.
- For `EVALUATE_RESULT_TOO_LARGE`, return less. For `EVALUATE_FAILED`, check the function. A step with
  `failureCode: "not-json"` needs plain JSON. Convert big integers or non-finite numbers explicitly and omit
  undefined fields. Never rerun a write to retrieve its return value.

## Finish

Before finishing, record what worked with `dsagent.site.knowledge.record`: a `reading` entry with method
`script-read` and the fields you read. End the task as always with `dsagent.agent.work.finish`. Tell the person the
rows were read by your script, where the data sheet is, and that no workflow was kept.
