---
title: "Organisations and the delegation chain"
description: "How settings come down from the platform through the company and its organisations to each person, what \"Use parent setting\" and locks mean, and the order in which supply is decided."
order: 4
shots:
  - name: org
    alt: "The agents tab of the organisation screen: a choice of the BMO personalisation right for the team and each person, the organisation instructions with how many come from above, and choices to follow the parent or allow sub-organisations"
---

## What the delegation chain is

Many of BMO's settings come down from the top, one link at a time. This line is called the **delegation chain**.

1. The platform
2. The company
3. The organisations under the company (as many levels as it takes, down to the person's own)
4. The person

At each link, whoever looks after it (the platform administrator for the platform, the head for an organisation, and usually the person themselves for a person) decides two things: what the setting's value is, and whether the links below may change it.

A person's chain follows the organisation they belong to. Even if they hold a concurrent post in another organisation, that organisation's settings don't come down to them.

## Three choices: use the parent setting, may change, may not change

Each setting on the "Platform" screen has a "Sub-organizations" box, where you pick one of these.

| Choice | Meaning |
|---|---|
| "Use parent setting" | Leave it as the link above decided. Nothing is set here; under "All" the word is "Use default" |
| "Sub-organizations may change" | Say plainly that organisations and people below may change it |
| "Sub-organizations may not change" | Fix the setting so no link below can change it |

A lock applies to everyone below, however many levels down. Values the links below had set before the lock are not deleted: they are kept as they were and come back when the lock is lifted. "Sub-organizations may change" cannot lift a lock set above; a lock can only be lifted where it was set.

The platform administrator can still write a value at a link under a lock, but that value isn't read either until the lock is lifted.

## The order in which a value is decided

The value that actually applies to a person is found by reading the chain from the top.

- **The nearest link wins.** If nobody sets a value, the setting's default applies.
- **Within one link,** the first that exists is used, in this order: a rule naming that person, a rule for a group they belong to, a rule naming their organisation, and the link's own value.
- **A lock from above beats everything.** What a link under the lock says is not read.
- **Some settings only narrow.** For things like supply source switches or app offering, a link below can only close what was left open above; it can't reopen what was closed above.

## How it looks on screen

| Screen | What you see |
|---|---|
| Organisations and "All" | A followed value such as "Use parent setting · On", and for a lock "Set by the organization · organisation name" or "Set by the global settings" |
| "Me" | "Set here" for your own value, "Use organization setting" for an app you haven't set, "Fixed by the organization" for an agent the organisation holds fixed |

A line you changed has "Revert", which clears your value and goes back to the one that came down from above. For a locked setting, the button is greyed out and disabled, and who decided it is written underneath.

## Supply: what runs it and who pays

Supply is which credentials an agent's run goes out with, and who pays for it. Changing the supply source doesn't change the provider and model the agent uses.

There are two **supply sources**, and a run goes down them in this order, stopping when none is left.

1. "Personal supply": your own Claude sign-in or your own API key. You pay the provider directly.
2. "Organization supply": credentials registered by an organisation on your path. What you use is counted in organisation credits. What the whole platform shares is the organisation supply that the organisation at the top gives.

"Organization supply" opens only when the platform administrator turns on "Provide organization supply to this company" for that company, and organisations can only close it. "Personal supply" is set by the "Use of personal supply" rule.

### Supply rules

On the "Use policies" page, under "Supply rules", you set these.

- **"Use of personal supply":** "Use parent setting", "Allowed", "Not allowed" or "Personal supply only". By default this rule allows both, though organisation supply must still be opened for the company, and a link below can only narrow what is allowed above.
- **"Monthly credit allowance":** how many organisation credits one person may use in a month, "No limit" or "Limit in credits". Once it is reached, organisation supply drops out for that month.
- **"Organization supply":** closes organisation supply at the organisation, or opens it again to follow above.

The "Model availability" tab of the same page sets the providers and models the organisation's people may use.

### Your supply under "Me"

Pick "Me" on the "Models & supply" page of the "Platform" screen to see your side.

- "Logins and keys": add a Claude sign-in or an API key with "Add a login or key". To sign in, approve in your browser with "Open sign-in page", paste the code you receive into "Authorization code", and click "Finish sign-in". A key is picked from your secrets by name, and its value never appears on this screen.
- "Supply order": the order in which your runs use the sources, and the reason when one is closed. Nothing is changed here.
- "Usage": "Usage this month" for each source.

Payments are switched off. Credits only grow when an administrator or credit manager grants them, and there is no top-up button.

## Other settings that come down the chain

| Setting | Where it is set on the "Platform" screen |
|---|---|
| "Organization instructions", "Personal changes", "Manage repositories" | The "Instructions and permissions" tab of "Agent policies" |
| "Supervisors given at sign-up", "Persona" | The "Supervisors" tab of "Agent policies" |
| "Agents given to people" | The "People's agents" tab of "Agent policies" |
| "Supervisor settings permission" | The "Supervisor settings permission" tab of "Agent policies" ("Allow", "Block", "Use parent setting") |
| Offering apps, skills and MCP servers and turning them on or off | "Apps, tools & skills" |
| The document "Storage location" | "Artifact storage" |
| Making personal apps, network and secret use, who can be shared with | The "Personal apps" tab of "Use policies" |
| Supply rules | The "Supply rules" tab of "Use policies" |
| Mail servers | "Mail" |
| "Require two-step verification" | "Authentication" |
| "Read the platform memory", "Read the organisation memory" | "Reading" on "Organization memory" |

## When a change takes effect

A changed value applies from the next turn on. Instructions and personas apply from each person's next conversation turn, supply sources from the start of the next run, and apps from the next call and the next screen load. Nothing announces what changed; whatever uses a setting asks the chain afresh each time.

## Good to know

- If nobody sets anything, people can change every personal setting about their agents.
- A supply source closed above appears greyed out in "Supply order", with a reason such as "Blocked by organization" or "Blocked by administrator".
- While "Enforce supply limits" is off, usage is only recorded and no run is ever stopped because of supply.
