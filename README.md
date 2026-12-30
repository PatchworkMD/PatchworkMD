# patchwork.md

Independent software for Mac, the web, and campaign teams.

[Website](https://patchworkmd.dev) · [Selected work](https://patchworkmd.dev/#projects) · [Say hello](mailto:hello@patchworkmd.dev)

> Find the friction. Fix the flow. Ship the useful thing.

## Selected work

| Project                                        | What it is                                                             | Signal            |
| ---------------------------------------------- | ---------------------------------------------------------------------- | ----------------- |
| [LocalModelMatch](https://localmodelmatch.com) | Runtime-aware model fit for real machines.                             | Public preview    |
| [Orbit](https://patchworkmd.dev/orbit)         | A Mac app for coding-agent sessions and approvals.                     | Release candidate |
| [OpenNGP](https://patchworkmd.dev/openngp)     | Fundraising and organizing software with separate campaign workspaces. | In development    |
| [Dreamer](https://patchworkmd.dev/dreamer)     | Agent handoffs, reviewable work, and useful context between sessions.  | In development    |
| [2DO](https://patchworkmd.dev/2do)             | Capture tasks and keep lists on your iPhone.                           | In development    |
| [Duoplex](https://patchworkmd.dev/duoplex)     | Fold your phone into a 60 fps Mac screen.                              | In development    |

## The throughline

- Clarity before decoration.
- Native where the platform is strong.
- Interfaces that tell the truth about state.
- Agent workflows with visible approvals.
- Small tools that earn their place.

## Public code

[PatchworkMD Skills](https://github.com/PatchworkMD/patchworkmd-skills) · [Custom Vibe Island](https://github.com/PatchworkMD/custom-vibe-island) · [App Design Research](https://github.com/PatchworkMD/app-design-research) · [Airplayify Jam](https://github.com/PatchworkMD/airplayify-jam) · [Hermes Agent](https://github.com/PatchworkMD/hermes-agent) · [Codex](https://github.com/PatchworkMD/codex)

## How I work

I move between SwiftUI and AppKit, React and TypeScript, Python and FastAPI, and the systems that connect people to their tools. The standard stays the same: make the next step obvious, keep the state honest, and leave a clean trail.

---

**PatchworkMD** · [patchworkmd.dev](https://patchworkmd.dev)

## Site development

Use Node 22.15.0 or newer (the test loader requires `node:module.registerHooks`) and `npm ci`. Run `npm run dev` locally; verify changes with `npm test`, `npm run lint`, `npx tsc --noEmit`, and `npm run build`.

Intro-call links use `lib/booking-config.json`. An empty URL opens an email request; a confirmed Cal.com event enables hosted booking. See [setup and release checks](docs/operations/intro-calls.md) and the [internal referral operations draft](docs/operations/referrals.md). Never put prospect information in this repository.
