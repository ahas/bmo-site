---
title: "Apps and personal tools"
description: "The personal apps BMO makes for you, skills and MCP servers, the marketplace for sharing plugins within the company, and what an app is allowed to reach (isolation, network and secrets)."
order: 5
shots:
  - name: catalogue
    alt: "The marketplace: plugin search and the share button at the top with the category, contents, sharing scope and sort choices, and below them a card for each plugin with its icon, name, one-line description, what it holds and its install count"
  - name: personal-apps
    alt: "My personal apps in settings: each app with its description, update time, version, the network addresses and secret names it uses, and buttons to share, go back a version or delete"
---

## What an app is

In BMO, an **app** is a screen and the tools it uses, bundled together so they can be turned on and off as one. Some are platform apps, such as notes or documents; others are **personal apps** your BMO made just for you. The parts the system can't do without, such as the console's own screens, rooms and the brain, are not apps and can't be turned off.

## Turning apps on and off

Each app is turned on or off on the "Apps, tools & skills" page of the "Platform" screen. Members open "Platform" from the sidebar and find the page under "Me".

- **Under "Me":** turn the apps offered to you on or off with a switch. A row says whether the value is "Set here" or "Use organization setting", "Revert" clears your own choice, and an app a parent organisation has locked can't be changed.
- **For an organisation:** heads choose "On", "Off" or "Use parent setting", and fix it for everyone below with "Lock for sub-organizations".
- **Offering:** whether an organisation can use an app at all is decided by the platform administrator's "Offer" switch. An app that isn't offered shows as "Not offered".

Calling an app that is turned off gives the answer "This app is turned off by organization settings."

## Making a personal app

If you keep doing the same thing by hand, just ask BMO in conversation to make it into an app. BMO hands the job to a work agent, which writes the source in the personal apps folder on your PC and builds it on that PC.

- Apps are built and run **on your PC**, so your machine has to be linked to your account ("Machine" in "Settings", or the desktop app).
- Once an app is finished, BMO can use it from your next conversation turn.
- If the app has a screen, it appears in the sidebar's "My apps" group. Only you can see it. If your PC is off, it says "Your PC is off, so this app can't be opened."
- Your organisation can decide whether you may make personal apps. If nobody blocks it, you can.

## Skills and MCP servers

Besides apps, there are two more things you can make and share.

- **Skills:** instructions an agent reads. A skill is one `SKILL.md` and its reference files, kept on the server side. Create one in "My skills" under "Settings" with "New skill" by writing its name, description and body, and use "Edit", "Share" and "Delete".
- **MCP servers:** like personal apps, they sit on your PC, and either connect to a remote server or run directly on the PC. They appear alongside apps in "My personal apps".

Skills and MCP servers are used **only by the agents you attach them to**. On the "Agents" page under "Me" on the "Platform" screen, open "Skills · MCP" from each agent's menu to choose what to attach.

## "My personal apps"

Your apps and MCP servers are listed in a table in "My personal apps" under "Settings", one per row. A row shows the kind (app or MCP), the name and description, when it was updated, its "Version", and what the app is allowed to reach.

- **"Share":** share it with people in your company. See "Sharing" below.
- **"Back to the earlier version":** go back to the version just before the current one. Your PC keeps up to three versions older than the current one.
- **"Delete":** take the app off the list. Its source and data stay on your PC.

## What an app can reach

A personal app runs only in an isolated space on your PC. It reads its own program folder and writes to its own data folder, and nothing more: it can't reach your home folder, other apps' folders, or token and key files. On a PC where this isolation can't be set up, personal apps don't run.

For an app to use anything beyond that, it has to say so in its manifest beforehand, and the screen shows exactly that.

| Mark | Meaning |
|---|---|
| "Uses only its own data" | The app asks for nothing beyond its own data |
| "Uses the network" and addresses | It connects only to the addresses listed, and can't reach anywhere else |
| "Uses secrets" and names | It receives values from your secrets only while it runs, and BMO never sees them |
| "Not in your secret vault" | A secret the app asks for isn't in your vault yet |

Network addresses can only be written as host names, such as `api.example.com`; IP addresses and `localhost` are not accepted. Secret values live only in memory while the app runs and are gone once it ends, and if the app writes a value into its output, it is masked.

Network and secret use stay off until the platform allows them for the company. Where they aren't allowed, you see the reason, for example "Your organisation does not allow personal apps the network, so this app does not run."

## Sharing

You share the apps, skills and MCP servers you made as a **plugin**. One plugin holds as many of them as you like: skills and MCP servers alone, or an app along with them. Click "Share a plugin" in the marketplace, or "Share" in "My personal apps" or "My skills" (that item comes already picked), and the "Share plugin" window opens. It has three tabs.

- **"Contents":** pick from one list of your apps, MCP servers, skills, ready voices and your supervisors' personas. You can edit a persona's words before they go, so that no personal information is left in them. A copy installed from the marketplace can't be shared again.
- **"Listing":** write its "Key", "Name", "Category", "One-line description", "Description" and "Icon", and links to documentation, support, a website and a privacy policy. Links must be `https://` addresses, and the icon an SVG of at most 64 KB. The "Key" is used in the address and set only on the first share.
- **"Shared with":** choose "Team", "Heads above" or "Whole company". You can only choose as far as your organisation allows.

The "Category" says what a plugin is used for, apart from what it holds: "Files and documents", "Communication", "Productivity", "Data and analysis", "Development", "Design and media", "Business operations", "Research and learning" or "Utilities". A plugin with none shows as "Other".

From the menu on a plugin's page, "Share a new version" adds or removes what it holds, and "Edit listing" changes how it is presented without making a new version.

Sharing happens only within your own company. The source of what a plugin holds is copied to the company marketplace, and each recipient's PC builds an app's source itself to make its own copy. Each recipient's data stays on their own PC. For every shared version, a review agent writes a "Review report" on what it does and whether it tries to use more than its manifest says. If the organisation requires it, others can install it only after a head gives their "Approve".

## The marketplace

The "Marketplace" (BMO Marketplace) under "System services" in the sidebar gathers the plugins people in the company have shared. Everyone with an account can open it. The "Company" view holds what people in your company shared, and the "Public" view the plugins that public lists name; picking one of those installs it from its repository.

- At the top are "Find a plugin", a switch between the "Company" and "Public" views, and four choices: "Category", "Contents" ("All kinds", "App", "Skill", "MCP", "Persona", "Memory pack", "System prompt", "Voice"), "Shared with" and "Sort" ("Most installed", "Newest", "By name"). What you choose stays in the address.
- Each card shows the icon, name, one-line description, how many items of each kind it holds, the developer and the install count, with status marks such as "Installed", "Update available" or "Awaiting approval".
- Newly shared plugins, updates that need checking and plugins waiting for your approval gather in "Notices", and "Mark all read" clears them.

**A plugin's page.** Click a card to open the plugin's own page, at its own address. It shows the name, one-line description, the "Install" button, "Category", "Developer", the date "Added", links, the description, the apps, skills, MCP servers, voices and supervisor personas it holds with each one's tools and permissions, what is "Not installed", and "Related plugins". The "Review and versions" tab has the review report and the version history, and the "Source" tab the source.

**Installing and updating.** "Install" first shows what the plugin holds and what each item asks for, and on your confirmation installs all of it together. A plugin holding an app or an MCP server needs your PC linked. Installed skills and MCP servers are used once you attach them with "Attach to agents". A new version that adds no item, permission or hook arrives on its own. One that does shows what is added, what is removed and which permissions grow, and moves only when you click "Update". "Delete" removes everything the plugin holds.

**What is not installed.** A repository written for another tool can hold parts BMO has no place for, such as hooks, commands and agents. BMO neither installs nor runs them, and tells you what they are before you install, so the plugin may behave differently from its original. To install from a GitHub repository's address, click "Install from a repository". A repository with several skills in a `skills/` folder installs as one plugin even without a BMO manifest.

The menu has "Approve", "Clone" (bring it in as your own, which then gets no more updates), "Request platform app", "Fill other languages", "Delete" and "Stop sharing".

**You read it in your language.** If a plugin's name and description are written in your language they appear as they are; if they were filled in by translation they appear with the "Translated by the translator" mark. If there is no text in your language, it is translated when you view it, and you switch between "Show original" and "Show translation". Review reports are read the same way. Whoever may edit the listing, and the maker's head, can use "Fill other languages" to fill in, with the translator, whichever of the console's four languages are missing.

A head's plugin page also has an "Organisation" group. Clicking "Open" goes to the "Apps, tools & skills" page of the "Platform" screen, where they turn the app on for that organisation, installing it on everyone's PC, turn it off, or use "Recall" to remove it from every PC in that organisation and keep it off.

## Stopping sharing and recalling

- **"Stop sharing"** is done by the maker or owner, and blocks only new installs. Copies already installed keep running.
- **"Recall"** is done by a head (in their own organisation) or the platform administrator (across the whole platform). It removes every copy in that scope and stops it from being turned on again.

If the maker leaves the company, the plugins they shared stay in the marketplace and their head becomes the new owner.

## Good to know

- An app that many companies would find useful can be sent to the platform administrator with "Request platform app". The administrator reviews the source and releases it as a platform app.
- How to build platform tools yourself, and the tool host, are in the [bmo-pocket](https://github.com/ahas/bmo-pocket) repository.
