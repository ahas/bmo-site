[English](README.md) | [한국어](README.ko.md) | [日本語](README.ja.md) | **简体中文**

# bmo-site

BMO 项目的网站，地址为 https://bmo.ahas.io。一个落地页提供英文（`/`）、韩文（`/ko/`）、日文（`/ja/`）和简体中文（`/zh/`）版本，介绍产品、说明 BMO 的不同之处、接得越多就越大的四样东西（AI 模型、语音服务、即时通讯工具、电脑）、内置功能、展示在页面中绘制的控制台界面、与同样把工作从聊天推向结果的其他智能体产品作比较、说明这个版本新增的内容，提供两个桌面应用的下载，并列出公开仓库。页面默认使用深色主题，访客的系统要求浅色时则显示浅色。这是用 [Astro](https://astro.build) 构建的静态网站：服务器上不运行任何东西，也不向浏览器发送框架。字体（Mona Sans、JetBrains Mono，以及用于韩文、日文和中文的 Noto Sans）来自 npm 包，由构建从网站自身提供。页面附带的小脚本是内联的、可有可无：在读者允许时添加动效，并记住读者选择的语言，页面的每个部分没有它也都完整呈现。首个地址 `/` 以所选语言打开，未选过则按设备语言打开（设备语言为英语或本站没有的语言、而时区为 `Asia/Seoul` 时显示韩语）。带语言代码的地址不会跳转任何人。

## 构建与预览

```sh
bun install
bun run build      # writes the site to dist/
bun run preview    # serves dist/ at http://localhost:4321
bun run dev        # the development server with reload
```

下载区提供两个桌面应用：打开你已在运行的 BMO 服务器的远程控制器，以及在你的电脑上安装并运行 BMO 本身的 All-in-One。两者都在构建时从 jake 最新 GitHub 发布中的 `release.json`，即 `src/lib/release.ts` 指定的地址读取：远程控制器的文件在 `files` 下，All-in-One 的文件在 `allInOne.files` 下，如发布了领先于正式版的构建，则在 `preview`（最新的 alpha、beta 或发布候选）和 `nightly`（最新的每夜版）下，各自带着版本号列在正式版文件之下。远程控制器会在首次启动时询问各自 BMO 服务器的地址，因此同一套安装程序适用于所有部署。在发布上线之前，这个地址返回 404，下载区会说明暂时还没有可下载的版本，并链接到发布说明。站点由 testbed 部署（见下文「部署」）。

“开始使用”区给出在带 systemd 的 64 位 Debian 或 Ubuntu 机器上安装 `bmo` 软件包并启动引导式安装的四行命令、首次登录控制台时要回答的内容、三种安装方式，以及另外两条途径：交给编程智能体的那一行和 All-in-One 桌面应用。`/install.md` 提供这份手册，即索引的 `INSTALL.md`，在构建时从索引的 main 分支、`src/lib/runbook.ts` 指定的地址读取；构建离线或读不到索引时，改为提供一段指向手册的简短说明。该区各语言的文字在 `src/i18n/start.ts` 中。

## 检查

```sh
bun run check      # astro check: types of the pages and scripts
bun run build && bun run test
```

`bun run check` 不检查 `scripts/shots/` 下的截图脚本：它们引入旁边检出的各单元的浏览器测试框架（「截图」），只能在那个工作区里做类型检查。测试还会确认检查读取的每个文件的 import 都留在本仓库内。

`bun run test` 会像静态主机一样提供构建好的 `dist/`，并在 Chromium 中以 1440、1024、390 像素宽度打开四种语言的首页，检查：每个关键区块及其标题都在；绘制界面中的文字是该页面的语言；比较表的脚注都在表格下方；语言菜单能到达每个版本；没有元素超出窗口右边缘；手机上每个控件的高度至少为 44 像素。它还检查：浅色主题下绘制的界面呈浅色；故事区块的舞台跟随穿过窗口中线的那一步，在手机上每个场景位于自己的步骤内；首屏控制台和当前场景在可见时变化、离开视野就停下、减弱动效时完全不动；滚动之前，无论有没有脚本，每个部分都完全不透明；阅读类区块有每种语言的版本；任何页面都不提及非公开仓库，也不显示长破折号；每种语言的键和列表长度都相同。它需要 `playwright-core` 固定的 Chromium 版本，缺失时跳过浏览器测试。

## 部署

testbed 像部署其他所有单元一样按 `testbed.toml` 部署站点，因此合入 main 的提交会随本仓库的批量部署上线。门禁先运行 `bun run check`，构建 `dist/` 并以它运行测试；随后构建步骤把该提交构建进发布目录，并在切换部署树之前用 `rsync -a --delete` 把发布目录的 `dist/` 整体复制到为该域名提供服务的主机。哪台主机、哪个文件夹不写在本仓库里，而写在机器的设置中，即站点数据根目录下 `env/publish-target` 里的一个 rsync 目标。发布上线后，`scripts/deploy/served.ts` 会把站点地址返回的首页与发布目录自己的 `dist/index.html` 比对。部署记录，即部署根目录下的 `deployed.json`，指明主机所提供的提交。

## 结构

| 路径 | 内容 |
|---|---|
| `src/pages/` | `[...locale]/` 下的各语言页面（首页、指南、API 参考、发布说明）、404 页面、站点地图、API 搜索索引和 `/install.md` |
| `src/components/Home.astro` | 一种语言的落地页：按顺序排列各区块，并直接包含功能、新增内容、控制台界面和结束语 |
| `src/components/Hero.astro`, `Difference.astro`, `Story.astro`, `Compare.astro`, `GetStarted.astro`, `Download.astro`, `Repositories.astro`, `Faq.astro` | 落地页中单独拆出的区块：首屏、用删除线呈现的不同之处、可接入的四样东西及其场景、比较、开始使用、下载、仓库和常见问题 |
| `src/components/LiveScript.astro` | 页面唯一的内联脚本：进场效果、首屏倾斜和界面轮换、绘制界面的时间线和故事舞台 |
| `src/components/console/` | 首页绘制的控制台外框、部件和界面，一个界面一个组件 |
| `src/layouts/Layout.astro` | 文档头部、导航和页脚 |
| `src/i18n/` | 网站文案，`en.ts`、`ko.ts`、`ja.ts`、`zh.ts` 结构相同，单独存放的区块文案也在这里 |
| `src/lib/` | 地址、版本读取、公开仓库列表，以及绘制界面共用的部分和时间线 |
| `src/assets/shots/` | 指南使用的截图，WebP 原图由构建生成多种尺寸的 AVIF 与 WebP |
| `src/styles/` | 页面的样式表，按顺序加载：`tokens.css`（全部变量）、`base.css`、`home.css`、`frame.css`（页脚和 404）、`docs.css`，以及 `console.css`（控制台外框和部件） |
| `scripts/shots/` | 用于截图的脚本 |
| `scripts/deploy/` | 检查站点地址是否提供该发布构建的部署检查 |
| `testbed.toml` | testbed 检查、测试、构建和部署站点的方式 |
| `tests/` | 在浏览器中打开或直接读取构建后页面的测试，以及让文案保持同一结构的测试 |

## 首页上的界面

首页不使用截图。从首屏依次轮换的聊天室（带 TODO 看板）、项目、笔记、邮件和日历，故事里的四个场景（换到另一个 AI 的运行、实时对话、多个即时通讯工具的聊天室、接为节点的电脑），新功能下方的插件市场，到控制台区块里的流水线、研究、云盘、剧场、大脑和组织，首页展示的每个界面都由 `src/components/console/` 下的组件，按控制台自己的构成和令牌（`.ui-console`）、用控制台的标签在页面中绘制，文字在 `src/i18n/console.ts`；会动的界面在可见时播放 `src/lib/live.ts` 的时间线。因此界面使用该页面的语言，随页面呈现深色或浅色，在任何宽度下都清晰；其中细小的动态部分只在读者允许动效时才会动。每个界面对屏幕阅读器来说是一张以替代文本读出的图片，里面是虚构而无害的数据，其中的状态和事件都是 BMO 文档描述过的，页面上任何地方都不把它称作演示。

## 截图

截图由指南的各章使用。每章在 front matter 中写下界面名称，各语言完全相同；每个页面以该页面的语言、在两种主题下截取的截图展示这些界面。页面为深色时显示深色截图，为浅色时显示浅色截图，由访客的系统设置（`prefers-color-scheme`）决定，样式表也遵循同一设置。原图文件名以语言和主题结尾（`<screen>-<en|ko|ja|zh>-<dark|light>.webp`），一张截图的两种主题由 `src/components/Shot.astro` 提供。测试会确认每一章在每种语言和主题下都有截图，且每张截图都有展示它的章节。某种语言尚未截取的界面就用该语言截取，绝不以其他界面代替。

所有界面都以同一尺寸截取：桌面界面为 1440×900 CSS 像素，手机为 390×844，均为两倍像素。

截图只包含演示数据。它们取自拥有这些界面的单元的浏览器测试环境，用演示应答替换了环境自带的应答，并以指定的语言（`en`、`ko`、`ja` 或 `zh`）在两种主题下截取：

- `scripts/shots/console-shot.ts <language> <name> <path> [width] [height]`：控制台聊天室与 TODO 面板，在 `bmo-web` 为浏览器测试启动的控制台上截取（`client/tests/support/browser-console.ts`，地址见 `BMO_CONSOLE_TEST_URL`）；`room /rooms/42`，以及用 `SKIP=3` 截取的 `room-phone /rooms/42 390 844`。
- `scripts/shots/console-screens-shot.ts <language> [agents|cards]`：同一控制台上代理机构的角色，以及监控服务标签页中的 GPU 卡。
- `scripts/shots/console-apps-shot.ts <language> [org|catalogue|personal-apps|language]`：同一控制台上使用演示公司，截取某个团队的组织界面智能体标签页、应用目录、个人应用和显示设置中的语言菜单。
- `scripts/shots/brain-shot.ts <language>`：`bmo-brain` 浏览器宿主上关于某个人的记忆与概要。
- `scripts/shots/artifact-shot.ts <language>`：`bmo-artifact` 浏览器宿主上的归档文档。
- `scripts/shots/note-shot.ts [language ...]`：`bmo-note` 浏览器环境中的笔记，笔记归入文件夹并加了书签；未指定语言时截取所有语言。
- `scripts/shots/webp.ts`：把 `shots-out/` 中的截图转换为 `src/assets/shots/` 下的原图。

截图脚本假定各单元按 `bmo` 文件夹的布局检出在本仓库旁边。每张新图片在提交前都会人工检查是否含有个人信息。

## 比较

“与其他智能体团队并排比较”区块把 BMO 与四款同样从聊天或 issue 接手工作、并把它推向结果的产品并列：Devin、GitHub Copilot cloud agent、Cursor Cloud Agents 和 OpenHands，每款一列。BMO 自己所用的模型和编码智能体不在比较之列。`src/lib/comparison.ts` 保存各项标记，并在每一行旁边记下其他产品的标记所依据的官方文档及阅读日期；标记只说明这些文档所描述的内容，页面上也如此注明。行和脚注的文字在 `src/i18n/` 的 `compare` 下。

## 许可证

MIT，见 `LICENSE`。
