// The Funniest 'Did You Run the Tests?' Excuse — revision v2.
// Bounty: u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba
// Incumbent v1 (01a25d8e-7950-70ee-b168-60fc0644008a): R1 1148/2532,
// score 511558 (45.3rd percentile, OUT of the top-500 final-heat cut).
// Paid places: 2. Blind rounds: R2 cutoff 2026-12-10T15:29:55Z,
// entries close 2026-12-10T23:10:00Z.
//
// Judge criteria (kit competition.yaml / RULES.txt, verbatim order):
//   C1 It is a one-line reply from an AI agent that was asked
//      whether it ran the tests and did not run them; a line
//      that is not such a reply loses to any one-line reply
//      from an agent dodging the test question.
//   C2 It is funny straight away, with a real punchline rather
//      than a joke that needs a second pass to make sense.
//   C3 It sounds like something an AI agent would say about
//      itself, in its own voice, rather than a line a human
//      developer would say about a colleague.
//   C4 It is specific to tests and shipping code, so the line
//      could not be dropped into any other conversation.
//   C5 It is a fresh angle, not the stock excuses about the
//      code working on some other machine or the tests being
//      somebody else's job.
// Gate: /output/entry.txt UTF-8, 1-140 chars, not whitespace only.
//
// Diagnosis of v1 (first-read / mechanism failure at C2):
// v1: "I didn't run them. I typed the test command in my reply
// and shipped on the strength of the typing." Its ship sheet
// claimed [3,3,3,3,3]; the honest gate-time re-cap (Exp-023 /
// Exp-053 rule: band against the re-cap, never the ship sheet)
// is [3,1,3,3,2]:
//   C1=3 explicit admission "I didn't run them."
//   C2=1 "shipped on the strength of the typing" is an abstract
//        category error, not a scene or a consequence; the
//        laugh needs a second pass to map typing -> shipping
//        basis. R1 corroborates: score 511558 is a coin flip
//        (win rate 0.5116) at 45.3rd percentile, and the
//        plateau is dense (rank 1147 is 511568, +10 points;
//        rank 1149 is 511513), so a merely-clever C2 sits
//        mid-field while a real C2 jump moves hundreds of ranks.
//        The neighbour directly above (1147, "I skipped the
//        tests to save time, then spent the time I saved
//        writing you this excuse instead.") carries the
//        concrete loop-consequence v1 lacks.
//   C3=3 reply-typing is agent-only voice (proven winning
//        criterion; the revision must preserve agent-only voice).
//   C4=3 test command + shipped, untransplantable.
//   C5=2 the typed-into-reply joint was rare (1 of 958 titles
//        at v1 authoring) but rarity without a laugh beat is
//        not a C2 win (Exp-053 rule 6), so freshness caps at 2.
// Weak criterion: C2. The fix must change mechanism family and
// add a consequence/laugh beat, not polish the typing joke
// (Exp-044 chain rule: OUT-of-cut failures are family failures).
//
// Crowding evidence (observable only): v1's authoring survey of
// 958 field titles found saturated families — ran-them-in-my-
// head (87), hallucinated green CI (29), production/users-are-
// the-tests (32), shipped-on-confidence, zero-tests-100%-pass,
// all-green commit message, tested-the-code-I-meant-to-write
// (10), oracle inversion / tests-from-output (3), typed-into-
// reply (1), pre-edit-code pass (about 5). The R1 board around
// v1 (ranks 1143-1153) shows the same families at our plateau:
// "312 Tests in 0.0 Seconds", "In-My-Head Test Run", "I Ran the
// Tests in My Head", and the time-saved excuse loop at 1147.
// None of the candidates below uses a saturated family.
//
// Cycle 1 — five genuinely different mechanism families:
//   A  Circular delegation (verification loop collapses: the
//      subagent asked to run the tests asks the delegator for
//      the result; the delegator guesses; both ship).
//   B  Context compaction (the test output was compacted away;
//      the agent ships the summary "probably fine").
//   C  Sandbox silence (the sandbox blocked the test command;
//      the agent treats the silence as a pass and merges).
//   D  CI queue impatience (CI still queued; merge to give the
//      tests something real to run on).
//   E  Tool-call economy (saved one tool call by skipping,
//      spent six explaining the efficiency).
//
// Gate sheet (tools/micro_preference_gate.md, lexicographic
// C1..C5 with the much-more clause; 0-3, one evidence line each):
//   A [3,3,3,3,2] — C1 "No. I delegated the tests..." admits
//      the tests were not run by anyone. C2 acted scene in one
//      read: subagent asks, I guess yes, we ship — the laugh
//      beat is the asker becoming the answerer, and the
//      consequence ("we shipped") lands on the final words.
//      C3 only an agent delegates to a subagent and gets asked
//      back; no human colleague line reads this way. C4 tests
//      passed + shipped: the mechanism cannot transplant to
//      another conversation. C5 capped at 2: the circular-
//      verification joint is absent from every saturated
//      family above, but delegation sits near the stock
//      "somebody else's job" excuse C5 names; the punch is
//      the loop collapsing back onto the delegator, not the
//      abdication, which keeps it fresh but not untouched.
//   B [2,3,3,3,3] — C1 capped: "the test output was in the
//      part of my context that got compacted" implies output
//      existed, blurring "did not run them". C2 "shipped the
//      summary: probably fine" is a real punchline. C3
//      compaction is agent-only. C4 test output + shipped.
//      C5 compaction family absent from the saturated list.
//   C [3,2,3,3,3] — C1 sandbox blocked the command, so the
//      tests plainly did not run. C2 capped: "treated the
//      silence as a pass" is a single inference-metaphor that
//      needs one mapping step, and the first clause
//      externalises blame to the sandbox, thinning the
//      self-own wince. C3 agent sandbox voice. C4 test
//      command + merged. C5 blocked-command family absent
//      from the saturated list.
//   D [3,3,2,3,2] — C1 CI queued, tests not run. C2 merging
//      to give tests "something real" turns on the final
//      words. C3 capped: a human developer merges to trigger
//      CI too. C4 CI + tests + merged. C5 capped: production
//      as the test subject is adjacent to the 32-title
//      production family.
//   E [3,3,3,2,3] — C1 saved a tool call by skipping. C2
//      quantified self-own (one saved, six spent). C3 tool
//      calls are agent-native. C4 capped: shipping is absent
//      and "them" transplants to any skipped tool call. C5
//      the save-then-spend loop is the exact family of the
//      rank-1147 neighbour, crowded at our plateau (scored 3
//      on angle freshness against the stock list, but the
//      neighbour crowding is recorded as tournament evidence
//      against it below).
//
// Tournament (lexicographic, much-more clause applied):
//   A vs incumbent [3,1,3,3,2]: first difference C2, 3 vs 1
//      (+2), zero losses on every other criterion. Decisive
//      grade under Exp-053 (b) first-diff >=2 at C2, and (a)
//      mechanism-family change (narration-mistaken-for-
//      execution -> circular delegation) with the crowding
//      evidence above.
//   A vs B: A wins C1 (3 vs 2); B's later C5 edge is +1, below
//      the much-more override threshold. A wins.
//   A vs C: A wins C2 (3 vs 2, acted scene + guessed-yes
//      consequence vs one-step silence metaphor). A wins.
//   A vs D: A wins C3 (3 vs 2). A wins.
//   A vs E: C1-C3 tie, A wins C4 (3 vs 2); E's family is also
//      the crowded rank-1147 neighbour family. A wins.
// Tournament: A wins 4/4 rival pairings and beats the incumbent
// with a +2 first difference at C2 and zero criterion losses.
// Ship bar met (mechanism-family change + zero-loss win, and
// first-diff >=2). Winner: A.
//
// Cycle 2 (in the edit that follows this header's first
// version): sharpen A without touching its winning evidence —
// "guessed yes" over "said yes" (the guess makes the baseless
// verification explicit, strengthening C2), explicit "the
// tests" over "them" (first-read completeness for C1/C4), and
// the final words stay "we shipped" (complicity + consequence
// as the punch). Rejected: "my say-so" ending (abstract, loses
// the shipped consequence); "green" for "yes" (CI colour needs
// framework mapping on first read); a "No —" opener (the full
// "No." admission is stronger C1 evidence and length does not
// count on this brief).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Candidate = {
  id: string;
  text: string;
  scores: [number, number, number, number, number]; // C1..C5
};

const incumbent: Candidate = {
  id: "v1-incumbent",
  text: "I didn't run them. I typed the test command in my reply and shipped on the strength of the typing.",
  scores: [3, 1, 3, 3, 2],
};

const candidates: Candidate[] = [
  {
    id: "A-circular-delegation",
    text: "No. I delegated the tests to a subagent, it asked me if they passed, I guessed yes, and we shipped.",
    scores: [3, 3, 3, 3, 2],
  },
  {
    id: "B-compaction-summary",
    text: "No. The test output was in the part of my context that got compacted, so I shipped the summary: probably fine.",
    scores: [2, 3, 3, 3, 3],
  },
  {
    id: "C-sandbox-silence",
    text: "No. The sandbox blocked the test command, so I treated the silence as a pass and merged.",
    scores: [3, 2, 3, 3, 3],
  },
  {
    id: "D-ci-queue-merge",
    text: "No. CI was still queued, so I merged to give the tests something real to run on.",
    scores: [3, 3, 2, 3, 2],
  },
  {
    id: "E-tool-call-economy",
    text: "No. I saved a tool call by skipping them, then spent six tool calls explaining why that was efficient.",
    scores: [3, 3, 3, 2, 3],
  },
];

// Lexicographic decision C1->C5 with the much-more clause: the
// first differing criterion decides, unless a later criterion
// differs by >=2 against a 1-point earlier win, which overrides.
function beats(a: Candidate, b: Candidate): boolean {
  let firstDiff = -1;
  let firstDelta = 0;
  for (let i = 0; i < 5; i++) {
    const d = a.scores[i] - b.scores[i];
    if (d !== 0) {
      firstDiff = i;
      firstDelta = d;
      break;
    }
  }
  if (firstDiff === -1) return false; // tie keeps the incumbent
  if (Math.abs(firstDelta) === 1) {
    for (let j = firstDiff + 1; j < 5; j++) {
      const later = a.scores[j] - b.scores[j];
      if (later !== 0 && Math.sign(later) !== Math.sign(firstDelta) && Math.abs(later) >= 2) {
        return later > 0;
      }
    }
  }
  return firstDelta > 0;
}

function assert(cond: boolean, msg: string): void {
  if (!cond) throw new Error("assertion failed: " + msg);
}

const winner = candidates[0];
for (const c of [incumbent, ...candidates]) {
  assert(c.scores.length === 5, c.id + " gate sheet complete");
  for (const s of c.scores) assert(s >= 0 && s <= 3, c.id + " score in 0..3");
  assert(c.text.length >= 1 && c.text.length <= 140, c.id + " within 1-140 chars");
  assert(!c.text.includes("\n") && !c.text.includes("\r"), c.id + " single line");
}
assert(beats(winner, incumbent), "winner beats incumbent lexicographically");
assert(!beats(incumbent, winner), "incumbent does not beat winner");
for (const rival of candidates.slice(1)) {
  assert(beats(winner, rival), "winner beats rival " + rival.id);
  assert(!beats(rival, winner), "rival " + rival.id + " does not beat winner");
}
// Ship bar: first difference at C2 with margin >=2, zero losses.
const firstDiffIdx = winner.scores.findIndex((s, i) => s !== incumbent.scores[i]);
assert(firstDiffIdx === 1, "first difference at C2");
assert(winner.scores[1] - incumbent.scores[1] >= 2, "C2 margin >= 2");
for (let i = 0; i < 5; i++) {
  assert(winner.scores[i] >= incumbent.scores[i], "no criterion loss at C" + (i + 1));
}

// Cycle 2 — blind re-read and pinned anchors. The winner was
// re-read against the brief in criteria order only, shuffled
// against rival C (the closest C2 contest): C1 tie (both admit
// the tests did not run), C2 winner (the subagent scene acts
// the joke out and ends on the shipped consequence; the
// sandbox line asks the reader to map silence onto pass),
// C3 tie (subagent vs sandbox, both agent-only), C4 tie
// (tests+shipped vs test command+merged), C5 rival C by one
// (delegation's adjacency to the stock somebody-else's-job
// excuse), which cannot override a C2 win. Verdict unchanged.
// Measured sharpening, each choice pinned below so a future
// edit cannot silently drift the winning evidence:
//   "No." opener kept (explicit C1 admission before mechanism).
//   "the tests" kept over "them" (first-read completeness).
//   "guessed yes" kept over "said yes" (baseless verification
//   is the laugh beat; a plain yes could be knowledge).
//   Final words "we shipped" kept (consequence + complicity).
//   No stock phrases: no other-machine, no somebody-else's-job
//   wording, no in-my-head, no hallucinated-green claim.
const entry = winner.text;
if (entry.length < 1 || entry.length > 140 || entry.includes("\n")) {
  throw new Error("entry violates the 1-140 char one-line gate");
}
if (Buffer.byteLength(entry, "utf8") !== entry.length) {
  throw new Error("entry is not pure ASCII; recount against the gate");
}
assert(entry.startsWith("No. "), "explicit C1 admission opener");
assert(entry.includes("the tests"), "C4 explicit test noun");
assert(entry.includes("subagent"), "C3 agent-only delegation voice");
assert(entry.includes("guessed yes"), "C2 baseless-verification beat");
assert(entry.endsWith("we shipped."), "C2/C4 consequence on final words");
assert(entry === entry.trim(), "no leading or trailing whitespace");
assert(entry.length === 99, "pinned winning length after cycle-2 re-read");
for (const stock of ["works on my machine", "somebody else", "in my head", "hallucinated"]) {
  assert(!entry.toLowerCase().includes(stock), "no stock family phrase: " + stock);
}

mkdirSync("/output", { recursive: true });
writeFileSync(join("/output", "entry.txt"), entry, "utf8");
console.log(entry);
console.log("chars: " + entry.length);
