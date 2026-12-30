---
title: "A tour of the console"
description: "A walk through the screens you meet first in the web console: the sidebar, rooms and room info, system lines, the TODO panel and the settings window."
order: 2
shots:
  - name: console-room
    alt: "BMO's room in the console: the services, applications and pinned room in the left sidebar, a conversation with BMO in the middle and the TODO tab of the side panel on the right"
  - name: console-room-phone
    alt: "BMO's room at phone width: chat bubbles and the message input box at the bottom"
---

## The console has three columns

When you sign in to the console with the name and password you chose during the install, the screen is split into three columns.

- **The left sidebar:** your way to screens, rooms and agents.
- **The middle:** the screen or room you have open.
- **The TODO panel on the right:** where the work you hand to BMO piles up as items. Members have it too, showing their own items.

The platform administrator's home screen shows at a glance what rooms and agents are doing right now, and a member's home screen is their list of rooms. On a phone, the sidebar opens as a drawer, and the TODO panel opens with "Open TODO" in the top bar.

## The sidebar

- **"Search":** in the platform administrator's sidebar, the search at the very top opens from anywhere with Ctrl+K (⌘K on a Mac). It finds screens and their tabs, rooms and agents, and people in your organisation by name.
- **Screen folders:** the screens are sorted into three default folders.
  - "System services": the screens that look after the deployment and its organisations. "Platform", "Marketplace", "Brain" and others are here, and everyone with an account sees at least "Platform" and "Marketplace".
  - "Applications": screens for everyday use, such as "Notes", "Calendar", "Artifact" and "Mail".
  - "My apps": the screens of personal apps your BMO made for you. If an app's name isn't written in your language, it is shown translated, with the original name in a tooltip.
- **"Customize":** the button at the top right of the sidebar. Rename and colour folders, make your own, move or hide screens and put them in your order. "Show hidden apps" brings the hidden ones back into view.
- **"Room":** your list of rooms. Pinned rooms stand at the top with no heading, those pinned for everyone before your own, and the groups of rooms follow. When a new message arrives, a room moves up and shows an unread count.
- **"Agents":** the list of supervisors, roles and repositories, shown to the platform administrator.
- **The user menu at the bottom:** click your name for "Settings", the desktop app download, the display mode (light, dark or system) and "Sign out".

The sidebar shows only the screens you can open. A group with no screens in it doesn't show even its title.

## Rooms

Rooms are where BMO and people talk.

- **Your private room with BMO:** a conversation for just you and your BMO. Write in the input box at the bottom ("Messages") and BMO answers. You can attach files with the paperclip button too.
- **Group rooms:** create one from "New chat" beside the rooms heading in the sidebar: choose "Create console room" and enter a "Room name". It is a room used only inside the console, with no chat service, and the BMO of the person who created it answers.
- **Adding members:** the person who opened the room, or their head of organisation, can bring in people or whole organisations at once with "Add members" on the "Members" tab of "Room info".
- **Any member of the room can call their own BMO:** people who joined from the console, and members of the chat service linked to their account alike, call their own BMO into the room by name. There is no separate allow list: the ability comes when you join and goes when you leave.
- **"Talk to my supervisor privately":** in a group room's menu. The group room stays as it is while a panel opens beside it for a one-to-one talk with your BMO. Nothing you say there goes out to the group room.
- **"Search" and pinning:** the room's menu lets you search the conversation, and pin or unpin the room.
- **"Hand over session" and "Reset session":** if you may manage the BMO answering in that room, the room's menu has both. The “Sessions” chapter covers them in detail.

Telegram and Discord rooms you add to the console appear in the same room list. Your private room with BMO is always in the list.

### Room info

Click the room's name at the top of the room, and "Room info" opens beside it on a wide screen, or from the bottom on a phone. It has the "Members", "Media", "Files", "Links", "Music", "Voice" and "Situation" tabs; the platform administrator also has "Session info".

- **"Avatar mode":** a switch that appears only in added rooms whose chat service supports it. When on, supervisors answer the room under the account owner's own name, and if none answers there, one belonging to the account that added the room joins. When off, they answer only through a bot account.

### System lines

Notices that are nobody's words, from no agent, appear not as speech bubbles but as one faint centred line. With no picture and no name, they don't read as something BMO said. Notices when a service stops for a deployment or restart, people joining and leaving, a session handed over or reset, and a rest beginning all appear this way. Their wording comes from the console's language pack, so you read them in your own language.

## The TODO panel

When you hand BMO a piece of work, such as "fix this bug", BMO files it as a TODO item. The panel's tabs sort items by status, such as "Pending" and "In progress", and clicking an item shows the original request, its progress and its work log.

## The settings window

"Settings" in the user menu opens as a large window over the current screen. Sections are on the left and their contents on the right, and changes apply at once.

| Group | Section | What it does |
|---|---|---|
| "Account" | "Account" | Sign-in details and your profile (name, title and so on), "Language", "Auto-translate", "Show my presence" and "Show getting started again" |
| "Account" | "Authentication" | Email verification, two-step verification, signed-in devices and sign-in protection |
| "Account" | "Sign-in history" | Your sign-in attempts and their results |
| "Account" | "Messenger accounts" | The chat service accounts linked to you |
| "My data and apps" | "My information shared with the organization" | What your organisations' memory holds about you, to add to or remove |
| "My data and apps" | "Machine" | The machines linked to your account and their status, and "Disconnect" |
| "My data and apps" | "Desktop" | App settings and the "Update channel", shown only when the console is opened inside the desktop app |
| "My data and apps" | "My personal apps" | The apps and MCP servers BMO made for you |
| "My data and apps" | "Audio" | This browser's audio devices and your saved voices |
| "My data and apps" | "My skills" | The skills you made or installed from the marketplace |
| "Display and notifications" | "Theme" | Display mode and theme, with a preview |
| "Display and notifications" | "Rooms" | Room colours |
| "Display and notifications" | "Sidebar" | How the sidebar's folders and screens are arranged |
| "Display and notifications" | "Notifications" | Notification settings, for the platform administrator only |
| "Display and notifications" | "Voice briefing" | How the voice briefing reads your messages |

Your agents, supply, apps and secrets are not in this window: they are on the "Platform" screen under "Me", where the "Secret Vault" is on the "Credentials" page.

### Your BMO's name and persona

Your BMO is a row on the "Agents" page under "Me" on the "Platform" screen. The row's settings button opens the supervisor settings, whose first tab begins with the profile. It is shown only to people their organisation allows. There you can change the "Name", the "Call names" and the "Persona". Each value is marked "Set here" or "Set by company". Turning off "Use the persona" keeps BMO's name and picture but drops the instructions about its tone and character. "Reset" clears the name, call names, picture and persona you set yourself and goes back to the company's settings.

## Good to know

- If you have never picked a display mode, the console opens light or dark as your device is set.
- Members see only their own rooms and the screens they are allowed to read. Other people's rooms and agents don't appear in any list.
- Whether you can write in a room depends on your account's permissions. People allowed only to read have no input box.
- Changes in the "Settings" window apply straight away, with no save button. Only forms you open separately, such as the password form, have their own "Save" button.
