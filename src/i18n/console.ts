import type { Locale } from "./index";

// The words of the console's screens the home page draws, in each language the site is read in. `ui` holds the
// console's own labels, copied from its locale files (the web client's `i18n/locales/<language>.yaml`, the brain's
// `client/i18n/locales/<language>.json`), so a drawn screen names each place as the console does. The rest are the
// invented, harmless things the screens hold: rooms, items, messages and run-log lines, every one of them a thing BMO
// does as its documents describe. Item numbers, agent and node names, commands, hashes, units and commit subjects are
// the same in every language, and what the brain stores is English, as the brain and git are.

export interface ConsoleWords {
  ui: {
    search: string;
    sections: { admin: string; apps: string; room: string; agents: string };
    groups: Record<"supervisor" | "role", string>;
    screens: Record<"db" | "documents" | "pipelines" | "monitor" | "org" | "catalogue" | "research" | "brain" | "siren" | "remote", string>;
    appScreens: Record<"project" | "drive" | "theater" | "mail" | "calendar" | "note", string>;
    side: Record<"notices" | "todo" | "artifacts", string>;
    platform: {
      me: string;
      all: string;
      groups: Record<"organization" | "agents" | "services" | "policies", string>;
      pages: Record<"chart" | "people" | "agents" | "repositories" | "memory" | "supply" | "apps" | "storage" | "mail" | "security" | "credentials" | "agentPolicies" | "usePolicies", string>;
      tabs: Record<"agents" | "instructions" | "rest" | "supervisors" | "declarations" | "rules" | "roles", string>;
    };
    apps: Record<"on" | "off" | "followAbove" | "followsOn" | "followsOff" | "own" | "decided", string>;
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
    deploy: {
      line: string;
      running: string;
      lineTitle: string;
      items: string;
      stages: Record<"check" | "backup" | "tree" | "build" | "before" | "restart" | "stayUp" | "after" | "rollback", string>;
      parts: Record<"snapshot" | "pack" | "check", string>;
    };
    log: Record<"start" | "text" | "tool" | "context" | "note" | "end", string> & { uptime: string; running: string; done: string };
    agents: {
      columns: Record<"agent" | "role" | "state" | "origin" | "road" | "enabled", string>;
      roleColumns: Record<"role" | "line" | "bundles" | "skills" | "prompt" | "agents", string>;
      bundles: { read: string; sites: string };
      origin: { supplied: string; own: string };
      on: string;
      roads: string;
      roadsHint: string;
      roadAdd: string;
      promptSet: string;
      byDefault: string;
      none: string;
      running: string;
      find: string;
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
  /** The night in the owner's room: the supervisor hands out jobs, items wait for approval, the hourly deploy flushes. */
  night: {
    titles: Record<number, string>;
    launch: string;
    waits: string;
    live: string;
    restOne: string;
    restNone: string;
    final: string;
    and: string;
  };
  /** A lesson the owner gave last month, read by a coder this month. */
  lesson: {
    stored: string;
    reading: string;
    others: { type: "fact" | "situation" | "check" | "promise"; text: string; layer: string; importance: number; from: string }[];
    start: string;
    read: string;
    said: string;
    passed: string;
  };
  /** Subscriptions used to the end, then a fallback for one job. */
  limits: {
    moved: string;
    handoff: string;
    started: string;
  };
  /** A deployment that fails its health check, is put back, and goes live on the next run. */
  deploy: {
    request: string;
    filed: string;
    closed: string;
    failed: string;
    live: string;
  };
  /** The run log of the screens section's job: what a coder did for #1290, call by call. */
  job: { describe: string[]; commit: string; text: string };
  /** The org screen beside what's new: the team chosen and its apps, each switched on or off. */
  org: { team: string; apps: string[] };
  /** The research document in the archive. */
  artifact: { kind: string; title: string; lead: string; contents: string[]; head: string[]; rows: string[][]; body: string };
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
      platform: { me: "Me", all: "All", groups: { organization: "Organization", agents: "Agents", services: "Services", policies: "Policies" }, pages: { chart: "Org chart", people: "Users", agents: "Agents", repositories: "Repositories", memory: "Organization memory", supply: "Models & supply", apps: "Apps, tools & skills", storage: "Artifact storage", mail: "Mail", security: "Authentication", credentials: "Credentials", agentPolicies: "Agent policies", usePolicies: "Use policies" }, tabs: { agents: "Agents", instructions: "Instructions", rest: "Automatic rest hours", supervisors: "Supervisors", declarations: "People's agents", rules: "Instructions and permissions", roles: "Roles" } },
      apps: { on: "On", off: "Off", followAbove: "Use parent setting", followsOn: "Use parent setting · On", followsOff: "Use parent setting · Off", own: "Set here", decided: "Set by the organization" },
      message: "Message",
      typing: "Typing…",
      took: "Took {time}",
      thinking: "Thinking",
      todo: { title: "TODO", search: "Search", all: "All", states: { pending: "Approval", waiting: "Pending", running: "In progress", deploy: "Awaiting deploy", deploying: "Deploying", held: "On hold", merged: "Merged", dropped: "Discarded", done: "Done" }, empty: { pending: "No requests to approve", waiting: "No waiting items", running: "No items in progress", deploying: "No items being deployed", held: "No items on hold", merged: "No merged items", dropped: "No discarded items", done: "No completed items" } },
      deploy: {
        line: "Waiting in deploy line",
        running: "Deploying",
        lineTitle: "Waiting in line",
        items: "Items",
        stages: { check: "Checks and tests", backup: "Backup", tree: "Preparing release", build: "Build", before: "Pre-switch steps", restart: "Restart services", stayUp: "Health check", after: "Wrap-up", rollback: "Rollback" },
        parts: { snapshot: "Snapshot", pack: "Pack", check: "Check" },
      },
      log: { start: "Start", text: "Text", tool: "Tool call", context: "Context", note: "Note", end: "End", uptime: "Uptime {time}", running: "Running {time}", done: "Done" },
      agents: { columns: { agent: "Agent", role: "Role", state: "Status", origin: "Source", road: "Provider · model", enabled: "Use" }, roleColumns: { role: "Role", line: "Run line", bundles: "Feature bundles", skills: "Skills", prompt: "Role prompt", agents: "Agents" }, bundles: { read: "Read the web", sites: "Site tools" }, origin: { supplied: "Received agent · default", own: "Added by you" }, on: "On", roads: "Roads", roadsHint: "Runs go out on the first road from the top that can answer.", roadAdd: "Add road", promptSet: "Set", byDefault: "(default)", none: "No skills", running: "{busy}/{total} running", find: "Find settings" },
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
      launch: "Gave #{n} to {agent} on {node}.",
      waits: "#1309 needs a payment card, so it waits for your approval.",
      live: "{units} went live ({items}). {rest}",
      restOne: "1 item still waits for the next deploy.",
      restNone: "Nothing else waits.",
      final: "With the 07:00 deploy, {units} went live ({items}). 2 items wait for your approval.",
      and: " and ",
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
      start: "Item #1290 · bmo-note · Keep line breaks on paste",
      read: "Read the lessons for this situation",
      said: "Added the browser test that pastes a block of several lines, as you set last month. It passes.",
      passed: "1 pass · 0 fail",
    },
    limits: {
      moved: "Moved to the fallback Codex · gpt-5.6: Claude Code is blocked (limit).",
      handoff: "Handoff · done: paste fix · left: 1 test",
      started: "Item #1290 · bmo-note · Keep line breaks on paste",
    },
    deploy: {
      request: "Pasting into notes drops the line breaks. Fix it.",
      filed: "Filed it as #1290. coder-02 takes it.",
      closed: "#1290 is merged and waits for the next deploy.",
      failed: "bmo-note's deploy failed its health check, so the previous release is back. I gave #1290 back to coder-02.",
      live: "With the 04:00 deploy, bmo-note went live (#1290). Nothing else waits.",
    },
    job: {
      describe: ["Keep a pasted block's line breaks", "Run the new browser test", "Run the checks the change reaches"],
      commit: "Commit the change",
      text: "Every check passes. The commit goes onto main for the next deploy.",
    },
    org: { team: "App team", apps: ["Notes", "Calendar", "Drive", "Mail"] },
    artifact: {
      kind: "Research",
      title: "Small embedding models, compared",
      lead: "Three embedding models under a billion parameters, measured on a week of memories the search missed.",
      contents: ["Summary", "Method", "Recommendation"],
      head: ["Model", "Size", "Recall@10", "Latency (p50)"],
      rows: [
        ["Model A", "0.6B", "0.82", "18 ms"],
        ["Model B", "0.35B", "0.77", "9 ms"],
        ["Model C", "0.6B", "0.80", "21 ms"],
      ],
      body: "Model A found the most missed memories; model B finds a little less and is the fastest. All three run on one ordinary graphics card beside the chat engine.",
    },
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
      platform: { me: "나", all: "전체", groups: { organization: "조직", agents: "에이전트", services: "서비스", policies: "정책" }, pages: { chart: "조직도", people: "사용자", agents: "에이전트", repositories: "저장소", memory: "조직 기억", supply: "모델·공급", apps: "앱·도구·스킬", storage: "아티팩트 저장", mail: "메일", security: "인증", credentials: "자격 증명", agentPolicies: "에이전트 정책", usePolicies: "사용 정책" }, tabs: { agents: "에이전트", instructions: "지침", rest: "자동 휴식 시간", supervisors: "감독관", declarations: "구성원 에이전트", rules: "지침·권한", roles: "역할" } },
      apps: { on: "켬", off: "끔", followAbove: "상위 조직 설정 사용", followsOn: "상위 조직 설정 사용 · 켬", followsOff: "상위 조직 설정 사용 · 끔", own: "개별 설정", decided: "조직에서 관리" },
      message: "메시지",
      typing: "입력 중…",
      took: "{time} 소요",
      thinking: "생각하는 중",
      todo: { title: "TODO", search: "검색", all: "전체", states: { pending: "결재", waiting: "대기", running: "진행 중", deploy: "배포 대기", deploying: "배포 중", held: "보류", merged: "병합됨", dropped: "폐기", done: "완료" }, empty: { pending: "결재할 요청 없음", waiting: "대기 중인 항목 없음", running: "진행 중인 항목 없음", deploying: "배포 중인 항목 없음", held: "보류한 항목 없음", merged: "병합된 항목 없음", dropped: "폐기한 항목 없음", done: "완료된 항목 없음" } },
      deploy: {
        line: "배포 순서 대기",
        running: "배포 중",
        lineTitle: "순서 대기",
        items: "항목",
        stages: { check: "검사·테스트", backup: "백업", tree: "릴리스 준비", build: "빌드", before: "전환 전 단계", restart: "서비스 재시작", stayUp: "헬스 체크", after: "마무리", rollback: "롤백" },
        parts: { snapshot: "스냅샷", pack: "압축", check: "확인" },
      },
      log: { start: "시작", text: "텍스트", tool: "툴 호출", context: "컨텍스트", note: "메모", end: "끝", uptime: "업타임 {time}", running: "실행 중 {time}", done: "완료" },
      agents: { columns: { agent: "에이전트", role: "역할", state: "상태", origin: "출처", road: "공급자 · 모델", enabled: "사용" }, roleColumns: { role: "역할", line: "실행 라인", bundles: "기능 묶음", skills: "스킬", prompt: "역할 프롬프트", agents: "에이전트" }, bundles: { read: "웹 읽기", sites: "사이트 도구" }, origin: { supplied: "제공된 에이전트 · 기본", own: "직접 추가" }, on: "켬", roads: "경로", roadsHint: "위에서부터 사용할 수 있는 첫 번째 경로로 실행합니다.", roadAdd: "경로 추가", promptSet: "있음", byDefault: "(기본값)", none: "스킬 없음", running: "{busy}/{total} 실행", find: "설정 찾기" },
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
      launch: "#{n} {agent}에게 맡겼어요 · {node}",
      waits: "#1309는 결제 카드가 필요해서 결재를 기다려요.",
      live: "{units}가 라이브가 됐어요 ({items}). {rest}",
      restOne: "아직 1개가 다음 배포를 기다려요.",
      restNone: "남은 건 없어요.",
      final: "07:00 배포로 {units}가 라이브가 됐어요 ({items}). 결재 대기 2개가 남아 있어요.",
      and: "와 ",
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
      start: "항목 #1290 · bmo-note · 노트 붙여넣기 줄바꿈 유지",
      read: "이 상황의 교훈 읽기",
      said: "지난달 정해 주신 대로 여러 줄을 붙여넣는 브라우저 테스트를 추가했어요. 통과해요.",
      passed: "1 pass · 0 fail",
    },
    limits: {
      moved: "폴백 Codex · gpt-5.6로 넘어감: Claude Code가 한도로 막힘",
      handoff: "인계 메모 · 한 일: 붙여넣기 수정 · 남은 일: 테스트 1개",
      started: "항목 #1290 · bmo-note · 노트 붙여넣기 줄바꿈 유지",
    },
    deploy: {
      request: "노트 붙여넣기 하면 줄바꿈이 사라져. 고쳐 줘.",
      filed: "#1290번으로 올렸어요. coder-02 담당이에요.",
      closed: "#1290이 머지돼서 다음 배포를 기다려요.",
      failed: "bmo-note 배포가 헬스 체크에서 실패해 이전 릴리스로 되돌렸어요. #1290을 coder-02에게 다시 맡겼어요.",
      live: "04:00 배포로 bmo-note가 라이브가 됐어요 (#1290). 남은 건 없어요.",
    },
    job: {
      describe: ["붙여넣은 블록의 줄바꿈 유지", "새 브라우저 테스트 실행", "바뀐 곳이 닿는 검사 실행"],
      commit: "변경 커밋",
      text: "검사를 모두 통과했어요. 커밋은 다음 배포를 위해 main에 올라가요.",
    },
    org: { team: "앱개발팀", apps: ["노트", "캘린더", "드라이브", "메일"] },
    artifact: {
      kind: "리서치",
      title: "작은 임베딩 모델 비교",
      lead: "10억 파라미터 이하의 임베딩 모델 세 개를, 한 주 동안 놓친 기억 찾기 사례로 측정했습니다.",
      contents: ["요약", "방법", "권장"],
      head: ["모델", "크기", "Recall@10", "지연 (p50)"],
      rows: [
        ["모델 A", "0.6B", "0.82", "18 ms"],
        ["모델 B", "0.35B", "0.77", "9 ms"],
        ["모델 C", "0.6B", "0.80", "21 ms"],
      ],
      body: "모델 A가 놓친 기억을 가장 많이 찾았고, 모델 B는 조금 덜 찾는 대신 가장 빠릅니다. 세 모델 모두 채팅 엔진 옆에서 일반 그래픽 카드 한 장으로 돌아갑니다.",
    },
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
      platform: { me: "自分", all: "全体", groups: { organization: "組織", agents: "エージェント", services: "サービス", policies: "ポリシー" }, pages: { chart: "組織図", people: "ユーザー", agents: "エージェント", repositories: "リポジトリ", memory: "組織の記憶", supply: "モデル・供給", apps: "アプリ・ツール・スキル", storage: "アーティファクトの保存", mail: "メール", security: "認証", credentials: "認証情報", agentPolicies: "エージェントポリシー", usePolicies: "利用ポリシー" }, tabs: { agents: "エージェント", instructions: "指示", rest: "自動休憩時間", supervisors: "監督者", declarations: "メンバーのエージェント", rules: "指示・権限", roles: "ロール" } },
      apps: { on: "オン", off: "オフ", followAbove: "上位組織の設定を使用", followsOn: "上位組織の設定を使用 · オン", followsOff: "上位組織の設定を使用 · オフ", own: "個別に設定", decided: "組織が設定" },
      message: "メッセージ",
      typing: "入力中…",
      took: "所要時間 {time}",
      thinking: "考え中",
      todo: { title: "TODO", search: "検索", all: "すべて", states: { pending: "承認", waiting: "待機", running: "進行中", deploy: "デプロイ待ち", deploying: "デプロイ中", held: "保留", merged: "統合済み", dropped: "破棄済み", done: "完了" }, empty: { pending: "承認待ちの依頼なし", waiting: "待機中の項目なし", running: "進行中の項目なし", deploying: "デプロイ中の項目なし", held: "保留した項目なし", merged: "統合された項目なし", dropped: "破棄された項目なし", done: "完了した項目なし" } },
      deploy: {
        line: "デプロイ順番待ち",
        running: "デプロイ中",
        lineTitle: "順番待ち",
        items: "項目",
        stages: { check: "検査・テスト", backup: "バックアップ", tree: "リリース準備", build: "ビルド", before: "切り替え前の段階", restart: "サービス再起動", stayUp: "ヘルスチェック", after: "仕上げ", rollback: "ロールバック" },
        parts: { snapshot: "スナップショット", pack: "圧縮", check: "確認" },
      },
      log: { start: "開始", text: "テキスト", tool: "ツール呼び出し", context: "コンテキスト", note: "メモ", end: "終了", uptime: "稼働時間 {time}", running: "実行中 {time}", done: "完了" },
      agents: { columns: { agent: "エージェント", role: "ロール", state: "状態", origin: "出所", road: "プロバイダー · モデル", enabled: "使用" }, roleColumns: { role: "ロール", line: "実行ライン", bundles: "機能バンドル", skills: "スキル", prompt: "ロールプロンプト", agents: "エージェント" }, bundles: { read: "Web の読み取り", sites: "サイトツール" }, origin: { supplied: "受け取ったエージェント · 既定", own: "自分で追加" }, on: "オン", roads: "経路", roadsHint: "上から順に、使える最初の経路で実行します。", roadAdd: "経路を追加", promptSet: "あり", byDefault: "（デフォルト）", none: "スキルなし", running: "{busy}/{total} 実行", find: "設定を検索" },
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
      launch: "#{n} を {agent} に任せました · {node}",
      waits: "#1309 は支払いカードが必要なので、承認を待っています。",
      live: "{units} がライブになりました ({items})。{rest}",
      restOne: "あと 1 件が次のデプロイを待っています。",
      restNone: "残りはありません。",
      final: "07:00 のデプロイで {units} がライブになりました ({items})。承認待ちが 2 件残っています。",
      and: " と ",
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
      start: "項目 #1290 · bmo-note · 貼り付け時の改行を保つ",
      read: "この状況の教訓を読む",
      said: "先月決めていただいたとおり、複数行を貼り付けるブラウザーテストを追加しました。通っています。",
      passed: "1 pass · 0 fail",
    },
    limits: {
      moved: "フォールバック Codex · gpt-5.6 に移動: Claude Code が上限で止まっています",
      handoff: "引き継ぎメモ · 済み: 貼り付けの修正 · 残り: テスト 1 件",
      started: "項目 #1290 · bmo-note · 貼り付け時の改行を保つ",
    },
    deploy: {
      request: "ノートに貼り付けると改行が消えます。直してください。",
      filed: "#1290 として登録しました。coder-02 が担当します。",
      closed: "#1290 はマージされ、次のデプロイを待っています。",
      failed: "bmo-note のデプロイがヘルスチェックで失敗したので、前のリリースに戻しました。#1290 を coder-02 にもう一度任せました。",
      live: "04:00 のデプロイで bmo-note がライブになりました (#1290)。残りはありません。",
    },
    job: {
      describe: ["貼り付けたブロックの改行を保つ", "新しいブラウザーテストを実行", "変更が届く範囲のチェックを実行"],
      commit: "変更をコミット",
      text: "チェックはすべて通りました。コミットは次のデプロイのために main に入ります。",
    },
    org: { team: "アプリ開発チーム", apps: ["ノート", "カレンダー", "ドライブ", "メール"] },
    artifact: {
      kind: "リサーチ",
      title: "小さな埋め込みモデルの比較",
      lead: "10 億パラメーター以下の埋め込みモデル 3 つを、1 週間に取りこぼした記憶の検索例で測定しました。",
      contents: ["要約", "方法", "推奨"],
      head: ["モデル", "サイズ", "Recall@10", "レイテンシ (p50)"],
      rows: [
        ["モデル A", "0.6B", "0.82", "18 ms"],
        ["モデル B", "0.35B", "0.77", "9 ms"],
        ["モデル C", "0.6B", "0.80", "21 ms"],
      ],
      body: "モデル A が取りこぼした記憶をいちばん多く見つけ、モデル B は少し劣るかわりにいちばん速いです。3 つとも、チャットエンジンの横で普通のグラフィックカード 1 枚で動きます。",
    },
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
      platform: { me: "我", all: "全部", groups: { organization: "组织", agents: "智能体", services: "服务", policies: "策略" }, pages: { chart: "组织架构图", people: "用户", agents: "智能体", repositories: "仓库", memory: "组织记忆", supply: "模型与供给", apps: "应用·工具·技能", storage: "制品存储", mail: "邮件", security: "身份验证", credentials: "凭据", agentPolicies: "代理策略", usePolicies: "使用策略" }, tabs: { agents: "智能体", instructions: "指令", rest: "自动休息时间", supervisors: "监督者", declarations: "成员代理", rules: "指令与权限", roles: "角色" } },
      apps: { on: "开启", off: "关闭", followAbove: "使用上级设置", followsOn: "使用上级设置 · 开启", followsOff: "使用上级设置 · 关闭", own: "单独设置", decided: "由组织设定" },
      message: "消息",
      typing: "正在输入…",
      took: "耗时{time}",
      thinking: "正在思考",
      todo: { title: "TODO", search: "搜索", all: "全部", states: { pending: "审批", waiting: "等待", running: "进行中", deploy: "等待部署", deploying: "部署中", held: "暂缓", merged: "已合并", dropped: "已丢弃", done: "完成" }, empty: { pending: "无待审批的请求", waiting: "无等待中的条目", running: "无进行中的条目", deploying: "无部署中的条目", held: "无暂缓条目", merged: "无已合并条目", dropped: "无已丢弃条目", done: "无已完成条目" } },
      deploy: {
        line: "排队等待部署",
        running: "部署中",
        lineTitle: "排队中",
        items: "条目",
        stages: { check: "检查与测试", backup: "备份", tree: "准备发布", build: "构建", before: "切换前步骤", restart: "重启服务", stayUp: "健康检查", after: "收尾", rollback: "回滚" },
        parts: { snapshot: "快照", pack: "打包", check: "检查" },
      },
      log: { start: "开始", text: "文本", tool: "工具调用", context: "上下文", note: "备注", end: "结束", uptime: "运行时长 {time}", running: "运行中 {time}", done: "完成" },
      agents: { columns: { agent: "智能体", role: "角色", state: "状态", origin: "来源", road: "提供商 · 模型", enabled: "使用" }, roleColumns: { role: "角色", line: "运行线路", bundles: "功能包", skills: "技能", prompt: "角色提示词", agents: "智能体" }, bundles: { read: "读取网页", sites: "站点工具" }, origin: { supplied: "收到的智能体 · 默认", own: "自己添加" }, on: "开", roads: "路径", roadsHint: "从上往下，使用第一个可用的路径。", roadAdd: "添加路径", promptSet: "有", byDefault: "（默认）", none: "没有技能", running: "{busy}/{total} 运行", find: "查找设置" },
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
      launch: "#{n} 交给了 {agent} · {node}",
      waits: "#1309 需要一张付款卡，所以在等你批准。",
      live: "{units} 已上线（{items}）。{rest}",
      restOne: "还有 1 项在等下一次部署。",
      restNone: "没有别的在等了。",
      final: "07:00 的部署让 {units} 上线了（{items}）。还有 2 项在等你批准。",
      and: " 和 ",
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
      start: "条目 #1290 · bmo-note · 粘贴时保留换行",
      read: "读取这个情境的经验",
      said: "照你上个月定的，加了粘贴多行内容的浏览器测试，已经通过。",
      passed: "1 pass · 0 fail",
    },
    limits: {
      moved: "转到备用通道 Codex · gpt-5.6：Claude Code 已到上限",
      handoff: "交接记录 · 已做：粘贴修复 · 剩下：1 个测试",
      started: "条目 #1290 · bmo-note · 粘贴时保留换行",
    },
    deploy: {
      request: "往笔记里粘贴会丢掉换行，帮我修一下。",
      filed: "已登记为 #1290，由 coder-02 接手。",
      closed: "#1290 已合并，在等下一次部署。",
      failed: "bmo-note 的部署没通过健康检查，已经换回上一个版本。#1290 重新交给了 coder-02。",
      live: "04:00 的部署让 bmo-note 上线了（#1290）。没有别的在等了。",
    },
    job: {
      describe: ["保留粘贴内容的换行", "运行新的浏览器测试", "运行改动涉及的检查"],
      commit: "提交改动",
      text: "检查全部通过。提交进入 main，等下一次部署。",
    },
    org: { team: "应用开发组", apps: ["笔记", "日历", "网盘", "邮件"] },
    artifact: {
      kind: "调研",
      title: "小型嵌入模型对比",
      lead: "用一周内漏找的记忆，测了三个参数不到十亿的嵌入模型。",
      contents: ["摘要", "方法", "建议"],
      head: ["模型", "大小", "Recall@10", "延迟 (p50)"],
      rows: [
        ["模型 A", "0.6B", "0.82", "18 ms"],
        ["模型 B", "0.35B", "0.77", "9 ms"],
        ["模型 C", "0.6B", "0.80", "21 ms"],
      ],
      body: "模型 A 找回的漏掉记忆最多；模型 B 少一点，但最快。三个模型都能和聊天引擎一起跑在一张普通显卡上。",
    },
    fragments: { code: "运行改动涉及的测试", older: "听到要修 bug，就在聊天室里马上修。", gpu: { llm: "文本", brain: "大脑", voice: "语音", eye: "视觉" } },
  },
};
