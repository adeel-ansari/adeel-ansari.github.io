---
name: check-strategy
description: Checks whether a strategy holds together and whether the work still follows it. Finds conflicts, gaps, untraceable work and drift, with evidence for each. Use whenever someone shares a strategy, OKRs, department plans, a roadmap or a backlog and asks if they line up, if anything is missing or contradictory, or if a new initiative fits the strategy, even if they never say "alignment" or "drift".
---

# Check a strategy

Turn a strategy and the work behind it into a set of connected choices, then look for places where the
connections break. The value is in the links: a slide deck can list good choices that contradict each other,
and nobody notices because the links were never written down.

This checks whether choices fit together. It can't tell whether they are the right choices, because that depends
on customers, competitors and judgment that aren't in the document. Keep that boundary clear in what you write.

## 1. Map what you were given

Read everything provided. Sort it into the structure in `references/strategy-structure.md` (read it first): the
five choices, what was ruled out, departments with their own choices, and the work.

Keep two kinds of link apart, because the difference decides how much a finding can be trusted:

- **Stated:** the source says it.
- **Inferred:** you worked it out, for example that a "consumer subscription app" is direct-to-consumer.

If something essential is missing, such as any list of current work, ask for it. If you can't ask, carry on, skip
the checks that need it, and say which ones you skipped. Don't fill a gap with a plausible guess.

## 2. Run the checks

Go through all of them. They catch different problems, and the obvious one tends to hide the rest.

1. **Completeness.** Is each of the five choices made? Is anything ruled out? If nothing is, conflicts are hard to
   detect, so say so.
2. **Links between choices.** Does every way of winning apply to a chosen market, and every capability support a
   way of winning?
3. **Conflicts.** Compare each department's choices and each piece of work with what was ruled out. Compare what
   the work *is*, not its wording: the conflict is rarely labelled.
4. **Departments, upward.** Does each department's strategy supply something the company strategy needs?
5. **Departments, downward.** Does the department's own work follow its strategy? Check this separately from 4. A
   department can deliver its own plan very well while that plan is wrong for the company, and good delivery
   makes this easy to miss.
6. **Gaps.** Build the capability table below, one row per must-have capability, and fill in every cell from the source.
   An empty cell is a gap. Do this even when the strategy looks tidy: missing support is easy to overlook in prose,
   because nothing on the page points to it. Then check that each stated measure is tracked by something.

   | Capability | Way to win it enables | Department | Current work | Company management system | Department's own system |
   |---|---|---|---|---|---|

   Fill the two system columns only from what the source says each system covers. A "reliability review" run by the
   team that also looks after privacy doesn't cover privacy. A capability with nothing in the company column is a
   gap worth reporting; a relevant department system makes it a smaller one.
7. **Drift.** Quarters, months or halves within one year count as periods. Put each piece of work in exactly one group,
   then work out each group's share per period:
   - **Builds a capability:** traceable to something the strategy needs
   - **Ruled out:** conflicts with a stated exclusion
   - **Not traceable:** neither of these

   Keep the last two apart. Work nobody can trace is a question, while ruled-out work is a contradiction, and adding
   them together under one label overstates the problem.

Calculate figures with code if you can, and show the numbers behind each percentage so a reader can check them.

## 3. Challenge your own findings

Before reporting a finding, look for an innocent explanation. Keep it if it survives, turn it into a question if
you can't tell, and drop it if it doesn't hold. A strategy check that raises false alarms gets ignored the next time.

- Work that builds no capability isn't always a problem. Upkeep, legal duties and small housekeeping jobs are
  normal. Its size and its growth are what matter. If it is small and steady, mention it in the effort table and move on.
- Don't build a conflict out of a name. "Website refresh" doesn't say who the website is for. A conflict needs
  something in the source about the customer, market or purpose.
- A capability with no current work may already be in place.
- "This could also be measured" isn't a gap. A gap is something the strategy says it needs and doesn't have.
- A sound strategy should get a short report. Finding little is a useful result, so don't pad it.

Then reread "What holds together" against the capability table, so the good news is as accurate as the bad.

## 4. Report

Do any working before you write the reply. The reply itself starts at the `# Strategy check` heading, with nothing
above it, because the reader wants the answer and the tables below already show the numbers. Lead with the answer. Use this structure, and leave out sections
that would be empty:

```markdown
# Strategy check: [name]

[Two or three sentences: does it hold together, and what matters most?]

## What holds together
[Short. The links that work, so people know what to protect.]

## Findings
### [The finding, as a full sentence]
**Type:** Conflict | Gap | Drift | Not traceable
**Evidence:** [the items involved, named as in the source]
**Basis:** Stated, or inferred, with the reasoning
**Could be fine if:** [what would make this not a problem]

## Capability view
[The capability table, with empty cells marked "none found".]

## Department view
[Table: department, fits the company strategy?, work follows its own strategy?, reading. Only if there are departments.]

## Effort over time
[Points and share for the three groups, per period. Only if there is more than one period.]

## Questions to settle
[Decisions for people. Where work and strategy disagree, either one could be what needs to change.]

## What this check can't tell you
[What was missing, what you assumed, and that fitting together isn't the same as being right.]
```

Order findings by consequence. Merge findings that share a cause: a department whose strategy was ruled out, and the
projects that follow from it, are one finding. Give each number once, in the section it belongs to.

Describe work and choices, not people. A misaligned department is often doing exactly what it was asked to do.

## Checking one new idea

If the question is only whether a new initiative fits, skip the full report. Say which choices it supports, what it
conflicts with, what it would take effort away from, and what would have to be true for it to fit.
