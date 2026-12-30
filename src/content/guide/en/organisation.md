---
title: "The Platform screen"
description: "The \"Platform\" screen's scope bar (\"Me\", \"All\", \"Organization\") and its org chart, users, agents, organisation memory, models and supply, apps, tools and skills, mail, authentication, credentials and policy pages."
order: 3
shots:
  - name: org
    alt: "The organisation screen: the tree of a company and its sub-organisations on the left, and on the right the agents tab with the BMO personalisation right, organisation instructions and persona settings"
---

## Who opens the Platform screen

The "Platform" screen is where you set up the whole platform, companies, the organisations inside them, their people and those people's agents, and where you handle your own settings. Organisation features come with the `team` and `operator` installs.

Open it with "Platform" under "System services" in the sidebar. Anyone with an account can open it, but each person sees only the pages open to them.

## The scope bar at the top

The bar at the top of the screen chooses what you are setting.

- **"Me":** your own settings. Everyone with an account sees it.
- **"All":** the platform itself, above every company. Only the platform administrator sees it.
- **"Organization":** pressing it opens the "Choose an organisation" window. The companies you can set up and the organisations under them are shown as a tree, with a search by name. The platform administrator creates a new company with "Add company".

The place you pick is kept in the address, so a shared link opens the same place.

## The pages on the left

Under the scope bar, the pages of the place you picked stand on the left, in the branches "Organization", "Agents", "Services" and "Policies". Only pages that hold something for that place are listed, and a page's content is split into tabs. If the page you are on exists at the new place you pick, you stay on it, so you can read one setting down the organisations. On a phone, the button in front of the page name opens the list of pages as a drawer from the bottom.

| Page | What it does | Where it stands | Who sees it |
|---|---|---|---|
| "Org chart" | The structure and details of organisations, members, concurrent posts and the organisation's machines. "Add sub-unit", "Move" | Organisation | Administrators, heads |
| "Users" | Find people, see their account, membership, permissions, supply and activity, and take account actions | Organisation | Administrators, company heads (the "Permissions" tab also heads) |
| "Positions & types" | The company's list of positions and organisation types | Organisation | Administrators, company heads |
| "Invites" | Bring people into an organisation with "Create invite link", and answer machine co-ownership requests | Organisation | Links are made by administrators and heads |
| "Agents" | Your agents, instructions and automatic rest hours | "Me" | Everyone |
| "Repositories" | The repositories agents work in | "Me", organisation, "All" | "Me": yourself; elsewhere administrators and heads |
| "Organization memory" | Memory shared by the whole organisation. Under "All", the platform memory | Organisation, "All" | Administrators, heads, people given permission |
| "Models & supply" | Logins and keys, models and credits. "All" also has the providers | "Me", organisation, "All" | "Me": everyone; elsewhere those in charge |
| "Apps, tools & skills" | Turning apps, skills and MCP servers on and off, and recalling them | "Me", organisation, "All" | Everyone (at the places each can set up) |
| "Artifact storage" | Where the organisation's people's documents are kept | Organisation, "All" | Administrators, heads |
| "Mail" | "Mail servers", and "System mail" under "All" | Organisation, "All" | Administrators, heads |
| "Authentication" | "Require two-step verification" | Organisation, "All" | Administrators, heads |
| "Credentials" | The "Secret Vault" | "Me", organisation | "Me": yourself; organisation: administrators and heads |
| "Agent policies" | Supervisors at sign-up, people's agents, instructions and permissions, roles | "Me", organisation, "All" | "Me": everyone; elsewhere administrators and heads |
| "Use policies" | Supply rules, model availability, personal apps, organisation memory write access, secret kinds | Organisation, "All" | Administrators, heads, those in charge |
| "Deploys and notices" | How often deploys go live, and notices. See the “Administration” chapter | "All" | Administrators |

## The "Users" page and permissions

Opening a person shows the tabs "Account", "Organization", "Supervisor", "Permissions", "Machine" and "Supply", and for an administrator also "Agent" and "Activity". On the "Permissions" tab, set "Read" and "Write" switches for each area of the console. Heads can only pass on permissions they hold themselves, and a changed value applies from that person's next screen.

## The "Agent policies" page

The settings about the agents of the organisation's people are gathered here. With each setting you also choose how sub-organisations treat it ("Use parent setting", "Sub-organizations may change", "Sub-organizations may not change"). These words are covered in detail in the “Organisations and the delegation chain” chapter.

- **The "Supervisors" tab:** the name, call names and persona ("Use the persona", "No persona") of the "Supervisors given at sign-up".
- **The "People's agents" tab:** under "Agents given to people", add agents for each role and set their provider and model, on or off, what people may change and whether sub-organisations are locked.
- **The "Instructions and permissions" tab:** "Organization instructions" that every agent receives, "Personal changes" ("Add and turn off agents", "Choose provider · model", "My instructions", "Skills · MCP") and "Manage repositories". If an organisation above also has instructions, it tells you so, as in "2 instructions from the organizations above apply first."
- **The "Supervisor settings permission" tab:** whether the organisation and each of its people may style their own supervisor ("Allow", "Block", "Use parent setting").
- **"All" and "Me":** "All" holds platform settings such as "Roles" and "Base prompts", and "Me" holds the roles you were given and your own roles.

## Your agents under "Me"

The "Agents" page lists your supervisors and your role agents in one table. For each line you see its "Source" ("Received agent · organisation name", "Added by you", "Set here"), change its "Provider · model", turn it on or off, "Revert" it, or "Add agent". For each agent you attach your own skills and MCP servers with "Skills · MCP", and a supervisor's menu has "Hand over session" and "Reset session". If your organisation allows it, the settings button of your supervisor changes its name, call names, persona and profile picture, and "Reset" goes back to the company's settings. On the "Instructions" tab you read the instructions of the organisations above and write "My instructions", and there is an "Automatic rest hours" tab.

## The "Models & supply" page

- **"Me":** "Logins and keys", "Supply order", "Local AI", "Registered models" and "Usage". The details are in the “Organisations and the delegation chain” chapter.
- **Organisation:** the organisation's "Logins and keys" and "Credits". See the credit balance, "Grant credits" and check "Usage this month". A key the organisation pays for is stored only in the organisation's secret space and is never shown again.
- **"All":** "Logins and keys", "Providers", "Registered models", "Model files" and "Credits" ("Ledger" and "Audit log"). The details are in the “Administration” chapter.

Payments are switched off, so credits only grow by being granted. Which supply sources may be used is set under "Supply rules" on the "Use policies" page.

## The "Apps, tools & skills" page

At the place you picked, choose "On", "Off" or "Use parent setting" for each app and for each skill and MCP server shared in the company, and fix it for everyone below with "Lock for sub-organizations". With "Me" picked, you turn the apps offered to you on or off just for yourself. Choosing "On" for a shared item installs it on the PCs of everyone in that organisation, and "Recall" takes down every copy in that organisation. Making personal apps, requests to use the network and secrets, approving shared versions, installing shared apps and who can be shared with are set on the "Personal apps" tab of the "Use policies" page. The details are in the “Apps and personal tools” chapter.

## The "Organization memory" page

Write down facts that hold for the whole organisation, and every agent that helps the people of that organisation and its sub-organisations receives them.

- On the "Memories" tab, use "Add memory" to write the content, the people it concerns and its topic. If a sub-organisation writes the same topic again, its version takes priority.
- Turn on "Fixed" and sub-organisations can't override that topic. Turn on "Internal only" and it isn't used in rooms that have people from outside the company.
- What members leave gathers under "Proposals", and a head chooses "Accept" or "Decline".
- Heads can give people who aren't heads permission to write with "Organization memory write access" on the "Use policies" page.
- "Parent organizations' memories" shows the memories of the organisations above, and says so when another organisation's memory takes the place of one on the same topic.
- In "Reading", set whether this organisation's people "Read the platform memory" and "Read the organisation memory".
- Picking "All" shows the **platform memory**, which applies to any agent. Only the platform administrator writes it, and in "Review" either raises the candidates many brains have put forward with "Raise to the platform", leaves them in their original brain, or discards them.

Memories about a person hold only what the organisation may know, such as their role, what they look after and how they like to be contacted. Personal circumstances, health and the like are never written there.

## The "Artifact storage" and "Mail" pages

On "Artifact storage", choose where the organisation's people's documents are kept. If nothing is set, the "Storage location" is "This server"; you can also choose a SharePoint document library. A new location applies to documents kept after the change, and documents already kept stay where they were.

Once a company sets up its IMAP or POP3 incoming servers and SMTP outgoing servers on the "Mail servers" tab of "Mail", the people below only need to add their own address and password on the mail screen. Write the protocol, host, port and security (TLS, STARTTLS, no encryption) with "Add server", and check it with "Test connection". A server an account is using can't be deleted. The outgoing servers under "All" are also the servers the platform's system mail picks from. The "Mail servers" tab and the "Artifact storage" page appear only where the mail and artifact services are installed.

## The "Authentication" page

Choose "Require two-step verification" from "Use parent setting", "Required" and "Not required". In an organisation that requires it, people who don't have two-step verification yet are taken to set it up at their next sign-in. The details are in the “Account security” chapter.

## The "Credentials" page

This is where secrets such as API keys, tokens and passwords are handed to agents and units without passing through a room or a record. It holds one thing, the "Secret Vault".

- **"Me":** your own space.
- **Companies and organisations:** that organisation's space, looked after by its heads and the platform administrator. Keys entered as organisation keys on "Models & supply" are kept here by name as well.

Wherever you are, the list shows only each secret's name, size and when it last changed; a value never appears again on any screen. Add a new secret with "Add secret", change its value with "Replace", and when you "Delete" one, its previous value is kept once more. Agents and settings are handed only a secret's name, so the value never ends up in a conversation.

## Good to know

- "Create invite link" makes a link with a name, organisation, role and expiry, and copies it at once. The person who receives it sets a name, ID and password at the link to create their account, and connects their own machine.
- Once the account is ready, that person's own BMO, private room and the agents set under "Agents given to people" are created automatically.
- A concurrent post doesn't pass that organisation's settings on to the person. Settings come down through the organisation they belong to.
