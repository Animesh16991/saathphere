# Saathphere

Multi-tenant Indian wedding SaaS — NRI-first productization of the one-off wedding planner at [`Animesh16991/mitali-animesh-wedding`](https://github.com/Animesh16991/mitali-animesh-wedding).

**Status:** Design + 21-task plan approved (2026-12-22). Build starts Dec 22; public launch target mid-March 2027.

## Resume work (daily)

Start every Claude Code session with:

```
resume saathphere
```

The agent will:
1. Read [`WORKLOG.md`](WORKLOG.md) — chronological narrative, last entry = where we left off.
2. Read [`docs/superpowers/plans/2026-12-22-saathphere-v1-implementation.md`](docs/superpowers/plans/2026-12-22-saathphere-v1-implementation.md) — 21 tasks with `- [ ]` → `- [x]` checkboxes.
3. Run `git log --oneline -n 10` to confirm commit state.
4. Tell you current task + next action.

## Close a session

```
task N complete        # verify + commit + push + check boxes + worklog entry
wrap up today          # same, when stopping mid-task
pause here             # WIP commit, stays local
saathphere status      # how many tasks done vs open, with SHAs
```

One task = one commit = one push. Mid-task pauses get `wip:` prefixed commits that stay local.

## Where things live

| | Path |
|---|---|
| Design doc | [`docs/superpowers/specs/2026-12-22-saathphere-v1-design.md`](docs/superpowers/specs/2026-12-22-saathphere-v1-design.md) |
| Implementation plan | [`docs/superpowers/plans/2026-12-22-saathphere-v1-implementation.md`](docs/superpowers/plans/2026-12-22-saathphere-v1-implementation.md) |
| Daily worklog | [`WORKLOG.md`](WORKLOG.md) |
| App source (filled by Task 1 onwards) | `src/` |
| Supabase migrations | `supabase/migrations/` |
| Netlify Functions | `netlify/functions/` |

