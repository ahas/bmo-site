import type { Locale } from "./index";

// The questions people ask before they install BMO, in each language the site is read in, each answered only with what
// the public repositories' documents state: the install guide, the guidebook's getting-started chapter, the agency's
// fallback roads and the job service's and testbed's deployment.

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
        a: "BMO is open source under the MIT licence. It runs on your own machines with the subscriptions and keys you already have: Claude Code, Codex, OpenRouter or models on your own GPUs.",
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
        q: "Do the agents deploy on their own?",
        a: "No. A job ends by merging its commit, and the deployment line puts main live once an hour, only after the checks and tests pass. If the service then fails its health check, the previous release is put back and the item goes back to its coder.",
      },
      {
        q: "What happens when a subscription runs out at night?",
        a: "The login in use is used to its limit, then the next login takes over. Once every login is spent, a job moves to the fallbacks you set for its agent and carries on from its handoff in the same checkout. An error alone never moves it.",
      },
      {
        q: "Where does my data stay?",
        a: "On the machines you run BMO on, in each unit's own store. What leaves is what a turn sends to the model provider you chose, and a model on your own GPU keeps even that at home.",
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
        a: "BMO는 MIT 라이선스의 오픈소스예요. 내 컴퓨터에서, 이미 가진 구독과 키로 돌아가요. Claude Code, Codex, OpenRouter, 내 GPU에서 도는 모델을 쓸 수 있어요.",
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
        q: "에이전트가 마음대로 배포하나요?",
        a: "아니요. 일은 커밋을 머지하는 데서 끝나고, 배포 줄이 한 시간마다 검사와 테스트를 통과한 main만 라이브로 올려요. 그 뒤 헬스 체크에 실패하면 이전 릴리스로 되돌리고, 그 항목은 코더에게 돌아가요.",
      },
      {
        q: "밤사이 구독 한도가 다 차면요?",
        a: "쓰던 로그인을 한도까지 다 쓰고 다음 로그인으로 넘어가요. 로그인이 모두 차면 그 에이전트에 정해 둔 폴백으로 옮겨, 같은 체크아웃에서 인계 메모를 받아 이어 가요. 에러가 났다는 이유만으로는 넘어가지 않아요.",
      },
      {
        q: "내 데이터는 어디에 있어요?",
        a: "BMO를 돌리는 내 컴퓨터에, 유닛마다 따로 둔 저장소에 있어요. 밖으로 나가는 건 내가 고른 모델 공급자에게 턴이 보내는 내용뿐이고, 내 GPU의 모델을 쓰면 그것마저 집 안에 머물러요.",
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
        a: "BMO は MIT ライセンスのオープンソースです。自分のマシンで、すでに持っているサブスクリプションやキーで動きます。Claude Code、Codex、OpenRouter、自分の GPU で動くモデルが使えます。",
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
        q: "エージェントが勝手にデプロイしますか？",
        a: "いいえ。作業はコミットのマージで終わり、デプロイの列が 1 時間ごとに、チェックとテストに通った main だけをライブにします。その後ヘルスチェックに失敗すれば前のリリースに戻し、その項目はコーダーに戻ります。",
      },
      {
        q: "夜のあいだにサブスクリプションの上限に達したら？",
        a: "使っているログインを上限まで使い切り、次のログインに移ります。ログインがすべて上限に達すると、そのエージェントに設定したフォールバックに移り、同じチェックアウトで引き継ぎメモから続けます。エラーが出ただけでは移りません。",
      },
      {
        q: "データはどこに置かれますか？",
        a: "BMO を動かす自分のマシンの、ユニットごとのストアにあります。外に出るのは、選んだモデルのプロバイダーにターンが送る内容だけです。自分の GPU のモデルを使えば、それさえ手元に残ります。",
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
        a: "BMO 是 MIT 许可的开源软件。它跑在你自己的机器上，用你已有的订阅和密钥：Claude Code、Codex、OpenRouter，或者你自己 GPU 上的模型。",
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
        q: "智能体会自己去部署吗？",
        a: "不会。任务在合并提交时结束，部署队列每小时把通过检查和测试的 main 上线。上线后没通过健康检查，就换回上一个版本，这一项回到编码智能体手里。",
      },
      {
        q: "夜里订阅额度用完了怎么办？",
        a: "正在用的登录会用到上限，再换下一个登录。所有登录都用完后，任务转到你给这个智能体设的备用通道，在同一个检出目录里接着交接记录往下做。只是出了错不会切换。",
      },
      {
        q: "我的数据放在哪里？",
        a: "放在跑 BMO 的你自己的机器上，每个单元有自己的存储。出去的只有每一轮发给你选的模型提供方的内容；用你自己 GPU 上的模型，连这些也留在家里。",
      },
    ],
    more: "还有别的问题？",
    guide: "阅读指南",
  },
};
