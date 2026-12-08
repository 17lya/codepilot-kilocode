# CodePilot session summary

Run `kilo export SESSION_ID --sanitize > session.json`, then run
`node script/codepilot-session-summary.mjs session.json` from this checkout.
The offline script emits message counts by role and tool counts by state.
Its output excludes message text, commands, and paths.

Upstream is [Kilo-Org/kilocode](https://github.com/Kilo-Org/kilocode).
