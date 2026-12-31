# Chapter 001 Handoff

> **Current retelling · November 18, 2026.** Start with the [v2 page guide and 30 prompts](page-guide-v2.md) or read the [v2 script](script-v2.md). The earlier lock on pages 1–20 and the 32-page plan below belong to v1. Generate page 001-v2 with Ruby, Ethan and Morgan's sheets, then follow the guide in sequence. Existing renders belong to the earlier version.

## Current v2 production · Dec 31, 2026 UTC · artwork review

- Main has P001–P017 after Claude merged [PR #55](https://github.com/WasteOfADrumBum/reflections-manga/pull/55), exact-head Studio CI passed. This batch adds P018–P020 drafts. P018: lemon slices and the children; corrected Avery’s music-note shirt and Ethan holding the wedge. P019: afternoon kitchen, empty cups and hand-bound album; Ruby’s wish. P020: Morgan’s reflection, playful dialogue, return album closed to cabinet.
- Three stacked panels each; actual lettering and panel counts checked visually. Minor draft review: P020 shows closed album at cabinet before Morgan picks it up and then Ruby returns it; the transfer is implied rather than shown. Ethan remains somewhat muscular in P018 compared with his softer model sheet. Preserve P010/P011/P016 photo-continuity concerns for later art-only revision.
- Pre-PR verification: npm ci succeeded with workspace cache; all 20 numbered reader entries and alt text, PNG/WebP decodes, whitespace check and bundle verification passed. Local unchanged main admin test failed at `admin-ui.test.ts:218`; Node 22 batch run reproduces `lists site images with show/hide controls`. Playwright Chromium download returned 403. Holding PR for successful verification, as with #55; Claude owns repository-side checks.
- Next P021 from selected P020; keep the album closed on the low cabinet, first-day outfits; follow exact v2 prompt. Claude reviews and merges clean content PRs; no final artwork approval implied.

### Prior batch checkpoint (PR #55)

- Merged PR #54 had P001–P014; PR #55 added P015–P017 drafts. P015: Morgan and Ruby talk about the picture, Ethan stands. P016: Ethan reviews the stored steps photo; revised top panel shows the phone facing Ethan, then a pinch-zoom on glass. The phone photo is visually similar to P010 but not pixel-identical; compare during later photo-continuity repairs. P017: Morgan stands, Ruby speaks to Ethan, phone remains pocketed.
- Review: exact lettering and panel counts checked visually (3/4/3); Ethan is slightly more muscular than the intended soft build in P015; character likenesses and clothes retained. Earlier P010/P011 phone concerns remain separate art repair.
- Pre-PR verification: dependency install succeeded with workspace cache; 17 sequential reader assets/alt texts, PNG/WebP decodes, diff whitespace, and Studio bundle check passed. The unchanged main checkout and this content batch both failed the same existing admin UI accessibility test (`lists site images with show/hide controls`, label-content-name-mismatch at `admin-ui.test.ts:218`); Playwright Chromium download returned HTTP 403. Initially held locally; Claude verified full Studio CI in PR #55 and merged. No tests, workflow or application-code changes made by Toto.
- At that checkpoint, next was P018 from selected P017. Claude owns clean PR reviews, merges and live-site verification. All pending artwork remains draft.

### Prior batch checkpoint (PR #54)

- Merged [PR #54](https://github.com/WasteOfADrumBum/reflections-manga/pull/54): P007 approved for staging; P008–P014 working drafts, not final canon. Source PNGs and 1024×1536 reader WebPs merged to main.
- P008: Morgan, Avery, Rowan, Riley → P007; corrected panel 3 speech order. P009: Ethan, Morgan → P008. P010: all six sheets → P009; final row is the stored steps photograph. P011: Ethan, Ruby, Morgan → P010 and crop of its last panel.
- Exact P010 reference crop (source PNG, pixel bounds left 8, top 957, right 1016, bottom 1528); reuse for subsequent views. P011 phone insert visually matches the group shot, but is not verified pixel-identical. P010 top panel hand touches rear of horizontal phone; review before final art approval. No new canon or edits to scripts.
- P002 and P006 reader alt descriptions reconciled against actual published images. No alterations to those images.
- P012–P014 added: lawn cat photo, Ruby/Ethan conversation and Morgan joining on the steps. P012 phone orientation corrected; preview remains an approximation; use bottom-panel group composition for pp28–29 (Morgan behind, Rowan left, Riley middle, Avery right), no new canon. P013 removed unintended Ethan ring; Ruby's band preserved. P014 phone pocketed.
- At that checkpoint, next was P015, using existing v2 guide and the selected P014. Continue in sequence on a review branch, with drafts clearly marked, no merge or publishing without owner approval. Continue other arcs after this chapter using [all-arc queue](../../../production/arc-production-queue.md), with drafts distinct from canon.

## Previous version · v1

Updated: 2026-11-17.
Story 001: Three Hearts, Different Needs.
Working length: 32 pages. Stage: revised DRAFT prompts/script, not a completed release.

## Current Revision

The user reports production through 020 and locked pages 001–020. Their prompt
files, script scene bodies and existing art were preserved. Only 021–030 story
execution was revised in place; v1 filenames are retained. No art generated.

- [Current pack](page-prompts-021-030.md): 10 self-contained prompts, **46 panels /
  67 lettering items**, with ordered identity and scene references.
- [Script](script.md): 001–030, 131 panels (18 + 26 + 41 + 46). Revised 021–030
  lettering IDs carry an R marker; old text IDs are not silently repurposed.
- [Page guide](page-guide.md): revised summaries and reference orders for 021–030.
- [Continuity](continuity.md): current dialogue intent, props, clothes, time cuts,
  user-established character details and approval limits.
- Prior prompt packs/exports and existing images preserved. Image inventory
  and artwork QA were not expanded by this writing session.

## Latest Tone Correction

After trying page 021, the user rejected direct family-structure explanation.
Keep its existing spoken conversation, including “my husband”; both introductory
internal captions are removed. Also softened the corresponding lines on 025–026.
Use natural dialogue, familiarity and behavior rather than relationship summaries.
This preference refines presentation and changes no family canon or closing theme.

## Emotional Arc

021–022: Ruby wants creative time and her husband's company. He hears a task.
023: Morgan puts truck plans aside and admits asking for company is harder.
024: Morgan and Ruby privately discuss their own indirect communication, then
share an ordinary craft moment. Their best-friend/coparent bond stays platonic.
025: That night's quiet makes Ethan feel guilty without an actual demand.
026–027: Morgan's question exposes his inability to name a need. She remains
loving but names her own frustration with guessing. He recognizes excluded needs.
028–029: He asks for five minutes; she accepts and stays affectionate.
030: After breakfast help, Ruby asks for a preference. He reflexively defers.
Safety has increased; self-worth and identity remain unresolved.

## Reference/Time Contract

- 021–022: Ethan → Ruby.
- 023: Ethan → Morgan.
- 024: Morgan → Ruby ONLY; no Ethan narration or eavesdropping.
- 025: Ethan only; explicit later-that-night cut, three EMPTY mugs.
- 026–027: Ethan → Morgan; she adds one whiskey glass and takes it away on 027.
- 028–029: Ethan → Morgan; explicit NEXT morning, fresh coffee, new-day clothes.
- 030: Ethan → Ruby; after breakfast help, bowl dried/put down, journal CLOSED.

Character sheets first, scene pages second. Use the exact reference order and
clothing in each prompt. First day/night retain sage henley/olive overshirt/
dusty-rose cardigan. Day two: charcoal long-sleeve henley, burgundy tee without
overshirt, pale-lavender cardigan over ivory cable knit. Ruby wears a band;
Morgan none; do not invent Ethan's ring practice or a reason for Morgan's.

## Next Step and Approved Closing Direction

Review/generate revised 021–030 one page at a time. Do not regenerate or rewrite
001–020 to repair the new batch. Check lettering, body/face identity, clothes,
props, light and reading order before selecting a page as the next reference.

The final 031–032 remain outlined and outside this revision. Their selected theme
is **Self-worth & identity** and exact closing line **“I know how to be needed…”**.
Reserve that line for the actual close. Do not append a new completion or use the
old concept-map alternative final monologue as current ending instructions.
Retain an affectionate three-adult close, Ethan's distinct marriages, Morgan/Ruby's
platonic friendship, and the question of who he is beyond being useful.
Exact closing staging and any teaser still require drafting/review.

New wording, staging and emotional developments remain DRAFT. User-established
hobbies/vehicles and selected closing direction are distinct from approval of
finished scenes. No completed QA, chapter approval, canon event entry, release,
commit or push is triggered.
