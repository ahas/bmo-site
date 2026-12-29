// The English words of the site. ko.ts holds the same shape in Korean.
import type { IconName } from "../lib/icons";

interface IconItem {
  icon: IconName;
  title: string;
  body: string;
}

export const en = {
  htmlLang: "en",
  path: "/",
  meta: {
    title: "BMO: the open-source AI team that grows with what you plug in",
    description:
      "Plug in the AI, voices, messengers and computers you want. BMO gathers your scattered messengers in one place, and a team of agents in roles works and remembers. Open source.",
  },
  nav: {
    features: "Features",
    compare: "Compare",
    download: "Download",
    extend: "Extend",
    repositories: "Repositories",
    guide: "Guide",
    api: "API",
    releases: "Releases",
    github: "GitHub",
    skip: "Skip to content",
    home: "BMO home",
    language: "Language",
  },
  hero: {
    eyebrow: "Open source · MIT licensed",
    sub: "The more you plug in, the bigger BMO gets. AI, voices, messengers, computers: use the ones you want. BMO gathers your scattered messengers in one place.",
    download: "Download the desktop app",
    source: "View the source",
    shotAlt: "The BMO console's room screen. Alex asks BMO to fix the line breaks lost when pasting into notes; BMO files it as #1290 and a coder takes it, while the TODO panel moves earlier work on to deploy and done, and BMO says what went live.",
    checks: ["A brain that remembers", "An agent team with roles", "Nodes, laptops included", "Chat from anywhere"],
  },
  eyebrows: {
    difference: "The difference",
    how: "What only BMO gives",
    features: "Features",
    new: "This release",
    screens: "The console",
    compare: "Compared",
    faq: "FAQ",
    start: "Get started",
    download: "Download",
    repositories: "Extend",
  },
  difference: {
    struck: ["An agent that stops when you step away", "A chat that forgets when the session ends", "Work cut off at the usage limit", "A different AI in every messenger"],
    lines: ["BMO doesn't stop,", "doesn't forget,", "doesn't get cut off,", "and doesn't start over in each messenger."],
  },
  whatsNew: {
    title: "What's new",
    sub: "What came in with 1.0.0-beta.4.",
    items: [
      { icon: "voice", title: "Live talk", body: "Ask for work by talking, as on a call, and cut in while BMO is speaking. Cutting in doesn't work in speaker mode." },
      { icon: "toggle", title: "A choice of voice services", body: "Use OpenAI, ElevenLabs, Cartesia, Deepgram or an OpenAI-compatible address." },
      { icon: "app", title: "Marketplace", body: "Share plugins, or install them from a repository or a registry. The screen shows where the organisation features are on." },
      { icon: "chain", title: "Pipeline editor", body: "Draw and change a pipeline on screen, and export or import it as a file." },
      { icon: "layers", title: "Research presets and mind map", body: "Set what a research run looks into as a preset, and lay it out as a mind map." },
      { icon: "archive", title: "Rooms linked to a project", body: "Link a project to the rooms where it is talked about." },
      { icon: "rooms", title: "Pinned rooms of your own", body: "Each person pins the rooms they use most." },
      { icon: "note", title: "Drive bookmarks", body: "Bookmark the folders and files you open often." },
    ] as IconItem[],
    screen: {
      title: "Settings that flow down.",
      caption: "A team under its company and division: the apps it switches on or off, and the one its division locked for it.",
      alt: "The console's organisation screen on its apps tab: a team under its division and company, its apps switched on or off, and one app locked by the division above.",
    },
  },
  how: {
    title: "What only a running system gives",
    sub: "Anyone can drive one agent well. BMO runs the team those agents work in, its memory, its subscriptions and its deploys.",
    steps: [
      {
        id: "how-team",
        title: "A team that doesn't stop at night",
        body: "The BMO you talk to in your rooms is a supervisor, with agents in roles working under it. Overnight it hands a dozen jobs to three coders on two machines, and in the morning only what needs your approval is waiting.",
        note: "Supervisor · role agents · awaiting approval",
        alt: "The console's room through one night: the supervisor hands items #1301 to #1312 to coder-01, coder-02 and coder-03 on two machines, the TODO panel moves them on to deploy and done at each hourly deploy, and two items wait for approval in the morning.",
      },
      {
        id: "how-memory",
        title: "Memory that builds up",
        body: "What you say once stays in the supervisor's brain as a lesson. A coder starting this month, who never met you, reads what you said last month as it starts the work, and follows it.",
        note: "Brain · lessons · recalled by situation",
        alt: "The console's brain screen with a tip from October selected, beside coder-03's run log: the coder reads that tip by its situation as it starts #1290, then adds the browser test it asks for.",
      },
      {
        id: "how-limits",
        title: "Every subscription, used to the end",
        body: "Claude Code, Codex, OpenRouter and the models on your own GPUs work in one team. One login is used to its limit before the next takes over, and when every login is spent at 2 a.m., the job's next turn moves to a fallback that picks up the handoff in the same checkout.",
        note: "Usage windows · fallbacks · handoff",
        alt: "The console's agency screen: the role agents' table, coder-02's fallbacks Codex and OpenRouter, and its run log moving #1290 to Codex at the usage limit and carrying on from the handoff.",
      },
      {
        id: "how-deploy",
        title: "Deploys that don't break things",
        body: "Deploys wait their turn in one line and switch over only after the checks and tests pass. If the service doesn't answer its health check, the previous release is put back, the item goes back to its coder, and the fix rides the next deploy.",
        note: "Deployment line · checks and tests · health check · rollback",
        alt: "The console's room with the title bar's deploy mark open: bmo-note's deployment passes its stages, fails its health check and is rolled back, #1290 goes back to its coder, and the next hour's deploy puts the fix live.",
      },
    ],
  },
  features: {
    title: "What's in BMO",
    sub: "BMO comes in units, so you install the ones you need.",
    items: [
      { icon: "code", title: "An agent team with roles", body: "The BMO you talk to in your rooms is a supervisor. It files the work, and workers, coders and seekers take it, each on a seat of its role." },
      { icon: "brain", title: "A brain that remembers", body: "The brain keeps each agent's long-term memory in versions. An old memory is superseded, never deleted, and each turn recalls what it needs." },
      { icon: "archive", title: "Projects", body: "One undertaking's links, goals, issues, workers, queue and room are kept together and carried on." },
      { icon: "chain", title: "Ways of working you make", body: "Administrators draw and change pipelines on screen. The research extension takes what to look into as a preset." },
      { icon: "share", title: "Apps and a marketplace", body: "Extensions add apps. In the marketplace you share plugins or install them from a repository or a registry. The marketplace screen shows where the organisation features are on." },
      { icon: "gpu", title: "The GPUs of your nodes, shared", body: "Attach desktops, servers and laptops as nodes over Jake or SSH. On the GPU nodes, engines take turns on the cards to run text, vision and speech models." },
      { icon: "org", title: "Settings for organisations", body: "Set and lock settings per unit, keep the company's provider keys and share a marketplace inside the company. For installs with the organisation features on." },
      { icon: "desk", title: "Notes, mail, calendar, drive, theater", body: "Each is a unit with its own screen, all in the one console." },
      { icon: "globe", title: "All open source", body: "The published units are MIT licensed, each in a public repository you can read and change." },
      { icon: "check", title: "Deployment", body: "There's a deployment system too. It runs the checks and tests, then deploys the repository." },
    ] as IconItem[],
  },
  screens: {
    title: "One console for all of it",
    sub: "Who is working, what a job did, what BMO remembers and what it filed, each on its own screen.",
    items: [
      { key: "agents", title: "Roles.", caption: "The roles the agency runs work in, their tool bundles and how many of each role's seats are busy now.", alt: "The console's agency screen on its roles tab: worker, coder, seeker, producer, voyager and helper, each with its run line, feature bundles and running seats." },
      { key: "job", title: "A job's run.", caption: "A TODO item opened on its coder's log: each step, the command it ran and what came back, up to the close.", alt: "A coder's run log for #1290: it edits the paste handler, runs a new browser test that passes, runs the checks and closes the item." },
      { key: "memory", title: "Memory.", caption: "What BMO remembers, each memory a version you can set right; an old one is superseded, never deleted.", alt: "The console's brain screen: memories by type, text, layer and status, with one tip open beside the table." },
      { key: "report", title: "A report.", caption: "Research filed as a document in the archive, with its contents beside it.", alt: "A research document in the archive comparing three small embedding models in a table, its contents beside it." },
    ],
  },
  compare: {
    title: "How BMO compares",
    capability: "Capability",
    bmo: "BMO",
    rows: {
      requests: { title: "Takes a request from a chat or an issue", bmo: "Telegram, Discord and the console's own rooms, each room with its own rules." },
      finish: { title: "Goes past the pull request: tests, deployment, a report back", bmo: "The testbed runs the checks and deploys the release, and BMO tells the room." },
      memory: { title: "Memory that steers later work", bmo: "Versioned memories of people, rooms and situations, recalled on every request." },
      team: { title: "Several agents in roles, under a supervisor", bmo: "The supervisor in the room files the work; workers, coders and seekers take it, each on a seat of its role." },
      models: { title: "Picks the model, and switches when a provider can't answer", bmo: "Each agent names its provider and model, with fallbacks taken when its own is off, signed out, out of credit or at its limit." },
      selfHost: { title: "Installed and run by you", bmo: "Install the public units on your own server. The AI and messengers you connect run on their own services." },
    },
    marks: { yes: "Documented", partial: "In part", none: "Not found" },
    notes: {
      "finish.copilot": "Copilot runs tests and linters, opens a pull request and can work on failing workflows until it's ready to merge. We found nothing on deploying.",
      "finish.cursor": "Cursor's cloud agents build and test in their own machine and hand over merge-ready pull requests. We found nothing on deploying.",
      "finish.openhands": "OpenHands' software factory takes a GitHub issue to a tested, reviewed pull request and merges it. We found nothing on deploying.",
      "memory.cursor": "Cursor's rules carry instructions people write into every run. We found nothing on a memory its cloud agents build up themselves.",
      "models.devin": "Devin lets you pick the model or have it chosen by task. We found nothing on switching when a provider can't answer.",
      "models.cursor": "Cursor offers a curated set of models and routes by task. We found nothing on switching when a provider can't answer.",
      "selfHost.devin": "Devin's Outposts run commands and edits on your machines while its agent loop stays in Devin's cloud.",
      "selfHost.copilot": "Copilot's GitHub Actions sessions can run on your self-hosted runners, but the agent itself is GitHub's service.",
      "selfHost.cursor": "Cursor's Self-Hosted Machines run the agents' tool calls on hardware you manage, but the agents are Cursor's service.",
    },
    method: "Judged by each product's official documentation as read on 28 November 2026. The sources sit beside the table's data in this site's repository.",
  },
  download: {
    title: "BMO Desktop",
    sub: "Two desktop apps. The Remote Controller opens the BMO server you already run; the All-in-One runs BMO itself on your PC.",
    version: "Version {version} · {date}",
    preview: "Preview {version}",
    nightly: "Nightly {version}",
    apps: {
      remote: { name: "BMO Remote Controller", body: "Your BMO server's console in a window, with this PC joined to it as a machine BMO can work on. Needs a BMO server." },
      allInOne: { name: "BMO All-in-One", body: "BMO itself on this PC, installed and run here, with its console in a window. Needs no server: Linux with 16 GB of memory and 60 GB of disk, or Windows with WSL 2." },
    },
    formats: { "windows-nsis": "Windows installer", "linux-appimage": "Linux AppImage", "linux-deb": "Linux .deb" },
    checksum: "SHA-256",
    note: "The Remote Controller asks for your BMO server's address the first time it opens, so one installer serves every BMO. There is no macOS build yet.",
    unavailable: "No release is available to download yet.",
    docs: "Release documentation",
  },
  repositories: {
    title: "How to add a unit you need",
    sub: "Begin with one of three installs, and add units like research, code review or voice with one command when you need them.",
    addLabel: "Add a unit",
    addNote: "Once BMO is running it can do this itself: ask in a room and approve that one unit.",
    units: {
      "bmo-research": "Research",
      "bmo-review": "Code review",
      "bmo-voice": "Voice",
      "bmo-theater": "Theater",
      "bmo-eye": "Vision",
      "bmo-face": "Face",
      "bmo-arbiter": "GPU sharing",
      "bmo-voc": "Customer feedback",
    },
    listTitle: "Every unit is its own public repository",
    listSub: "All MIT licensed. Read one, fork one, or run the whole set.",
  },
  closing: {
    title: "Make your own BMO.",
    cta: "Install BMO",
  },
  footer: {
    sponsor: "Sponsor",
    coffee: "Buy me a coffee",
    license: "MIT License",
    copyright: "Copyright © 2026 the BMO authors",
    structure: "Structure",
    licenseLink: "License",
  },
  notFound: {
    title: "Page not found",
    body: "There's nothing at this address.",
    home: "Back to the home page",
  },
};

export type Messages = typeof en;
