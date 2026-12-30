---
title: "Administration"
description: "What the platform administrator handles under \"All\" on the Platform screen (providers and supply, use policies, system mail, deploys and notices, agent policies and repositories), plus emergency app recall, managing people and the other admin screens."
order: 10
shots:
  - name: agents
    alt: "The Platform screen under Policies, Agent policies, on the Roles tab: a table of roles with each role's run line and running agents"
  - name: cards
    alt: "The Services tab of the Monitor screen: memory use bars for each card of the GPU nodes, and each service's VRAM, kind and state"
---

## The platform administrator

The platform administrator is the person who looks after the whole BMO platform. The first console account created during the install is the platform administrator, and it opens every screen under "System services" in the sidebar. "All" on the "Platform" screen is shown only to the platform administrator.

## What you do under "All"

Settings for the whole platform are handled page by page on the "Platform" screen with "All" picked. Changes apply at once.

### The "Models & supply" page

- **"Providers":** a table of the providers agents can use, each with its remaining usage and its "Use" state ("On", "Off").
- **Provider settings:** the settings button shows under "General" the "Use" switch, the state of the key file ("Key set", "No key"), "Provider secrets" (secrets that provider tools pick by name, for example a DeepSeek payment card and sign-in) and, for a provider that takes one, the "Workspace". Turning a provider off takes effect at once and skips it in every order. The last one can't be turned off.
- **"Logins and keys":** a table of the logins and keys that no person owns. "Add a login or key" takes an API key for a provider that has none yet, and subscription logins are added only under "Me". A key is written into the platform's secret space and is never shown again. No screen ever shows a token or the contents of a credential.
- **"Registered models" and "Model files":** register and manage your own model engines.
- **"Credits":** the "Ledger" of every credit movement, and the "Audit log" that keeps grants and changes of settings.

### The "Use policies" page

- **"Supply rules":** "Conversion rate" and "Reservation credits", "Enforce supply limits", and the platform's "Use of personal supply" and "Monthly credit allowance". While "Enforce supply limits" is off, usage is only recorded and no run is ever stopped. "Provide organization supply to this company" is under "Supply rules" with that company picked.
- **"Personal apps":** the platform's default rules for personal apps.
- **"Secret kinds":** set the kinds that everyone's secret forms ask for (for example, a key and password pair). In "Add kind", write a key, a name, a description and fields (single line, multiple lines, file, hidden value, required). Only kinds live here, no secret values.

Payments are switched off. Credits only grow by being granted.

### The "Mail" page

Keep the platform's servers on the "Mail servers" tab, and set up on the "System mail" tab the mail the platform sends itself (password reset links, email verification, security notices).

- "Sending server" is picked from the outgoing servers kept on "Mail servers".
- Pick the "From address", the "From name", and the "Sign-in secret" used to sign in to the server, by its name in the secret store. The password never appears on this screen.
- Once saved it is marked "Set up", and "Send a test mail" checks it. Without system mail, anything that needs to send mail says so and shows a one-time link for the administrator to hand over instead.

### The "Deploys and notices" page

"Batch deploy interval" on the "Deploy" tab says how many minutes apart the commits waiting to deploy are put live together. The "Job notices" tab sets the spacing and size of queue notices, the "Notice kinds" tab turns the "Restart notices" and "Rest notices" sent to the owner's private room on and off, and there is a "Developer options" tab.

### The "Agent policies" and "Repositories" pages

Under "All", "Agent policies" has the tabs "Supervisors", "People's agents", "Instructions and permissions", "Roles", "Research supervisor", "Memory review" and "Base prompts". On "Repositories", manage the repositories agents work in.

## Managing apps and emergency recall

Apps for the whole platform are handled on the "Apps, tools & skills" page of the "Platform" screen with "All" picked.

- **"Offer":** whether the app is offered when nothing is set for a company.
- **"On" / "Off":** whether it is on when nobody has set it otherwise. The value set by the app's maker is marked "(default)".
- **"Lock for sub-organizations":** fixes it for every company, organisation and person.
- **"Emergency recall":** turns the app off everywhere at once. It asks "Turn off the (app name) app everywhere?", and clicking "Recall" sets its status to "Emergency recalled". Until the recall is lifted nobody can turn it on, but the values companies, organisations and people had set are kept and apply again when you click "Lift recall".

The "Platform app requests" tab gathers companies' requests to make a shared personal app into a platform app. The administrator reads the source and decides whether to release it. On the "Console apps" and "Plugin lists" tabs you turn the apps that units bring to the console on and off, and manage the public plugin lists the deployment reads.

## People and permissions

- **Creating accounts:** pick an organisation on the "Platform" screen and, on the "Invites" page, make a link with "Create invite link" and hand it over. Only administrators can invite someone in the "Head" role.
- **The "Users" page:** look up the people of the organisation you picked. Opening a person shows the "Account", "Organization", "Supervisor", "Agent", "Permissions", "Machine", "Supply" and "Activity" tabs, and "Security" under "Account" shows email verification, two-step verification and whether the person can sign in. The menu offers "Move", "Add concurrent post", "Connect machine", "Edit profile", "Supervisor settings permission", "Reset password", "Reset two-step verification", "Disable account", "Mark as left" and "Delete permanently".
- **Account actions:** "Reset password" and "Reset two-step verification" are done by administrators and the person's head. Nobody sets or sees the password: a one-time link goes out by email, or, where mail can't be used, the link is shown once to be handed over directly. "Disable account" is for administrators only; the account can no longer sign in and all its sessions end. Every action is kept in the person's history.
- **"Permissions":** on the person's "Permissions" tab, which areas of the console that person can read and write, set per area with "Read" and "Write" switches. The platform administrator can write every area, so there is nothing to change for them.
- **"Activity":** see that person's rooms, agents, sessions and recent runs. When an administrator opens someone else's private room it is read-only, and no read marks reach the people in that room.
- **"Mark as left":** cannot be undone. The person can no longer sign in, and their BMO never wakes again. Their personal work, private conversations and BMO's memories can be read only by the platform administrator.

Secrets are the one exception. Each person's secret values live in their own space, and even the platform administrator can't read them.

## Other admin screens

| Screen | What it does |
|---|---|
| "Brain" | View and correct the memories of agent brains; organisation brains and the platform memory are read-only |
| "Monitor" | See the GPU nodes' cards and service status on the "Devices", "Nodes", "Services" and "Logs" tabs (`operator` install) |
| "Cache siren" | Watch prompt cache hits and new tokens live (`operator` install) |
| "Research" | Research runs and their settings (`team` and up) |
| "DB", "Document viewer" | Look into data and documents directly |

Screens not in your install kind are left out of the sidebar and search altogether.

## Putting new versions live

After the install, each repository's new commits go live through BMO's deployment process. Commits waiting to deploy are put live together at each "Batch deploy interval". Adding a new repository is BMO's job, and it does so only when the owner has approved that repository.

## Good to know

- The first account's name and password are set during the install. If you forget the password, set it again with "Forgot your password?" on the sign-in screen (when system mail is set up), or on the server with the account command of [bmo-web](https://github.com/ahas/bmo-web).
- The platform administrator can turn "Provide organization supply to this company" on and off under "Supply rules" on the "Use policies" page with a company picked.
- Browser notifications and voice briefings are set under "Notifications" and "Voice briefing" in the administrator's "Settings".
