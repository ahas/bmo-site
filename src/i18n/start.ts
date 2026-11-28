import type { Locale } from "./index";

// The words of the get-started section, in each language the site is read in. They stand apart from the page's
// other words so the section can be read and changed on its own.
export interface StartWords {
  title: string;
  sub: string;
  // What the person hands their coding agent, the runbook's address inside it.
  line: string;
  lineLabel: string;
  // What the first sign-in to the console asks while the platform has no AI to answer with: a login for one first.
  firstSignIn: string;
  presetsTitle: string;
  presets: { name: string; body: string }[];
  // Where the agent installs it besides a server of its own: a machine without systemd, and the All-in-One app.
  elsewhere: string;
  runbook: string;
}

const ADDRESS = "https://bmo.ahas.io/install.md";

export const START: Record<Locale, StartWords> = {
  en: {
    title: "Get started",
    sub: "Your coding agent installs BMO, not you. Open Claude Code or Codex on the machine that will run BMO and give it this one line. It asks which install you want, asks you only for what only you have (a chat bot's token, an AI provider sign-in, a domain), and gives you the console's address when it's done.",
    line: `Read ${ADDRESS} and install BMO on this machine.`,
    lineLabel: "Give this line to your agent",
    firstSignIn: "Then sign in to the console. While BMO has no AI to answer with yet, the first sign-in opens Getting started and asks for that login before anything else: Claude signed in on the server, a provider's key or a local AI.",
    presetsTitle: "Three ways to install",
    presets: [
      { name: "Personal", body: "Your own BMO, just for you: the console, memory, coding agents, one chat service, documents, notes, calendar, files, mail and remote desktop." },
      { name: "Team", body: "Everything in Personal, plus companies, organisation units, members and room permissions, code review and research." },
      { name: "Operator", body: "Everything public: the customers' voice, BMO's face, voice and vision on GPU nodes, GPU card sharing, the node monitor, the video store and the remote machine hub. Needs GPU machines, a domain and a reverse proxy." },
    ],
    elsewhere: "On a machine without systemd, such as a container or WSL, the agent follows the same steps and runs BMO under the testbed's own supervisor. If you'd rather not keep a server at all, the All-in-One desktop app below installs the personal edition on your own PC and runs it there.",
    runbook: "Read the install guide",
  },
  ko: {
    title: "시작하기",
    sub: "BMO는 직접 설치하지 않아도 돼요. 코딩 에이전트가 설치해요. BMO를 돌릴 컴퓨터에서 Claude Code나 Codex를 열고 아래 한 줄을 건네세요. 에이전트는 어떤 설치를 원하는지, 그리고 채팅 봇 토큰, AI 공급자 로그인, 도메인처럼 나만 가진 것만 묻고, 끝나면 콘솔 주소를 알려 줘요.",
    line: `${ADDRESS} 를 읽고 이 컴퓨터에 BMO를 설치해 줘.`,
    lineLabel: "에이전트에게 건넬 한 줄",
    firstSignIn: "그다음 콘솔에 로그인하세요. BMO가 아직 답할 AI가 없으면 첫 로그인에서 시작 안내가 열리고, 무엇보다 먼저 그 로그인부터 물어요. 서버에서 로그인한 Claude, 공급자의 키, 로컬 AI 중 하나면 돼요.",
    presetsTitle: "설치는 세 가지예요",
    presets: [
      { name: "개인", body: "혼자 쓰는 나만의 BMO예요. 콘솔, 기억, 코딩 에이전트, 채팅 서비스 하나, 문서, 노트, 캘린더, 파일, 메일, 원격 데스크톱이 들어가요." },
      { name: "팀", body: "개인 설치에 회사와 조직, 구성원과 방 권한, 코드 리뷰, 리서치가 더해져요." },
      { name: "운영자", body: "공개된 유닛이 전부 들어가요. 고객의 소리, BMO의 얼굴, GPU 노드의 음성과 비전, GPU 카드 공유, 노드 모니터, 영상 보관함, 원격 기기 허브까지요. GPU 머신, 도메인, 리버스 프록시가 필요해요." },
    ],
    elsewhere: "systemd가 없는 컴퓨터(컨테이너, WSL 등)에서는 에이전트가 같은 순서를 밟되, 테스트베드의 감독 프로세스로 BMO를 돌려요. 서버를 따로 두기 싫다면 아래 All-in-One 데스크톱 앱이 개인용 BMO를 내 PC에 설치해 바로 돌려요.",
    runbook: "설치 매뉴얼 읽기",
  },
  ja: {
    title: "はじめる",
    sub: "BMO をインストールするのは、あなたではなくコーディングエージェントです。BMO を動かすマシンで Claude Code か Codex を開き、次の 1 行を渡してください。エージェントが尋ねるのは、インストールの種類と、チャットボットのトークン、AI プロバイダーへのサインイン、ドメインなど、あなたにしか用意できないものだけ。終わるとコンソールのアドレスを伝えます。",
    line: `${ADDRESS} を読んで、このマシンに BMO をインストールして。`,
    lineLabel: "エージェントに渡す 1 行",
    firstSignIn: "次にコンソールにサインインします。BMO にまだ答えるための AI がなければ、最初のサインインで「はじめに」が開き、何より先にそのログインを尋ねます。サーバーでログインした Claude、プロバイダーのキー、ローカル AI のどれかです。",
    presetsTitle: "インストールは 3 種類",
    presets: [
      { name: "個人", body: "ひとりで使う、自分だけの BMO。コンソール、記憶、コーディングエージェント、チャットサービスひとつ、文書、ノート、カレンダー、ファイル、メール、リモートデスクトップが入ります。" },
      { name: "チーム", body: "個人の内容に加えて、会社と組織、メンバーとルームの権限、コードレビュー、リサーチが使えます。" },
      { name: "運用者", body: "公開されているユニットすべて。顧客の声、BMO の顔、GPU ノードでの音声とビジョン、GPU カードの共有、ノードモニター、動画ライブラリ、リモートマシンのハブまで入ります。GPU マシン、ドメイン、リバースプロキシが必要です。" },
    ],
    elsewhere: "systemd のないマシン（コンテナや WSL など）では、エージェントが同じ手順をたどり、テストベッドの監督プロセスで BMO を動かします。サーバーを置きたくなければ、下の All-in-One デスクトップアプリが個人向けの BMO を自分の PC にインストールして、そのまま動かします。",
    runbook: "インストール手順書を読む",
  },
  zh: {
    title: "开始使用",
    sub: "BMO 不用你亲手装，交给编程智能体就行。在要运行 BMO 的机器上打开 Claude Code 或 Codex，把下面这一行交给它。它会问你要哪种安装，只向你要只有你才有的东西（聊天机器人的令牌、AI 服务商的登录、域名），装好后告诉你控制台的地址。",
    line: `阅读 ${ADDRESS}，在这台机器上安装 BMO。`,
    lineLabel: "交给智能体的一行",
    firstSignIn: "然后登录控制台。如果 BMO 还没有能用来回答的 AI，第一次登录会打开入门指南，最先问的就是这个登录：在服务器上登录的 Claude、服务商的密钥或本地 AI，任选其一。",
    presetsTitle: "三种安装",
    presets: [
      { name: "个人", body: "只属于你自己的 BMO：控制台、记忆、编程智能体、一个聊天服务、文档、笔记、日历、文件、邮件和远程桌面。" },
      { name: "团队", body: "在个人版的基础上，加上公司与组织、成员与聊天室权限、代码审查和调研。" },
      { name: "运营者", body: "所有公开部分：客户之声、BMO 的脸、GPU 节点上的语音与视觉、GPU 卡共享、节点监控、视频库和远程机器中枢。需要 GPU 机器、域名和反向代理。" },
    ],
    elsewhere: "在没有 systemd 的机器上（例如容器或 WSL），智能体会按同样的步骤，在测试台自己的监管进程下运行 BMO。如果完全不想维护服务器，下面的 All-in-One 桌面应用会把个人版 BMO 装到你自己的电脑上，直接在本机运行。",
    runbook: "阅读安装手册",
  },
};
