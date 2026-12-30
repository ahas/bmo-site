---
title: "Getting started"
description: "Install the bmo package and set BMO up with its guided install, choose the right path among the three install kinds and the desktop apps, then make your supervisor on the first sign-in, or join by an invite link."
order: 1
shots:
  - name: start-guide
    alt: "The first step of the start guide: a name and a picture for the supervisor, with buttons to create with defaults or go on"
---

## How BMO is installed

BMO is an AI agent platform that runs on your own computer. You talk with BMO in the web console, and BMO builds up its memory (the brain) and works with you on your notes, documents, calendar, files and the rest.

BMO is installed from one package, `bmo`. Run these four lines in a terminal on the computer that will run BMO: they add BMO's APT repository, install the package and start its guided install.

```sh
curl -fsSL https://pkg.ahas.io/apt/bmo.gpg | sudo tee /usr/share/keyrings/bmo.gpg > /dev/null
echo "deb [signed-by=/usr/share/keyrings/bmo.gpg] https://pkg.ahas.io/apt nightly main" | sudo tee /etc/apt/sources.list.d/bmo.list
sudo apt-get update && sudo apt-get install -y bmo
bmo install --nightly
```

Only the `nightly` channel, the newest main of every repository bundled each day, is published for now. Once a stable channel stands, this guide moves to it.

The guided install asks you only for what only you have: which install you want, where you will talk to BMO, a chat bot's token, and the name and password you will use in the console. It asks for administrator rights (sudo) once, for what only root can do, such as the database role and keeping the services running after you log out. Every unit arrives from the package server as a built artifact, so nothing is built on your computer.

A coding agent can also do all of it for you. Open Claude Code or Codex on that computer and hand it the line below; the agent reads the install guide and installs from the same package.

```
Read https://bmo.ahas.io/install.md and install BMO on this machine.
```

## The computer you need

| Item | What it needs |
|---|---|
| Operating system | Debian or Ubuntu family Linux with systemd |
| Processor | 64-bit x86 (`amd64`) |
| Account | An ordinary user, not root, with sudo |
| Disk | At least 20 GB free |
| Network | The package server (`pkg.ahas.io`) must be reachable |

The `bmo` package brings the system programs with it: PostgreSQL, Redis, ffmpeg, Python and the rest. The guided install adds Claude Code, which the agents run as, and the model gateway (LiteLLM) where they are missing.

## Three install kinds

The guided install first asks once which install you want. The install kinds are defined in `presets.toml` in the public repository.

| Install kind | What is in it |
|---|---|
| Basic | The core of your own BMO: the console, the agents, memory, jobs, web reading, reports and vision |
| All-in-one | Every public unit, both chat services and the units for machines and GPU cards among them. Offered only once the channel carries every unit |
| Custom | Basic plus the extensions you pick, such as research, projects, notes or the calendar |

Basic and Custom pick one place to talk with BMO: the web console alone, or Telegram or Discord as well. All-in-one installs both.

## What the install asks for

| Value | Meaning |
|---|---|
| Console name and password | The name and password you sign in to the console with. You choose them |
| Console address | The address the console opens at. Without a domain, it opens at `/bmo/` on port 3210 on this computer |
| Your ID on the chat service and your language | Your own ID on the chat service, and the language BMO answers you in |
| Bot token | The token of your Telegram or Discord bot |

A secret value is not shown on the screen as you type it, and it stays only in the secret store of the data folder.

## What the install does

1. It prepares what only root can: it starts PostgreSQL and Redis, gives your account a database role, and keeps the services running after you log out.
2. It takes the artifact of every unit in the install kind from the channel and checks its signature.
3. It checks the programs, ports and inputs it needs, and makes the databases and settings files.
4. It puts each unit live one by one and makes the first console account.
5. It checks every service's health.

If something fails on the way, you don't need to start over. Run `bmo install --nightly` again and it picks up where it stopped.

## When the install is done

The guided install tells you the console's address. It makes no supervisor, the assistant you talk to: open the console, sign in and make it as described below. With a chat service, send your bot a message once the supervisor stands, to check that it answers. `bmo` in a terminal lists its commands.

- **Adding an extension:** `bmo extension list` shows the extensions the channel carries, the installed ones marked, and `bmo extension add <name>` adds one (for example `bmo-research` or `bmo-project`). Once BMO is running, this is BMO's own work too: BMO adds one only when you approve that one unit.
- **Persona:** no install kind brings one. BMO's own persona is an extension you can add once your supervisor stands: `bmo extension add bmo-persona`.
- **Updating:** `bmo upgrade` moves every installed unit to the channel's newest. The package itself moves with `sudo apt-get update && sudo apt-get install bmo`.

## The getting started guide

The first time you sign in, the console opens the **getting started guide** (`/start`). It asks, one step at a time, what needs deciding before your assistant can answer you, and ends with your first conversation. At the top of the screen are `{n}/{m}` and a progress bar, and you move between steps with "Back" and "Next".

- **The platform administrator:** while there is no supervisor, the guide always opens. Where no supply source works yet it starts with "Platform supply" (a Claude sign-in on the server, a provider's API key, or "Local AI" at an OpenAI-compatible address) and "Connection test". It goes on through "Supervisor name", "Supervisor model" and "Persona", then "Company name" where it applies and "First chat". Once a supervisor exists, the guide opens by itself only when the platform has no supply source it can use, and then asks for "Platform supply", "Connection test", "Default model", "Company name" and "First chat".
- **Members:** of "Welcome", "Supply", "Provider", "Connect", "Connection test", "Machine" and "First chat", only the steps with something to do appear. If the organisation supplies everything, the supply steps are left out. People who must have their own Claude sign-in or key can't move on until it passes the test, and people for whom it is optional can skip with "Later".
- **"Connection test"** runs once now on the source you chose and tells you "Connected" or why it doesn't work.
- **"Machine"**, when your PC isn't linked yet, walks you through getting the desktop app, entering the console's address in it and signing in.

Unless it is a supply step you can't do without, you can close the guide at any time, and the steps you have done are saved. Open it again later with "Show getting started again" under "Account" in "Settings".

## Making your supervisor

Your supervisor is your own assistant. While the platform has none, the administrator's sign-in opens the getting started guide to make it, whether or not an AI is already connected:

1. **Supervisor name.** The name and picture. If you are in a hurry, create it here with the defaults.
2. **Supervisor model:** the provider and the model. You can pick only what can answer on this install, and connect another provider right there.
3. **Persona:** none, which is plain and polite and is the default, or a few lines of your own.

At each of these you can hear the greeting it would give with what you have chosen, and change your mind. Once it is made, you go on to your first conversation. If you close the guide before that, it picks up where you left it at your next sign-in, and until then the console says that there is no supervisor yet. Name, model and persona can be changed later in the supervisor's settings.

Without the console, or through a coding agent, the same is done with commands. Sign in to Claude Code on the machine first (`claude`, then `/login`), give that login to the first account, hear the greeting, then make the supervisor. To give it a persona of your own, put the text in a file and add `--persona-file <path>` to the last two commands.

```sh
bmo agent --account-add owner --path "$HOME/.claude" --kind directory --owner 1
bmo supervisor greet --label "<name>" --provider claude-code --model claude-sonnet-5 --language en
bmo supervisor add --label "<name>" --provider claude-code --model claude-sonnet-5
```

## Joining by invitation

In a BMO that uses organisations, you join through a link a head made with "Create invite link". Open the link and choose a name, a user ID and a password to create your account, then link your PC. Pick one of two tabs for how to link it.

- **"Start with the desktop app":** download the installer for your operating system (installers for other operating systems are beside it) and open the app. When it asks for the "BMO server address", paste the address shown on screen, then sign in with the new account in the app's window, which links this PC to that account.
- **"Start with a command":** copy the one-line install command for Linux and WSL or for Windows, and run it on your PC.

Once the PC is linked, your account is ready, and your own BMO, your private room and the agents set under "Agents given to people" are created. Signing in takes you straight into the getting started guide. If the administrator has not made the first supervisor yet, yours follows once they have.

**A jake that is already installed.** On a PC where a jake is installed on its own, the desktop app's built-in agent runs beside it by default. With "Use the installed connection program" turned on under "Desktop" in "Settings", the installed one serves the PC and the built-in agent stays off. The app never stops or removes an installed jake, and the hub refuses a second install under a name already held.

## The All-in-One desktop app

If you'd like BMO on your own PC straight away, without a coding agent, there is the **BMO All-in-One** app. It installs and runs the personal install (`personal`) on this PC and opens the console in the app's window. No separate server is needed.

- **Requirements:** Linux with 16 GB of memory and 60 GB of disk, or Windows with WSL 2. On Windows it runs inside a WSL 2 distribution named `BMO`.
- **First run:** it shows what will be installed where and asks for your consent, then goes one screen at a time: checking the computer, preparing, installing the programs it needs, your inputs, and the install. Administrator rights are asked for only through the operating system's own prompt.
- **While running:** the tray icon opens the console and shows its status. Quitting the app stops the BMO services too, and opening the app again starts them again.
- **Updates:** BMO's repositories get new versions through BMO's own deployment, just as on a server. The app itself follows "Desktop app updates" below.

If you already have a BMO server, use the **BMO Remote Controller** app instead. It opens your server's console in a window and joins this PC as a machine BMO can work on. Both apps are built in the [jake](https://github.com/ahas/jake) repository.

### Desktop app updates

- **Official builds come from GitHub releases.** The download page and the app's updates both read the [jake repository's releases](https://github.com/ahas/jake/releases), and an update is installed only if its signature checks out against the public key built into the app.
- **They install quietly.** The app checks for a new version at startup, when you change the channel and when the hub announces one, and otherwise every five minutes (every six hours while its built-in agent is attached to the console). It downloads it in the background, and installs it with no window or prompt when you quit the app or when the app is idle. The tray menu of the restarted app shows "Updated · v(version)". If the install fails, the app restarts on its original version and tries again at the next check.
- **Channel:** under "Desktop" in "Settings", choose the "Update channel" among "Stable (default)", "Preview" and "Nightly". Stable takes stable releases only; Preview also takes alphas, betas and release candidates; Nightly takes every build, the one made every day included. Preview and Nightly may not work properly. Switching to a channel that takes less never moves you down to a version lower than the one already installed: it stays until that channel publishes a higher one.
- On Linux, the AppImage replaces itself; an app installed from the deb package is updated by hand through the package manager or the download page.

## Good to know

- The original install guide is [install.md](https://bmo.ahas.io/install.md), and the install kinds are in `presets.toml` in the [bmo repository](https://github.com/ahas/bmo).
- All settings and secrets live under one data folder (`~/.local/share/bmo/data`).
- Ports already used by other programs are skipped, and the next free one is used.
- The All-in-One app's Windows path is built, but according to its documentation it has not yet been run on a real Windows machine.
