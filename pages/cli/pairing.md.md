<!-- Source: https://docs.openclaw.ai/cli/pairing.md -->

> ## Documentation Index
> Fetch the complete documentation index at: https://docs.openclaw.ai/llms.txt
> Use this file to discover all available pages before exploring further.

# pairing

# `openclaw pairing`

Approve or inspect DM pairing requests (for channels that support pairing).

Related:

* Pairing flow: [Pairing](/channels/pairing)

## Commands

```bash  theme={"theme":{"light":"min-light","dark":"min-dark"}}
openclaw pairing list telegram
openclaw pairing list --channel telegram --account work
openclaw pairing list telegram --json

openclaw pairing approve telegram 
openclaw pairing approve --channel telegram --account work  --notify
```

## Notes

* Channel input: pass it positionally (`pairing list telegram`) or with `--channel `.
* `pairing list` supports `--account ` for multi-account channels.
* `pairing approve` supports `--account ` and `--notify`.
* If only one pairing-capable channel is configured, `pairing approve ` is allowed.

Built with [Mintlify](https://mintlify.com).
