# Template for docs/design/principles.md

Write it in the project's document language. Drop the sections that have no rules yet, don't fill them
for completeness.

```markdown
# <Product>: design principles

Rules for new screens, in one place. **Read before any UI work.** Updated <date>.

- In a dispute the decision in <where decisions live> wins. A new rule: first the decision, then a line here.
- Token values are not repeated here, they are in <library>.
- Frame ids are from <design file> unless said otherwise.

## 1. Page
| Rule | Example, source |
| --- | --- |

## 2. Hierarchy and texts
## 3. Windows
## 4. Messages, empty states, loading
## 5. Fields and buttons
## 6. Library and flow
(the same two columns in sections 2–6)

## 7. Reference screens
| Page type | Where to look |
| --- | --- |

## 8. Rejected
| What | Why | When |
| --- | --- | --- |

## Decisions
Only if the project has no separate place for them: date, what, why, *open* if not settled.
```

A line is one rule: the rule itself in one or two sentences, then a frame id, a link to the decision, or both.

Two marks, at the end of the line: *check on the first screen* for a guess, *open* for a rule that waits
for the designer's answer. A finished file has neither for long.
