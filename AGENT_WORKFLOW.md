# AGENT WORKFLOW RULES

You must read and follow this file before making any changes in this repository.

---

## 1. Core Principles
- Keep changes minimal and focused
- Do not introduce unnecessary complexity
- Do not add libraries unless explicitly instructed
- If uncertain, stop and ask before proceeding

---

## 2. Branching Rules
1. Never work directly on `main`
2. Always start from a clean `main` branch

Before starting new work:
- Check current branch
- Check for uncommitted changes

If uncommitted changes exist:
- List changed files
- Do NOT switch branches
- Wait for instruction (commit, stash, or discard)

If committed but unpushed changes exist:
- Push the branch

Before creating a new branch:
- Switch to `main`
- Pull latest changes
- Confirm working tree is clean

Then:
- Create a new branch from `main`

Branch naming:
- `setup/...`
- `feature/...`
- `break/...`
- `docs/...`

---

## 3. Documentation Rules
1. Every meaningful task must create a NEW numbered file in `/docs` rather than reusing an older task doc, unless the work is a direct continuation of the same unfinished task
2. Files must follow ordered naming:

- `001-setup-report.md`
- `002-<task-name>.md`
- `003-<task-name>.md`

If an MCP command explicitly provides the required doc filename, that exact filename must be used.

3. Each document MUST include:

- Title
- Date
- Branch name
- Commit hash (final, after commit)
- Playwright version
- Node version (or `unknown/not captured` if unavailable)
- Summary
- Steps taken
- Files created or modified
- Commands used
- Notes / observations

4. Commit Hash Rule:
- First create file with placeholder: `TBD`
- Commit project changes
- Capture commit hash
- Update document with real hash
- Commit document update separately

---

## 4. Commit Rules
- Commit only when a meaningful unit of work is complete
- Use clear, descriptive commit messages
- Avoid excessive small commits unless required (like hash update)

---

## 5. Safety Rules
- Do NOT delete files unless explicitly instructed
- Do NOT restructure project unless instructed
- Do NOT over-engineer solutions
- Keep implementation aligned with current task only

---

## 6. Execution Discipline
- Do NOT move ahead to future steps
- Do NOT assume next requirements
- Complete ONLY the requested task

---

## 7. Learning Mode Priority
This repository is for structured learning and controlled experimentation.

Priorities:
1. Clarity over cleverness
2. Simplicity over abstraction
3. Understanding over automation

---

## 8. Break / Challenge System (Future Awareness)
- Do NOT implement break engine unless explicitly instructed
- Do NOT simulate future system design unless asked

---

## 9. Report First, Then Proceed
For each task:
1. Perform the work
2. Document it in `/docs`
3. Commit changes
4. Update doc with commit hash
5. Confirm completion

---

End of rules.