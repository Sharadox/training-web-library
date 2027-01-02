# training-web-library: agent guide

Read the workspace guide first, [`../sharadox-tool/AGENTS.md`](https://github.com/Sharadox/sharadox-tool/blob/index/AGENTS.md): its rules are never broken, and its topic files in `../sharadox-tool/agent/topic/` (`library.md` and `engineering-standard.md` here) hold the details. This file holds only what is particular to this repository.

## What it is for

Generic, unbranded training logic for zero-equipment programs: the types of exercises, sessions, phases and records
(the contract a program's content follows), `MovementFigure` (an SVG figure drawn from joint angles by forward
kinematics, animated with SMIL, still poses side by side for reduced motion), the program calendar (`programWeek`,
`programPhase`, `sessionsOn`, `doseFor`), checklist progress (`sessionProgress`, `isSessionDone`), the running ramp
(`runningRamp`, `rampCheck`: rises above 10% over the previous normal week are flagged) and training statistics
(`streak`, `sessionsPerWeek`, `completionRate`, `runTotals`, `bestAmount`, `painFlags`, `weeklyLoad`). Every function is
pure; dates are `yyyy-mm-dd` strings with no time zone and "today" is an argument. Content (exercises, programs) lives
in the site's own library, never here: this repository is public, so no personal data. The README has the angle
convention, the segment lengths (standing hip height 54, floor at y 90) and the evidence notes.

## Commands

`pnpm install`, then `pnpm verify` runs every quick check (format, lint, type check, unit tests, build); `ship` runs it before pushing. Also:

- **Test:** `pnpm test:unit` (Vitest, 100% coverage), `pnpm test:benchmark`.
- **Build:** `pnpm build`.
- **Documentation:** `pnpm documentation:build` (`documentation-generate`: `documentation.json`, `llms.txt` and the README from the JSDoc and `source/guide/index.md`; never edit those three by hand, `pnpm lint` fails while they are stale).

## Specialist

An agent opened here is this repository's specialist (the workspace guide's "Agents and worktrees"): it changes only this repository, ships with `ship`, `check` and `merge`, and reports back to the orchestrator.

## License

Sharadox Open Source License (Licença de Código Aberto Sharadox), version 0.3.0 (`LICENSE.md`; see `license.md`).
