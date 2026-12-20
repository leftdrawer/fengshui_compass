# 변경 이력 (fengshui_compass)

## 2026-12-20 — 전체 백업과 복원 전 미저장 분석 보호

- 이름 없는 새 분석의 방위가 전체 백업에서 빠지고 복원 때 교체될 수 있어, ‘풍수 분석’에서 ‘사례로 저장’한 뒤 진행하도록 안내한다. 자료 교체 직전에 변경을 다시 확인하고, 저장된 자료만 내려받는 우회 기능은 유지했다. 오류는 화면 안에 표시하고 왼쪽 굵은 강조선은 없앴다. Astryx Neutral과 기존 키보드·터치 조작을 유지했다.
- 관련 파일은 src/workspace-ui.js, src/workspace.css, 두 compass HTML, README.md 및 tests/visual/workspace.spec.mjs. 수정 전 두 재현 검사가 실패했다. 수정 후 npm test 16개와 괘·DOM 대조, Chromium 작업 공간 검사 17개가 통과했다. 신규 390·1440px 합성 사례에서 백업 JSON에 입력한 방위가 남는지 확인했다.
- 작업자 Codex / GPT-6. 실기기 센서와 실제 사용자 자료는 사용하지 않았다. 브랜치 codex/protect-unsaved-analysis-20261220의 동기화·배포 결과는 상위 RESULT.md에 기록한다.

## 2026-12-20 — 나침반 디자인 운영 반영 확인

- Linux 기준 반영 커밋 `4fa17cc`의 GitHub Actions 일반 시각 검사 `50509462997`과 DOM 검사 `50509463044`가 성공했다. 분리 브랜치를 `main`에 빠른 전진 병합해 `origin/main`으로 푸시했다.
- GitHub Pages 기본 주소의 HTTP 200 응답에서 `workspace.css?v=2`를, CSS 응답에서 `--ws-glass`를 다시 읽어 확인했다. 관련 파일: `RESULT.md`. 작업자: Codex / GPT-6. 원격 동기화 성공.

## 2026-12-20 — 탐색 막대 유리 질감 정돈

- 사용자 지시에 따라 기존 구조를 유지하며 Astryx Neutral 탐색 막대에만 반투명 면과 현재 항목의 윗면 반사를 적용했다. 두 진입 HTML의 `workspace.css` 버전을 올려 배포 후 새 스타일을 받게 했다.
- 계산·계약 테스트 16개와 브라우저 작업 공간 테스트 15개가 순차 실행에서 통과했다(390px·1440px 탐색/오버레이 포함). GitHub Actions Linux 기준 생성 작업 `50508824797` 성공, 변경된 탐색 화면 6장만 반영했다. 관련 파일: `src/workspace.css`, `compass.html`, `compass-mobile.html`, `DESIGN.md`, `tests/visual/baselines/`, `RESULT.md`.
- 작업자: Codex / GPT-6. 원격 동기화와 운영 반영 결과는 후속 기록에 남긴다.

## 2026-12-14 — Impeccable 원격 반영 승인·완료

- 사용자가 SYSTEM 백업 예약과 함께 이 프로젝트의 보류된 두 로컬 커밋 푸시를 명시적으로 승인했다.
- origin/main에 400f932와 e395889를 푸시했고 e395889 기준 GitHub check-dom-ids·visual 검사 둘 다 성공했다. 보안 발견 코드와 src/workspace.css는 수정하지 않았다.
- 관련 파일: .impeccable/config.json, RESULT.md. 작업자: Codex.

## 2026-12-14 — Impeccable 원격 푸시 보류

- 오탐 예외와 기록은 로컬 main의 커밋 400f932에 저장됐다. 원격 main 푸시는 자동 승인 심사에서 운영 반영의 명시적 승인이 없다는 이유로 거부됐다. 우회하지 않았다.
- 예외 설정은 로컬에서만 적용된다. 원격 저장소와 배포는 이 단계에서 바뀌지 않았다. 관련 파일: .impeccable/config.json, RESULT.md. 작업자: Codex.

## 2026-12-14 — Impeccable 오류 문구 오탐 처리

- src/workspace.css:26의 side-tab 경고를 검토했다. 해당 3px 선은 카드 장식이 아닌 .ws-error 오류 문구의 의도적 표시다.
- impeccable hooks ignore-value side-tab "*" --file src/workspace.css로 이 파일의 해당 규칙만 예외 처리했다. CSS와 제품 동작은 변경하지 않았다. 재검사 결과 발견 0건.
- 관련 파일: .impeccable/config.json, RESULT.md. 작업자: Codex. 원격 동기화는 아래 커밋·푸시 결과에 따른다.

## 2026-12-04 — 커서 장식 제거 운영 반영 승인

- 사용자 “응 반영해” 승인에 따라 커서 장식 제거분의 커밋·main 병합·기존 경로 배포를 진행한다. 터치·스와이프·실데이터·접근 제한을 유지한다.
- 기존 브라우저 32개 화면 검증 완료. PR 검사와 배포 결과는 `C:/AI Projects/cursor-effects-deployment-2026-12-04.md`에 기록한다.
- 작업자: Codex. 이 기록 시점에는 운영 반영 진행 중이며 성공을 미리 주장하지 않는다.

## 2026-12-04 — 폰·태블릿 중심으로 커서 전용 장식 제거

- 사용자 지시: 마우스 커서 반응 효과는 불필요하며 폰·태블릿을 더 많이 사용함.
- EunhoFX 초기화에서 커서 추적 조명(light)·자석 이동(magnetic)의 해당 연결만 제거. 기본 버튼 상태·포커스, 터치/클릭·드래그, 숫자·선택·완료 효과 유지. 라이브러리 공통 API와 라이선스는 그대로.
- 기존 Astryx 테마·색·폰트·배치를 유지하고 HIG의 터치·키보드 피드백도 유지.
- 검증: 1440·1024·390px 초기/입력 화면과 일반 모션 PC에서 .fx-light 및 장식용 pointermove 등록 0, 페이지 오류·가로 넘침 0. npm test: 모델 16개 및 현공·주역·DOM ID 검사 통과. 센서/방위/저장 JS 미변경.
- 관련 파일: `compass.html`, `compass-mobile.html`, `DESIGN.md`, `RESULT.md`.
- 동기화: 작업 브랜치에서 커밋·push 대상으로 준비. main 병합·운영 배포는 아직 하지 않음. 실제 동기화 결과는 C:/AI Projects/RESULT.md에 기록.
- 작업자: Codex

## 2026-12-03 — 1차 통합 공개 배포와 최종 인계

- 일반 Linux CI `47141242219`의 데이터·계산 검사와 브라우저 51개 검사가 통과했다. 코드·기준 `c7b3612`를 원본 main에 fast-forward·push했고 GitHub Pages built를 확인했다.
- 공개 PC 1440px·모바일 390px에서 네 작업 화면을 확인했다. 오류·가로 넘침 0이며 HTML/CSS/JS 7개는 로컬과 줄바꿈 정규화 해시가 같다. 전체 64개 로컬 화면·오버레이 증거는 `.gridlines/2026-12-04-workspace/`에 보관한다.
- 관련 파일: `RESULT.md`, `docs/verification/2026-12-04-workspace.md`, 구현 계획. 마지막 기록은 실행 코드를 변경하지 않는다. 이 항목은 클라이언트 날짜를 사용하며 앞선 호스트 날짜 기록은 보존한다.
- 남은 범위: 원본 계산 엔진·원본 앱 왕복 호환·실기기 센서·화면 읽기 프로그램 검증. 주택 전환은 저장 후 한 번 다시 열고, 두 저장본 나란히 비교는 후속 기능이다.
- 동기화: 구현 main 푸시 및 공개 배포 성공. 결과 기록도 같은 main에 동기화한다.
- 작업자: Codex

## 2026-12-04 — 최종 화면 기준 검토와 Linux 검사 통과

- `c80fe7e`에서 Windows Chromium 51개 및 Linux 기준 생성 run `47140594309`가 통과했다. Linux의 Node 16개·기존 현공/주역/DOM 검사도 통과했다.
- 생성된 Linux 화면 기준 36개를 검토 후 반영했다. 1440/390px, PC/모바일 URL의 64개 패널·대화상자 캡처에 페이지 가로 넘침과 실행 오류가 없다.
- 관련 파일: `tests/visual/baselines/*-linux.png`, `RESULT.md`. 로컬 캡처는 `.gridlines/`에 보관하고 커밋하지 않는다.
- 동기화: 반경 수정 `c80fe7e` 원격 푸시 완료. 일반 화면 비교 CI를 통과한 뒤 main과 공개 페이지에 반영한다.
- 작업자: Codex

## 2026-12-04 — 좁은 나침반의 라벨 반경 수정

- Linux run `47139060640`에서 새 경계 검사가 360px 화면 6개를 실패시켰다(나머지 45개 통과). 실제 측정 결과 294px 나침반에 화면 폭 기준 반경 147.5px를 써 44px 버튼이 패널 밖으로 5.5px 나갔다.
- 반경을 실제 나침반 크기의 절반에서 공통 16px 여백을 뺀 값으로 제한했다. 계산·방향값·터치 목표 크기는 유지하고 검사 허용 범위를 느슨하게 바꾸지 않았다.
- 초기 앱이 작업 패널로 이동할 때 window resize가 발생하지 않아 이전 반경을 유지하는 원인도 확인했다. 실제 라벨 영역의 크기를 관찰해 패널 이동·다시 표시·창 크기 변경 시 반경을 갱신한다.
- 관련 파일: `src/workspace.css`, `docs/verification/2026-12-04-workspace.md`, 구현 계획 상태.
- 동기화: 이전 폭 수정 `ae9f921` 푸시 완료. 이번 반경 수정 검사와 Linux 기준 재생성 진행.
- 작업자: Codex

## 2026-12-04 — 모바일 URL의 넓은 화면 폭 제한 해제

- 최종 이미지 검토에서 모바일 URL을 1440px로 강제 열면 기존 560px 제한이 새 탐색 레일과 겹쳐 나침반 라벨이 잘리는 것을 발견했다. 두 URL이 같은 반응형 셸/분석 열 규칙을 쓰도록 기존 제한을 해제했다.
- 24산 라벨이 분석 패널 안에 있는지 시각 시험에 명시적으로 검사하도록 보강했다. 기존 계산과 저장 동작은 미변경이다.
- 관련 파일: `src/workspace.css`, `tests/visual/main-screens.spec.mjs`, `DESIGN.md`.
- 동기화: `528e48d` 푸시 및 Linux 51개 기준 생성 run `47137113725` 성공. 이 추가 폭 수정을 반영한 기준을 재생성 후 일반 비교 검사와 main 반영을 마친다.
- 작업자: Codex

## 2026-12-04 — 모바일 단계 이동과 실제 화면 검사 보강

- Linux 기준 생성 run `47134708346`은 49개 검사를 통과했으나 이미지 검토에서 궁반 이동 후 화면이 위로 끌려가는 문제를 찾았다. 활성 단계 버튼의 `scrollIntoView`를 표시줄 내부 가로 이동으로 바꿨다. 회귀 시험은 수정 전 1577px 이탈로 실패하고 수정 후 통과했다.
- 모바일 전용 URL의 옛 숨김 규칙으로 사라진 7단계 막대와 넓은 화면의 도움말 버튼을 복원했다. 두 URL의 기본 글자·바깥/안쪽 간격을 공유하고 고정 탐색 막대에 제목이 가리지 않도록 스크롤 여백을 맞췄다. 도움말 시험도 숨은 버튼 강제 실행 대신 실제 클릭으로 강화했다.
- Node 16개 및 브라우저 동작 15개, 화면 36개의 검사를 사용한다. 두 URL의 1440/390 주요 상태·대화상자 Gridlines 확인, 가로 넘침·런타임 오류 없음. 수정된 Linux 기준을 다시 생성한 뒤 일반 비교 검사를 거친다.
- 관련 파일: `src/compass-app.js`, `src/workspace-ui.js`, `src/workspace.css`, `tests/visual/`, `scripts/audit-workspace.mjs`, 검증 문서.
- 동기화: 앞선 구현 `7a9c861`의 브랜치 푸시 완료. 이 후속 수정도 별도 커밋·푸시한다. 최종 main 배포는 아직 진행 전이다.
- 작업자: Codex

## 2026-12-04 — 승인된 풍수 작업·사례·만상유서 교환 1차 구현

- 12-03 “ㅇㅇ”을 1차 설계 승인으로 반영했다. 원작자 허락을 받았으며 소스는 미확보라는 조건을 유지했다.
- Astryx Neutral 0.7.16의 풍수 분석/사례 기록/주역 자료/자료 교환 화면. 현재 사례 저장, 복수 인물·주택, 검색/편집, 기존 작업 복사, 탭별 입력 상태, IndexedDB 저장, v5 행별 검토·충돌·원본 보관·부분 재출력, 전체 백업/복원/직전 사본을 구현했다. HIG의 터치·포커스·라이트/다크·작은 폭 기준 적용.
- 독립 검토에서 찾은 새로고침 복원, 탭 문향 혼입, 충돌 중 새 사례 저장, 쓰기 실패 중 백업, 폼 재방문, 30MiB 초과 복원, 레거시 HTML 입력 경계, 원본 보관 범위, 비문자 메모와 미상 시각 문제를 회귀 시험과 함께 수정했다.
- 검증: Node 16개+현공/주역/DOM 177개 대조 통과. Windows Chromium 49개(화면 36+동작 13) 통과. 샌드박스 CDN 글꼴 차단은 네트워크 허용 환경에서 재검증했다. Gridlines 1440/390, 360 최소 폭 확인. Giting G6의 기존 분석 카드 수는 디자인 예외로 기록했다.
- 관련 파일: `src/workspace-*`, `compass*.html`, `src/compass-app.js`, `tests/`, `scripts/audit-workspace.mjs`, `docs/verification/2026-12-04-workspace.md`, 프로젝트 문서.
- 동기화: 작업 전 main pull 완료, Worktrunk의 `codex/compass-workspace`에서 구현. 이 커밋을 올린 뒤 Linux 기준 갱신·CI·main 반영 결과를 후속 기록한다.
- 남은 검증: 원본 앱 직접 가져오기·전체 백업·계산 엔진, 실기기 센서·화면 읽기 도구. 두 저장본 비교는 후속 확장. 시험에는 합성 자료만 사용했다.
- 작업자: Codex

> 규칙: 상위 `C:\AI Projects\AGENTS.md`. 최신 항목이 위, 한국어. 이 저장소는 **공개**(GitHub `leftdrawer/fengshui_compass`)이므로 개인정보·비밀값·손님 이야기를 적지 않는다.


## 2026-12-03 — 통합 설계 검토와 문서 동기화 확인

- 통합 설계 초안을 독립 검토했다. 제안한 1차 구현 계획을 막는 중요한 미답변 항목은 없으며, 원본 소스·역법 규칙·기준 출력은 후속 계산 엔진 이식의 선행 조건이다.
- 동기화: 설계 문서 4개를 커밋한 `eedcc1b`를 `origin/main`에 푸시 완료했다. 이 항목은 그 확인 결과를 기록한다.
- 상태: 제품 코드 미변경. 사용자에게 1차 범위와 설계 확인을 요청했다. 전체 기능 이식과 새 디자인 검증은 완료되지 않았다.
- 관련 파일: `RESULT.md`, `docs/superpowers/specs/2026-12-03-chartcast-integration-design.md`
- 작업자: Codex

## 2026-12-03 — 디자인 개선·만상유서 통합 조사와 설계 초안

- 사용자 요청: 기존 디자인을 개선하고 만상유서(萬象有序)의 기능을 이식하거나 통합해 함께 사용. 원작자의 사용·이식 허락을 받았으며 소스는 아직 없다고 확인했다.
- 조사: 공식 변환기에서 가상 사례 1건의 schemaVersion 5 JSON 생성·다운로드를 확인했다. 인물 입력 자료 교환 형식이며 계산된 명반을 이식하는 형식으로 간주하지 않는다. 원본 앱 가져오기·전체 백업·양방향 호환은 미검증이다.
- 제안: 공통 사례·풍수 작업 화면·JSON 교환을 1차로 만들고 원본 계산 모듈을 확보하면 도구별로 연결. 단계 순서와 화면 방향은 사용자 확인 전 초안이다.
- 검증: 현공 계산, 주역 자료, PC/모바일 필수 DOM ID 177개 검사 통과. 공개 PC 화면 관찰. 새 UI·제품 계산 코드는 변경하지 않았다.
- 관련 파일: `PRODUCT.md`, `docs/superpowers/specs/2026-12-03-chartcast-integration-design.md`, `RESULT.md`
- 동기화: 작업 전 `git pull --ff-only` 완료. 문서만 명시해 커밋·푸시하고 결과를 후속 항목에 기록한다.
- 남은 일: 1차 범위와 설계 확인, 구현 계획, 원본 계산 모듈/연동 명세 및 합성 기준 명반 확보. 새 화면·실기기 센서 미검증.
- 작업자: Codex

## 2026-12-01 — gemini-frontend-design 9차 글자·카드 정리

- 무엇: google-gemini/demolab `gemini-frontend-design` 규칙(Apache-2.0)으로 `compass.html`·`compass-mobile.html`·`index.html`·`src/astryx-bridge.css`·`src/iching-circle.css`의 글자 크기 526곳을 13px(.8125rem)·14px·16px·20px 단계로 맞췄다(1.5rem 이상 제목과 궁반·성반·나침반 도형 라벨은 그대로). 글자 토큰도 2xs·xs·sm 13px, lg 16px, xl 20px로 덮어썼다. 카드 안 카드(설명 카드)는 테두리·그림자를 빼되 위쪽 2px 상태색(빨강·금색)은 남겼다. 주역 칩은 '·'로 잇는 글자로, 눈썹 글자 자간은 0. 13px로 커진 모바일 7단계 막대는 줄바꿈 대신 가로로 밀고, 지금 단계가 보이게 스크롤한다(`compass-app.js`). 전환 7곳을 240ms 이하 ease-out으로. 센서 반응 전환(72ms·90ms)과 eunho-fx는 그대로.
- 왜: 은호당님 지시(12-01, "제미나이 스킬을 바탕으로 모두 과감하게 적용해도 돼"). 풍수 계산·문구·상태색 의미는 그대로.
- 커밋: `2d5b19a`(변경), `356cdf9`(상태색 테두리 복원), `1127bc3`(기준 그림 30장, CI run 46624306926 결과물). PR #9 → `1a05c04`(12-01 19:25 KST 병합). CI 통과 run 46625663154·46625671886, main visual 46626356915.
- 배포: GitHub Pages(pages-build-deployment run 46626352916 성공). 공개 `astryx-bridge.css` 해시 일치, 1440·390 화면을 공개 주소에서 확인했다. 캐시 무효화 `?v=141`(bridge), `?v=138`.
- 남은 일: 모바일 em 기반 h2(21.6px)와 `.axis strong`(14.6px)은 단계 밖으로 남음. 1024px 두 번째 단계 카드의 좁은 칸 줄바꿈은 이전부터 있던 것. 'draft'·'현공비성 아님' 상태 표지는 의미가 있어 남겼다.
- 관련 파일: 위 다섯 파일, `src/compass-app.js`, `tests/visual/baselines/`
- 작업자: Grok Bot (백업: `C:\Users\phlog\ai-audit\backups\20261201-1825-round9b\`)

## 2026-11-30 — 주요 화면 Playwright 시각 회귀와 좁은 칸 줄바꿈

- 무엇: 데스크톱·모바일의 첫 화면, 사용 안내, 궁반을 휴대폰·태블릿 너비(360·390·430·768·1024)에서 찍어 기준 이미지로 두고, GitHub Actions에서 같은 Linux Chromium으로 비교한다. 날짜와 오늘의 괘, 첫 방문 안내는 테스트 안에서만 고정한다. 한자가 시스템 글꼴로 그려져 생기는 가장자리 차이는 화면의 0.5%까지 허용한다.
- 기준을 찍으며 고친 것: 701–920px 일곱 칸 단계 이름과 모바일 하단 단계 막대가 단어 중간(`보기`→`보`/`기`)에서 끊기던 것. 같은 너비의 두 열에서 `9운`과 연도 범위가 한 줄을 넘어 카드에 잘리던 것(연도는 다음 줄). 궁반 위 방향 안내 두 문장이 나란히 놓여 잘리던 것(문장을 위아래로).
- 관련 파일: `tests/visual/main-screens.spec.mjs`, `playwright.config.mjs`, `.github/workflows/visual.yml`, `src/astryx-bridge.css`, `compass.html`, `compass-mobile.html`, `index.html`
- 작업자: Cursor Cloud Agent

## 2026-11-30 — 기록 보충: 11-28 커밋 3개 (정렬·한글 줄바꿈·버튼 대비)

- 무엇: 11-28에 기록 없이 들어간 Grok Bot 커밋 3개를 뒤늦게 적는다. 이미 push·GitHub Pages 배포된 상태다.
  - `5c4071c` 안내 창 강조 문단의 왼쪽 안쪽 여백 15→11px. 아래 단계 카드 글줄과 4px 어긋나 있었다(pritamux/gridlines 정렬 점검, MIT © Pritam Paul). 색·구조 그대로.
  - `3528e81` 한글 어절 줄바꿈: 본문 `word-break: keep-all`·`text-wrap: pretty`, 되돌리기 버튼 `white-space: nowrap`(hanmariyang/giting-skills의 hangul-wrap 규칙).
  - `c891df4` 밝은 테마의 '전문 해설' 버튼 글자 대비 4.32→4.94:1(Nutlope/hallmark 점검).
- 관련 파일: `compass.html`, `compass-mobile.html`, `index.html`, `src/astryx-bridge.css`
- 작업자: Grok Bot (은호당님 승인 '1부터 12까지 전부', 주간 점검 11-30 적용. 백업: `C:\Users\phlog\ai-audit\backups\20261130-1035-weekly\`)

## 2026-11-28 — 탭 선택 표시 미끄러짐·안내 창 자리 잡기 (eunho-fx-plus)

- 무엇: 도구 종류 탭(`#toolGroups .tool-tabs`)과 평면도 조정 탭(`#planControlGroups`)의 선택 표시가 앞 칸에서 새 칸으로 미끄러진다(EasyUI Animated Tabs·Morphin Tabs). 사용 안내·평면도 안내·잠금 창은 열릴 때 0.94→1.02→1로 살짝 넘쳤다가 자리 잡는다(EasyUI SettleModal). 색은 원래 선택 색 그대로, 계산 엔진·센서·저장 로직은 그대로.
- 출처: EasyUI(MIT © 2026 Suraj Maurya)·Morphin UI(MIT © 2026 Ivan Oliinyk)의 동작을 React 없이 새로 쓴 `eunho-fx-plus` 1.1. 페이지 안에 `<script id="eunho-fx-plus">`로 넣었다.
- 관련 파일: `compass.html`, `compass-mobile.html`, `CHANGELOG.md`
- 작업자: Grok Bot (백업: `C:\Users\phlog\ai-audit\backups\20261128-1856-round3\fengshui_compass\`)

## 2026-11-26 — eunho-fx 중 고장·산만한 효과 정리

- 무엇: 서명 금속광(가는 먹선이라 보이지 않음), `#viewSwitch` Gooey와 그에 묶인 전환 물결(숨은 채로 초기화되어 0×0), 안내 창 테두리 빛을 뺐다. 궁반(9궁) 둘레 빛과 현상, '나침반 켜기' 단추 빛, 주 단추 자석·카드 커서 빛은 그대로 둔다.
- 관련 파일: `compass.html`, `compass-mobile.html`, `CHANGELOG.md`
- 왜: 은호당님 점검 승인. 보이지 않거나 레이아웃·가독성을 해치는 효과만 걷어 내고, 맥락에 맞는 것은 그대로 둔다.
- 작업자: Grok Bot (백업: `C:\Users\phlog\ai-audit\backups\20261126-0406-fx-cleanup\`)

## 2026-11-25 — libraries.dev 효과 적용 (eunho-fx)

- 무엇: 은호당님 지시("libraries.dev 효과 컴포넌트 중 어울리는 것을 내 AI 페이지 전부에 적용"). libraries.dev 라이브러리(border-beam·thinking-orbs·liquid-gooey·metal-fx·img-fx)는 React 18 전용이라, 같은 효과를 React 없이 쓰는 공용 파일 eunho-fx 1.0(CSS+JS, gzip 약 10KB, thinking-orbs 엔진 MIT 포함)을 붙였다.
- 이 페이지에 쓴 것: 서명 빛 스침, '나침반 켜기' 단추 둘레 빛, 궁반(9궁)이 처음 그려지거나 바뀌면 현상되듯 드러남(2.5초에 한 번까지), 보고서 '쉬운 결과/전문 해설' 선택 표시(Gooey)와 전환 물결, 안내 창 열릴 때 빛 한 바퀴, 주 단추 자석·카드 커서 빛. 데스크톱·모바일 두 파일에 같게.
- 관련 파일: `compass.html`, `compass-mobile.html`, `CHANGELOG.md`
- 남은 일: 커밋·푸시는 은호당님 승인 후. 실기기 센서 화면은 확인 못 함.
- 지킨 것: 계산·저장·전송 로직과 글자(문구)는 바꾸지 않았다. `prefers-reduced-motion`이면 움직임이 모두 멈추고, 자석·커서 빛은 마우스가 있는 큰 화면에서만 켜진다. 화면 밖·숨은 탭에서는 멈춘다.
- 작업자: Grok Bot (백업: `C:\Users\phlog\ai-audit\backups\20261125-2045\`)

## 2026-11-21 — 저장소 점검: 계산 대조와 좁은 화면 단계 글자

- 무엇: 현공 운 구간, 자오 하괘, 24산 경계가 기존 계산과 같은지 보는 `scripts/check-engine.mjs`를 더했다. 모바일 하단 7단계 글자가 360px에서 잘리지 않도록 칸 안에서 줄바꿈되게 했다. 계산 결과, 문장, 주소, 저장 키는 그대로다.
- 왜: 계산 핵심에는 운·경계·좌향을 고정해 두는 자동 확인이 없었다. 좁은 화면의 단계 이름은 칸을 넘으면 앞글자가 잘렸다.
- 관련 파일: `scripts/check-engine.mjs`, `compass-mobile.html`, `README.md`, `CHANGELOG.md`
- 작업자: Cursor Cloud Agent (Grok Bot 구록이 경유)
- 남은 일·확인 필요: 이 검사는 GitHub Actions workflow에 넣지 않았다. 배포 설정은 이번 점검에서 건드리지 않는다. 실기기 나침반 센서는 확인하지 못했다.

## 2026-11-18 — astryx 테마 이식으로 UX/UI 정비

- 무엇을 바꿨는지 / 사용자 지시: "astryx와 stageshow를 활용해 웹에 배포된 사이트 UXUI 손보기", 테마만 이식하고 HIG는 보조 기준. React로 다시 쓰지 않았다. Astryx Neutral 0.7.16을 시각 기반으로 두고, 면·글자·테두리·반경·간격을 토큰에 연결했다. 한글은 Figtree 뒤 Pretendard와 Apple SD Gothic Neo로 두고 본문은 16px이다. 금·오렌지와 상태색, 계산, 주소, 데이터 파일은 그대로다. stageshow 그림은 넣지 않았다.
- 왜: 나침반은 회색 계측 화면에 금색 표식이 있는 도구라 Neutral이 맞다. 스크립트·세리프 테마는 궁반 숫자와 한글을 해친다. 테마 CSS가 간격·굵기 토큰을 비워 두어 카드 여백과 제목 굵기가 빠지던 것을 브리지에서 채웠다.
- 관련 파일: `src/astryx-bridge.css`, `src/astryx-neutral-0.7.16.css`, `compass.html`, `compass-mobile.html`, `index.html`, `src/compass-app.js`, `src/iching-circle.css`, `manifest.webmanifest`, `DESIGN.md`, `README.md`, `AGENTS.md`
- 작업자: Cursor Cloud Agent (Grok Bot 구록이 경유)
- 남은 일·확인 필요: 실기기에서 다크 모드 전환, 키보드 포커스, 360px 너비, 나침반 센서. 병합·수동 배포는 하지 않음. 캐시 번호는 137.

## 2026-11-16 — Astryx Neutral 시각 토대 적용

- 무엇: Astryx Neutral 0.7.16(MIT)을 로컬로 연결하고 두 화면의 배경·면·글자·테두리 토큰, 반응형 열, 키보드 포커스와 reduced-motion 스타일을 다듬었다. 풍수 나침반의 금·오렌지 의미색과 계산·7단계 흐름은 보존했다.
- 왜: 기존 풍수 도구의 정체성을 유지하면서 일관된 테마 토큰과 더 차분한 카드·반응형 구조를 제공하기 위해.
- 관련 파일: `compass.html`, `compass-mobile.html`, `src/astryx-neutral-0.7.16.css`, `ASTRYX-LICENSE-0.7.16.txt`, `DESIGN.md`
- 작업자: Cue AI assistant
- 남은 일·확인 필요: 실제 렌더링·키보드·360px 확인 후 로컬 커밋. 푸시·배포는 하지 않음.

## 2026-11-16 — 디자인 방향 선택을 위임받아 진행

- 사용자 지시: 현재 화면과 여섯 제공 참고 사이트를 살펴 최적의 방향을 선택하고, 별도 목업 승인 대기 없이 기존 기능을 보존하며 개선을 계속한다.
- 결정: 기존 원형 나침반·금/오렌지 의미색·한국어 설명·7단계 분석 흐름을 기준으로 보수적인 시각 개선을 우선한다. 구체적인 Astryx 테마와 버전은 패키지 확인 후 정한다.
- 관련 파일: `compass.html`, `compass-mobile.html`, `iching-circle.css`, `CHANGELOG.md`
- 작업자: Cue AI assistant
- 남은 일: 테마·버전 검증, 디자인 문서와 계획 작성, 접근성·화면 크기·기존 동작 테스트. 푸시·배포는 하지 않는다.

## 2026-11-16 — Astryx 기반 UI 개선 방향 승인 대기

- 무엇: 지침·README·변경 이력과 데스크톱/모바일 화면 구조를 읽기 전용으로 검토했다. UI 파일은 수정하지 않았다.
- 왜: 기존 원형 나침반, 금·오렌지 방향 표식, 한국어 설명과 7단계 분석을 보존하는 디자인 방향과 디자인 문서를 먼저 승인받기로 했다. 테마명·패키지 버전과 실제 화면 렌더링은 아직 검증되지 않았다.
- 관련 파일: `AGENTS.md`, `README.md`, `compass.html`, `compass-mobile.html`, `iching-circle.css`, `CHANGELOG.md`
- 작업자: Cue AI assistant
- 남은 일: 디자인 방향 승인 후 Astryx 테마와 패키지 버전을 확인하고, 기능을 유지하며 시각적 시안을 검증한다. 변경은 아직 없고 커밋·푸시·배포도 하지 않았다.

## 2026-11-13 — 용어는 두고, 문장은 쉽게, 각주는 카드마다 한 번

- 무엇: 풍수를 처음 보는 사람도 읽게 문장을 다시 다듬었다. 비성·산성·향성·승탁·승접·원운·유년·정향·하괘·겸향·체괘·궁반·택반·좌향은 그대로 두고, 카드나 구역에서 처음 나올 때만 번호 각주를 단다. 풀이는 `src/term-footnotes.js` 한곳에 둔다. 비성은 궁반의 아홉 칸을 차례로 옮겨 다니는 아홉 별이고, 육사는 문·길·부엌·침상·우물·화장실처럼 집 안팎에서 살피는 여섯 자리다. '집 뒤의 승탁이 아직 없음'은 '아직 확인되지 않음'으로 고쳤다. 표시하지 않은 침대·레인지·책상도 없다고 말하지 않는다. 캐시 번호는 136.
- 왜: 용어를 빼면 현공과 어긋나고, 문장을 그대로 두면 처음 보는 사람은 무엇을 해야 하는지 모른다. 미증명은 없음이 아니다.
- 현재 상태: 계산과 점수·상태·궁 코드는 그대로다. 각주는 작고 옅은 글씨로 카드 아래에 붙는다.
- 관련 파일: `src/term-footnotes.js`, `compass.html`, `compass-mobile.html`, `index.html`, `src/compass-app.js`, `CHANGELOG.md`

## 2026-11-13 — 한국어 문장을 말하는 말에 가깝게

- 무엇: 한 화면에서 같은 한자 풀이를 반복하지 않도록 정리했다. 승탁(承托), 좌향(坐向), 유년(流年)처럼 이미 한 번 보인 말은 다음부터 한글만 둔다. '높고 참 승탁', '좌석 승탁', '좌 뒤 승탁 미증명', '향성 승접 증거', '시스템 정보'처럼 어색한 말을 고쳤다. 방 이름 문장은 받침에 따라 은/는, 이/가, 을/를을 고른다. 캐시 번호는 135.
- 왜: 한자를 매번 붙이고, 명사만 쌓은 번역투가 손님에게 읽어 주는 말과 달랐다.
- 현재 상태: 계산과 엔진이 돌려주는 점수·상태·궁 코드는 그대로다. 화면에 나가는 문장만 바꿨다. 비성, 좌향, 정향, 겸향, 하괘, 체괘, 산성, 향성, 궁반, 택반, 유년, 원운, 승접, 승탁은 용어로 남겼다. 은호당 주소는 주소만, 실물 나침반에는 라경을 붙이지 않으며, 본문 운수는 9운, 반 위 숫자는 一–九다.
- 관련 파일: `compass.html`, `compass-mobile.html`, `index.html`, `src/compass-app.js`, `src/compass-professional-data.js`, `src/placement-advice-engine.js`, `src/dual-star-guidance.js`, `src/xuankong-temporal.js`, `src/xuankong-home-advisor.js`, `src/xuankong-goal-directions.js`, `src/xuankong-beginner-guide.js`, `src/xuankong-explanations.js`

## 2026-11-11 — 현공 용어를 표준 말로 다시 맞춤

- 무엇: '나는 별'을 비성(飛星)으로 되돌리고, 排盤을 뜻하던 '배반'을 궁반을 잡는 말로 바꿨다. 좌향·정향·겸향·하괘·체괘·유년·궁반·택운·원운·24산은 한 화면에서 한 번만 한자를 붙였다. 각도 상태는 배반이라고 쓰지 않고, 정향이면 하괘, 겸향이면 체괘라고 적는다. 캐시 번호는 134.
- 왜: 보는 사람은 현공을 알거나 배우는 사람이다. 용어를 풀어 쓴 말이 오히려 교재와 어긋났다.
- 현재 상태: 계산은 그대로다. 엔진이 돌려주는 중국어 방식 이름은 화면에 나올 때만 한국어로 바꾼다. 궁반 칸의 운성 숫자(一~九)는 반 위의 글자로 두었다. 주역 JSON의 괘 풀이는 현공 용어가 아니라 그대로 두었다.
- 관련 파일: `compass.html`, `compass-mobile.html`, `src/compass-app.js`, `src/xuankong-beginner-guide.js`, `src/xuankong-explanations.js`, `src/compass-professional-data.js`, `src/iching-circle.js`, `src/iching-circle-ui.js`, `src/xuankong-home-advisor.js`, `src/verse-explanations.js`

## 2026-11-11 — 헷갈리는 화면 글자를 쉬운 말로

- 무엇: 데스크톱·모바일 모두에서 운 이름, 비성 단계, 각도 상태, 유년 단계, 나침반 안내의 말을 바꿈. 바닥의 "은호당 제작 … 조언 도구" 소개 글을 뺐다. 은호당 주소는 주소만 링크로 남기고 "은호당 링크"와 화살표를 뺐다. 스크립트·스타일 주소의 캐시 번호를 133으로 맞춤.
- 왜: 한자로 된 운 이름, "비성 보기", "배반", "유년", "라경"이 무슨 뜻인지 화면만 보고는 알기 어려워서. "배반"은 각도가 배신한다는 뜻이 아니라, 좌향 각도가 24산의 한가운데인지·가장자리(겸향)인지·경계선인지를 가리키던 말이었다.
- 현재 상태: 기본 화면은 "9운 (2024~2043년)"과 "현재 시운". 3단계는 "비성반 보기", 7단계는 "유년 비성"과 해. 각도가 산 한가운데(0°)이면 "좌향 각도가 한 방향의 한가운데입니다".
- 관련 파일: `compass.html`, `compass-mobile.html`, `src/compass-app.js`, `src/xuankong-beginner-guide.js`, `src/iching-circle.js`

## 2026-11-10 — 앱 아이콘을 풍수 나침반 도안으로 교체

- 무엇: 파비콘·애플 터치 아이콘·웹 매니페스트 아이콘을 금색 고리, 후천 팔괘, 붉은 바늘, 비취색 바탕의 새 도안으로 바꿈. 16·32은 스쿼클, 180 애플 터치는 풀블리드(iOS가 모서리를 깎음). 매니페스트는 스쿼클 192·512를 `any`, 풀블리드 192·512를 `maskable`로 나눔. 파일 이름은 `*-v2.png`라서 주소 자체가 바뀐다. 소셜 미리보기(`og:image`)는 투명 모서리가 없는 풀블리드 512(`app-icon-maskable-512-v2.png`)를 가리킴.
- 왜: 홈 화면·탭·설치 아이콘이 같은 도안을 쓰게 하려고. Chrome은 설치한 웹 앱의 아이콘 주소를 바꾸지 않으면 그림이 바뀌어도 갱신하지 않으므로, 기존 파일을 덮어쓰지 않고 새 주소로 연결함.
- 현재 상태: 서비스 워커는 이 저장소와 배포 사이트에 없음. 예전 파일(`favicon-32.png`, `apple-touch-icon.png`, `app-icon-192.png`, `app-icon-512.png`)은 그대로 두었고, 페이지와 매니페스트는 v2만 가리킴. 헤더의 은호당 서명 이미지는 그대로.
- 관련 파일: `assets/favicon-16-v2.png`, `assets/favicon-32-v2.png`, `assets/apple-touch-icon-v2.png`, `assets/app-icon-192-v2.png`, `assets/app-icon-512-v2.png`, `assets/app-icon-maskable-192-v2.png`, `assets/app-icon-maskable-512-v2.png`, `manifest.webmanifest`, `compass.html`, `compass-mobile.html`

## 2026-11-10 — 주역의 원 자료 네 가지

- 무엇: 8궁 팔괘 카드, 좌향 보조 괘(향 상괘·좌 하괘), 오늘의 괘(서울 날짜·균등 추첨), 문왕괘서 64괘 고리.
- 자료: `data/` JSON. 글은 주역의 원 초안 그대로. 오행은 나침반 기존 값.
- 고리: 복희·소옹 원도 순서는 출처가 없어 넣지 않음.
- 빈 파일: `dual-star-corpus.json`은 코드가 요청하지만 저장소에 없음.
- 같이 고침: `#houseAxisLine` 앞에 빈 텍스트 칸이 없어 궁반을 그릴 때 스크립트가 멈추던 것을 고침.
- 이어서: 64괘 고리에 선천원도 선택을 더함. 기본은 문왕괘서. 차례는 효의 이진수이고, 자리는 주희 《주역본의》 복희육십사괘방위와 호일계 주석을 열어서 맞췄다. 건·구의 경계가 오(180°), 곤·복의 경계가 자(0°).
- `dual-star-corpus.json` 은 저장소에 없으므로 요청하지 않는다. 브라우저 404가 남지 않고, 성결 칸에는 파일이 없다는 짧은 안내만 둔다.
- 관련 파일: `src/iching-circle.js`, `src/iching-circle-ui.js`, `src/iching-circle.css`, `src/compass-app.js`, `compass.html`, `compass-mobile.html`, `data/`

## 2026-11-02 — AGENTS.md 새로 만듦

- 무엇: 에이전트가 먼저 읽을 짧은 `AGENTS.md`(목적·구성·주의)를 만듦. 내용은 README·CHANGELOG에서 확인한 것만.
- 관련 파일: `AGENTS.md`(새로)
- 작업자: Grok Bot (은호당님 승인 'A와 C부터', 점검 Page 자동 적용 항목)

## 2026-10-31 — CHANGELOG 신설

- 무엇: 이 프로젝트에 `CHANGELOG.md`가 없어(상위 규칙상 프로젝트마다 필요) 새로 만듦. 아래는 지금까지의 커밋 기록을 정리한 것이다.
- 현재 상태(요약): 은호당 현공비성 풍수 나침반. 중국어(번체) 원본 앱을 원작자 허락을 받아 한국어로 옮기고 애플 HIG 기준으로 다시 디자인한 정적 웹앱(HTML + 바닐라 JS, 빌드 없음). `index.html`이 기기를 감지해 `compass.html`(데스크톱)·`compass-mobile.html`(모바일)로 보냄. 자세한 것은 `README.md`.
- 지금까지의 변경 (커밋 기록 기준):
  - 2026-10-30 23:19 `6b3f3b0` 한국어 로컬라이징 + 애플 HIG 재설계
  - 2026-10-31 02:13 `e7e537f` 비밀번호 화면 없앰, 색을 뉴트럴 그레이 + 오렌지로
  - 2026-10-31 02:18 `8cc3eb8` GitHub Pages용 `index.html` → `compass.html` 이동
  - 2026-10-31 03:20 `f096066` 모바일 전용 컴팩트 페이지 추가, 기기 감지 자동 이동
  - 2026-10-31 03:48 `7c956bd` 앱 아이콘 PNG 다시 압축
  - 2026-10-31 03:48 `d1ed564` DOM 요소 null 방어와 id 대조 스크립트
  - 2026-10-31 03:49 `c8523d7` 두 HTML의 접근성·사용성 보강
  - 2026-10-31 03:49 `569601b` README를 현재 상태로
  - 2026-10-31 15:45 `3f659c0` 머리에 은호당 서명 로고, 글자 로고 뺌, 기본 테마를 라이트로
- 관련 파일: `CHANGELOG.md`
- 동기화: 시작 전 `git pull --ff-only`(이미 최신), 이 항목만 커밋·푸시.
- 작업자: Kiro / Claude Opus 5.5 (위 커밋들을 한 작업자는 기록에 없음)
