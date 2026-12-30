import type { Locale } from "./index";

// The words of the console's screens the home page draws, in each language the site is read in. `ui` holds the
// console's own labels, copied from its locale files (the web client's `i18n/locales/<language>.yaml`, the brain's
// `client/i18n/locales/<language>.json`), so a drawn screen names each place as the console does. The rest are the
// invented, harmless things the screens hold: rooms, items, messages and run-log lines, every one of them a thing BMO
// does as its documents describe. Item numbers, agent and node names, commands, hashes, units and commit subjects are
// the same in every language, and what the brain stores is English, as the brain and git are.

interface Letter {
  from: string;
  subject: string;
  snippet: string;
}

export interface ConsoleWords {
  ui: {
    search: string;
    sections: { admin: string; apps: string; room: string; agents: string };
    groups: Record<"supervisor" | "role", string>;
    screens: Record<"db" | "documents" | "pipelines" | "monitor" | "org" | "catalogue" | "research" | "brain" | "siren" | "remote", string>;
    appScreens: Record<"project" | "drive" | "theater" | "mail" | "calendar" | "note", string>;
    side: Record<"notices" | "todo" | "artifacts", string>;
    talk: { states: Record<"listening" | "thinking" | "speaking", string>; times: Record<"quiet" | "hearing" | "thinking" | "voice" | "play" | "total", string> };
    pipeline: {
      title: string;
      tabs: Record<"pipelines" | "checks", string>;
      kinds: Record<"work" | "instruction" | "tool" | "review" | "check" | "join", string>;
      ports: Record<"pass" | "fail" | "sendBack", string>;
      wireMax: string;
      version: string;
      latest: string;
      defaultBadge: string;
      sharedBadge: string;
      addNode: string;
    };
    research: {
      tabs: Record<"queue" | "topics" | "sources" | "presets" | "settings", string>;
      editTitle: string;
      basic: string;
      structure: string;
      mindMap: string;
      addNode: string;
      subject: string;
      optional: string;
      linkLabel: string;
      optionalHint: string;
      remove: string;
      cancel: string;
      save: string;
    };
    drive: Record<"space" | "usage" | "bookmarks" | "shared" | "name" | "modified" | "size" | "details" | "chosen", string>;
    theater: Record<"season" | "nextEpisode" | "watched", string>;
    monitor: {
      title: string;
      tabs: Record<"devices" | "nodes" | "services" | "logs", string>;
      columns: Record<"node" | "kind" | "state" | "ownership" | "account", string>;
      kinds: Record<"local" | "hub" | "ssh", string>;
      states: Record<"connected" | "disconnected", string>;
      ownership: Record<"all" | "shared" | "personal", string>;
    };
    platform: {
      me: string;
      all: string;
      groups: Record<"organization" | "agents" | "services" | "policies", string>;
      pages: Record<"chart" | "people" | "catalogue" | "invites" | "operations" | "agents" | "repositories" | "memory" | "supply" | "apps" | "storage" | "mail" | "security" | "credentials" | "agentPolicies" | "usePolicies", string>;
      tabs: Record<"agents" | "instructions" | "rest", string>;
    };
    apps: Record<"on" | "off" | "followAbove" | "followsOn" | "own" | "decided", string>;
    message: string;
    typing: string;
    took: string;
    thinking: string;
    todo: {
      title: string;
      search: string;
      all: string;
      states: Record<"pending" | "waiting" | "running" | "deploy" | "deploying" | "held" | "merged" | "dropped" | "done", string>;
      empty: Record<"pending" | "waiting" | "running" | "deploying" | "held" | "merged" | "dropped" | "done", string>;
    };
    deploy: { running: string; build: string };
    log: Record<"start" | "text" | "tool" | "context" | "note" | "end", string> & { uptime: string; running: string; done: string };
    agents: {
      columns: Record<"agent" | "role" | "state" | "road" | "enabled", string>;
      on: string;
      roads: string;
      roadsHint: string;
      roadAdd: string;
    };
    usage: { session: string; weekly: string };
    brain: {
      title: string;
      brain: string;
      view: string;
      memories: string;
      search: string;
      index: Record<"layers" | "subjects" | "types", string>;
      fields: Record<"type" | "text" | "layer" | "status" | "importance" | "validFrom" | "lineage" | "use" | "subjects" | "writer", string>;
      active: string;
      superseded: string;
      memoryHead: string;
      versionOf: string;
      useLine: string;
      types: Record<"tip" | "check" | "fact" | "situation" | "promise", string>;
    };
    artifact: { title: string; contents: string; refs: string; noRefs: string };
    duration: { s: string; ms: string };
    project: Record<"overview" | "notices" | "todo" | "items" | "mine", string>;
    note: Record<"search" | "bookmarks" | "mine" | "shared" | "trash" | "edited" | "saving" | "saved", string>;
    mail: Record<"inbox" | "starred" | "sent" | "drafts" | "spam" | "trash" | "labels" | "search" | "compose", string>;
    calendar: Record<"today" | "week" | "newEvent" | "allDay" | "mine" | "organization", string>;
    market: Record<"company" | "public" | "search" | "share" | "fromRepo" | "fromRegistry" | "category" | "contents" | "scope" | "sort", string> & { kinds: Record<"app" | "skill" | "mcp" | "persona" | "memory" | "voice", string> };
  };
  owner: string;
  rooms: { family: string; study: string; folder: string };
  /** The supervisors beside BMO, each with its own character. */
  supervisors: [string, string];
  /**
   * The hero's room: the owner's request, filed, taken, deployed and told, in turns that follow each other. There are
   * as many as the screen shows items at once, so no title stands twice on it.
   */
  hero: {
    variants: { request: string; title: string; area: string; effect: string }[];
    filed: string;
    shipped: string;
    other: string;
  };
  /** A live talk: what the owner says, what the supervisor answers, the owner breaking in and the next answer. */
  talk: string[];
  /** The rooms of messengers beside the console's own, and what is said in the family's group. */
  messengers: { discord: [string, string]; trip: string; people: [string, string]; group: string[] };
  /** The names of the computers joined as nodes: this machine, a desktop, a server and a laptop. */
  nodes: string[];
  pipelineNodes: string[];
  researchMap: { nodes: string[]; link: string };
  drive: { folder: string; other: string; names: string[] };
  theater: { title: string; episodes: string[] };
  /** The work items the drawn screens' TODO panels and run logs name. */
  night: {
    titles: Record<number, string>;
  };
  /** A lesson the owner gave last month, read by a coder this month. */
  lesson: {
    stored: string;
    reading: string;
    others: { type: "fact" | "situation" | "check" | "promise"; text: string; layer: string; importance: number; from: string }[];
    passed: string;
  };
  /** Subscriptions used to the end, then a fallback for one job. */
  limits: {
    moved: string;
    handoff: string;
    started: string;
  };
  /** The run log of the screens section's job: what a coder did for #1290, call by call. */
  job: { describe: string[] };
  /** The org screen beside what's new: the team chosen and its apps, each switched on or off. */
  /** What the everyday screens hold: projects, a note, mail, a week and the marketplace's plugins. */
  everyday: {
    project: { list: { name: string; line: string; next: string }[]; talk: string[]; goals: { title: string; items: string[] }[] };
    note: { bookmark: string; folders: string[]; notes: string[]; shared: string; title: string; intro: string; heading: string; checks: string[]; after: string };
    mail: { labels: string[]; rows: Letter[]; arrivals: Letter[]; body: string[] };
    calendar: { calendars: string[]; organization: string; events: string[] };
    market: { title: string; description: string; developer: string }[];
  };
  org: { team: string };
  /** The small live parts of the feature cards. */
  fragments: { code: string; older: string; gpu: Record<"llm" | "brain" | "voice" | "eye", string> };
}

export const CONSOLE: Record<Locale, ConsoleWords> = {
  en: {
    ui: {
      search: "Search…",
      sections: { admin: "System services", apps: "Applications", room: "Rooms", agents: "Agents" },
      groups: { supervisor: "Supervisors", role: "Roles" },
      screens: { db: "DB", documents: "Document viewer", pipelines: "Pipelines", monitor: "Monitor", org: "Platform", catalogue: "Marketplace", research: "Research", brain: "Brain", siren: "Cache siren", remote: "Remote" },
      appScreens: { project: "Projects", drive: "Drive", theater: "Theater", mail: "Mail", calendar: "Calendar", note: "Notes" },
      side: { notices: "Notices", todo: "TODO", artifacts: "Artifacts" },
      talk: { states: { listening: "Listening", thinking: "Thinking", speaking: "Speaking" }, times: { quiet: "Silence {seconds}s", hearing: "Transcribe {seconds}s", thinking: "Thinking {seconds}s", voice: "Voice {seconds}s", play: "Playback {seconds}s", total: "Total {seconds}s" } },
      pipeline: { title: "Pipelines", tabs: { pipelines: "Pipelines", checks: "Checks" }, kinds: { work: "Agent", instruction: "Instruction", tool: "Tool call", review: "Supervisor review", check: "Check", join: "Join" }, ports: { pass: "Pass", fail: "Fail", sendBack: "Send back" }, wireMax: "{when} · up to {max}", version: "Version {version}", latest: "Version {version} (latest)", defaultBadge: "Default", sharedBadge: "Shared", addNode: "Add node" },
      research: { tabs: { queue: "Queue", topics: "Topics", sources: "Sources", presets: "Presets", settings: "Settings" }, editTitle: "Edit preset {name}", basic: "Basics", structure: "Structure", mindMap: "Mind map", addNode: "Add node", subject: "Subject", optional: "Optional node", linkLabel: "Relation", optionalHint: "Optional", remove: "Delete", cancel: "Cancel", save: "Save" },
      drive: { space: "BMO drive", usage: "{used} of {quota}", bookmarks: "Bookmarks", shared: "Shared with me", name: "Name", modified: "Date modified", size: "Size", details: "Details", chosen: "{n} items · {name} selected" },
      theater: { season: "Season {n}", nextEpisode: "Next episode", watched: "Watched" },
      monitor: { title: "Monitor", tabs: { devices: "Devices", nodes: "Nodes", services: "Services", logs: "Logs" }, columns: { node: "Node", kind: "Connection", state: "State", ownership: "Ownership", account: "Owner account" }, kinds: { local: "Local", hub: "Jake", ssh: "SSH" }, states: { connected: "Connected", disconnected: "Disconnected" }, ownership: { all: "All", shared: "Shared", personal: "Personal" } },
      platform: { me: "Me", all: "All", groups: { organization: "Organization", agents: "Agents", services: "Services", policies: "Policies" }, pages: { catalogue: "Positions & types", invites: "Invites", operations: "Deploys and notices", chart: "Org chart", people: "Users", agents: "Agents", repositories: "Repositories", memory: "Organization memory", supply: "Models & supply", apps: "Apps, tools & skills", storage: "Artifact storage", mail: "Mail", security: "Authentication", credentials: "Credentials", agentPolicies: "Agent policies", usePolicies: "Use policies" }, tabs: { agents: "Agents", instructions: "Instructions", rest: "Automatic rest hours" } },
      apps: { on: "On", off: "Off", followAbove: "Use parent setting", followsOn: "Use parent setting · On", own: "Set here", decided: "Set by the organization" },
      message: "Message",
      typing: "Typing…",
      took: "Took {time}",
      thinking: "Thinking",
      todo: { title: "TODO", search: "Search", all: "All", states: { pending: "Approval", waiting: "Pending", running: "In progress", deploy: "Awaiting deploy", deploying: "Deploying", held: "On hold", merged: "Merged", dropped: "Discarded", done: "Done" }, empty: { pending: "No requests to approve", waiting: "No waiting items", running: "No items in progress", deploying: "No items being deployed", held: "No items on hold", merged: "No merged items", dropped: "No discarded items", done: "No completed items" } },
      deploy: { running: "Deploying", build: "Build" },
      log: { start: "Start", text: "Text", tool: "Tool call", context: "Context", note: "Note", end: "End", uptime: "Uptime {time}", running: "Running {time}", done: "Done" },
      agents: { columns: { agent: "Agent", role: "Role", state: "Status", road: "Provider · model", enabled: "Use" }, on: "On", roads: "Roads", roadsHint: "Runs go out on the first road from the top that can answer.", roadAdd: "Add road" },
      usage: { session: "Session", weekly: "Weekly" },
      brain: {
        title: "Brain",
        brain: "Brain",
        view: "View",
        memories: "Memories",
        search: "Search words",
        index: { layers: "Layers", subjects: "Subjects", types: "Types" },
        fields: { type: "Type", text: "Text", layer: "Layer", status: "Status", importance: "Imp.", validFrom: "Valid from", lineage: "Version history", use: "Use", subjects: "Subjects", writer: "Writer" },
        active: "Active",
        superseded: "Superseded",
        memoryHead: "Memory #{id} · {type}",
        versionOf: "Version {n} of {of}",
        useLine: "Used {uses} times · importance {importance}",
        types: { tip: "Tip", check: "Check", fact: "Fact", situation: "Situation rule", promise: "Promise" },
      },
      artifact: { title: "Artifacts", contents: "Contents", refs: "Referenced pages 0", noRefs: "No referenced pages" },
      duration: { s: "{s}s", ms: "{m}m {s}s" },
      project: { overview: "Overview", notices: "Notices", todo: "TODO", items: "Items", mine: "My projects" },
      note: {
        search: "Search",
        bookmarks: "Bookmarks",
        mine: "My notes",
        shared: "Shared with me",
        trash: "Trash",
        edited: "Edited {time}",
        saving: "Saving…",
        saved: "Saved",
      },
      mail: {
        inbox: "Inbox",
        starred: "Starred",
        sent: "Sent",
        drafts: "Drafts",
        spam: "Spam",
        trash: "Trash",
        labels: "Labels",
        search: "Search mail",
        compose: "Compose",
      },
      calendar: { today: "Today", week: "Week", newEvent: "New event", allDay: "All day", mine: "My calendars", organization: "Organization" },
      market: {
        company: "Company",
        public: "Public",
        search: "Find a plugin",
        share: "Share a plugin",
        fromRepo: "Install from a repository",
        fromRegistry: "Install from a registry",
        category: "All categories",
        contents: "All kinds",
        scope: "All sharing",
        sort: "Most installed",
        kinds: { app: "App", skill: "Skill", mcp: "MCP", persona: "Persona", memory: "Memory pack", voice: "Voice" },
      },
    },
    owner: "Alex",
    rooms: { family: "Family chat", study: "Study group", folder: "Work" },
    supervisors: ["Nova", "Pip"],
    hero: {
      variants: [
        { request: "Pasting into notes drops the line breaks. Fix it.", title: "Keep line breaks on paste", area: "note", effect: "A pasted block keeps its line breaks now." },
        { request: "Show public holidays in the calendar's week view.", title: "Holidays in the week view", area: "calendar", effect: "The week view shows public holidays now." },
        { request: "Let me sort my drive files by size.", title: "Sort files by size", area: "drive", effect: "Drive files sort by size now." },
        { request: "Add a way to mark a whole mail folder as read.", title: "Mark a folder as read", area: "mail", effect: "A whole folder can be marked read in one go now." },
        { request: "Let me pin a note to the top of the list.", title: "Pin a note to the top", area: "note", effect: "A pinned note stays at the top of the list now." },
        { request: "Let me pick an expiry for drive share links.", title: "Expiry for share links", area: "drive", effect: "You can pick an expiry when you share a link now." },
      ],
      filed: "Filed it as #{n}. {agent} takes it.",
      shipped: "#{n} is live. {effect}",
      other: "bmo-agency",
    },
    talk: ["Am I free Saturday afternoon?", "Saturday has a dentist visit at two, and after that", "Sorry, make that Sunday.", "Sunday is open all day. Shall I hold the afternoon?"],
    messengers: { discord: ["Game guild", "Open source club"], trip: "Trip planning", people: ["Mom", "Jamie"], group: ["What time are we eating tomorrow?", "Seven. It's on the family calendar now.", "I'll bring dessert.", "Can someone pick up bread?", "I've added bread to the shared family note."] },
    nodes: ["Home server", "Desktop", "Rented server", "Laptop"],
    pipelineNodes: ["Plan", "Build", "Check", "Review"],
    researchMap: { nodes: ["What changed", "How to upgrade", "Known issues", "Who is affected", "Numbers"], link: "leads to" },
    drive: { folder: "Family trip", other: "Recipes", names: ["Photos", "seaside.jpg", "boat ride.mp4", "tickets.pdf", "packing list.csv", "plans.txt"] },
    theater: { title: "Garden diary", episodes: ["Sowing day", "First sprouts", "Rain week", "Harvest"] },
    night: {
      titles: {
        1301: "Keep line breaks on paste",
        1302: "Search notes by tag",
        1303: "Show a note's word count",
        1304: "Sort rooms by last message",
        1305: "Deploy mark on a phone's bar",
        1306: "Holidays in the week view",
        1307: "Expiry for share links",
        1308: "Undo send within 10 seconds",
        1309: "Renew the mail domain",
        1310: "Briefing reading speed",
        1311: "Summary of this week's papers",
        1312: "Invite the design team",
      },
    },
    lesson: {
      stored: "When changing paste in bmo-note's editor, add a browser test that pastes a block of several lines.",
      reading: "When changing paste in bmo-note's editor, add a browser test that pastes a block of several lines.",
      others: [
        { type: "fact", text: "Alex wants a three-line summary before any long document.", layer: "people", importance: 9, from: "2026-11-11" },
        { type: "situation", text: "When asked to fix a bug, put it on the TODO board first.", layer: "work", importance: 8, from: "2026-10-03" },
        { type: "check", text: "Run bmo-web's phone-width browser tests before closing.", layer: "work", importance: 7, from: "2026-09-28" },
        { type: "promise", text: "Remind Alex 30 minutes before the dentist.", layer: "people", importance: 8, from: "2026-11-20" },
        { type: "fact", text: "Alex goes running at 7 in the morning.", layer: "people", importance: 6, from: "2026-10-21" },
      ],
      passed: "1 pass · 0 fail",
    },
    limits: {
      moved: "Moved to the next road, Codex · gpt-5.6: Claude Code is blocked (limit).",
      handoff: "Handoff · done: paste fix · left: 1 test",
      started: "Item #1290 · bmo-note · Keep line breaks on paste",
    },
    job: {
      describe: ["Keep a pasted block's line breaks", "Run the new browser test", "Run the checks the change reaches"],
    },
    everyday: {
      project: {
        list: [
          { name: "Home renovation", line: "Nova: I've put the tile colours side by side.", next: "Nova: The electrician can come on Thursday." },
          { name: "Garden plan", line: "Pip: The seed list is ready.", next: "Pip: Added basil to the seed list." },
          { name: "Family trip", line: "Jamie: Found a room near the beach.", next: "Nova: Saved the train times to the notes." },
          { name: "Study group", line: "Pip: Next meeting is on Friday.", next: "Pip: Shared this week's reading." },
        ],
        talk: [
          "Where are we with the kitchen?",
          "The counter is measured. I'm comparing three tile colours now, and the electrician is next.",
          "Good. Keep the morning free for him.",
        ],
        goals: [
          { title: "Kitchen ready by spring", items: ["Measure the counter", "Compare three tile colours", "Book the electrician"] },
          { title: "Tidy the hallway", items: ["Sketch the shoe shelf", "Pick up hooks"] },
        ],
      },
      note: {
        bookmark: "Packing list",
        folders: ["Home", "Recipes", "Trips"],
        notes: ["Packing list", "Tile colours", "Shelf sizes", "Soup ideas"],
        shared: "Weekend errands",
        title: "Trip to the coast",
        intro: "Two nights by the sea. Leave on Friday after lunch and come back on Sunday evening.",
        heading: "Before we leave",
        checks: ["Book the train", "Ask the neighbour to water the plants", "Charge the camera", "Pack the rain jackets"],
        after: "The boat ride leaves at ten on Saturday, so breakfast has to be early.",
      },
      mail: {
        labels: ["Home", "Trips"],
        rows: [
          { from: "Jamie", subject: "Photos from Saturday", snippet: "The one by the pier came out best" },
          { from: "Mom", subject: "Dinner on Sunday?", snippet: "Come at seven, I'm making stew" },
          { from: "City library", subject: "Your book is ready", snippet: "It is held at the front desk" },
          { from: "Harbor Ferries", subject: "Your tickets", snippet: "Two seats, Saturday at ten" },
          { from: "Lee", subject: "Shelf measurements", snippet: "The wall is 92 centimetres wide" },
          { from: "Garden club", subject: "Seed swap", snippet: "Bring what you have spare" },
        ],
        arrivals: [
          { from: "Riverside Tiles", subject: "Your samples are on the way", snippet: "Three colours, arriving Thursday" },
          { from: "Jamie", subject: "Re: Photos from Saturday", snippet: "Can you send the pier one too?" },
        ],
        body: ["Hi Alex,", "Here are the photos from Saturday. The one by the pier came out best, so I put it first.", "See you next week."],
      },
      calendar: {
        calendars: ["Personal", "Family", "Garden"],
        organization: "Team",
        events: ["Dentist", "Swimming", "Lunch with Jamie", "Electrician", "Choir practice", "Library return", "Train to the coast", "Seed swap", "Team check-in"],
      },
      market: [
        { title: "Recipe box", description: "Keeps your recipes and turns them into a shopping list.", developer: "Maple Studio" },
        { title: "Trip planner", description: "Gathers bookings from mail into one timeline.", developer: "North Pier" },
        { title: "Plant care", description: "Reminds you when each plant needs water.", developer: "Fern Works" },
        { title: "Calm voice", description: "A slow, quiet voice for reading long texts.", developer: "Maple Studio" },
        { title: "Receipt reader", description: "Reads a photo of a receipt into a table.", developer: "Paper Kite" },
        { title: "Kind editor", description: "A persona that reviews your writing gently.", developer: "Fern Works" },
      ],
    },
    org: { team: "App team" },
    fragments: { code: "Run the tests the change reaches", older: "When asked to fix a bug, fix it right away in the room.", gpu: { llm: "Text", brain: "Brain", voice: "Voice", eye: "Vision" } },
  },
  ko: {
    ui: {
      search: "검색…",
      sections: { admin: "시스템 서비스", apps: "애플리케이션", room: "대화방", agents: "에이전트" },
      groups: { supervisor: "감독관", role: "역할" },
      screens: { db: "DB", documents: "문서 뷰어", pipelines: "파이프라인", monitor: "모니터", org: "플랫폼", catalogue: "마켓플레이스", research: "리서치", brain: "브레인", siren: "캐시 사이렌", remote: "원격" },
      appScreens: { project: "프로젝트", drive: "드라이브", theater: "극장", mail: "메일", calendar: "캘린더", note: "노트" },
      side: { notices: "알림", todo: "TODO", artifacts: "아티팩트" },
      talk: { states: { listening: "듣는 중", thinking: "생각하는 중", speaking: "말하는 중" }, times: { quiet: "침묵 {seconds}초", hearing: "글자 변환 {seconds}초", thinking: "생각 {seconds}초", voice: "목소리 {seconds}초", play: "재생 {seconds}초", total: "합계 {seconds}초" } },
      pipeline: { title: "파이프라인", tabs: { pipelines: "파이프라인", checks: "확인" }, kinds: { work: "에이전트", instruction: "지시", tool: "툴 호출", review: "감독관 검토", check: "검사", join: "합류" }, ports: { pass: "통과", fail: "실패", sendBack: "되돌리기" }, wireMax: "{when} · 최대 {max}회", version: "버전 {version}", latest: "버전 {version} (최신)", defaultBadge: "기본", sharedBadge: "공용", addNode: "노드 추가" },
      research: { tabs: { queue: "대기열", topics: "토픽", sources: "출처", presets: "프리셋", settings: "설정" }, editTitle: "{name} 프리셋 편집", basic: "기본", structure: "구조", mindMap: "마인드맵", addNode: "노드 추가", subject: "조사 대상", optional: "선택 노드", linkLabel: "관계", optionalHint: "선택", remove: "삭제", cancel: "취소", save: "저장" },
      drive: { space: "BMO 드라이브", usage: "{quota} 중 {used}", bookmarks: "북마크", shared: "공유받은 항목", name: "이름", modified: "수정한 날짜", size: "크기", details: "자세히", chosen: "{n}개 항목 · {name} 선택" },
      theater: { season: "시즌 {n}", nextEpisode: "다음 에피소드", watched: "다 봄" },
      monitor: { title: "모니터", tabs: { devices: "기기", nodes: "노드", services: "서비스", logs: "로그" }, columns: { node: "노드", kind: "연결 방식", state: "상태", ownership: "소유", account: "소유 계정" }, kinds: { local: "로컬", hub: "Jake", ssh: "SSH" }, states: { connected: "연결됨", disconnected: "연결 끊김" }, ownership: { all: "전체", shared: "공용", personal: "개인" } },
      platform: { me: "나", all: "전체", groups: { organization: "조직", agents: "에이전트", services: "서비스", policies: "정책" }, pages: { catalogue: "직책·종류", invites: "초대", operations: "배포·알림", chart: "조직도", people: "사용자", agents: "에이전트", repositories: "저장소", memory: "조직 기억", supply: "모델·공급", apps: "앱·도구·스킬", storage: "아티팩트 저장", mail: "메일", security: "인증", credentials: "자격 증명", agentPolicies: "에이전트 정책", usePolicies: "사용 정책" }, tabs: { agents: "에이전트", instructions: "지침", rest: "자동 휴식 시간" } },
      apps: { on: "켬", off: "끔", followAbove: "상위 조직 설정 사용", followsOn: "상위 조직 설정 사용 · 켬", own: "개별 설정", decided: "조직에서 관리" },
      message: "메시지",
      typing: "입력 중…",
      took: "{time} 소요",
      thinking: "생각하는 중",
      todo: { title: "TODO", search: "검색", all: "전체", states: { pending: "결재", waiting: "대기", running: "진행 중", deploy: "배포 대기", deploying: "배포 중", held: "보류", merged: "병합됨", dropped: "폐기", done: "완료" }, empty: { pending: "결재할 요청 없음", waiting: "대기 중인 항목 없음", running: "진행 중인 항목 없음", deploying: "배포 중인 항목 없음", held: "보류한 항목 없음", merged: "병합된 항목 없음", dropped: "폐기한 항목 없음", done: "완료된 항목 없음" } },
      deploy: { running: "배포 중", build: "빌드" },
      log: { start: "시작", text: "텍스트", tool: "툴 호출", context: "컨텍스트", note: "메모", end: "끝", uptime: "업타임 {time}", running: "실행 중 {time}", done: "완료" },
      agents: { columns: { agent: "에이전트", role: "역할", state: "상태", road: "공급자 · 모델", enabled: "사용" }, on: "켬", roads: "경로", roadsHint: "위에서부터 사용할 수 있는 첫 번째 경로로 실행합니다.", roadAdd: "경로 추가" },
      usage: { session: "세션", weekly: "주간" },
      brain: {
        title: "브레인",
        brain: "브레인",
        view: "보기",
        memories: "기억",
        search: "검색어",
        index: { layers: "레이어", subjects: "대상", types: "유형" },
        fields: { type: "유형", text: "본문", layer: "레이어", status: "상태", importance: "중요", validFrom: "유효 시작일", lineage: "버전 이력", use: "사용 빈도", subjects: "대상", writer: "작성자" },
        active: "활성",
        superseded: "대체됨",
        memoryHead: "기억 #{id} · {type}",
        versionOf: "{of}개 중 {n}번째 버전",
        useLine: "사용 {uses}회 · 중요도 {importance}",
        types: { tip: "요령", check: "점검", fact: "사실", situation: "상황 규칙", promise: "약속" },
      },
      artifact: { title: "아티팩트", contents: "목차", refs: "참조 페이지 0", noRefs: "참조 페이지 없음" },
      duration: { s: "{s}초", ms: "{m}분 {s}초" },
      project: { overview: "개요", notices: "알림", todo: "TODO", items: "항목", mine: "내 프로젝트" },
      note: { search: "검색", bookmarks: "북마크", mine: "내 노트", shared: "공유받은 노트", trash: "휴지통", edited: "{time} 수정", saving: "저장 중…", saved: "저장됨" },
      mail: { inbox: "받은편지함", starred: "별표", sent: "보낸편지함", drafts: "임시보관함", spam: "스팸", trash: "휴지통", labels: "라벨", search: "메일 검색", compose: "편지쓰기" },
      calendar: { today: "오늘", week: "주", newEvent: "새 일정", allDay: "종일", mine: "내 일정", organization: "조직 일정" },
      market: {
        company: "회사",
        public: "공개",
        search: "플러그인 검색",
        share: "플러그인 공유",
        fromRepo: "저장소에서 설치",
        fromRegistry: "레지스트리에서 설치",
        category: "모든 카테고리",
        contents: "모든 종류",
        scope: "모든 공유 대상",
        sort: "인기순",
        kinds: { app: "앱", skill: "스킬", mcp: "MCP", persona: "페르소나", memory: "기억 묶음", voice: "음성" },
      },
    },
    owner: "Alex",
    rooms: { family: "가족 단톡방", study: "스터디 모임", folder: "업무" },
    supervisors: ["노바", "보리"],
    hero: {
      variants: [
        { request: "노트 붙여넣기 하면 줄바꿈이 사라져. 고쳐 줘.", title: "노트 붙여넣기 줄바꿈 유지", area: "note", effect: "이제 노트에 붙여넣어도 줄바꿈이 그대로예요." },
        { request: "캘린더 주간 보기에 공휴일도 보여 줘.", title: "캘린더 주간 보기 공휴일 표시", area: "calendar", effect: "이제 캘린더 주간 보기에 공휴일이 보여요." },
        { request: "드라이브 파일을 크기순으로 정렬하게 해 줘.", title: "드라이브 파일 크기순 정렬", area: "drive", effect: "이제 드라이브 파일을 크기순으로 정렬할 수 있어요." },
        { request: "메일 폴더를 통째로 읽음 표시할 수 있게 해 줘.", title: "메일 폴더 전체 읽음 표시", area: "mail", effect: "이제 폴더의 메일을 한 번에 읽음으로 표시할 수 있어요." },
        { request: "노트를 목록 맨 위에 고정할 수 있게 해 줘.", title: "노트 맨 위 고정", area: "note", effect: "이제 고정한 노트가 목록 맨 위에 남아요." },
        { request: "드라이브 공유 링크에 만료일을 고를 수 있게 해 줘.", title: "드라이브 공유 링크 만료일 선택", area: "drive", effect: "이제 링크를 공유할 때 만료일을 고를 수 있어요." },
      ],
      filed: "#{n}번으로 올렸어요. {agent} 담당이에요.",
      shipped: "#{n} 배포됐어요. {effect}",
      other: "bmo-agency",
    },
    talk: ["이번 토요일 오후에 시간 있어?", "토요일은 두 시에 치과가 있고, 그다음에는", "아, 일요일로 다시 봐 줘.", "일요일은 종일 비어 있어요. 오후를 잡아 둘까요?"],
    messengers: { discord: ["게임 길드", "오픈소스 모임"], trip: "여행 준비", people: ["엄마", "지민"], group: ["내일 저녁 몇 시에 먹어?", "일곱 시요. 가족 캘린더에 넣어 뒀어요.", "내가 디저트 사 갈게.", "올 때 빵 좀 사 올 사람?", "빵은 가족 공유 노트에 적어 뒀어요."] },
    nodes: ["집 서버", "데스크톱", "빌린 서버", "노트북"],
    pipelineNodes: ["계획", "구현", "검사", "검토"],
    researchMap: { nodes: ["바뀐 점", "업데이트 방법", "알려진 문제", "영향 받는 사람", "수치"], link: "이어짐" },
    drive: { folder: "가족 여행", other: "요리법", names: ["사진", "바닷가.jpg", "뱃놀이.mp4", "승차권.pdf", "짐 목록.csv", "일정.txt"] },
    theater: { title: "텃밭 일기", episodes: ["씨 뿌리는 날", "첫 새싹", "장마 주간", "수확"] },
    night: {
      titles: {
        1301: "노트 붙여넣기 줄바꿈 유지",
        1302: "노트 태그로 찾기",
        1303: "노트 글자 수 표시",
        1304: "최근 메시지 순으로 대화방 정렬",
        1305: "휴대폰 제목 표시줄의 배포 표시",
        1306: "캘린더 주간 보기 공휴일 표시",
        1307: "드라이브 공유 링크 만료일 선택",
        1308: "메일 보낸 뒤 10초 안에 되돌리기",
        1309: "메일 도메인 갱신",
        1310: "음성 브리핑 재생 속도 조절",
        1311: "이번 주 논문 요약 문서",
        1312: "디자인팀 콘솔 초대",
      },
    },
    lesson: {
      stored: "When changing paste in bmo-note's editor, add a browser test that pastes a block of several lines.",
      reading: "bmo-note 에디터의 붙여넣기를 바꿀 때는 여러 줄을 붙여넣는 브라우저 테스트를 함께 추가한다.",
      others: [
        { type: "fact", text: "Alex는 긴 문서보다 세 줄 요약을 먼저 원한다.", layer: "people", importance: 9, from: "2026-11-11" },
        { type: "situation", text: "버그를 고쳐 달라는 말을 들으면 바로 TODO로 올린다.", layer: "work", importance: 8, from: "2026-10-03" },
        { type: "check", text: "닫기 전에 bmo-web의 휴대폰 너비 브라우저 테스트를 돌린다.", layer: "work", importance: 7, from: "2026-09-28" },
        { type: "promise", text: "치과 가기 30분 전에 Alex에게 한 번 더 알려 준다.", layer: "people", importance: 8, from: "2026-11-20" },
        { type: "fact", text: "Alex는 아침 7시에 달리기를 한다.", layer: "people", importance: 6, from: "2026-10-21" },
      ],
      passed: "1 pass · 0 fail",
    },
    limits: {
      moved: "다음 경로 Codex · gpt-5.6로 넘어감: Claude Code가 한도로 막힘",
      handoff: "인계 메모 · 한 일: 붙여넣기 수정 · 남은 일: 테스트 1개",
      started: "항목 #1290 · bmo-note · 노트 붙여넣기 줄바꿈 유지",
    },
    job: {
      describe: ["붙여넣은 블록의 줄바꿈 유지", "새 브라우저 테스트 실행", "바뀐 곳이 닿는 검사 실행"],
    },
    everyday: {
      project: {
        list: [
          { name: "집 수리", line: "노바: 타일 색 세 가지를 나란히 놓았어요.", next: "노바: 전기 기사님은 목요일에 오실 수 있대요." },
          { name: "텃밭 계획", line: "보리: 씨앗 목록을 정리했어요.", next: "보리: 씨앗 목록에 바질을 넣었어요." },
          { name: "가족 여행", line: "지민: 바닷가 근처에 숙소를 찾았어.", next: "노바: 기차 시간을 노트에 적어 뒀어요." },
          { name: "스터디 모임", line: "보리: 다음 모임은 금요일이에요.", next: "보리: 이번 주 읽을거리를 공유했어요." },
        ],
        talk: ["부엌은 어디까지 됐어?", "조리대 치수는 쟀어요. 지금은 타일 색 세 가지를 비교 중이고, 다음은 전기 기사 예약이에요.", "좋아. 기사님 오는 날 오전은 비워 둘게."],
        goals: [{ title: "봄까지 부엌 마치기", items: ["조리대 치수 재기", "타일 색 세 가지 비교", "전기 기사 예약"] }, { title: "현관 정리", items: ["신발 선반 도안", "걸이 사 오기"] }],
      },
      note: {
        bookmark: "짐 목록",
        folders: ["집", "요리법", "여행"],
        notes: ["짐 목록", "타일 색", "선반 치수", "국 끓일 거리"],
        shared: "주말에 할 일",
        title: "바닷가 여행",
        intro: "바닷가에서 이틀 밤. 금요일 점심 먹고 떠나서 일요일 저녁에 돌아온다.",
        heading: "떠나기 전에",
        checks: ["기차표 예매", "옆집에 화분 물 부탁", "카메라 충전", "비옷 챙기기"],
        after: "토요일 뱃놀이가 10시에 출발하니 아침은 일찍 먹어야 한다.",
      },
      mail: {
        labels: ["집", "여행"],
        rows: [
          { from: "지민", subject: "토요일 사진", snippet: "선착장에서 찍은 게 제일 잘 나왔어" },
          { from: "엄마", subject: "일요일 저녁 먹을래?", snippet: "7시에 와, 찌개 끓일게" },
          { from: "시립도서관", subject: "예약하신 책이 도착했습니다", snippet: "안내 데스크에 보관 중입니다" },
          { from: "포구 여객선", subject: "승선권 안내", snippet: "토요일 10시, 좌석 두 개" },
          { from: "민호", subject: "선반 치수", snippet: "벽 너비가 92센티야" },
          { from: "텃밭 모임", subject: "씨앗 나눔", snippet: "남는 씨앗 가져오세요" },
        ],
        arrivals: [{ from: "강변타일", subject: "샘플을 보냈습니다", snippet: "색 세 가지, 목요일 도착" }, { from: "지민", subject: "Re: 토요일 사진", snippet: "선착장 사진도 보내 줄래?" }],
        body: ["알렉스에게,", "토요일 사진 보내. 선착장에서 찍은 게 제일 잘 나와서 맨 앞에 뒀어.", "다음 주에 보자."],
      },
      calendar: { calendars: ["개인", "가족", "텃밭"], organization: "팀", events: ["치과", "수영", "지민과 점심", "전기 기사", "합창 연습", "도서 반납", "바닷가행 기차", "씨앗 나눔", "팀 점검"] },
      market: [
        { title: "요리 상자", description: "요리법을 모아 두고 장보기 목록을 만들어 줍니다.", developer: "단풍공방" },
        { title: "여행 일정표", description: "메일의 예약 내역을 한 흐름으로 모읍니다.", developer: "북쪽부두" },
        { title: "화분 돌보기", description: "화분마다 물 줄 때를 알려 줍니다.", developer: "고사리작업실" },
        { title: "차분한 목소리", description: "긴 글을 느리고 조용하게 읽어 주는 음성입니다.", developer: "단풍공방" },
        { title: "영수증 읽기", description: "영수증 사진을 표로 옮깁니다.", developer: "종이연" },
        { title: "다정한 편집자", description: "글을 부드럽게 다듬어 주는 페르소나입니다.", developer: "고사리작업실" },
      ],
    },
    org: { team: "앱개발팀" },
    fragments: { code: "바뀐 곳이 닿는 테스트 실행", older: "버그를 고쳐 달라는 말을 들으면 대화방에서 바로 고친다.", gpu: { llm: "텍스트", brain: "브레인", voice: "음성", eye: "비전" } },
  },
  ja: {
    ui: {
      search: "検索…",
      sections: { admin: "システムサービス", apps: "アプリケーション", room: "ルーム", agents: "エージェント" },
      groups: { supervisor: "スーパーバイザー", role: "ロール" },
      screens: { db: "DB", documents: "ドキュメントビューアー", pipelines: "パイプライン", monitor: "モニター", org: "プラットフォーム", catalogue: "マーケットプレイス", research: "リサーチ", brain: "ブレイン", siren: "キャッシュサイレン", remote: "リモート" },
      appScreens: { project: "Projects", drive: "ファイル", theater: "シアター", mail: "メール", calendar: "カレンダー", note: "ノート" },
      side: { notices: "通知", todo: "TODO", artifacts: "アーティファクト" },
      talk: { states: { listening: "聞き取り中", thinking: "考え中", speaking: "発話中" }, times: { quiet: "無音 {seconds}秒", hearing: "文字起こし {seconds}秒", thinking: "思考 {seconds}秒", voice: "音声 {seconds}秒", play: "再生 {seconds}秒", total: "合計 {seconds}秒" } },
      pipeline: { title: "パイプライン", tabs: { pipelines: "パイプライン", checks: "チェック" }, kinds: { work: "エージェント", instruction: "指示", tool: "ツール呼び出し", review: "スーパーバイザーのレビュー", check: "チェック", join: "合流" }, ports: { pass: "合格", fail: "不合格", sendBack: "差し戻し" }, wireMax: "{when} · 最大 {max} 回", version: "バージョン {version}", latest: "バージョン {version}(最新)", defaultBadge: "既定", sharedBadge: "共用", addNode: "ノードを追加" },
      research: { tabs: { queue: "キュー", topics: "トピック", sources: "出典", presets: "プリセット", settings: "設定" }, editTitle: "プリセット {name} を編集", basic: "基本", structure: "構成", mindMap: "マインドマップ", addNode: "ノードを追加", subject: "調査対象", optional: "任意ノード", linkLabel: "関係", optionalHint: "任意", remove: "削除", cancel: "キャンセル", save: "保存" },
      drive: { space: "BMO ドライブ", usage: "{quota} 中 {used}", bookmarks: "ブックマーク", shared: "共有アイテム", name: "名前", modified: "更新日時", size: "サイズ", details: "詳細", chosen: "{n} 個の項目 · {name} を選択" },
      theater: { season: "シーズン {n}", nextEpisode: "次のエピソード", watched: "視聴済み" },
      monitor: { title: "モニター", tabs: { devices: "デバイス", nodes: "ノード", services: "サービス", logs: "ログ" }, columns: { node: "ノード", kind: "接続方式", state: "状態", ownership: "所有", account: "所有アカウント" }, kinds: { local: "ローカル", hub: "Jake", ssh: "SSH" }, states: { connected: "接続済み", disconnected: "切断" }, ownership: { all: "すべて", shared: "共用", personal: "個人" } },
      platform: { me: "自分", all: "全体", groups: { organization: "組織", agents: "エージェント", services: "サービス", policies: "ポリシー" }, pages: { catalogue: "役職・種類", invites: "招待", operations: "デプロイ・通知", chart: "組織図", people: "ユーザー", agents: "エージェント", repositories: "リポジトリ", memory: "組織の記憶", supply: "モデル・供給", apps: "アプリ・ツール・スキル", storage: "アーティファクトの保存", mail: "メール", security: "認証", credentials: "認証情報", agentPolicies: "エージェントポリシー", usePolicies: "利用ポリシー" }, tabs: { agents: "エージェント", instructions: "指示", rest: "自動休憩時間" } },
      apps: { on: "オン", off: "オフ", followAbove: "上位組織の設定を使用", followsOn: "上位組織の設定を使用 · オン", own: "個別に設定", decided: "組織が設定" },
      message: "メッセージ",
      typing: "入力中…",
      took: "所要時間 {time}",
      thinking: "考え中",
      todo: { title: "TODO", search: "検索", all: "すべて", states: { pending: "承認", waiting: "待機", running: "進行中", deploy: "デプロイ待ち", deploying: "デプロイ中", held: "保留", merged: "統合済み", dropped: "破棄済み", done: "完了" }, empty: { pending: "承認待ちの依頼なし", waiting: "待機中の項目なし", running: "進行中の項目なし", deploying: "デプロイ中の項目なし", held: "保留した項目なし", merged: "統合された項目なし", dropped: "破棄された項目なし", done: "完了した項目なし" } },
      deploy: { running: "デプロイ中", build: "ビルド" },
      log: { start: "開始", text: "テキスト", tool: "ツール呼び出し", context: "コンテキスト", note: "メモ", end: "終了", uptime: "稼働時間 {time}", running: "実行中 {time}", done: "完了" },
      agents: { columns: { agent: "エージェント", role: "ロール", state: "状態", road: "プロバイダー · モデル", enabled: "使用" }, on: "オン", roads: "経路", roadsHint: "上から順に、使える最初の経路で実行します。", roadAdd: "経路を追加" },
      usage: { session: "セッション", weekly: "週間" },
      brain: {
        title: "ブレイン",
        brain: "ブレイン",
        view: "表示",
        memories: "記憶",
        search: "検索語",
        index: { layers: "レイヤー", subjects: "対象", types: "種類" },
        fields: { type: "種類", text: "本文", layer: "レイヤー", status: "状態", importance: "重要", validFrom: "有効開始", lineage: "バージョン履歴", use: "使用状況", subjects: "対象", writer: "書き手" },
        active: "有効",
        superseded: "置き換え済み",
        memoryHead: "記憶 #{id} · {type}",
        versionOf: "{of}件中 {n}番目のバージョン",
        useLine: "使用 {uses}回 · 重要度 {importance}",
        types: { tip: "コツ", check: "点検", fact: "事実", situation: "状況ルール", promise: "約束" },
      },
      artifact: { title: "アーティファクト", contents: "目次", refs: "参照ページ 0", noRefs: "参照ページなし" },
      duration: { s: "{s}秒", ms: "{m}分{s}秒" },
      project: { overview: "Overview", notices: "Notices", todo: "TODO", items: "Items", mine: "My projects" },
      note: { search: "検索", bookmarks: "ブックマーク", mine: "マイノート", shared: "共有されたノート", trash: "ゴミ箱", edited: "{time} に編集", saving: "保存中…", saved: "保存済み" },
      mail: { inbox: "受信トレイ", starred: "スター付き", sent: "送信済み", drafts: "下書き", spam: "迷惑メール", trash: "ゴミ箱", labels: "ラベル", search: "メールを検索", compose: "作成" },
      calendar: { today: "今日", week: "週", newEvent: "新しい予定", allDay: "終日", mine: "マイ予定", organization: "組織の予定" },
      market: {
        company: "会社",
        public: "公開",
        search: "プラグインを探す",
        share: "プラグインを共有",
        fromRepo: "リポジトリからインストール",
        fromRegistry: "レジストリからインストール",
        category: "すべてのカテゴリー",
        contents: "すべての種類",
        scope: "すべての共有先",
        sort: "人気順",
        kinds: { app: "アプリ", skill: "スキル", mcp: "MCP", persona: "ペルソナ", memory: "記憶パック", voice: "音声" },
      },
    },
    owner: "Alex",
    rooms: { family: "家族のグループ", study: "勉強会", folder: "仕事" },
    supervisors: ["ソラ", "モカ"],
    hero: {
      variants: [
        { request: "ノートに貼り付けると改行が消えます。直してください。", title: "貼り付け時の改行を保つ", area: "note", effect: "ノートに貼り付けても改行がそのまま残るようになりました。" },
        { request: "カレンダーの週表示に祝日も出してください。", title: "週表示に祝日を表示", area: "calendar", effect: "カレンダーの週表示に祝日が出るようになりました。" },
        { request: "ドライブのファイルをサイズ順に並べられるようにしてください。", title: "ファイルをサイズ順に並べる", area: "drive", effect: "ドライブのファイルをサイズ順に並べられるようになりました。" },
        { request: "メールのフォルダーをまとめて既読にできるようにしてください。", title: "フォルダーをまとめて既読に", area: "mail", effect: "フォルダーのメールをまとめて既読にできるようになりました。" },
        { request: "ノートを一覧の先頭に固定できるようにしてください。", title: "ノートを先頭に固定", area: "note", effect: "固定したノートが一覧の先頭に残るようになりました。" },
        { request: "ドライブの共有リンクに有効期限を付けられるようにしてください。", title: "共有リンクの有効期限", area: "drive", effect: "リンクを共有するときに有効期限を選べるようになりました。" },
      ],
      filed: "#{n} として登録しました。{agent} が担当します。",
      shipped: "#{n} をデプロイしました。{effect}",
      other: "bmo-agency",
    },
    talk: ["今週の土曜の午後は空いてる？", "土曜は二時に歯医者があって、そのあとは", "あ、日曜で見て。", "日曜は一日空いています。午後を押さえておきますか？"],
    messengers: { discord: ["ゲームギルド", "オープンソースの会"], trip: "旅行の準備", people: ["母", "ひなた"], group: ["明日の夕飯は何時？", "七時だよ。家族のカレンダーに入れておいた。", "デザートは私が持っていくね。", "帰りにパンを買える人いる？", "パンは家族の共有ノートに書いておいたよ。"] },
    nodes: ["自宅サーバー", "デスクトップ", "レンタルサーバー", "ノートパソコン"],
    pipelineNodes: ["計画", "実装", "検査", "レビュー"],
    researchMap: { nodes: ["変更点", "更新の手順", "既知の問題", "影響を受ける人", "数値"], link: "つながる" },
    drive: { folder: "家族旅行", other: "レシピ", names: ["写真", "海辺.jpg", "舟遊び.mp4", "切符.pdf", "持ち物.csv", "予定.txt"] },
    theater: { title: "家庭菜園日記", episodes: ["種まきの日", "最初の芽", "長雨の週", "収穫"] },
    night: {
      titles: {
        1301: "貼り付け時の改行を保つ",
        1302: "タグでノートを検索",
        1303: "ノートの文字数を表示",
        1304: "最新メッセージ順にルームを並べる",
        1305: "スマホのタイトルバーにデプロイ表示",
        1306: "週表示に祝日を表示",
        1307: "共有リンクの有効期限",
        1308: "送信から 10 秒以内の取り消し",
        1309: "メールドメインの更新",
        1310: "音声ブリーフィングの再生速度",
        1311: "今週の論文のまとめ",
        1312: "デザインチームの招待",
      },
    },
    lesson: {
      stored: "When changing paste in bmo-note's editor, add a browser test that pastes a block of several lines.",
      reading: "bmo-note のエディターの貼り付けを変えるときは、複数行を貼り付けるブラウザーテストも追加する。",
      others: [
        { type: "fact", text: "Alex は長い文書より先に 3 行の要約を求める。", layer: "people", importance: 9, from: "2026-11-11" },
        { type: "situation", text: "バグを直してと言われたら、すぐ TODO に登録する。", layer: "work", importance: 8, from: "2026-10-03" },
        { type: "check", text: "閉じる前に bmo-web のスマホ幅のブラウザーテストを実行する。", layer: "work", importance: 7, from: "2026-09-28" },
        { type: "promise", text: "歯医者の 30 分前に Alex にもう一度知らせる。", layer: "people", importance: 8, from: "2026-11-20" },
        { type: "fact", text: "Alex は朝 7 時にランニングをする。", layer: "people", importance: 6, from: "2026-10-21" },
      ],
      passed: "1 pass · 0 fail",
    },
    limits: {
      moved: "次の経路 Codex · gpt-5.6 に移動: Claude Code が上限で止まっています",
      handoff: "引き継ぎメモ · 済み: 貼り付けの修正 · 残り: テスト 1 件",
      started: "項目 #1290 · bmo-note · 貼り付け時の改行を保つ",
    },
    job: {
      describe: ["貼り付けたブロックの改行を保つ", "新しいブラウザーテストを実行", "変更が届く範囲のチェックを実行"],
    },
    everyday: {
      project: {
        list: [
          { name: "家のリフォーム", line: "ソラ：タイルの色を三つ並べました。", next: "ソラ：電気工事は木曜日に来られるそうです。" },
          { name: "菜園の計画", line: "モカ：種のリストができました。", next: "モカ：種のリストにバジルを足しました。" },
          { name: "家族旅行", line: "はる：浜の近くに部屋が見つかったよ。", next: "ソラ：電車の時刻をノートに書きました。" },
          { name: "勉強会", line: "モカ：次の集まりは金曜日です。", next: "モカ：今週の資料を共有しました。" },
        ],
        talk: ["台所はどこまで進んだ？", "調理台の寸法は測りました。今はタイルの色を三つ比べています。次は電気工事の予約です。", "いいね。その日の午前は空けておくよ。"],
        goals: [{ title: "春までに台所を仕上げる", items: ["調理台の寸法を測る", "タイルの色を三つ比べる", "電気工事を予約する"] }, { title: "玄関の片づけ", items: ["靴棚の図を描く", "フックを買う"] }],
      },
      note: {
        bookmark: "持ち物リスト",
        folders: ["家", "レシピ", "旅行"],
        notes: ["持ち物リスト", "タイルの色", "棚の寸法", "スープの案"],
        shared: "週末の用事",
        title: "海辺への旅行",
        intro: "海のそばで二泊。金曜の昼食後に出て、日曜の夕方に帰る。",
        heading: "出発の前に",
        checks: ["電車の切符を取る", "隣の人に水やりを頼む", "カメラを充電する", "雨具を詰める"],
        after: "土曜の船は十時発なので、朝食は早めに。",
      },
      mail: {
        labels: ["家", "旅行"],
        rows: [
          { from: "はる", subject: "土曜の写真", snippet: "桟橋の一枚がいちばんよく撮れた" },
          { from: "母", subject: "日曜の夕飯どう？", snippet: "七時においで、煮込みを作るから" },
          { from: "市立図書館", subject: "予約の本が届きました", snippet: "受付でお預かりしています" },
          { from: "港の連絡船", subject: "乗船券のご案内", snippet: "土曜十時、二席" },
          { from: "りく", subject: "棚の寸法", snippet: "壁の幅は92センチ" },
          { from: "菜園の会", subject: "種の交換会", snippet: "余った種をお持ちください" },
        ],
        arrivals: [{ from: "川辺タイル", subject: "見本を発送しました", snippet: "三色、木曜に届きます" }, { from: "はる", subject: "Re: 土曜の写真", snippet: "桟橋の写真も送ってくれる？" }],
        body: ["アレックスへ、", "土曜の写真を送るね。桟橋の一枚がよく撮れていたので最初にしたよ。", "また来週。"],
      },
      calendar: { calendars: ["個人", "家族", "菜園"], organization: "チーム", events: ["歯医者", "水泳", "はるとランチ", "電気工事", "合唱の練習", "本の返却", "海辺行きの電車", "種の交換会", "チーム確認"] },
      market: [
        { title: "レシピ箱", description: "レシピをまとめて、買い物リストを作ります。", developer: "かえで工房" },
        { title: "旅の予定表", description: "メールの予約を一つの流れに集めます。", developer: "北の桟橋" },
        { title: "植物の世話", description: "鉢ごとに水やりの時期を知らせます。", developer: "しだ作業室" },
        { title: "静かな声", description: "長い文章をゆっくり読み上げる音声です。", developer: "かえで工房" },
        { title: "レシート読み取り", description: "レシートの写真を表にします。", developer: "紙の凧" },
        { title: "やさしい編集者", description: "文章をおだやかに直すペルソナです。", developer: "しだ作業室" },
      ],
    },
    org: { team: "アプリ開発チーム" },
    fragments: { code: "変更が届く範囲のテストを実行", older: "バグを直してと言われたら、ルームですぐに直す。", gpu: { llm: "テキスト", brain: "ブレイン", voice: "音声", eye: "ビジョン" } },
  },
  zh: {
    ui: {
      search: "搜索…",
      sections: { admin: "系统服务", apps: "应用", room: "房间", agents: "智能体" },
      groups: { supervisor: "主管", role: "角色" },
      screens: { db: "DB", documents: "文档查看器", pipelines: "流水线", monitor: "监控", org: "平台", catalogue: "插件市场", research: "调研", brain: "大脑", siren: "缓存警报", remote: "远程" },
      appScreens: { project: "Projects", drive: "文件", theater: "影院", mail: "邮件", calendar: "日历", note: "笔记" },
      side: { notices: "通知", todo: "TODO", artifacts: "工件" },
      talk: { states: { listening: "正在听", thinking: "正在思考", speaking: "正在说" }, times: { quiet: "静音 {seconds}秒", hearing: "转写 {seconds}秒", thinking: "思考 {seconds}秒", voice: "语音 {seconds}秒", play: "播放 {seconds}秒", total: "合计 {seconds}秒" } },
      pipeline: { title: "流水线", tabs: { pipelines: "流水线", checks: "检查" }, kinds: { work: "智能体", instruction: "指令", tool: "工具调用", review: "监督者审查", check: "检查", join: "汇合" }, ports: { pass: "通过", fail: "未通过", sendBack: "退回" }, wireMax: "{when} · 最多 {max} 次", version: "版本 {version}", latest: "版本 {version}(最新)", defaultBadge: "默认", sharedBadge: "公用", addNode: "添加节点" },
      research: { tabs: { queue: "队列", topics: "主题", sources: "来源", presets: "预设", settings: "设置" }, editTitle: "编辑预设 {name}", basic: "基本", structure: "结构", mindMap: "思维导图", addNode: "添加节点", subject: "调查对象", optional: "可选节点", linkLabel: "关系", optionalHint: "可选", remove: "删除", cancel: "取消", save: "保存" },
      drive: { space: "BMO 云盘", usage: "已用 {used}，共 {quota}", bookmarks: "书签", shared: "与我共享", name: "名称", modified: "修改日期", size: "大小", details: "详细信息", chosen: "{n} 个项目 · 已选择 {name}" },
      theater: { season: "第 {n} 季", nextEpisode: "下一集", watched: "已看完" },
      monitor: { title: "监控", tabs: { devices: "设备", nodes: "节点", services: "服务", logs: "日志" }, columns: { node: "节点", kind: "连接方式", state: "状态", ownership: "归属", account: "所属账号" }, kinds: { local: "本地", hub: "Jake", ssh: "SSH" }, states: { connected: "已连接", disconnected: "已断开" }, ownership: { all: "全部", shared: "公用", personal: "个人" } },
      platform: { me: "我", all: "全部", groups: { organization: "组织", agents: "智能体", services: "服务", policies: "策略" }, pages: { catalogue: "职务·类型", invites: "邀请", operations: "部署与通知", chart: "组织架构图", people: "用户", agents: "智能体", repositories: "仓库", memory: "组织记忆", supply: "模型与供给", apps: "应用·工具·技能", storage: "制品存储", mail: "邮件", security: "身份验证", credentials: "凭据", agentPolicies: "代理策略", usePolicies: "使用策略" }, tabs: { agents: "智能体", instructions: "指令", rest: "自动休息时间" } },
      apps: { on: "开启", off: "关闭", followAbove: "使用上级设置", followsOn: "使用上级设置 · 开启", own: "单独设置", decided: "由组织设定" },
      message: "消息",
      typing: "正在输入…",
      took: "耗时{time}",
      thinking: "正在思考",
      todo: { title: "TODO", search: "搜索", all: "全部", states: { pending: "审批", waiting: "等待", running: "进行中", deploy: "等待部署", deploying: "部署中", held: "暂缓", merged: "已合并", dropped: "已丢弃", done: "完成" }, empty: { pending: "无待审批的请求", waiting: "无等待中的条目", running: "无进行中的条目", deploying: "无部署中的条目", held: "无暂缓条目", merged: "无已合并条目", dropped: "无已丢弃条目", done: "无已完成条目" } },
      deploy: { running: "部署中", build: "构建" },
      log: { start: "开始", text: "文本", tool: "工具调用", context: "上下文", note: "备注", end: "结束", uptime: "运行时长 {time}", running: "运行中 {time}", done: "完成" },
      agents: { columns: { agent: "智能体", role: "角色", state: "状态", road: "提供商 · 模型", enabled: "使用" }, on: "开", roads: "路径", roadsHint: "从上往下，使用第一个可用的路径。", roadAdd: "添加路径" },
      usage: { session: "会话", weekly: "每周" },
      brain: {
        title: "大脑",
        brain: "大脑",
        view: "视图",
        memories: "记忆",
        search: "搜索词",
        index: { layers: "层", subjects: "对象", types: "类型" },
        fields: { type: "类型", text: "正文", layer: "层", status: "状态", importance: "重要", validFrom: "生效时间", lineage: "版本历史", use: "使用情况", subjects: "对象", writer: "写入者" },
        active: "有效",
        superseded: "已取代",
        memoryHead: "记忆 #{id} · {type}",
        versionOf: "第 {n} 个版本，共 {of} 个",
        useLine: "使用 {uses} 次 · 重要度 {importance}",
        types: { tip: "技巧", check: "检查项", fact: "事实", situation: "情境规则", promise: "约定" },
      },
      artifact: { title: "制品", contents: "目录", refs: "引用页面 0", noRefs: "没有引用页面" },
      duration: { s: "{s}秒", ms: "{m}分{s}秒" },
      project: { overview: "Overview", notices: "Notices", todo: "TODO", items: "Items", mine: "My projects" },
      note: { search: "搜索", bookmarks: "书签", mine: "我的笔记", shared: "分享给我的", trash: "回收站", edited: "编辑于 {time}", saving: "正在保存…", saved: "已保存" },
      mail: { inbox: "收件箱", starred: "已加星标", sent: "已发送", drafts: "草稿箱", spam: "垃圾邮件", trash: "回收站", labels: "标签", search: "搜索邮件", compose: "写邮件" },
      calendar: { today: "今天", week: "周", newEvent: "新建日程", allDay: "全天", mine: "我的日程", organization: "组织日程" },
      market: {
        company: "公司",
        public: "公开",
        search: "查找插件",
        share: "共享插件",
        fromRepo: "从仓库安装",
        fromRegistry: "从注册表安装",
        category: "所有类别",
        contents: "所有类型",
        scope: "所有共享对象",
        sort: "按热度",
        kinds: { app: "应用", skill: "技能", mcp: "MCP", persona: "角色设定", memory: "记忆包", voice: "语音" },
      },
    },
    owner: "Alex",
    rooms: { family: "家庭群聊", study: "学习小组", folder: "工作" },
    supervisors: ["小满", "阿诺"],
    hero: {
      variants: [
        { request: "往笔记里粘贴会丢掉换行，帮我修一下。", title: "粘贴时保留换行", area: "note", effect: "现在粘贴到笔记里，换行都会保留。" },
        { request: "日历的周视图里也显示公共假日吧。", title: "周视图显示公共假日", area: "calendar", effect: "现在日历的周视图会显示公共假日。" },
        { request: "网盘文件要能按大小排序。", title: "网盘文件按大小排序", area: "drive", effect: "现在网盘文件可以按大小排序了。" },
        { request: "让我能把整个邮件文件夹一次标为已读。", title: "整个文件夹标为已读", area: "mail", effect: "现在可以把整个文件夹的邮件一次标为已读了。" },
        { request: "让我能把笔记置顶。", title: "笔记置顶", area: "note", effect: "现在置顶的笔记会留在列表最上面了。" },
        { request: "网盘的分享链接要能选有效期。", title: "分享链接有效期", area: "drive", effect: "现在分享链接时可以选有效期了。" },
      ],
      filed: "已登记为 #{n}，由 {agent} 接手。",
      shipped: "#{n} 已经上线。{effect}",
      other: "bmo-agency",
    },
    talk: ["这周六下午有空吗？", "周六两点要看牙医，之后", "啊，改看周日吧。", "周日一整天都空着。要把下午留出来吗？"],
    messengers: { discord: ["游戏公会", "开源小组"], trip: "旅行准备", people: ["妈妈", "小雨"], group: ["明天晚饭几点开？", "七点。已经记进家庭日历了。", "甜点我来带。", "回来时谁能买点面包？", "面包已经记到家庭共享笔记里了。"] },
    nodes: ["家里的服务器", "台式机", "租用的服务器", "笔记本"],
    pipelineNodes: ["计划", "实现", "检查", "审查"],
    researchMap: { nodes: ["改了什么", "升级方法", "已知问题", "受影响的人", "数据"], link: "引出" },
    drive: { folder: "家庭旅行", other: "菜谱", names: ["照片", "海边.jpg", "划船.mp4", "车票.pdf", "行李清单.csv", "行程.txt"] },
    theater: { title: "菜园日记", episodes: ["播种那天", "第一棵芽", "梅雨周", "收获"] },
    night: {
      titles: {
        1301: "粘贴时保留换行",
        1302: "按标签搜索笔记",
        1303: "显示笔记字数",
        1304: "按最新消息排序房间",
        1305: "手机标题栏显示部署状态",
        1306: "周视图显示公共假日",
        1307: "分享链接有效期",
        1308: "发出邮件 10 秒内可撤回",
        1309: "续费邮件域名",
        1310: "语音简报播放速度",
        1311: "本周论文摘要",
        1312: "邀请设计团队",
      },
    },
    lesson: {
      stored: "When changing paste in bmo-note's editor, add a browser test that pastes a block of several lines.",
      reading: "修改 bmo-note 编辑器的粘贴功能时，要同时加一个粘贴多行内容的浏览器测试。",
      others: [
        { type: "fact", text: "Alex 希望长文档之前先有三行摘要。", layer: "people", importance: 9, from: "2026-11-11" },
        { type: "situation", text: "听到要修 bug，就先登记到 TODO。", layer: "work", importance: 8, from: "2026-10-03" },
        { type: "check", text: "关闭前先跑 bmo-web 的手机宽度浏览器测试。", layer: "work", importance: 7, from: "2026-09-28" },
        { type: "promise", text: "看牙医前 30 分钟再提醒 Alex 一次。", layer: "people", importance: 8, from: "2026-11-20" },
        { type: "fact", text: "Alex 每天早上 7 点跑步。", layer: "people", importance: 6, from: "2026-10-21" },
      ],
      passed: "1 pass · 0 fail",
    },
    limits: {
      moved: "转到下一条路径 Codex · gpt-5.6：Claude Code 已到上限",
      handoff: "交接记录 · 已做：粘贴修复 · 剩下：1 个测试",
      started: "条目 #1290 · bmo-note · 粘贴时保留换行",
    },
    job: {
      describe: ["保留粘贴内容的换行", "运行新的浏览器测试", "运行改动涉及的检查"],
    },
    everyday: {
      project: {
        list: [
          { name: "家里装修", line: "小满：三种瓷砖颜色已经摆在一起了。", next: "小满：电工周四可以来。" },
          { name: "菜园计划", line: "阿诺：种子清单整理好了。", next: "阿诺：清单里加上了罗勒。" },
          { name: "家庭旅行", line: "小林：在海边附近找到房间了。", next: "小满：火车时间记到笔记里了。" },
          { name: "读书会", line: "阿诺：下次聚会是周五。", next: "阿诺：分享了本周的阅读材料。" },
        ],
        talk: ["厨房进行到哪一步了？", "台面尺寸量好了。现在在比较三种瓷砖颜色，接下来约电工。", "好，那天上午我空出来。"],
        goals: [{ title: "开春前装好厨房", items: ["量台面尺寸", "比较三种瓷砖颜色", "约电工"] }, { title: "整理门厅", items: ["画鞋架草图", "买挂钩"] }],
      },
      note: {
        bookmark: "行李清单",
        folders: ["家", "菜谱", "旅行"],
        notes: ["行李清单", "瓷砖颜色", "架子尺寸", "汤的点子"],
        shared: "周末要办的事",
        title: "海边之行",
        intro: "在海边住两晚。周五午饭后出发，周日傍晚回来。",
        heading: "出发之前",
        checks: ["订火车票", "请邻居帮忙浇花", "给相机充电", "带上雨衣"],
        after: "周六的游船十点开，早饭得早点吃。",
      },
      mail: {
        labels: ["家", "旅行"],
        rows: [
          { from: "小林", subject: "周六的照片", snippet: "码头那张拍得最好" },
          { from: "妈妈", subject: "周日来吃饭吗？", snippet: "七点到，我炖汤" },
          { from: "市图书馆", subject: "您预约的书到了", snippet: "暂存在服务台" },
          { from: "港口渡轮", subject: "船票信息", snippet: "周六十点，两个座位" },
          { from: "阿远", subject: "架子尺寸", snippet: "墙宽92厘米" },
          { from: "菜园小组", subject: "换种子", snippet: "把多余的种子带来" },
        ],
        arrivals: [{ from: "河畔瓷砖", subject: "样品已寄出", snippet: "三种颜色，周四送到" }, { from: "小林", subject: "回复：周六的照片", snippet: "码头那张也发我好吗？" }],
        body: ["Alex：", "周六的照片发给你了。码头那张拍得最好，所以放在最前面。", "下周见。"],
      },
      calendar: { calendars: ["个人", "家庭", "菜园"], organization: "团队", events: ["看牙", "游泳", "和小林吃午饭", "电工上门", "合唱排练", "还书", "去海边的火车", "换种子", "团队碰头"] },
      market: [
        { title: "菜谱盒", description: "收好菜谱，并整理出购物清单。", developer: "枫叶工作室" },
        { title: "行程表", description: "把邮件里的预订归到一条时间线上。", developer: "北码头" },
        { title: "养花提醒", description: "按每盆花提醒浇水时间。", developer: "蕨草坊" },
        { title: "安静的声音", description: "缓慢轻柔地朗读长文的语音。", developer: "枫叶工作室" },
        { title: "小票识别", description: "把小票照片转成表格。", developer: "纸鸢" },
        { title: "温和编辑", description: "用温和的语气帮你改文章的角色设定。", developer: "蕨草坊" },
      ],
    },
    org: { team: "应用开发组" },
    fragments: { code: "运行改动涉及的测试", older: "听到要修 bug，就在聊天室里马上修。", gpu: { llm: "文本", brain: "大脑", voice: "语音", eye: "视觉" } },
  },
};
