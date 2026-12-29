import type { Locale } from "./index";

// The questions people ask before they install BMO, in each language the site is read in, each answered only with what
// the public repositories' documents state: the install guide, the guidebook's getting-started chapter, the agency's
// providers and fallback roads, the voice services, jake and the node service, and the testbed's deployment.

export interface FaqWords {
  title: string;
  sub: string;
  items: { q: string; a: string }[];
  more: string;
  guide: string;
}

export const FAQ: Record<Locale, FaqWords> = {
  en: {
    title: "Questions people ask",
    sub: "Before you install, the short answers.",
    items: [
      {
        q: "What does BMO cost?",
        a: "BMO is open source under the MIT licence. It uses the subscriptions and keys you already have: Claude Code, Codex, OpenRouter or models on your own GPUs.",
      },
      {
        q: "What do I need to run it?",
        a: "A 64-bit x86 Debian or Ubuntu machine with systemd, an ordinary user account with sudo and 20 GB of disk; every unit arrives built from the package host, so nothing is compiled there. The All-in-One desktop app runs it on one PC: Linux with 16 GB of memory and 60 GB of disk, or Windows with WSL 2.",
      },
      {
        q: "How do I install it?",
        a: "Add BMO's APT repository, install the bmo package and run bmo install --nightly; the four lines stand under Get started. The guided install asks which install you want and only what you alone know, such as a chat bot's token and the console's name and password, and tells you the console's address when it's done. Claude Code or Codex can also do all of it from the install guide's address.",
      },
      {
        q: "What happens the first time I sign in?",
        a: "The console opens its start guide. As the administrator of a new platform you make your supervisor there, your own assistant: a provider for it if none is connected yet (a Claude login on the server, a provider's API key or a local AI), then its name and picture, its model and a persona, none by default. You can hear its greeting before you create it, and the guide ends with your first conversation.",
      },
      {
        q: "Can I keep the AI, voices and messengers I use?",
        a: "For AI: Claude Code, Codex, OpenRouter and OpenAI- or Anthropic-compatible addresses. For voice: OpenAI, ElevenLabs, Cartesia, Deepgram and OpenAI-compatible addresses. For messengers: Telegram, Discord and the console's own rooms.",
      },
      {
        q: "Can I attach a laptop too?",
        a: "Yes. Attach it as a node with Jake, on Windows, Linux or WSL, or over SSH. It disconnects while the computer sleeps, and seeing and working its screen is Windows only.",
      },
      {
        q: "What happens when a subscription runs out at night?",
        a: "The login in use is used to its limit, then the next login takes over. Once every login is spent, a job moves to the fallbacks you set for its agent and carries on from its handoff in the same checkout. An error alone never moves it.",
      },
      {
        q: "Does it deploy too?",
        a: "Yes, there's a deployment system. It runs the checks and tests, then deploys the repository.",
      },
      {
        q: "Where does my data stay?",
        a: "It is stored on the computer you installed BMO on, in each unit's own store. The AI, voice and messenger services you connect receive what is sent to them.",
      },
    ],
    more: "Still have questions?",
    guide: "Read the guidebook",
  },
  ko: {
    title: "자주 묻는 질문",
    sub: "설치하기 전에 궁금한 것들, 짧게 답해요.",
    items: [
      {
        q: "BMO는 얼마예요?",
        a: "BMO는 MIT 라이선스의 오픈소스예요. 이미 가진 구독과 키를 연결해 써요. Claude Code, Codex, OpenRouter, 내 GPU에서 도는 모델을 쓸 수 있어요.",
      },
      {
        q: "돌리려면 뭐가 필요해요?",
        a: "systemd가 있는 64비트 x86 Debian·Ubuntu 컴퓨터, sudo를 쓸 수 있는 일반 사용자 계정, 디스크 20GB면 돼요. 모든 유닛은 패키지 서버에서 빌드된 채로 받아서 그 컴퓨터에서는 아무것도 빌드하지 않아요. PC 한 대에서 돌리려면 All-in-One 데스크톱 앱을 쓰세요. 메모리 16GB와 디스크 60GB가 있는 Linux나 WSL 2가 있는 Windows면 돼요.",
      },
      {
        q: "어떻게 설치해요?",
        a: "BMO의 APT 저장소를 추가하고 bmo 패키지를 설치한 뒤 bmo install --nightly를 실행하세요. 네 줄 명령이 시작하기에 있어요. 안내형 설치가 어떤 설치를 원하는지, 채팅 봇 토큰이나 콘솔 이름과 비밀번호처럼 나만 아는 것만 묻고, 끝나면 콘솔 주소를 알려 줘요. Claude Code나 Codex에 설치 매뉴얼 주소를 건네 전부 맡길 수도 있어요.",
      },
      {
        q: "처음 로그인하면 뭐가 나와요?",
        a: "콘솔이 시작 안내를 열어요. 새 플랫폼의 관리자는 여기서 나만의 비서인 감독관을 만들어요. 연결된 공급원이 없으면 먼저 연결하고(서버의 Claude 로그인, 공급자의 API 키, 로컬 AI 중 하나), 이름과 사진, 모델, 페르소나(기본은 없음)를 정해요. 만들기 전에 인사를 들어 볼 수 있고, 마지막은 첫 대화예요.",
      },
      {
        q: "쓰던 AI와 음성, 메신저를 그대로 쓸 수 있어요?",
        a: "AI는 Claude Code, Codex, OpenRouter, OpenAI·Anthropic 호환 주소를 쓸 수 있어요. 음성은 OpenAI, ElevenLabs, Cartesia, Deepgram, OpenAI 호환 주소이고, 메신저는 Telegram, Discord, 콘솔의 대화방이에요.",
      },
      {
        q: "노트북도 붙일 수 있어요?",
        a: "네. Jake(Windows, Linux, WSL)나 SSH로 노드로 붙여요. 컴퓨터가 잠들면 연결이 끊기고, 화면을 보고 조작하는 건 Windows만 돼요.",
      },
      {
        q: "밤사이 구독 한도가 다 차면요?",
        a: "쓰던 로그인을 한도까지 다 쓰고 다음 로그인으로 넘어가요. 로그인이 모두 차면 그 에이전트에 정해 둔 폴백으로 옮겨, 같은 체크아웃에서 인계 메모를 받아 이어 가요. 에러가 났다는 이유만으로는 넘어가지 않아요.",
      },
      {
        q: "배포도 해 주나요?",
        a: "네, 배포 시스템이 있어요. 검사와 테스트를 거쳐 저장소를 배포해요.",
      },
      {
        q: "내 데이터는 어디에 있어요?",
        a: "BMO를 설치한 컴퓨터에, 유닛마다 따로 둔 저장소에 저장돼요. 연결한 AI, 음성, 메신저에는 거기로 보내는 내용이 가요.",
      },
    ],
    more: "더 궁금한 게 있나요?",
    guide: "가이드북 읽기",
  },
  ja: {
    title: "よくある質問",
    sub: "インストールする前に気になることに、短くお答えします。",
    items: [
      {
        q: "BMO の料金はいくらですか？",
        a: "BMO は MIT ライセンスのオープンソースです。すでに持っているサブスクリプションやキーをつないで使います。Claude Code、Codex、OpenRouter、自分の GPU で動くモデルが使えます。",
      },
      {
        q: "動かすには何が必要ですか？",
        a: "systemd のある 64 ビット x86 の Debian・Ubuntu マシン、sudo を使える一般ユーザーのアカウント、ディスク 20 GB です。すべてのユニットはパッケージサーバーからビルド済みで届くので、そのマシンでは何もビルドしません。PC 1 台で動かすなら All-in-One デスクトップアプリを使えます。メモリ 16 GB とディスク 60 GB の Linux か、WSL 2 の入った Windows です。",
      },
      {
        q: "どうやってインストールしますか？",
        a: "BMO の APT リポジトリを追加し、bmo パッケージを入れて bmo install --nightly を実行してください。4 行のコマンドは「はじめる」にあります。ガイド付きインストールが、どのインストールにするか、チャットボットのトークンやコンソールの名前とパスワードのような、あなたしか知らないことだけを尋ね、終わるとコンソールのアドレスを教えてくれます。Claude Code か Codex にインストールガイドのアドレスを渡して、すべて任せることもできます。",
      },
      {
        q: "初めてログインすると何が出ますか？",
        a: "コンソールがスタートガイドを開きます。新しいプラットフォームの管理者は、ここで自分だけのアシスタントであるスーパーバイザーを作ります。接続した供給元がなければ先に接続し（サーバーでの Claude ログイン、プロバイダーの API キー、ローカル AI のいずれか）、名前と写真、モデル、ペルソナ（初期値はなし）を決めます。作る前にあいさつを聞くことができ、最後は最初の会話です。",
      },
      {
        q: "今使っている AI、音声、メッセンジャーはそのまま使えますか？",
        a: "AI は Claude Code、Codex、OpenRouter、OpenAI か Anthropic と互換のアドレスを使えます。音声は OpenAI、ElevenLabs、Cartesia、Deepgram、OpenAI 互換のアドレス、メッセンジャーは Telegram、Discord、コンソールのルームです。",
      },
      {
        q: "ノート PC もつなげますか？",
        a: "はい。Jake（Windows、Linux、WSL）か SSH でノードとしてつなぎます。コンピューターがスリープすると接続が切れます。画面を見て操作できるのは Windows だけです。",
      },
      {
        q: "夜のあいだにサブスクリプションの上限に達したら？",
        a: "使っているログインを上限まで使い切り、次のログインに移ります。ログインがすべて上限に達すると、そのエージェントに設定したフォールバックに移り、同じチェックアウトで引き継ぎメモから続けます。エラーが出ただけでは移りません。",
      },
      {
        q: "デプロイもできますか？",
        a: "はい、デプロイの仕組みがあります。チェックとテストを通して、リポジトリをデプロイします。",
      },
      {
        q: "データはどこに置かれますか？",
        a: "BMO をインストールしたコンピューターの、ユニットごとのストアに保存されます。接続した AI、音声、メッセンジャーには、そこへ送る内容が届きます。",
      },
    ],
    more: "ほかにも気になることがありますか？",
    guide: "ガイドブックを読む",
  },
  zh: {
    title: "常见问题",
    sub: "安装之前想知道的事，简单回答。",
    items: [
      {
        q: "BMO 要花多少钱？",
        a: "BMO 是 MIT 许可的开源软件。接上你已有的订阅和密钥就能用：Claude Code、Codex、OpenRouter，或者你自己 GPU 上的模型。",
      },
      {
        q: "跑起来需要什么？",
        a: "一台带 systemd 的 64 位 x86 Debian 或 Ubuntu 机器、一个能用 sudo 的普通用户账号和 20 GB 磁盘。所有单元都以构建好的形式从软件包服务器获取，那台机器上不编译任何东西。想在一台电脑上跑，可以用 All-in-One 桌面应用：16 GB 内存、60 GB 磁盘的 Linux，或装了 WSL 2 的 Windows。",
      },
      {
        q: "怎么安装？",
        a: "添加 BMO 的 APT 软件源，安装 bmo 软件包，然后运行 bmo install --nightly，这四行命令在“开始使用”里。引导式安装会问你要哪种安装，只问只有你知道的东西，比如聊天机器人的令牌、控制台的用户名和密码，装好后告诉你控制台的地址。也可以把安装指南的地址交给 Claude Code 或 Codex，全部交给它来做。",
      },
      {
        q: "第一次登录会看到什么？",
        a: "控制台会打开开始向导。新平台的管理员在这里创建自己的助手，也就是主管：如果还没有连接供应来源，先连接一个（服务器上的 Claude 登录、提供方的 API 密钥或本地 AI），再设定名称和头像、模型和人设（默认为无）。创建前可以听听它的问候语，最后一步是第一次对话。",
      },
      {
        q: "现在用的 AI、语音和聊天软件能接着用吗？",
        a: "AI 可以用 Claude Code、Codex、OpenRouter，以及兼容 OpenAI 或 Anthropic 的地址。语音可以用 OpenAI、ElevenLabs、Cartesia、Deepgram 和 OpenAI 兼容地址。聊天软件支持 Telegram、Discord 和控制台自带的聊天室。",
      },
      {
        q: "笔记本电脑也能接入吗？",
        a: "可以。用 Jake（Windows、Linux、WSL）或 SSH 把它接为节点。电脑睡眠时连接会断开，查看和操作屏幕只支持 Windows。",
      },
      {
        q: "夜里订阅额度用完了怎么办？",
        a: "正在用的登录会用到上限，再换下一个登录。所有登录都用完后，任务转到你给这个智能体设的备用通道，在同一个检出目录里接着交接记录往下做。只是出了错不会切换。",
      },
      {
        q: "它也能部署吗？",
        a: "能，带有部署系统，经过检查和测试后部署代码仓库。",
      },
      {
        q: "我的数据放在哪里？",
        a: "保存在安装 BMO 的那台电脑上，每个单元有自己的存储。接入的 AI、语音和聊天软件会收到发给它们的内容。",
      },
    ],
    more: "还有别的问题？",
    guide: "阅读指南",
  },
};
