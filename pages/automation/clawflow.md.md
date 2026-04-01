<!-- Source: https://docs.openclaw.ai/automation/clawflow.md -->

> ## Documentation Index
> Fetch the complete documentation index at: https://docs.openclaw.ai/llms.txt
> Use this file to discover all available pages before exploring further.

# ClawFlow

# ClawFlow

`ClawFlow` appears in some older OpenClaw release notes and documentation as if it were a user-facing runtime with its own `openclaw flows` command surface.

That is not the current operator-facing surface in this repository.

Today, the supported CLI surface for inspecting and managing detached work is [`openclaw tasks`](/automation/tasks).

## What to use today

* `openclaw tasks list` shows tracked detached runs
* `openclaw tasks show ` shows one task by task id, run id, or session key
* `openclaw tasks cancel ` cancels a running task
* `openclaw tasks audit` surfaces stale or broken task runs

```bash  theme={"theme":{"light":"min-light","dark":"min-dark"}}
openclaw tasks list
openclaw tasks show 
openclaw tasks cancel 
```

## What this means for older references

If you see `ClawFlow` or `openclaw flows` in:

* old release notes
* issue threads
* stale search results
* outdated local notes

translate those instructions to the current task CLI:

* `openclaw flows list` -> `openclaw tasks list`
* `openclaw flows show ` -> `openclaw tasks show `
* `openclaw flows cancel ` -> `openclaw tasks cancel `

## Related

* [Background Tasks](/automation/tasks) — detached work ledger
* [CLI: flows](/cli/flows) — compatibility note for the mistaken command name
* [Cron Jobs](/automation/cron-jobs) — scheduled jobs that may create tasks

Built with [Mintlify](https://mintlify.com).
