import type { Locale } from "./index";

// The words of the get-started section, in each language the site is read in. They stand apart from the page's
// other words so the section can be read and changed on its own.
export interface StartWords {
  title: string;
  sub: string;
  // The commands a person runs on the machine: BMO's APT repository added, the package installed and its guided
  // install started, on the one channel published.
  line: string;
  lineLabel: string;
  // What the first sign-in to the console asks: the supervisor to be made, its name, model and persona.
  firstSignIn: string;
  presetsTitle: string;
  presets: { name: string; body: string }[];
  // The other ways in: the one line a coding agent is handed, which reads the runbook at its address, and the
  // All-in-One desktop app.
  elsewhere: string;
  runbook: string;
}

const ADDRESS = "https://bmo.ahas.io/install.md";
const COMMANDS = [
  "curl -fsSL https://pkg.ahas.io/apt/bmo.gpg | sudo tee /usr/share/keyrings/bmo.gpg > /dev/null",
  'echo "deb [signed-by=/usr/share/keyrings/bmo.gpg] https://pkg.ahas.io/apt nightly main" | sudo tee /etc/apt/sources.list.d/bmo.list',
  "sudo apt-get update && sudo apt-get install -y bmo",
  "bmo install --nightly"
].join("\n");

export const START: Record<Locale, StartWords> = {
  en: {
    title: "Get started",
    sub: "BMO is one package, bmo, for a 64-bit Debian or Ubuntu machine with systemd. Run these four lines on the machine that will run it: they add BMO's APT repository, install the package and start its guided install, which asks which install you want, asks for sudo once and for what only you have (a chat bot's token, your console name and password), and gives you the console's address when it's done. Every unit arrives built, so nothing is compiled on your machine. Only the nightly channel is published for now.",
    line: COMMANDS,
    lineLabel: "Run these on the machine",
    firstSignIn: "Then sign in to the console. The first sign-in has you make your supervisor, your own assistant: its name and picture, the model it answers on (connected right there if nothing is yet) and a persona, none by default. Hear its greeting, then start talking.",
    presetsTitle: "Three ways to install",
    presets: [
      { name: "Basic", body: "The core of your own BMO: the console, the agents, memory, jobs, web reading, reports and vision, and the chat service you pick." },
      { name: "All-in-one", body: "Every unit the set ships, both chat services and the units for machines and GPU cards among them. The guided install offers it once the channel carries all of it." },
      { name: "Custom", body: "Basic plus the extensions you pick, such as research, notes or the calendar. Later, bmo extension add adds one more and bmo upgrade moves BMO to the channel's newest." },
    ],
    elsewhere: `A coding agent can do all of it for you: open Claude Code or Codex on the machine and give it the line "Read ${ADDRESS} and install BMO on this machine." If you'd rather not keep a server at all, the All-in-One desktop app below installs BMO on your own PC and runs it there.`,
    runbook: "Read the install guide",
  },
  ko: {
    title: "시작하기",
    sub: "BMO는 bmo 패키지 하나로 설치해요. systemd가 있는 64비트 Debian·Ubuntu 머신에서 아래 네 줄을 실행하세요. BMO의 APT 저장소를 추가하고 패키지를 설치한 뒤 안내형 설치를 시작해요. 안내형 설치는 어떤 설치를 원하는지 묻고, sudo는 한 번만, 그리고 채팅 봇 토큰이나 콘솔 이름과 비밀번호처럼 나만 가진 것만 물은 뒤, 끝나면 콘솔 주소를 알려 줘요. 모든 유닛은 빌드된 채로 받아서 내 컴퓨터에서는 아무것도 빌드하지 않아요. 지금은 nightly 채널만 공개되어 있어요.",
    line: COMMANDS,
    lineLabel: "이 컴퓨터에서 실행할 명령",
    firstSignIn: "그다음 콘솔에 로그인하세요. 첫 로그인에서는 나만의 비서인 감독관을 만들어요. 이름과 사진, 답할 모델(연결된 것이 없으면 그 자리에서 연결해요), 페르소나(기본은 없음)를 고르고, 인사를 들어 본 뒤 바로 대화를 시작해요.",
    presetsTitle: "설치는 세 가지예요",
    presets: [
      { name: "기본", body: "나만의 BMO의 핵심이에요. 콘솔, 에이전트, 기억, 잡, 웹 읽기, 보고서, 비전, 그리고 고른 채팅 서비스가 들어가요." },
      { name: "올인원", body: "모든 유닛이 들어가요. 채팅 서비스 둘, 기기와 GPU 카드를 다루는 유닛까지요. 채널에 전부 올라와 있을 때 안내형 설치가 고를 수 있게 보여 줘요." },
      { name: "커스텀", body: "기본에 리서치, 노트, 캘린더처럼 고른 익스텐션을 더해요. 나중에 bmo extension add로 더 붙이고, bmo upgrade로 채널의 최신 버전으로 올려요." },
    ],
    elsewhere: `코딩 에이전트에게 전부 맡길 수도 있어요. 그 컴퓨터에서 Claude Code나 Codex를 열고 "${ADDRESS} 를 읽고 이 컴퓨터에 BMO를 설치해 줘."라고 건네면 돼요. 서버를 따로 두기 싫다면 아래 All-in-One 데스크톱 앱이 BMO를 내 PC에 설치해 바로 돌려요.`,
    runbook: "설치 매뉴얼 읽기",
  },
  ja: {
    title: "はじめる",
    sub: "BMO は bmo パッケージひとつでインストールします。systemd のある 64 ビットの Debian・Ubuntu マシンで、次の 4 行を実行してください。BMO の APT リポジトリを追加し、パッケージを入れて、ガイド付きインストールを始めます。ガイド付きインストールはインストールの種類を尋ね、sudo は一度だけ、あとはチャットボットのトークンやコンソールの名前とパスワードなど、あなたにしか用意できないものだけを尋ねて、終わるとコンソールのアドレスを伝えます。すべてのユニットはビルド済みで届くので、マシン上では何もビルドしません。いまは nightly チャンネルだけが公開されています。",
    line: COMMANDS,
    lineLabel: "このマシンで実行するコマンド",
    firstSignIn: "次にコンソールにサインインします。最初のサインインでは、自分だけのアシスタントであるスーパーバイザーを作ります。名前と写真、答えるモデル（まだ何も接続していなければその場で接続します）、ペルソナ（初期値はなし）を選び、あいさつを聞いたら会話を始めます。",
    presetsTitle: "インストールは 3 種類",
    presets: [
      { name: "ベーシック", body: "自分だけの BMO の中核。コンソール、エージェント、記憶、ジョブ、ウェブ読み取り、レポート、ビジョン、そして選んだチャットサービスが入ります。" },
      { name: "オールインワン", body: "すべてのユニットが入ります。チャットサービス 2 つ、マシンや GPU カードを扱うユニットまで。チャンネルにすべて揃うと、ガイド付きインストールが選べるようにします。" },
      { name: "カスタム", body: "ベーシックに、リサーチ、ノート、カレンダーなど選んだ拡張を加えます。あとから bmo extension add で追加し、bmo upgrade でチャンネルの最新に上げます。" },
    ],
    elsewhere: `コーディングエージェントにすべて任せることもできます。そのマシンで Claude Code か Codex を開き、「${ADDRESS} を読んで、このマシンに BMO をインストールして。」と渡してください。サーバーを置きたくなければ、下の All-in-One デスクトップアプリが BMO を自分の PC にインストールして、そのまま動かします。`,
    runbook: "インストール手順書を読む",
  },
  zh: {
    title: "开始使用",
    sub: "BMO 用一个 bmo 软件包安装。在带 systemd 的 64 位 Debian 或 Ubuntu 机器上运行下面四行：添加 BMO 的 APT 软件源，安装软件包，再启动引导式安装。引导式安装会问你要哪种安装，只请求一次 sudo，只向你要只有你才有的东西（聊天机器人的令牌、控制台的用户名和密码），装好后告诉你控制台的地址。所有单元都是构建好的，你的机器上不编译任何东西。目前只发布了 nightly 频道。",
    line: COMMANDS,
    lineLabel: "在这台机器上运行",
    firstSignIn: "然后登录控制台。第一次登录会让你创建自己的助手，也就是主管：名称和头像、回答用的模型（还没有连接的话当场连接），以及人设（默认为无）。听过它的问候语，就可以开始对话。",
    presetsTitle: "三种安装",
    presets: [
      { name: "基础", body: "你自己的 BMO 的核心：控制台、智能体、记忆、作业、网页读取、报告、视觉，以及你挑选的聊天服务。" },
      { name: "全合一", body: "所有单元，包括两个聊天服务以及管理机器和 GPU 卡的单元。频道里全部就绪后，引导式安装才会提供这个选项。" },
      { name: "自定义", body: "在基础上加上你挑选的扩展，例如调研、笔记或日历。之后可以用 bmo extension add 再加，用 bmo upgrade 升级到频道的最新版本。" },
    ],
    elsewhere: `也可以全部交给编程智能体：在那台机器上打开 Claude Code 或 Codex，把这一行交给它：“阅读 ${ADDRESS}，在这台机器上安装 BMO。”如果完全不想维护服务器，下面的 All-in-One 桌面应用会把 BMO 装到你自己的电脑上，直接在本机运行。`,
    runbook: "阅读安装手册",
  },
};
