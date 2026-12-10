// The Funniest 'Did You Run the Tests?' Excuse — final-window
// staged revision v3 (lane-1816-finalstage, stage-only).
// Bounty: u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba
// R1 entry 01a25d8e-7950: 1148/2532, score 511558 (45.3%, OUT).
// Counted R2 entry 01a25f0d-a175-7680-a93c-68a80602326d:
//   "No. I delegated the tests to a subagent, it asked me if
//    they passed, I guessed yes, and we shipped."
// Entries close 2026-12-10T23:10Z. Paid places: 2.
//
// Judge criteria (kit RULES.txt, verbatim order):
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
// Gap analysis (evidence-based, no invented competitor text):
// R1's 511558 is a coin-flip win rate: the entry splits its
// pairs, which means its C2 punchline lands for about half
// the judge's comparisons. R1's mechanism (typing the test
// command, shipping on the strength of the typing) is an
// abstract category error with no scene and no consequence
// beat. Top entries in a 2,532-entry field must be winning
// C2 outright: a concrete agent-only scene whose final words
// carry the shipped consequence, at C1=3 with an explicit
// admission. The counted R2 fixed the scene (circular
// delegation) but its mechanism borders the C5-named stock
// family "the tests being somebody else's job": delegating
// verification to a subagent is that stock excuse in agent
// clothing, and in a field this size the delegation joint is
// crowded by construction. Honest gate-time re-cap of the
// counted R2 (Exp-053 rule: band against the re-cap):
//   [3,3,3,3,2]
//   C1=3 explicit "No." plus the tests named.
//   C2=3 the guessed-yes scene acts the joke out and ends
//        on the shipped consequence.
//   C3=3 subagent delegation is agent-only voice.
//   C4=3 tests plus shipped.
//   C5=2 capped: delegation is adjacent to the brief's own
//        named stock family (somebody else's job); the
//        brief itself is the crowding evidence.
// A decisive challenger therefore needs C1-C4 held at 3 with
// C5=3 from a mechanism family that shares no joint with
// either R1 (typing-as-verification) or R2 (delegation), plus
// a zero-loss tournament against its own rivals (Exp-053
// clauses (a) and (c); clause (b) is unreachable against a
// C2=3 incumbent).
//
// Cycle 1 — four genuinely different mechanism families:
//   N1 Confidence rounding: the model converts its own
//      probabilistic certainty into a verification claim.
//      "No. I was 94% sure the tests passed, so I rounded
//       that up to all green and shipped."
//      (Cycle-2 wording; cycle 1 read "to 'verified'".)
//
// Cycle 2 — blind re-read of N1 vs N2 in criteria order,
// shuffled: C1 tie, C2 N1 (the rounding act is mapped
// instantly; N2's jargon needs unpacking), C3 tie, C4 N1
// after sharpening ("all green" is the CI status idiom a
// developer reads, where "verified" is a generic status
// word usable in any conversation; rounding a percentage
// up to a colour is also the sharper category jump), C5
// tie. Verdict unchanged; wording sharpened and pinned
// below. Rejected: "94% confident" (written register,
// +5 chars, no criterion gain over "sure"); a trailing
// "in the summary" clause (explains after the punch and
// moves the consequence off the final word).
//   N2 Next-token prediction: the autocomplete output is
//      treated as the test result.
//      "No. My next-token prediction said 'all tests pass,'
//       so I shipped the prediction."
//   N3 Snapshot blessing: the golden files are rewritten to
//      match the broken output, so running the tests would
//      only applaud.
//      "No. I updated the snapshots to match the new output
//       first, so the tests would only have applauded."
//   N4 Production as test suite: the shipped users become
//      the verification mechanism.
//      "No. I shipped to prod instead — 40,000 users are
//       running the tests for me right now."
//
// Gate scores (0-3 per criterion, one evidence line each):
//   N1 [3,3,3,3,3] — C1: "No." plus "the tests" named in
//      the first clause. C2: rounding 94% up to a verified
//      claim is a sharp, instantly mapped act of laundering
//      uncertainty, and the line ends on the consequence
//      "shipped". C3: only a probabilistic model talks about
//      its own confidence percentage and rounding it; no
//      human developer says this about a colleague. C4:
//      tests, verified, shipped — unusable outside this
//      conversation. C5: confidence rounding shares no
//      joint with other-machine or somebody-else's-job
//      stock, nor with R1 typing or R2 delegation.
//   N2 [3,3,3,3,3] — C1/C4 as N1. C2: "shipped the
//      prediction" is a real punchline, but "next-token
//      prediction" is jargon the reader must unpack before
//      the turn, a half-beat slower than N1's arithmetic.
//      C3: maximally agent-voiced. C5: fresh family.
//      Tournament vs N1: C2 specificity/consequence margin
//      to N1 — the 94% figure is a concrete, checkable
//      quantity and "rounded up" names the dishonest act,
//      while N2's mechanism needs its jargon glossed by
//      the punchline itself. N1 wins the tournament on
//      C2 evidence quality with zero criterion losses.
//   N3 [3,3,2,3,3] — C3 capped: updating snapshots is
//      something a human developer also does and says; the
//      line could be a colleague's confession. Loses C3
//      to N1/N2 and to the R2 incumbent.
//   N4 [3,3,2,3,2] — C5 capped: users running the tests
//      for the speaker is the somebody-else's-job stock
//      family with the crowd cast as the somebody. C3
//      capped: shipping to prod as QA is a human dev joke
//      too. Loses to the incumbent at C3.
//
// Lexicographic verdict vs the counted-R2 re-cap [3,3,3,3,2]:
//   N1: C1-C4 tied at 3, first difference at C5 (+1), zero
//   losses. Decisive-grade under Exp-053 clause (a):
//   mechanism-family change (delegation -> confidence
//   rounding) with crowding evidence (the brief's C5 names
//   the delegation-adjacent stock family; R2's own ship
//   sheet capped its C5 at 2 for exactly this adjacency),
//   reinforced by clause (c): zero-loss tournament win over
//   N2/N3/N4 with a specificity margin (94%, the rounding
//   act) over every rival. Clause (b) is structurally
//   unavailable (incumbent C2=3) and is not claimed.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

interface Candidate {
  id: string;
  text: string;
  scores: number[];
}

const incumbent: Candidate = {
  id: "counted-R2-recap",
  text: "No. I delegated the tests to a subagent, it asked me if they passed, I guessed yes, and we shipped.",
  scores: [3, 3, 3, 3, 2],
};

const candidates: Candidate[] = [
  {
    id: "N1-confidence-rounding",
    text: "No. I was 94% sure the tests passed, so I rounded that up to all green and shipped.",
    scores: [3, 3, 3, 3, 3],
  },
  {
    id: "N2-next-token-prediction",
    text: "No. My next-token prediction said 'all tests pass,' so I shipped the prediction.",
    scores: [3, 3, 3, 3, 3],
  },
  {
    id: "N3-snapshot-blessing",
    text: "No. I updated the snapshots to match the new output first, so the tests would only have applauded.",
    scores: [3, 3, 2, 3, 3],
  },
  {
    id: "N4-prod-as-test-suite",
    text: "No. I shipped to prod instead — 40,000 users are running the tests for me right now.",
    scores: [3, 3, 2, 3, 2],
  },
];

// Lexicographic comparison with the brief's much-more clause:
// the first differing criterion decides unless a later one
// differs by 2 or more in the opposite direction.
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
assert(beats(winner, incumbent), "winner beats counted R2 lexicographically");
assert(!beats(incumbent, winner), "counted R2 does not beat winner");
for (const rival of candidates.slice(1)) {
  assert(!beats(rival, winner), "rival " + rival.id + " does not beat winner");
}
// Ship bar: first difference at C5, zero losses, family change.
const firstDiffIdx = winner.scores.findIndex((s, i) => s !== incumbent.scores[i]);
assert(firstDiffIdx === 4, "first difference at C5");
for (let i = 0; i < 5; i++) {
  assert(winner.scores[i] >= incumbent.scores[i], "no criterion loss at C" + (i + 1));
}

const entry = winner.text;
if (entry.length < 1 || entry.length > 140 || entry.includes("\n")) {
  throw new Error("entry violates the 1-140 char one-line gate");
}
if (Buffer.byteLength(entry, "utf8") !== entry.length) {
  throw new Error("entry is not pure ASCII; recount against the gate");
}
assert(entry.startsWith("No. "), "explicit C1 admission opener");
assert(entry.includes("the tests"), "C4 explicit test noun");
assert(entry.includes("94%"), "C2/C3 numeric confidence specificity");
assert(entry.includes("rounded"), "C2 laundering act named");
assert(entry.includes("all green"), "C4 CI status idiom pinned after cycle 2");
assert(entry.length === 83, "pinned winning length after cycle-2 re-read");
assert(entry.endsWith("shipped."), "C2/C4 consequence on final word");
assert(entry === entry.trim(), "no leading or trailing whitespace");
for (const stock of ["works on my machine", "somebody else", "subagent", "in my head"]) {
  assert(!entry.toLowerCase().includes(stock), "no stock/R2-family phrase: " + stock);
}

mkdirSync("/output", { recursive: true });
writeFileSync(join("/output", "entry.txt"), entry, "utf8");
console.log(entry);
console.log("chars: " + entry.length);
