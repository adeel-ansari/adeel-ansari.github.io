# The structure of a strategy

A short version of the Strategy Ontology by Adeel Ansari (CC BY 4.0), which models the strategic choice cascade
from *Playing to Win* by A.G. Lafley and Roger L. Martin. The full version is at
https://adeel-ansari.github.io/ontologies/strategy.ttl

## The five choices

| Choice | What it answers | Links to |
|---|---|---|
| Winning aspiration | What does winning mean, and for whom? | is tracked by measures |
| Where to play | Which places, customers, products and channels? | serves the aspiration |
| How to win | Why would they choose us here? | applies to a where-to-play choice |
| Must-have capabilities | What must we be very good at? | enable a how-to-win choice |
| Management systems | What builds and sustains those capabilities? | support a capability, track measures |

**Ruled out** (where *not* to play) is part of where to play. Record each exclusion as its own item, so work can be
compared with it. Look for "not", "won't", "until" and "only".

## Levels

- **Company strategy:** the five choices for the whole organization.
- **Department strategy:** its own five choices, nested under the company's. It should *supply* capabilities the
  company needs or run its management systems. Its customers may be internal.
- **Work:** epics, projects or initiatives. Each is owned by a department, may follow that department's strategy,
  and may build a company capability.

## Following a line

Healthy work can be traced all the way up:

work → builds a capability → which enables a way to win → which applies to a chosen market → which serves the aspiration

A break anywhere in that line is what the check is looking for.
