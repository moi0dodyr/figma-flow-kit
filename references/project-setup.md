# Project setup

The skills of this set hold only the process. Everything about a project lives in the project, in
`docs/design/project-setup.md`. If that file exists, read it and go on. If not, do this once.

## 1. Look before asking

- The project folder: `CLAUDE.md`, `README`, `docs/`, existing briefs, decision records, a tokens file.
- Open Figma files: `figma_list_open_files`. In the likely file read page names, the section names of
  one or two pages, sizes of the big frames, and where instances come from (`mainComponent.remote`).
  Never scan a whole file.
- A section named *Flow kit* on any page you opened.

## 2. Ask only what you didn't find

One message or one `AskUserQuestion`, with your best guess as the first option. Say what you found and
where, so the designer only corrects. Usually three or four things are left: who accepts, the language,
where the requirements are, screen sizes.

Don't push the project towards tools it doesn't have. Every row has a working fallback:

| Row | If the project has none |
| --- | --- |
| Library file | Components live in the design file. Nothing to publish: at the library stage the designer just accepts the components. |
| Requirements | A brief, a document, a call summary or the designer's answers. Save them as `docs/design/requirements-<flow>.md`, so checklists have something to point at. |
| Decisions | A *Decisions* section at the end of `principles.md`: date, what, why. |
| Open questions and differences | The same section, marked *open*. |
| Tasks | Only the progress file, `docs/design/<flow>-progress.md`. |
| Figma map | The *Reference screens* table in `principles.md`. |

## 3. The Flow kit

Flow boxes and arrows can't be created by a plugin in a Design file, only copied from a section that is
already there. So each design file needs one *Flow kit* section:

1. The designer imports `Flow kit.fig` from this skill set into Figma (the step is in `README.md`), opens it
   and copies the whole section *Flow kit*.
2. Pastes it into the project's design file, on a service page (an archive or a page of its own).
3. You find it there (`page.children`, type `SECTION`, name `Flow kit`) and write its id into the setup.

A section of an old flow works as a kit too if it has the same parts: a title bar *Flow indicator*, an
*Entry point / …* pill, a *Go to / …* card, a *Note / …*, white and dark boxes, a diamond, a cylinder,
arrows with and without a label.

## 4. Write the file

Write it in the project's document language. Keep the rows and their order: the skills look for them.
Show it to the designer in one message and go on unless they correct something.

```markdown
# Project setup for the Figma skills

| | |
| --- | --- |
| **Product** | one line: what it is and for whom |
| **Design file** | name, file key |
| **Library file** | name, file key · or: same as the design file |
| **Library reaches the design file by** | publishing, by whom · or: nothing to publish |
| **Flow kit** | page, section id in the design file |
| **Page naming** | e.g. `🚧 <Flow>` |
| **Screen sizes** | desktop W × H · mobile W × H · which one is drawn first |
| **Placeholder font** | a font the file has |
| **Requirements** | where, how fresh they must be, read only or not |
| **Decisions** | folder or section |
| **Open questions and differences** | file, who answers |
| **Tasks** | where and how, link to the commands · or: progress file only |
| **Figma map** | file that lists where things are |
| **Outside references** | products to look at first |
| **Accepts** | who |
| **Languages** | replies · documents · texts in Figma. Design terms stay as designers say them (wireframe, layout, empty state), whatever the language |
| **Project gotchas** | file with what is special about this library · or: none yet |
```

Update the file when something in it changes. Don't copy its values into the skills.
