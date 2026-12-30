// A note as the console shows it, with the demo notes filed in folders and bookmarked, in the language given.
import { page, silent, unanswered } from "./units";

import type { Locale } from "./locale";
import type { UnitAnswer } from "./units";

/** One language's demo: the notes' titles and lines, and the folders' names. The note open in the shot is the first. */
interface Demo {
  launch: [string, string];
  weekly: [string, string];
  reading: [string, string];
  trip: [string, string];
  idea: [string, string];
  folders: { projects: string; appLaunch: string; personal: string };
}

const DEMOS: Record<Locale, Demo> = {
  en: {
    launch: ["Mobile app launch checklist", "Submit the store review and check the push notification copy\nPrepare the help center article and the release notes\nName who watches the dashboards on launch day\nPlan a rollback if the crash rate climbs"],
    weekly: ["Weekly sync · third week of November", "Present: planning, engineering, design\nDecided: the app ships in the first week of December\nBefore the next sync, share the first draft of the marketing budget"],
    reading: ["Reading list: onboarding for new teammates", "What a new teammate reads in the first week\nThe development setup guide and the code review principles"],
    trip: ["Conference trip: schedule and hotel", "Morning train at 7, two nights near the venue\nPartner meeting on the second day at 2 pm"],
    idea: ["Ideas", "Show the most recently opened notes first in search"],
    folders: { projects: "Projects", appLaunch: "Mobile app launch", personal: "Personal" },
  },
  ko: {
    launch: ["모바일 앱 출시 체크리스트", "스토어 심사 제출, 푸시 알림 문구 검토\n고객센터 안내문과 릴리스 노트 준비\n출시 당일 대시보드를 지켜볼 담당자 지정\n크래시 비율이 오르면 롤백할 계획 세우기"],
    weekly: ["주간 회의록 · 11월 셋째 주", "참석: 기획팀, 개발팀, 디자인팀\n결정 사항: 모바일 앱 출시 일정을 12월 첫째 주로 확정\n다음 회의 전까지 마케팅 예산안 초안을 공유하기로 함"],
    reading: ["읽을거리: 팀 온보딩 자료 정리", "신규 입사자가 첫 주에 읽어야 할 문서 목록\n개발 환경 설정 가이드와 코드 리뷰 원칙"],
    trip: ["학회 출장 일정과 숙소 정리", "오전 7시 기차로 출발, 행사장 근처 숙소 2박\n거래처 미팅은 둘째 날 오후 2시"],
    idea: ["아이디어 메모", "검색 결과에 최근 연 노트를 먼저 보여 주면 좋겠다"],
    folders: { projects: "프로젝트", appLaunch: "모바일 앱 출시", personal: "개인" },
  },
  ja: {
    launch: ["モバイルアプリのリリースチェックリスト", "ストア審査を申請し、プッシュ通知の文言を確認する\nヘルプセンターの記事とリリースノートを用意する\nリリース当日にダッシュボードを見守る担当者を決める\nクラッシュ率が上がったときのロールバック手順を決めておく"],
    weekly: ["週次ミーティング · 11月第3週", "出席: 企画、開発、デザイン\n決定事項: アプリは12月第1週にリリース\n次回のミーティングまでにマーケティング予算の初稿を共有する"],
    reading: ["読書リスト: 新メンバーのオンボーディング", "新メンバーが最初の週に読む資料\n開発環境のセットアップガイドとコードレビューの原則"],
    trip: ["カンファレンス出張: 日程とホテル", "朝7時の電車で出発、会場の近くに2泊\n2日目の14時からパートナーと打ち合わせ"],
    idea: ["アイデア", "検索結果で最近開いたノートを先に表示する"],
    folders: { projects: "プロジェクト", appLaunch: "モバイルアプリのリリース", personal: "プライベート" },
  },
  zh: {
    launch: ["移动应用上线检查清单", "提交应用商店审核，检查推送通知文案\n准备帮助中心文章和版本说明\n指定上线当天盯看板的负责人\n制定崩溃率上升时的回滚方案"],
    weekly: ["周会纪要 · 11月第三周", "参会：产品、研发、设计\n决定：应用于12月第一周上线\n下次周会前分享市场预算初稿"],
    reading: ["阅读清单：新同事入职资料", "新同事第一周要读的文档\n开发环境配置指南和代码评审原则"],
    trip: ["会议出差：行程与酒店", "早上7点坐火车出发，在会场附近住两晚\n第二天下午2点与合作伙伴开会"],
    idea: ["想法", "在搜索结果中优先显示最近打开过的笔记"],
    folders: { projects: "项目", appLaunch: "移动应用上线", personal: "个人" },
  },
};

/** The note the capture opens, and the folders it stands in from the top. */
export const OPEN_NOTE = "launch";
export const NOTE_FOLDERS = ["projects", "app-launch"] as const;

/** The words the capture waits for. */
export const noteWords = (locale: Locale): string[] => [DEMOS[locale].launch[0], DEMOS[locale].launch[1].split("\n")[0]!, DEMOS[locale].folders.appLaunch];

export function noteAnswer(locale: Locale): UnitAnswer {
  const demo = DEMOS[locale];
  const now = Date.now();
  const HOUR = 3600_000;
  const meta = (id: keyof Omit<Demo, "folders">, icon: string, folder: string | null, age: number) => ({
    id, owner: "1", title: demo[id][0], version: 3, createdAt: now - 90 * HOUR, changedAt: now - age * HOUR, size: 900, deletedAt: null, access: "owner", icon, folder,
  });
  const notes = [
    meta("launch", "\u{1f680}", "app-launch", 1),
    meta("weekly", "\u{1f4dd}", "app-launch", 3),
    meta("reading", "\u{1f4da}", null, 26),
    meta("trip", "\u2708\ufe0f", "personal", 50),
    meta("idea", "", null, 74),
  ];
  const folder = (id: string, name: string, parent: string | null) => ({ id, name, parent, createdAt: now - 99 * HOUR });
  const folders = [folder("projects", demo.folders.projects, null), folder("app-launch", demo.folders.appLaunch, "projects"), folder("personal", demo.folders.personal, null)];
  const bookmarks = [notes[0]!, notes[2]!].map((note) => ({ id: `bookmark-${note.id}`, kind: "note", createdAt: now, folder: null, note, block: null, quote: null, anchored: true }));
  const text = (words: string) => (words === "" ? undefined : [{ type: "text", text: words }]);
  // A note's document is its title and then its blocks (bmo-note's editor schema).
  const docOf = ([title, lines]: [string, string]) => ({ type: "doc", content: [{ type: "title", content: text(title) }, ...lines.split("\n").map((line) => ({ type: "paragraph", content: text(line) }))] });

  return (route, path, query) => {
    const one = /^\/notes\/([a-z]+)(\/.*)?$/.exec(path);
    const held = one ? notes.find((note) => note.id === one[1]) : undefined;
    const rest = one?.[2] ?? "";

    if (path === "/events") return silent(route);
    if (path === "/notes") {
      if (query.get("deleted") === "true" || query.get("shared") === "true") return page(route, []);

      return page(route, query.has("folder") ? notes.filter((note) => note.folder === query.get("folder")) : notes);
    }
    if (path === "/folders") return page(route, folders);
    if (path === "/bookmarks") return page(route, bookmarks);
    if (held && rest === "") return route.fulfill({ json: { ...held, doc: docOf(demo[held.id]) } });
    if (held && (rest === "/threads" || rest === "/backlinks")) return page(route, []);

    return unanswered(route, path);
  };
}
