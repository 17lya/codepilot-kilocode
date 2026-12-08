import { readFileSync } from "node:fs"

if (process.argv.length !== 3 || process.argv[2] === "--help") {
  const output = process.argv[2] === "--help" ? process.stdout : process.stderr
  output.write("Usage: node script/codepilot-session-summary.mjs SESSION.json\n")
  process.exit(process.argv[2] === "--help" ? 0 : 2)
}

const session = JSON.parse(readFileSync(process.argv[2], "utf8").replace(/^\uFEFF/, ""))
if (!Array.isArray(session?.messages)) {
  throw new TypeError("Expected a Kilo export containing a messages array")
}

const roles = new Map()
const tools = new Map()
for (const message of session.messages) {
  const role = message.info?.role ?? "unknown"
  roles.set(role, (roles.get(role) ?? 0) + 1)
  for (const part of message.parts ?? []) {
    if (part.type !== "tool") continue
    const status = part.state?.status ?? "unknown"
    tools.set(status, (tools.get(status) ?? 0) + 1)
  }
}

console.log(JSON.stringify({
  messages: session.messages.length,
  roles: Object.fromEntries(roles),
  toolStates: Object.fromEntries(tools),
}, null, 2))
