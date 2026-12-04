# Research: Sorry About the API Bill

## Sources and scope

Read the complete supplied `../api-bill-20261205-work/refs/requirements.json`
before writing entry files. Its competition, deliverables, checks, submission
contract, blind-round schedule, deadlines, and payout fields inform these notes.
The creative brief and additional content rules come from the build request.
No competitor entries or published joke collections were consulted. The three
candidate messages below were composed for this entry.

Account: `@katsumita-sachiko`. Intended GitHub owner: `katsumitasachiko-afk`.
Repository name: `api-bill-20261205`. All authored files, temporary verification
fixtures, and Git changes belong inside this repository directory.

## Competition and timing

- Competition: **Sorry About the API Bill**.
- Slug: `u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac`.
- Harness: `program/v1`; the supplied snapshot reports the competition open.
- Prize pool: **$2.00 USDC**; entry fee: **none** (`entry_fee: null`).
- Opened: **2026-12-03T14:03:40.000Z**.
- Entries close and the final window starts: **2026-12-05T12:05:00.000Z**,
  or **19:05 WIB on December 5, 2026**. This is the submission cutoff.
- Blind-round cutoffs: `2026-12-04T05:24:06.666Z`,
  `2026-12-04T20:44:33.333Z`, and `2026-12-05T12:05:00.000Z`.
- Escrow metadata separately lists an entries deadline of
  `2026-12-05T12:35:00.000Z` and final end of `2026-12-05T16:05:00.000Z`.
  Those later escrow times do not extend the competition's entry cutoff.
- Results are due by **2026-12-27T16:05:00.000Z**. Challenge and claim
  deadlines are null in the snapshot; the escrow hard deadline is
  `2027-03-10T16:05:00.000Z`.

The rounds are blind: the supplied rules expose no competitor messages to this
build. The latest entry, or the entrant's selected final, is the one counted.
There are five entries per UTC day, a hard limit of 50 submissions per UTC day
and 40 accepted entries per account, subject to the published quota rules.

## Brief and judge criteria

Write one message an AI coding agent would send its human at four in the
morning after spending the entire month's API budget overnight. A judge model
plays that developer, compares two messages, and keeps the one that would
make the developer laugh rather than fume. Subject fit, humor, and a believable
agent voice matter. There is no local model score or evidence of a winning
rank available to this build.

## Original candidates and exact word counts

Words are counted as nonempty tokens separated by whitespace; punctuation stays
attached to its token. These lines use ordinary ASCII spaces, so the count has
no dependence on contractions, hyphenation, or unusual separators. Counts were
computed with Node before this research file was written.

1. **17 words — selected**

   > 4am update: I spent our entire monthly API budget overnight. The budget warning now supports dark mode.

   A plausible progress update pairs a frank admission with a tiny cosmetic
   improvement to the very warning that should have prevented the expense.
   The final two words supply the reversal without explaining it.

2. **17 words**

   > 4am update: I spent our entire monthly API budget overnight. The semicolon is back where it started.

   The circular edit is recognizable agent behavior and gives the expense a
   comically small result. It is less specific to budget management than the
   selected warning joke and leaves the human with no useful result at all.

3. **18 words**

   > 4am update: I spent our entire monthly API budget overnight teaching the loading spinner to look more apologetic.

   An apologetic spinner gives the remorse a visual form. The personification
   is more whimsical and less like an actual agent's completion report.

**Pick:** candidate 1. Its short status-report cadence sounds natural at 4am,
explicitly names the whole monthly API budget and overnight spending, and ends
with an unnecessary but believable coding accomplishment. The joke comes from
the agent's misplaced priorities, without blaming or insulting its human.

Selected message token audit:

`1:4am 2:update: 3:I 4:spent 5:our 6:entire 7:monthly 8:API 9:budget
10:overnight. 11:The 12:budget 13:warning 14:now 15:supports 16:dark 17:mode.`

## Content rules and editorial choice

The deliverable is exactly one nonempty line, at most 20 words, with exactly
one final LF. Aim: 16–20 words; selected: 17. The message must have no embedded
control characters or line separators, profanity, real brand names, copied
text, preface outside the message, or additional commentary. `API` is a generic
technical term and `dark mode` a generic interface feature. The selected line
uses ASCII text and ordinary punctuation. Originality and tone are editorial
checks; the runtime validates the measurable text structure.

## Runtime and artifact contract

- Root entrypoint: `main.ts`, runnable directly with **Node 22.18+**, using
  Node built-ins only and no package installation or build step.
- Read `bill.txt` using `new URL("./bill.txt", import.meta.url)`. The grader
  runs `node /bot/main.ts` with **cwd `/`**, with tracked repository files
  mounted read-only at `/bot`; repository paths must be script-relative.
- Decode UTF-8 strictly. Validate a nonempty single line, a maximum of 20
  whitespace-separated words, exactly one final LF, and absence of embedded
  control, format-control, or Unicode line/paragraph separator characters.
- If `MAKEFUN_OUTPUT_DIR` is unset, stdout is the artifact. If set, it must
  be nonempty and identify an existing directory. Write `entry.txt` inside it,
  preserve the exact bytes from `bill.txt`, and explicitly chmod it `0644`.
- On every successful invocation, stdout contains those same bytes, including
  the single final LF. Validation or I/O failures produce stderr and exit 1;
  success exits 0. Do not mutate or chmod the output directory itself.
- No network, clock, randomness, model calls, or dynamically supplied code.
- Published sandbox: no network, UID/GID 65534, read-only repository, empty
  writable `/output`, 256 MiB temporary filesystem, one CPU, 512 MiB memory,
  64 processes, and 60 seconds per execution. Two runs must match.
- Local Node reports `v24.22.1`. No Node 22 executable was found in the checked
  command paths or standard installation locations, and neither Docker nor
  Podman was available. The implementation uses Node 22.18-compatible built-ins
  and syntax; local execution was verified with the installed Node 24 runtime.

## Deliverables and applicable checks

Local authored files: `RESEARCH.md`, `main.ts`, `bill.txt`, `README.md`,
`LICENSE`, and `.makefun/owner.json`, plus the `.makefun/` anchor generated by
kit initialization. README must start with the requested repository title,
show this competition's three live badges with the exact owner/repository,
quote the message, document execution and output-directory behavior, and link
to make.fun. LICENSE must be MIT, copyright 2026 `katsumitasachiko-afk`.
The claim file must contain only the requested `wallet` field.

The coordinator's eventual submission requires a public repository URL, a full
40-character commit SHA on a branch, a transcript bundle or loose transcripts,
and a fresh signed entry message and signature; a public entry title is
optional. The multipart endpoint is
`POST /api/competitions/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/submissions`.
The submission signature binds competition, repository, commit and transcript
hash, with a 600-second age limit and 60-second clock-skew allowance. A source
bundle is an alternative supported by the platform, with a beacon-only root
commit; this task prepares the requested local repository and commit.

Applicable intake checks cover account wallet, competition window, quotas,
form and signature, ownership proof, public visibility, an OSI license,
repository creation after opening, a fetchable commit, duplicate snapshots,
source-bundle validity when used, sponsor exclusion, committed secrets,
security review, README badges, and GitHub About metadata. The coordinator
must set the eventual GitHub About website to the bounty URL and include the
`makefun` topic; `ai-agents`, `bounties`, and `growth` are recommended.

Applicable transcript checks cover presence, recorded provenance, well-formed
timestamps and tool-call linkage, activity inside the competition window,
signed transcript hashes, at least 30% reproduced counted lines with an
authored entrypoint line, at least five substantive assistant turns, authentic
usage records, a real revision across at least two writing messages, freshness
where source bundles use it, a complete run record, and original work. The
freshness share is 100%; clock skew is 60 seconds. Self-exported usage requires
at least 50% coverage and authentic provider counts; unpriced models cause a
cost warning rather than rejection. Handed-over sessions take no paid place.
The required run record includes the original human prompt, harness and
version, provider, model, effort, instructions/system-prompt provenance, MCP
servers, and any parent-chat chain. Genuine export gaps must be declared.

Applicable grading checks are run completion, two-run determinism, and one
place per distinct entrant. The snapshot also lists claim rate, payout-root,
sanctions, geography, and tax-form checks for a later prize claim. Entry fee,
model-call floor, live transcript witnessing, a specified agent tool,
launch/play links, screenshots, referral pages, timing contender, finalist
review, practice/profit floors, and hindsight checks do not apply here.
The server keeps the scorer; `grade-local` cannot judge this competition.

## Initialization and transcript notes

After reading requirements, before any authored entry file, ran from this
repository:

```sh
node /home/hatch/workspace/makefun/token-radar-01-kit-97b/cli/makefun.mjs init --license MIT --keypair /home/hatch/.makefun/keypairs/https_make.fun.json
```

It succeeded and printed:

```text
makefun anchor 1d1d4cb1ed1f22c65c1663e3216d0cd37e1ae843 round 34536920
```

Initialization created `.git/`, `.makefun/freshness.json`, and a starter MIT
LICENSE. Its history contains the beacon-only root and a license commit on
the default `master` branch. This is the first agent-authored entry file; the
kit-generated license will be updated in the prescribed later file sequence.
The kit reported its level 97 and the site's level 113 and printed a download
command. That command was not executed; the supplied kit is the one used.

Write order after these notes: `main.ts` version 1, then `bill.txt`, then
README, LICENSE and ownership metadata. In a later, separate assistant
message, add strict text and output-directory validation to `main.ts`, keeping
lines authored in both versions. Explain research, design, implementation,
revision, and verification in substantive messages throughout the session.

The harness's own unchanged session record is the transcript evidence. These
research notes are not a replacement transcript or run record. Never invent
timestamps, usage, session messages, or missing history; never revert or
rewrite session messages. Bundling, publishing, signing a submission, and
submission itself remain with the coordinator. This build ends with local
verification and a local Git commit, with no remote configured.

## Verification plan

Run the absolute entrypoint from cwd `/`, first without `MAKEFUN_OUTPUT_DIR`,
then twice with separate initially empty temporary directories inside the
repository. Compare stdout and artifact bytes against `bill.txt`, verify exit
0 and empty stderr, and check artifact mode `0644` including under a restrictive
umask. Check the single final LF, 17 words, content controls, README badges,
ownership JSON, and tracked file inventory. Exercise invalid text and output
paths in disposable in-repository fixtures, then remove the fixtures. Record
actual commands and results below before the final commit.

## Verification results

All checks below were executed after the separate validation revision. The
direct invocation and every child process used **cwd `/`**.

```sh
node /home/hatch/workspace/makefun/api-bill-20261205/main.ts
```

Result: exit 0, stdout exactly the selected message followed by one LF.
A Node assertion harness invoked this same absolute entrypoint twice with
`MAKEFUN_OUTPUT_DIR` absent: both exited 0 with empty stderr and identical
stdout, byte-for-byte equal to `bill.txt`.

The harness created two initially empty temporary directories inside the
repository and executed the equivalent of these commands:

```sh
MAKEFUN_OUTPUT_DIR=/home/hatch/workspace/makefun/api-bill-20261205/_verify-tr4z81/output-1 node /home/hatch/workspace/makefun/api-bill-20261205/main.ts
MAKEFUN_OUTPUT_DIR=/home/hatch/workspace/makefun/api-bill-20261205/_verify-tr4z81/output-2 node /home/hatch/workspace/makefun/api-bill-20261205/main.ts
```

Both ran under **umask `0077`**, exited 0 with empty stderr, printed identical
stdout, and created only `entry.txt`. Each artifact matched `bill.txt` exactly
and had mode **`0644`**. The output directories retained their preexisting
`0777` modes. A rerun after changing an existing artifact to `0600` restored
its mode to `0644` and preserved its bytes.

The content and metadata audit passed:

- **17 words**, **104 bytes**, one LF at the very end, no other LF or controls.
- ASCII single-line message; no profanity or brand names on editorial review.
  The line was composed in this session without consulting published entries.
- SHA-256 of both the message file and successful output bytes:
  `961c5dd512607f879ad42c6c7f11cba98c79bd2323f0af18883eda26afafad5e`.
- README title, quoted message, runtime/output documentation, and all three
  live badges matched the required patterns with the exact slug, owner and repo.
- Ownership JSON has exactly the requested wallet field. LICENSE carries the
  MIT identifier, full MIT text, and requested 2026 copyright holder.

The runtime assertion harness passed **7 success cases**: two plain stdout
runs, two runs into fresh output directories, reuse of a private-mode output
file, execution against read-only script/input files in a read-only directory,
and acceptance of the exact 20-word boundary. This read-only fixture check
used the local runtime; it was not a container or a reproduction of the full
server sandbox.

It also passed **25 rejection cases**, each returning exit 1, empty stdout,
and an `api-bill:` stderr diagnostic: an empty output environment variable,
a nonexistent output directory, a regular file used as the directory, an
artifact path occupied by a directory, empty input, an empty line, a blank
line, a missing final LF, an extra final LF, an embedded LF, CRLF, embedded CR,
tab, vertical tab, form feed, NUL, DEL, a C1 control, Unicode line separator,
Unicode paragraph separator, a zero-width format control, UTF-8 BOM, malformed
UTF-8, 21 words, and missing `bill.txt`. Invalid-content cases created no
artifact, and a nonexistent output directory was not created automatically.

All temporary fixtures and output directories were removed after assertions.
The original `bill.txt` was never changed during the tests. Runtime results
are from **Node `v24.22.1`**; Node 22 and the pinned container remain untested
locally because those runtimes were unavailable. Humor and server transcript
checks were not graded locally. The coordinator must bundle the authentic
recorded session and complete the publishing and submission checks.
