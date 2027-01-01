// Asks the AppXpose MCP server about one Android app, without an AI. Node.js 18 or newer, no dependencies.
// Usage: node example.mjs instagram
const URL = "https://api.appxpose.app/mcp";

export async function call(name, args) {
  const res = await fetch(URL, {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json, text/event-stream" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/call", params: { name, arguments: args } }),
  });
  if (!res.ok) throw new Error(`The server answered ${res.status}`);
  const { result, error } = await res.json();
  if (error || result.isError) throw new Error(error?.message ?? result.content[0].text);
  return JSON.parse(result.content[0].text);
}

const query = process.argv.slice(2).join(" ");
if (!query) {
  console.error("Usage: node example.mjs <app name>");
  process.exit(1);
}
try {
  const { matches } = await call("search_android_apps", { query });
  if (!matches.length) throw new Error(`No app called "${query}" is covered. That says nothing about its privacy.`);
  const app = await call("get_android_app_privacy", { package_name: matches[0].package_name });
  const p = app.permissions;
  console.log(`${app.app} ${app.version_checked} (data from ${app.data_from})`);
  console.log(`\nAsks you first (${p.need_consent.length}): ${p.need_consent.join(", ")}`);
  console.log(`\nGranted without asking (${p.granted_silently_at_install.length}): ${p.granted_silently_at_install.join(", ")}`);
  console.log(`\nTrackers: ${app.trackers.tracker_report_2026?.result ?? app.trackers.code_check.result}`);
  console.log(`\nData safety label: ${app.data_safety_label?.summary ?? "not compared"}`);
  if (matches.length > 1) console.log(`\nAlso found: ${matches.slice(1).map((m) => m.app).join(", ")}`);
} catch (e) {
  console.error(e.message);
  process.exitCode = 1;
}
