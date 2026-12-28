#!/bin/sh
# Runs on every message and only prints a reminder: it records nothing and reads no message.
# Silent in projects without docs/design/principles.md.
[ -f "${CLAUDE_PROJECT_DIR:-.}/docs/design/principles.md" ] || exit 0
cat <<'TEXT'
Design rules check. Does this message decide, correct or reject something about how the product's UI looks, reads or behaves, in a way that will matter on other screens or flows too?
- Yes: do what was asked first. Then look in docs/design/principles.md. If the rule isn't there, end the reply with it as one line, in the user's language, and ask whether to record it. Write only after a yes, with the design-principles skill, mode "Add a rule". A direct request to record a rule is already a yes.
- Could be either: ask "for this screen only, or a rule from now on?"
- It accepts a finished flow: do what was asked, then follow design-principles, mode "Add a rule", "Several at once": look through the corrections in this conversation and in the flow's brief or progress file, and offer the unrecorded rules as one numbered list.
- No (a fix on one screen, a question, a choice between drafts of one flow, not about UI), or already offered and declined: don't mention this check.
TEXT
