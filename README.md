# WJEXSTUDIO

[![Check installation](https://github.com/wjexstudio-th/WJEXSTUDIO/actions/workflows/check.yml/badge.svg)](https://github.com/wjexstudio-th/WJEXSTUDIO/actions/workflows/check.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

WJEXSTUDIO is an [Agent Skill](https://agentskills.io/specification) for developers who want an AI agent to plan a change, verify the user-visible result and leave enough evidence for the next session.

Ask for a feature in plain language. The agent checks the current state, chooses a playbook and works through the relevant checks. A small fix can stay in chat. A longer task can reuse your issue or handoff.

## Install in a project

### Install the bundled skill

From the project root, run the WJEXSTUDIO CLI with Node.js 22 or newer and npm.

```sh
npx github:wjexstudio-th/WJEXSTUDIO#v0.2.0 install
```

This command uses GitHub as the package source. The CLI copies the bundled files to `.agents/skills/wjexstudio/`. It leaves `AGENTS.md` and `skills-lock.json` alone. Once downloaded, the installer needs no network access or runtime dependencies.

Run it again to check that the installed files match. If they differ or the path contains a symbolic link, installation stops. Review any local changes and move the existing skill aside before installing a different version.

### Install with the Skills CLI

Choose this method for lockfile tracking or for a client other than Codex. Run it from the project root with Git, Node.js and npm available.

```sh
npx skills add wjexstudio-th/WJEXSTUDIO -a codex -p
```

The [Skills CLI](https://github.com/vercel-labs/skills) installs the skill in `.agents/skills/wjexstudio/` and records it in `skills-lock.json`. The command targets Codex in the current project. For a different client, run `npx skills add wjexstudio-th/WJEXSTUDIO` and choose your agent. Review the files before committing them.

To use a specific release, install from its tag instead.

```sh
npx skills@1.11.0 add https://github.com/wjexstudio-th/WJEXSTUDIO/tree/v0.2.0/skills/wjexstudio -a codex -p
```

The version after `skills@` selects the installer. The Git tag selects WJEXSTUDIO. The v0.2.0 release adds the CLI and bundles the same skill files as v0.1.0.

## Try it

In a new Codex session, ask for a read-only assessment.

```text
$wjexstudio How does this project handle failed imports? Identify what the tests cover. Leave all files unchanged.
```

For a change, describe the behavior you want.

```text
$wjexstudio Add a CSV export for the filtered results. Preserve the visible sort order and verify how the export handles commas and quotes.
```

A useful handoff tells you which records were exported, how the agent checked the output and whether anyone tried the download in a browser. Passing a serializer test alone leaves the browser path unverified.

### Make it a project default

Codex can [select skills from their descriptions](https://developers.openai.com/codex/skills/). For an explicit project convention, merge this line into your existing `AGENTS.md` after installation.

```md
For engineering work and handoffs, use [WJEXSTUDIO](.agents/skills/wjexstudio/SKILL.md) within this project's permissions and acceptance criteria.
```

Keep architecture decisions, test commands, accounts and publishing permissions in your own project. The skill ships as instructions and references. It requires no service account, background process or hosted database. It cannot enforce a merge rule or grant permission to publish.

## What's inside

| Guide | When to use it |
| --- | --- |
| [Skill entry point](skills/wjexstudio/SKILL.md) | Choose a workflow, plan the work and check the handoff. |
| [Engineering playbooks](skills/wjexstudio/references/engineering.md) | Investigate, design, build a feature, debug, refactor, measure, prototype or resume work. |
| [Ideas, lessons and content](skills/wjexstudio/references/knowledge.md) | Save an idea on request, keep a reusable lesson or turn approved work into a draft and measure its results. |

## Manage a Skills CLI installation

```sh
npx skills list -a codex
npx skills update wjexstudio -p
npx skills remove wjexstudio -a codex
```

These management commands apply to installations tracked by the Skills CLI. Review updates before adopting them. If you follow a release tag, select the next tag explicitly. Remove any project instruction you added when you uninstall.

## Contribute

See [Contributing](CONTRIBUTING.md) for the CLI tests, a local installation check and a way to test behavior. Follow the [Code of Conduct](CODE_OF_CONDUCT.md) and [report security issues privately](SECURITY.md).

The engineering workflow draws inspiration from [PSTACK](https://github.com/cursor/plugins/tree/main/pstack). WJEXSTUDIO is an independent project.

Released under the [MIT License](LICENSE).
