# AppXpose MCP server: permissions and trackers of Android apps

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-bahoz420-appxpose-mcp-e1fd42af/badge.svg)](https://www.tensorblock.co/mcp/servers/github-bahoz420-appxpose-mcp-e1fd42af)

Lets an AI assistant look up what an Android app may do on a phone: which permissions ask you first, which ones Android grants silently, which tracking SDKs were found, and whether the Google Play data safety label fits the app. Free, no account, no API key, read only.

```
https://api.appxpose.app/mcp
```

It is a remote server (Streamable HTTP), so there is nothing to install. This repo holds the setup guide, the server description and a small example that works without an AI.

*Deutsch: [siehe unten](#deutsch)*

## Set it up

**Claude (web, desktop, phone):** open the settings, go to Connectors, add a custom connector and paste the address above.

**Claude Code:**

```
claude mcp add --transport http appxpose https://api.appxpose.app/mcp
```

**Cursor** (`.cursor/mcp.json`):

```json
{ "mcpServers": { "appxpose": { "url": "https://api.appxpose.app/mcp" } } }
```

**VS Code** (`.vscode/mcp.json`):

```json
{ "servers": { "appxpose": { "type": "http", "url": "https://api.appxpose.app/mcp" } } }
```

Any other client that supports remote MCP servers needs only the address. We have tested the server with Claude.

## What you can ask

- What can Instagram do on Android without asking me?
- Does Facebook's Google Play data safety label match the app?
- Which tracking SDKs are in Microsoft SwiftKey?

## The two tools

| Tool | Input | Returns |
|---|---|---|
| `search_android_apps` | `query`: part of the name or package name | up to 10 apps with package name and date of the data |
| `get_android_app_privacy` | `package_name`, for example `com.instagram.android` | permissions, trackers, permission changes between versions, comparison with the data safety label |

Both are marked as read only.

## Try it without an AI

With Node.js 18 or newer:

```
node example.mjs instagram
```

The answer on January 1, 2027, shortened:

```
Instagram 457.0.0.55.73 (data from 2026-12)

Asks you first (14): ACCESS_COARSE_LOCATION, ACCESS_FINE_LOCATION, BLUETOOTH_CONNECT, CALL_PHONE, CAMERA, ...

Granted without asking (43): ACCESS_ADSERVICES_AD_ID, ACCESS_ADSERVICES_ATTRIBUTION, ACCESS_MEDIA_LOCATION, ...

Trackers: Tracking SDKs found by both AppXpose and Exodus Privacy: Google Analytics. Trackers listed by Exodus Privacy in total: 4.

Data safety label: Instagram's Data safety label is extensive: it declares Device or other IDs as collected and shared for advertising, ...
```

Or with curl:

```
curl -X POST https://api.appxpose.app/mcp \
  -H 'content-type: application/json' -H 'accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"search_android_apps","arguments":{"query":"instagram"}}}'
```

## What the answers can and cannot tell you

- **About 200 apps are covered,** only those found on at least 3 phones. Many well-known apps are missing. A missing app says nothing about its privacy.
- **The code of many large apps could not be read.** The answer then says so, and names what the [Tracker Report 2026](https://appxpose.app/research/tracker-report-2026) found if the app is in it.
- **A permission means the app may use it,** not that it does. A tracking SDK in the code does not show what is sent.
- **Android only,** not iPhone apps.

## Privacy

The assistant sends the app name or package name it looks up, not your chat. We do not store or log it. What the assistant itself keeps is up to its maker. [Privacy policy](https://appxpose.app/privacy)

## Deutsch

Mit diesem MCP-Server schlägt ein KI-Assistent nach, was eine Android-App auf dem Handy darf: welche Berechtigungen erst fragen, welche Android still erteilt, welche Tracking-SDKs gefunden wurden und ob das Data-Safety-Label bei Google Play zur App passt. Kostenlos und ohne Konto. Adresse: `https://api.appxpose.app/mcp`. In Claude unter Einstellungen, Konnektoren als eigenen Konnektor hinzufügen, dann zum Beispiel fragen: "Was darf Instagram auf Android, ohne mich zu fragen?" Enthalten sind rund 200 Apps, viele bekannte fehlen. Mehr: [appxpose.app/de/connector](https://appxpose.app/de/connector).

## About

Made by the developers of [AppXpose](https://appxpose.app), an app that shows what your apps may do and which trackers are in them. Documentation: [appxpose.app/connector](https://appxpose.app/connector). In the official MCP registry: `app.appxpose/appxpose` ([server.json](server.json)).

License of the files in this repo: [MIT](LICENSE). Questions and wrong data: please open an issue.
