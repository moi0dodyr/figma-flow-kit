# figma-flow-kit

Skills for designing product flows in Figma together with Claude, on any project.

| Skill | Does | Result |
| --- | --- | --- |
| `design-principles` | Collects and maintains the product's UI rules | `docs/design/principles.md` |
| `figma-flow-scaffold` | Lays a flow out as placeholder screens with checklists and arrows | a section in Figma |
| `figma-flow-design` | Turns placeholders into real screens in six stages, with four approvals | finished screens |

The skills hold only the process. Everything about a project (files, sizes, sources, who accepts) is in the
project's `docs/design/project-setup.md`, which any of the skills creates on first use.

## Install

```bash
claude plugin marketplace add <path or GitHub address of this repository>
claude plugin install figma-flow-kit@figma-flow-kit
```

Needs the `figma-console` MCP server and its Desktop Bridge plugin running in the Figma file.

## Flow kit

Boxes and arrows can't be created by a plugin in a Design file, so each design file needs a copy of the
*Flow kit* section. Open the [kit file](https://www.figma.com/design/SF1uLdUyVqPEZaUQXiWcS5/?node-id=52-17212),
copy the whole section *Flow kit* and paste it into the project's design file.

## Rules for changing the set

- Nothing from a real project goes in here: no file keys, ids, client texts or a product's own design rules.
- What was learned on a project goes into that project's files. It moves here only if it's true everywhere.
