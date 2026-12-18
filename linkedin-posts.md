# LinkedIn posts for the blog series

**Written:** 2026-10-29 (Claude Opus 5.5) · **Status:** approved by John 2026-10-31 (Q-VS-12); C1 and A2 added 2026-10-31; D1-D5 drafted 2026-12-18, awaiting John's approval
**Schedule:** `D:\Projects\VashonSoftware.com\VashonSoftware.com\blog-cohosting.md` section 4c.

**How to post** (from `D:\sys\john\docs\_Obsidian\JobSearch\Content Strategy\Content Strategy - Current State.md`, section 6):
1. Post the morning the blog post goes live, after checking the link opens (the daily rebuild
   must have run).
2. Paste the body as a native text post. **No link in the body.**
3. Straight away, add the "First comment" text as a comment on your own post.
4. Add the blog post to LinkedIn Featured.
5. A week later, check reach. **domainAnalytics owns this** (`D:\Projects\domainAnalytics\README.md`,
   "LinkedIn creator analytics"): export, then run its `linkedin_import.py`. Sessions here only
   log the posted link above each post and add the week-later Outlook reminder.

**Format is parsed** by `D:\Projects\domainAnalytics\linkedin_import.py` (2026-11-05). Keep:
the `## ID · YYYY-MM-DD · Title` heading, the `✅ **Posted YYYY-MM-DD:** <link>` line, and the
hashtag line as the last line of each body (LinkedIn builds the post URL from the hashtags).

**Re-measure on the day:** numbers marked ⟳ can drift. Check them against the blog post (and
the blog post against the repo) the morning you post.

---

## A1 · Sun 2026-11-01 · "No spaghetti" as a check, not a hope

✅ **Posted 2026-11-05:** https://lnkd.in/p/gZbaDqzX · reach check in Outlook 2026-11-12 08:00

⟳ 702 warnings, 44 domain files, 0 errors / 468 files, map component 1,521 lines.

**Body** (~330 words)

"Am I getting a pile of spaghetti code?"

I asked that about RangerTrak, an open-source, offline-first Angular app that CERT, search-and-rescue and ham radio volunteers use in the field. A month later I have an answer, with numbers.

The first look found:
• One question ("is this data real?") answered in three places, three different ways
• A decision log that had quietly stopped nine days earlier
• No linter at all: the lint script called tslint, deprecated in 2019 and not even installed
• A map component approaching 2,900 lines

The fix wasn't a rewrite, NgRx or a monorepo. It was one framework-free domain/ layer and two import-boundary rules in ESLint, done in this order:

1. Enforce first. The rules found 8 violations in 5 components, all fixed the same day. Probe files proved each rule could fail. Then the rules became errors that gate the deploy.

2. Then move. Business rules moved into domain/, 6 → 26 entries in a day. A move that leaked didn't build, so a risky refactor became a checked one.

3. Watch where new code lands. Five new features started as pure rule files in domain/, without anyone asking. That's the real test of a layer. Today: 44 files, and 0 boundary errors across 468 files.

What didn't work, because the numbers say so:
• Warnings grew from 616 to 702. A warning nobody is made to act on is decoration.
• The map component went 2,864 → 1,365 → 1,521 lines in two weeks. A cut is not a cure.

Both failures have the same shape as the original problem: a rule that lived in people's heads, not in the build. Next: a warning ratchet and a size budget.

What I'd tell anyone starting the same job: turn on enforcement before the refactor, and prove a check can fail before you trust it when it passes.

The full write-up, with the ESLint config, is in the first comment.

#SoftwareArchitecture #Angular #ESLint

**First comment**

The full post: https://vashonsoftware.com/blog/architecture-pass-rangertrak/
RangerTrak's code (AGPL): https://github.com/SteadyEOC/RangerTrak

---

## B1 · Tue 2026-11-03 · Stories, not pedigrees

✅ **Posted 2026-11-04:** https://lnkd.in/p/gBGFP7a3

⟳ 57 people on the public site.

**Body** (~290 words)

My family's genealogy file has been growing for decades. FamilySearch and Ancestry already do family trees, and do them very well. So why build my own family history site?

Because the tree isn't what my family cares about most. The stories are: a grandfather's first job, a transcribed interview, "family legend says she was born on the ship; the passenger list says otherwise." On the big sites, those end up as attachments nobody reads.

So I built cornelisons.com around three choices:

1. The genealogy program stays the master. Legacy → GEDCOM export → build script → static site. One way, never written back. A correction goes into Legacy, and the next export fixes the site. There's no second copy of a birth date to drift.

2. A static site, rebuilt on every push (Astro on Cloudflare Pages). No database, no admin login, no server holding family data. The build is the checkpoint: every privacy rule runs at build time, and a broken rule stops the deploy.

3. An ancestor floor. Everyone born since 1800 comes in; anyone older only if there's a real story about them. Today that's 57 people on the public site, every one long dead. Small on purpose. For the full pedigree, each page links out to FamilySearch, where cousins I've never met can add sources and correct me.

The lesson travels beyond genealogy: when the giants already do the core job well, build the narrow thing they don't, and link to them for the rest.

This is part 1 of a series on building a family history site that keeps the living private. Part 2: deciding who is alive, when the file can't tell you.

Link in the first comment.

#Genealogy #SoftwareArchitecture #Privacy

**First comment**

The full post: https://vashonsoftware.com/blog/stories-not-pedigrees/
The site itself: https://cornelisons.com

---

## C1 · Tue 2026-11-17 · Never auto-delete, always auto-flag

**Body** (~320 words)

My privacy tool could delete what it finds. On purpose, it doesn't.

GEDCOM Privacy Guard scans a family-tree export for notes that shouldn't be shared: a living cousin's diagnosis, an arrest, a rumor written down as fact. Its first decision record says it in five words: never auto-delete, always auto-flag.

Why not just remove the matches? Because a keyword doesn't understand context. "Institutionalized" can mean a hospital, an orphanage or a college. An automatic deletion on a false positive is a silent data-loss bug in decades of someone's research, found years later, if ever. A false positive in a review list costs two seconds to mark "keep".

So the tool finds, a person decides, and only then does it write a new file:

1. scan writes a review spreadsheet. Close the laptop, send it to the cousin who knows that branch, come back next week. The decision lives in a file, not a dialog that's gone once clicked.

2. The review screen is Excel or Google Sheets. Every genealogist already has one. The matched words are highlighted in the snippet, and the action column comes first, with a dropdown. A blank means keep, and a typo stops the run rather than being guessed at.

3. A spreadsheet invites probing. GEDCOM text is untrusted input, and a cell starting with = is a formula. Every cell is written as text, with a test that tries.

4. "The original is never touched" is enforced, not promised. The tool refuses to write over its inputs (compared as files, not strings), won't replace a half-finished review without --force, and stops with no output if the spreadsheet no longer matches the file. Each rule has a test. I held this post until they did.

When a tool's mistakes can't be undone, automate the finding and leave the deciding to a person. And don't publish a safety promise until the code enforces it.

Part 1 of a short series. Link in the first comment.

#Privacy #SoftwareArchitecture #Genealogy

**First comment**

The full post: https://vashonsoftware.com/blog/never-auto-delete-always-auto-flag/
The code (open source, beta): https://github.com/VashonSoftware-com/gedcom-privacy-guard

---

## B2 · Mon 2026-11-09 · Dead only on evidence

⟳ 16 tests.

**Body** (~345 words)

Your great-great-grandmother with no death record is certainly dead. Your cousin with no death record is probably reading her email. A genealogy file looks the same for both.

Before my family history site could publish a single person page, it needed an answer to "who is alive?"

The common rule, "no death record and born less than 100 years ago means living", fails in the direction that matters. No birth date at all? A date of "after 1850"? A rule that treats "can't check" as "old" publishes a living person.

So I turned it around: dead only on evidence. No evidence means living.

Evidence is a death or burial record, or the person's own event more than 110 years ago, or a parent's more than 170, or a child's more than 95. That last one does a lot of work: if your child was christened in 1890, you aren't alive today.

Three details carry most of the safety:
• Every answer records why ("DEAT 1950", "child's event 1871", "no proof of death"). When a relative asks why someone is or isn't on the site, the answer is in the data.
• Dates are read pessimistically. A range takes its latest year, the one that makes the person youngest. Wrong in that direction hides someone; wrong in the other publishes someone who is alive.
• Deciding and checking are separate steps. The generator applies the rule; the build checks its output again on its own, and end-to-end tests fail if any living name appears on a public page or in the search index.

The rule is about a hundred lines, with 16 tests on a file of invented people (one of them passes in the current year, so the suite doesn't break on New Year's Day). The rules live in one document shared with a second tool, GEDCOM Privacy Guard, so the two can't quietly disagree.

For any privacy rule: choose the default that fails safe, and make every decision explain itself.

Part 2 of the series. Link in the first comment.

#Privacy #Genealogy #SoftwareArchitecture

**First comment**

The full post: https://vashonsoftware.com/blog/dead-only-on-evidence/
Part 1, on why I built the site: https://vashonsoftware.com/blog/stories-not-pedigrees/

---

## C2 · Tue 2026-12-01 · The Great Depression is not a diagnosis

✅ **Posted 2026-12-01:** https://lnkd.in/p/gFaKn9gY · reach check in Outlook 2026-12-08 08:00
**Reach (export to 2026-12-09):** 88 impressions (#15 of the year), 1 engagement, 0 LinkedIn visits to vashonsoftware.com.

**Body** (~345 words)

My privacy scanner flagged the Great Depression as a mental-health finding.

GEDCOM Privacy Guard is a small open-source tool for genealogists. Before you share a family tree, it flags notes that shouldn't go along with it: illness, arrests, rumors, phone numbers. Harmless about someone who died in 1890. Not harmless about your living aunt.

It's a keyword scanner, and the first real export taught me its limits within a minute. "They lost the farm in the Great Depression." "He wrote home from WWII prison camps." Neither is about anyone's health or record. Both were flagged.

What helped, in order:
• Show enough context to judge. Wider snippets, with the match highlighted. Most false positives became a two-second "keep". It's the cheapest fix: accept the scanner will be wrong, and make being wrong cheap.
• Make the matcher less naive: whole words, wildcards, and exception phrases such as "prisoner of war".

Where word lists stop working:
• Exceptions go phrase by phrase, and English has an endless supply of the next phrase.
• Tightening one way loosens the other. A false positive costs a reviewer seconds. A false negative is the failure the tool exists to prevent.
• The worst disclosures have no keywords. "He was never the same after he came home, and the family stopped talking about it."

That last one is what a language model is good at. So I wrote down its constraints before writing any code: off by default (it sends text off the machine), its findings beside the keyword findings and never instead of them, the same interface as every other scanner, and the person still decides.

One more rule, for the report itself: the columns that say who a note is about are filled only from the file, never guessed. A guessed identity in a privacy report is a confident wrong answer about which living person a sensitive note describes.

If a person reviews your tool's output, a simple scanner with good context often beats a clever one without it.

Link in the first comment.

#Privacy #Genealogy #SoftwareArchitecture

**First comment**

The full post: https://vashonsoftware.com/blog/great-depression-is-not-a-diagnosis/
Try it: https://gedcomtools.com
The code (open source, beta): https://github.com/VashonSoftware-com/gedcom-privacy-guard
Part 1, on the review-first design: https://vashonsoftware.com/blog/never-auto-delete-always-auto-flag/

---

## C3 · Tue 2026-12-08 · Fix it at the source

✅ **Posted 2026-12-08:** https://lnkd.in/p/gs9S2VV2 · reach check in Outlook 2026-12-15 08:00

**Body** (~330 words)

The most useful thing my privacy tool does is tell you where to fix something, rather than fix it.

GEDCOM Privacy Guard scans a family-tree export for notes that shouldn't be shared. The obvious design is a filter: export, scan, clean, upload. It works, and the tool still does it. But the sensitive note is still in the master file, and the next export carries it again. Every destination, every year, until someone exports in a hurry. A privacy decision you have to remake every time isn't a decision.

So the main output is a worklist: which person, which note, which phrase, with enough context to find that record in Legacy Family Tree and mark it private there, once.

Three more choices came from treating the desktop program as the system of record:

• Don't automate the reimport. I checked how Legacy's GEDCOM import really works: it always lands in a separate file, with no update-by-ID. Automating it meant writing my own merge, and the likely failure is duplicate people, quietly, in the one file that matters most. The decision record says rejected, not deferred, and what would reopen it. "Later" gets re-proposed every few months; "rejected, because" doesn't.

• Avoid the button that skips the checkpoint. Legacy's one-click Upload to Ancestry sends the tree with no file to scan. The docs say: use File → Export instead. Sometimes the safe path is documentation, not code.

• Never "fix" what isn't yours. Legacy's automatic capitals turn "Pla de Manlleu" into "Pla DE Manlleu" (as in Delaware). The tool could tidy that. It doesn't: a fix in the copy is lost at the next export, and a tool that rewrites names can get a name wrong.

When your tool sits beside a system of record, its best output is often a precise pointer, not a corrected copy. Fix things where they live, write down the automation you rejected, and keep your own footprint small.

Link in the first comment.

#SoftwareArchitecture #Privacy #Genealogy

**First comment**

The full post: https://vashonsoftware.com/blog/fix-it-at-the-source/
Try it: https://gedcomtools.com
The code (open source, beta): https://github.com/VashonSoftware-com/gedcom-privacy-guard

---

## A2 · Tue 2026-12-15 · The layout shift only PageSpeed could see

**Body** (~320 words)

PageSpeed gave my app a layout shift score of 0.49 on every run. Nine local runs said 0.

RangerTrak is an open-source, offline-first Angular app for emergency-response volunteers. Mobile PageSpeed blamed the whole shift on the start page's <main>. Locally I tried simulated and real throttling, 8× and 16× CPU slowdown, delayed fonts, delayed lazy chunks, even real Linux Chrome in Docker. Nothing.

One run did show a real shift: a font swap widened a button and wrapped a row. I fixed it and shipped it. PageSpeed said 0.492. I had fixed what I could measure and assumed it was what had been reported.

Two questions cracked it:

1. What movement gives that number? A font nudge scores in the hundredths. Near 0.5 on a full-screen element means it moved a long way.

2. How does the lab measure? PageSpeed loads at full speed and models a slow phone afterwards. Every one of my reproductions added real slowness. If the bug only happened on a fast load, I'd been hiding it.

An unthrottled probe caught it at once. With zoneless Angular, RouterOutlet creates the page, but its first update pass (the @if around the header) runs one task later. On a fast load the browser painted in that gap: <main> without its header, then a 137-pixel header pushing everything down.

The fix was three lines: run change detection in the outlet's activate event, so the first update happens before the first paint. CLS 0.492 → 0.002, Performance 50 → 75.

What I took from it:
• When a lab score won't reproduce, find out how the lab measures before adding throttle settings.
• Work backwards from the number.
• Prove the probe can fail before trusting it when it passes.

Link and the code in the first comment.

#Angular #WebPerformance #SoftwareArchitecture

**First comment**

The full post: https://vashonsoftware.com/blog/layout-shift-only-pagespeed-could-see/
RangerTrak's code (AGPL): https://github.com/SteadyEOC/RangerTrak

---

## C4 · TBD · One engine, two front doors

Drafted 2026-11-26 (not yet approved; date tentative, see `blog-cohosting.md` 4c).

⟳ 13 MB first visit, 192k people ~95 s in the browser vs ~37 s native, 160+ tests (ADR-010, 2026-10-29).

**Body** (~280 words)

In July I wrote a decision record saying my privacy tool would have two engines. In October I threw that half away.

GEDCOM Privacy Guard flags the notes in a family-tree export that shouldn't be shared. It started as a Python command-line tool. It had to reach iPads and genealogists who will never type pipx install, so the plan was a second engine in TypeScript for the browser, mirroring the Python one rule for rule.

Then I went looking for testers. They needed a web page now, not after a port of the parser, the 1980s character encodings, the scanner, the redactor and the Excel report, plus all their tests.

So the web page runs the same Python package in the browser, with Pyodide (CPython compiled to WebAssembly) in a Web Worker. One small module turns file paths into JSON for the React interface.

What it cost:
• About 13 MB on the first visit, cached after.
• A 192,000-person tree takes about 95 seconds instead of 37.
• Two toolchains in the build.

What it bought:
• One engine. A rule fix reaches the CLI and the web page in the same commit.
• The tests the Python code already had (160+, plus fuzzing) cover the web page too.
• The privacy promise stays checkable: no server, a Content-Security-Policy that allows no outside connections, and it works with Wi-Fi off.

The lesson: I wrote the first decision for the platforms. I should have written it for the people. Before rewriting a well-tested library for a new runtime, check whether you can take it with you.

Part 4 of a short series. Link in the first comment.

#SoftwareArchitecture #WebAssembly #Python

**First comment**

The full post: https://vashonsoftware.com/blog/one-engine-two-front-doors/
Try it: https://gedcomtools.com
The code (open source, beta): https://github.com/VashonSoftware-com/gedcom-privacy-guard

---

## D1 · Tue 2026-12-22 · Measure the app instead of guessing

⟳ 319 files, 55,218 lines, 0 cycles, 11 callers (as of 2026-11-20; checked against the repo 2026-12-18).

**Body** (~250 words)

"Do we need to separate the input forms from the business rules?"

I asked that about my own app and couldn't answer from memory. I had opinions, and they came from whatever I had touched last week. So I measured.

RangerTrak is an open-source, offline-first Angular app for emergency volunteers: 319 TypeScript files, 55,218 lines. About 120 lines of Node, with no dependencies, drew the import graph between folders and scored each one with Robert Martin's instability metric: near 0 means everyone leans on it, near 1 means it's free to change.

The overall shape was good. Business rules scored 0.05, pages 1.00. No file-level import cycles.

It also found two things I would never have looked for:
• Folders that imported each other in both directions. Every single import was legal, so no cycle checker would flag it. They looked like layers in the file tree and weren't layers in the code.
• The most important write in a logging app took a string. All 11 callers built an object, turned it into JSON, and the service parsed it back. Every test passed, so nobody looked.

What the numbers couldn't do was see duplicated meaning. The biggest problem, two screens building the same record by hand, I found by reading the files the numbers sent me to.

Let the numbers choose where to read, not what to conclude.

This is part 1 of a five-part series. The script's method is in the post, link in the first comment.

#SoftwareArchitecture #Angular #CodeQuality

**First comment**

The full post: https://vashonsoftware.com/blog/measuring-an-angular-app-instead-of-guessing/
RangerTrak's code (AGPL): https://github.com/SteadyEOC/RangerTrak

---

## D2 · Tue 2026-12-29 · Data in, answer out

⟳ 65 files, 97% line coverage, pages 46% (as of 2026-11-20).

**Body** (~250 words)

The best-tested part of my app isn't the part I tried hardest on. It's the part that was cheapest to test.

Seven weeks after moving RangerTrak's business rules into a framework-free folder, that folder had 97% line coverage. The pages had 46%.

The rule for the folder is short: data in, answer out. No Angular, no services, no storage, no DOM. A linter enforces it and blocks the deploy.

A pure function needs no test bed and no fakes. You call it with a value and compare the answer. So the hard rules (merging field reports, migrating old records, assigning message numbers) are tested as tables that read like a specification. New features now start there without anyone asking.

One example. When a volunteer changes teams mid-mission, should their earlier radio log entries show the new team? No. The log has to say what was true at the time, so the team is recorded when the entry is saved. That decision is a few lines of code, with its reason written beside it.

What it didn't fix: the rules moved, but the step that uses them didn't. Gathering the inputs, applying the rules in order and calling save still lived inside a page component. That was fine while only one screen did it.

Moving business rules out of components is half the job. The steps that apply them need a home too.

Part 2 of the series. Link in the first comment.

#SoftwareArchitecture #Angular #Testing

**First comment**

The full post: https://vashonsoftware.com/blog/data-in-answer-out/
Part 1, on measuring first: https://vashonsoftware.com/blog/measuring-an-angular-app-instead-of-guessing/

---

## D3 · Tue 2027-01-05 · The second form that copied the first

**Body** (~230 words)

"It builds the same entry the full form builds."

That was a code comment in my app, and it should have stopped me.

RangerTrak gained quicker entry layouts for radio operators who want one line per call. The new save service reused every business rule there was. But putting those rules together into one record had no name and no file. It lived inside a component, and the only way to get something out of a component is to copy it.

So one block of code existed twice, character for character. Within a day the two copies were already reaching the default status by different routes. Two more layouts were on the roadmap, so there would soon have been four.

The fix needed no new framework and no "application layer" full of interfaces: one file of small pure functions that both screens call. No existing test needed editing.

What I took from it:
• Shared rules aren't enough. If the step that applies them has no name, it gets copied.
• A comment that says "same as X" is a refactoring request.
• The second copy is the signal. The third is the bill.

And look at the screen. A "no location" marker was showing to users as a real place, latitude −1, longitude −1. Every test had passed.

Part 3 of the series. Link in the first comment.

#SoftwareArchitecture #Angular #Refactoring

**First comment**

The full post: https://vashonsoftware.com/blog/the-second-form-that-copied-the-first/
RangerTrak's code (AGPL): https://github.com/SteadyEOC/RangerTrak

---

## D4 · Tue 2027-01-12 · "Shared" is not an architecture

⟳ 11 known exceptions (still 11 on 2026-12-18); 18 of 21 areas, 26-file circle (2026-11).

**Body** (~230 words)

Every Angular app I've worked on has a shared/ folder, and in every one it started as a good idea.

But "shared" names who uses something, not what it is.

In RangerTrak, one shared services folder held 38 services, the core state, the data model and the demo data. 18 of the app's 21 areas depended on it. Two barrel files (one import line instead of five!) hid a 26-file import circle until a change of test runner broke eight test files.

The fix for the circle was dull: import each name from its own file. The useful part was what came after.

The layers are now a table in a small script that runs before every deploy. Every folder has a layer, imports must point down, and a new folder with no layer fails.

On its first run it found a wrong-way import that my own review had missed.

There were 11 such imports I couldn't fix that day. They aren't ignored. Each is listed by file with a reason. A new one fails the build, and so does a listed one that someone has since fixed, until its line is deleted. The exception list can only shrink.

If you have known architecture debt, try that: grandfather it file by file, not rule by rule.

Part 4 of the series. Link in the first comment.

#SoftwareArchitecture #Angular #TechnicalDebt

**First comment**

The full post: https://vashonsoftware.com/blog/shared-is-not-an-architecture/
RangerTrak's code (AGPL): https://github.com/SteadyEOC/RangerTrak

---

## D5 · Tue 2027-01-19 · God components, and why not yet

⟳ 1,225 code lines, 24 injected; map 2,864 → 1,365 → 1,521. **Check first:** the post says testers are
about to hand-test the release. If RangerTrak 1.0 has shipped by 01-19, reword that and this body.

**Body** (~220 words)

One component in my app injects 24 dependencies. I'm not splitting it yet.

RangerTrak has three heavy screens, and they are the three that people use most during an incident. The heaviest does four jobs: configures a grid, merges field reports, runs shift hand-over, and decides what prints. No single job needs 24 dependencies. Together they do.

I have split a component before. The map went from 2,864 lines to 1,365. Six weeks later it was 1,521, because new features went where the map was. A split without a size budget is a one-time cut.

So why wait? The release is close, and testers will be working in exactly those three screens. Moving code there risks a scribe who can't log a call, for little payoff today: a big component doesn't get worse by sitting still.

Something that multiplies does. The duplicated save step from part 3 would have been copied again, so I fixed it the day it was found.

The rule I settled on: before a release, fix what multiplies. After it, fix what's merely big.

And when a new feature needs a piece of a big component somewhere else, take it then. That's when the seam is real.

Last part of the series. Link in the first comment.

#SoftwareArchitecture #Angular #Refactoring

**First comment**

The full post: https://vashonsoftware.com/blog/god-components-in-a-field-app/
Part 1, where the series starts: https://vashonsoftware.com/blog/measuring-an-angular-app-instead-of-guessing/

---

# Facebook posts (not parsed by linkedin_import.py)

## Facebook · genealogists' launch · goes with cornelisons.com/blog/check-your-tree-before-you-share-it

Drafted 2026-11-26 (not yet approved). For John's page and genealogy groups that allow tool posts (Technology for Genealogy). Post after the Cornelisons.com post is live.

Before you share your family tree, do you know what's in the notes?

Every GEDCOM you upload or send to a cousin carries every note with it: a diagnosis, a hospital stay, an arrest, a rumor from a reunion, a phone number. Fine about great-great-grandpa. Not always fine about the living.

I wrote a free page that reads your GEDCOM export and lists the notes worth a second look, with the words highlighted. For each one you choose: keep it, remove just those words, remove the note, or rewrite it. Then it gives you a cleaned copy. Your original isn't changed.

Your file never leaves your computer. The checking happens in your browser; nothing is uploaded. (Try it with Wi-Fi off once the page has loaded.) No sign-up, no fee.

It's a beta, tested mostly on Legacy exports so far. If you use RootsMagic, Family Tree Maker, Gramps or Ancestry, I'd love to hear how it does with yours.

https://gedcomtools.com

More about it: https://cornelisons.com/blog/check-your-tree-before-you-share-it/

## Facebook · Pittsburgh box · goes with cornelisons.com/blog/what-a-box-in-pittsburgh-told-us

Drafted 2026-12-08. For John's page, family, and Pittsburgh / Lambie / Sioussat genealogy groups. Post after the Cornelisons.com post is live.

One box at the Heinz History Center in Pittsburgh filled in a whole branch of our family.

The library's staff copied 23 typed pages of Lambie family history for us (Brown-Lambie Family Papers, MSS 892), and we've spent a month checking every claim. What came out of it:

• William Lambie, age 13, landing in New York in July 1829 on the barque Broke, after sailing from Greenock
• His apprenticeship as an ornamental stonecutter at 15, and the indenture that survives
• A daughter, Laura, missing from every family account. She died at eight months on New Year's Day 1858, and the Allegheny Cemetery plot plan brought her back
• A son who ran for mayor of Pittsburgh in 1893 (and lost)
• "French John" Sioussat, Dolley Madison's doorkeeper, in a little brick house on New York Avenue

A few leads are still open: the Broke's passenger list, the Allegheny Cemetery interment cards, and the church in Washington where William and Aimée married in 1841. If you can get to any of them, I'd love to hear what you find.

https://cornelisons.com/blog/what-a-box-in-pittsburgh-told-us/
