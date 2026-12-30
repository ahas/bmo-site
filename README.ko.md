[English](README.md) | **한국어** | [日本語](README.ja.md) | [简体中文](README.zh-CN.md)

# bmo-site

BMO 프로젝트의 웹사이트로, https://bmo.ahas.io 에서 서비스합니다. 영어(`/`), 한국어(`/ko/`), 일본어(`/ja/`), 중국어 간체(`/zh/`)의 랜딩 페이지 하나로, 제품 소개, BMO가 다른 점, 끼워 쓸수록 커지는 네 가지(AI 모델, 음성 서비스, 메신저, 컴퓨터), 담긴 기능, 페이지 안에 그린 콘솔 화면, 채팅에서 결과까지 일을 끌고 가는 다른 에이전트 제품들과의 비교, 이번 릴리스에 더해진 것, 두 데스크탑 앱의 다운로드, 공개 저장소 목록을 담습니다. 페이지는 어두운 테마로 서고, 읽는 사람의 시스템이 밝은 테마를 원하면 밝게 섭니다. [Astro](https://astro.build)로 만든 정적 사이트라서 서버에서 실행되는 것은 없고, 브라우저로 보내는 프레임워크도 없습니다. 글꼴(Mona Sans, JetBrains Mono, 그리고 한국어·일본어·중국어용 Noto Sans)은 npm 패키지로 받아 빌드가 사이트에서 직접 제공합니다. 페이지에 붙은 작은 스크립트는 인라인이고 없어도 되는 것으로, 읽는 사람이 허락할 때 움직임을 더하고 직접 고른 언어를 기억하며, 페이지의 모든 부분은 스크립트 없이도 그려져 있습니다. 첫 주소 `/`는 고른 언어로, 고른 적이 없으면 기기 언어로 열립니다(영어이거나 사이트에 없는 언어인 기기도 시간대가 `Asia/Seoul`이면 한국어). 언어 코드가 붙은 주소는 누구도 옮기지 않습니다.

## 빌드와 미리보기

```sh
bun install
bun run build      # writes the site to dist/
bun run preview    # serves dist/ at http://localhost:4321
bun run dev        # the development server with reload
```

다운로드 섹션은 두 데스크탑 앱을 내놓습니다. 이미 돌리는 BMO 서버를 여는 원격 제어기와, BMO 자체를 내 PC에 설치해 돌리는 All-in-One입니다. 둘 다 빌드할 때 jake의 최신 GitHub 릴리스에 있는 `release.json`, 곧 `src/lib/release.ts`가 지정한 주소에서 읽습니다. 원격 제어기의 파일은 `files`, All-in-One의 파일은 `allInOne.files`, 릴리스에 앞선 빌드가 게시돼 있으면 `preview`(가장 새로운 알파, 베타, 릴리스 후보)와 `nightly`(가장 새로운 나이틀리) 아래에 있고, 각각 자기 버전과 함께 릴리스 파일 밑에 나열됩니다. 원격 제어기는 처음 실행할 때 각자의 BMO 서버 주소를 묻기 때문에, 같은 설치 파일을 모든 배포에서 씁니다. 릴리스가 게시되기 전에는 주소가 404로 응답하고, 다운로드 섹션은 아직 내려받을 수 있는 릴리스가 없다고 알리며 릴리스 문서로 연결합니다. 사이트는 testbed가 배포합니다(아래 「배포」).

시작하기 섹션은 systemd가 있는 64비트 Debian·Ubuntu 머신에 `bmo` 패키지를 설치하고 안내형 설치를 시작하는 네 줄의 명령, 콘솔 첫 로그인에서 묻는 것, 세 가지 설치, 그리고 다른 두 방법(코딩 에이전트에게 건네는 한 줄과 All-in-One 데스크탑 앱)을 보여 줍니다. `/install.md`는 그 런북, 곧 인덱스의 `INSTALL.md`를 빌드할 때 인덱스의 main 브랜치에서 `src/lib/runbook.ts`가 지정한 주소로 읽어 내보냅니다. 빌드가 오프라인이거나 인덱스를 읽지 못하면 런북을 가리키는 짧은 안내를 대신 내보냅니다. 이 섹션의 언어별 문구는 `src/i18n/start.ts`에 있습니다.

## 검사

```sh
bun run check      # astro check: types of the pages and scripts
bun run build && bun run test
```

`bun run check`는 `scripts/shots/`의 캡처 스크립트를 빼고 검사합니다. 이 스크립트들은 옆에 체크아웃된 유닛들의 브라우저 하니스를 가져오므로(「스크린샷」) 그 워크스페이스에서만 타입 검사가 됩니다. 검사가 실제로 읽는 파일들이 모두 이 저장소 안의 모듈만 가져오는지도 테스트가 확인합니다.

`bun run test`는 빌드된 `dist/`를 정적 호스트처럼 띄우고, 네 언어의 첫 페이지를 Chromium에서 1440, 1024, 390픽셀 너비로 엽니다. 핵심 섹션이 제목과 함께 모두 있는지, 그려진 화면의 글이 그 페이지의 언어인지, 비교 표의 각주가 모두 표 아래에 있는지, 언어 메뉴가 모든 버전에 닿는지, 창 오른쪽 끝을 넘는 요소가 없는지, 휴대폰의 모든 조작 요소가 44픽셀 이상 높은지를 확인합니다. 또 밝은 테마에서 그려진 화면이 밝게 나오는지, 이야기 섹션의 무대가 창 가운데를 지나는 단계를 따라가고 휴대폰에서는 각 장면이 자기 단계 안에 있는지, 히어로의 콘솔과 지금 단계의 장면이 보이는 동안 바뀌고 화면 밖에서는 멈추며 움직임을 줄이면 아무것도 움직이지 않는지, 스크롤하기 전에도 스크립트가 있든 없든 모든 부분이 불투명하게 보이는지, 읽는 섹션이 모든 언어에 있는지, 어느 페이지도 비공개 저장소를 지칭하거나 엠 대시를 보여 주지 않는지, 모든 언어가 같은 키와 같은 길이의 목록을 갖는지를 확인합니다. `playwright-core`가 고정한 Chromium 빌드가 필요하며, 없으면 브라우저 테스트를 건너뜁니다.

## 배포

testbed가 다른 모든 유닛처럼 `testbed.toml`에 따라 사이트를 배포하므로, main에 올라간 커밋은 이 저장소의 일괄 배포와 함께 라이브가 됩니다. 게이트는 `bun run check`를 돌리고 `dist/`를 빌드한 뒤 그 결과로 테스트를 돌립니다. 이어 빌드 단계가 커밋을 릴리스 안에 빌드하고, 배포 트리를 넘기기 전에 릴리스의 `dist/`를 `rsync -a --delete`로 도메인을 서비스하는 호스트에 통째로 복사합니다. 어느 호스트의 어느 폴더인지는 이 저장소가 아니라 머신 설정, 곧 사이트 데이터 루트 아래 `env/publish-target`의 rsync 대상 하나에 있습니다. 릴리스가 라이브가 되면 `scripts/deploy/served.ts`가 사이트 주소가 내주는 첫 페이지를 릴리스 자신의 `dist/index.html`과 맞춰 봅니다. 배포 기록인 배포 루트 아래 `deployed.json`이 호스트가 내주는 커밋을 가리킵니다.

## 구성

| 경로 | 담는 것 |
|---|---|
| `src/pages/` | `[...locale]/` 아래의 언어별 페이지(홈페이지, 가이드북, API 레퍼런스, 릴리스 노트), 404 페이지, 사이트맵, API 검색 색인, `/install.md` |
| `src/components/Home.astro` | 한 언어의 랜딩 페이지. 섹션을 차례로 놓고, 기능, 새로 들어온 것, 콘솔 화면, 맺음말을 직접 담음 |
| `src/components/Hero.astro`, `Difference.astro`, `Story.astro`, `Compare.astro`, `GetStarted.astro`, `Download.astro`, `Repositories.astro`, `Faq.astro` | 랜딩 페이지에서 따로 나눈 섹션. 히어로, 취소선으로 보여 주는 다른 점, 끼워 쓰는 네 가지와 각 장면, 비교, 시작하기, 다운로드, 저장소, 자주 묻는 질문 |
| `src/components/LiveScript.astro` | 페이지의 인라인 스크립트 하나. 등장 효과, 히어로 기울기와 화면 넘김, 그려진 화면의 타임라인, 이야기 섹션의 무대 |
| `src/components/console/` | 홈페이지가 그리는 콘솔의 틀, 부품, 화면. 화면마다 컴포넌트 하나 |
| `src/layouts/Layout.astro` | 문서 머리, 내비게이션, 푸터 |
| `src/i18n/` | 사이트 문구. `en.ts`, `ko.ts`, `ja.ts`, `zh.ts`가 같은 모양이고, 따로 둔 섹션의 문구도 여기 있음 |
| `src/lib/` | 주소, 릴리스 읽기, 공개 저장소 목록, 그려진 화면이 함께 쓰는 부분과 타임라인 |
| `src/assets/shots/` | 가이드북에 쓰는 스크린샷. WebP 원본을 빌드가 AVIF·WebP 여러 크기로 만듦 |
| `src/styles/` | 페이지의 스타일시트. 차례대로 `tokens.css`(모든 토큰), `base.css`, `home.css`, `frame.css`(푸터와 404), `docs.css`, 그리고 `console.css`(콘솔의 틀과 부품) |
| `scripts/shots/` | 스크린샷을 찍은 캡처 스크립트 |
| `scripts/deploy/` | 사이트 주소가 릴리스의 빌드를 내주는지 보는 배포 검사 |
| `testbed.toml` | testbed가 사이트를 검사·테스트·빌드·배포하는 방법 |
| `tests/` | 빌드된 페이지를 브라우저로 열거나 읽어서 확인하는 테스트와, 문구의 모양을 맞추는 테스트 |

## 홈페이지의 화면

홈페이지에는 스크린샷이 없습니다. 첫 화면이 차례로 넘기는 대화방(TODO 보드 포함), 프로젝트, 노트, 메일, 캘린더, 이야기의 네 장면(다른 AI로 넘어가는 실행, 실시간 대화, 여러 메신저의 대화방, 노드로 붙인 컴퓨터), 새로 들어온 것 아래의 마켓플레이스, 콘솔 섹션의 파이프라인, 리서치, 드라이브, 극장, 브레인, 조직까지, 홈페이지가 보여 주는 모든 화면은 `src/components/console/` 아래의 컴포넌트가 콘솔의 구성과 토큰(`.ui-console`), 콘솔의 라벨로 페이지 안에 직접 그리고, 그 문구는 `src/i18n/console.ts`에 있습니다. 살아 있는 화면은 `src/lib/live.ts`의 타임라인을 보이는 동안 재생합니다. 그래서 화면은 그 페이지의 언어로, 페이지와 함께 어둡거나 밝게, 어떤 너비에서도 선명하게 서고, 작게 움직이는 부분은 읽는 사람이 움직임을 허락할 때만 움직입니다. 각 화면은 화면 낭독기에게 대체 텍스트로 읽히는 그림 하나이며, 해가 없는 지어낸 데이터를 담고, 그 안의 상태와 일은 모두 BMO 문서가 설명하는 것이며, 페이지 어디에서도 데모라고 부르지 않습니다.

## 스크린샷

스크린샷은 가이드북의 장들이 씁니다. 각 장은 front matter에 화면 이름을 모든 언어에서 똑같이 적고, 각 페이지는 그 화면을 자기 언어로, 두 테마 모두로 찍은 캡처로 보여 줍니다. 페이지가 어두우면 어두운 캡처를, 밝으면 밝은 캡처를 보여 주며, 이는 읽는 사람의 시스템 설정(`prefers-color-scheme`)이 정하고 스타일시트도 같은 설정을 따릅니다. 원본 파일 이름은 언어와 테마로 끝나며(`<screen>-<en|ko|ja|zh>-<dark|light>.webp`), 한 캡처의 두 테마를 내놓는 일은 `src/components/Shot.astro`가 맡습니다. 테스트는 모든 장이 모든 언어와 테마의 캡처를 갖는지, 모든 캡처를 보여 주는 장이 있는지 확인합니다. 아직 어떤 언어로 찍지 않은 화면은 그 언어로 찍으며, 다른 화면으로 대신하지 않습니다.

모든 화면은 한 크기로 찍습니다. 데스크탑 화면은 1440×900 CSS 픽셀, 휴대폰은 390×844이며 둘 다 두 배 픽셀입니다.

스크린샷에는 데모 데이터만 있습니다. 각 화면을 가진 유닛의 브라우저 테스트 환경에서, 그 환경의 응답 대신 데모 응답을 넣어, 주어진 언어(`en`, `ko`, `ja`, `zh`)와 두 테마로 찍습니다.

- `scripts/shots/console-shot.ts <language> <name> <path> [width] [height]`: 콘솔 대화방과 TODO 패널. `bmo-web`이 브라우저 테스트용으로 띄우는 콘솔(`client/tests/support/browser-console.ts`, 주소는 `BMO_CONSOLE_TEST_URL`)에서 찍습니다. `room /rooms/42`, 그리고 `SKIP=3`으로 `room-phone /rooms/42 390 844`.
- `scripts/shots/console-screens-shot.ts <language> [agents|cards]`: 같은 콘솔의 에이전시 역할과 모니터 서비스 탭의 GPU 카드.
- `scripts/shots/console-apps-shot.ts <language> [org|catalogue|personal-apps|language]`: 같은 콘솔에서 데모 회사로, 한 팀의 조직 화면 에이전트 탭, 앱 카탈로그, 내 개인 앱, 화면 설정의 언어 메뉴.
- `scripts/shots/brain-shot.ts <language>`: `bmo-brain` 브라우저 호스트의 한 사람에 대한 기억과 요약.
- `scripts/shots/artifact-shot.ts <language>`: `bmo-artifact` 브라우저 호스트의 아카이브 문서.
- `scripts/shots/note-shot.ts [language ...]`: `bmo-note` 브라우저 스택의 노트. 노트는 폴더에 정리되고 북마크돼 있으며, 언어를 주지 않으면 모든 언어로 찍습니다.
- `scripts/shots/webp.ts`: `shots-out/`의 캡처를 `src/assets/shots/` 아래 원본으로 바꿉니다.

캡처 스크립트는 `bmo` 폴더가 배치하는 대로 각 유닛이 이 저장소 옆에 체크아웃돼 있다고 가정합니다. 새 그림은 커밋하기 전에 개인정보가 없는지 눈으로 확인합니다.

## 비교

"다른 에이전트 팀과 나란히" 섹션은 BMO처럼 채팅이나 이슈로 일을 받아 결과까지 끌고 가는 네 제품, Devin, GitHub Copilot cloud agent, Cursor Cloud Agents, OpenHands를 한 열씩 BMO 옆에 놓습니다. BMO가 직접 쓰는 모델과 코딩 에이전트는 비교 대상이 아닙니다. `src/lib/comparison.ts`에 표시와 함께, 행마다 다른 제품의 표시가 근거로 삼은 공식 문서와 그 문서를 읽은 날이 적혀 있습니다. 표시는 그 문서들이 설명하는 것만 말하며, 페이지에도 그렇게 밝힙니다. 행과 각주의 문구는 `src/i18n/`의 `compare` 아래에 있습니다.

## 라이선스

MIT. `LICENSE`를 보세요.
