# 풍수 통합 작업 화면 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [x]`) syntax for tracking.

**Goal:** 승인된 1차 범위인 작업 중심 화면, 인물·주택·사례 관리, 검토 가능한 만상유서 v5 교환을 구현한다.
**Architecture:** 기존 현공 계산과 DOM ID는 보존한다. 순수 데이터 모델, IndexedDB 저장소, 화면 연결을 분리하고 기존 앱에는 명시적인 스냅샷 캡처 경계만 추가한다. 사례 전환은 저장 확인 후 기존 입력 키를 적용하고 다시 연다.
**Tech Stack:** 정적 HTML/CSS, 바닐라 JS, IndexedDB, Node 내장 테스트, 기존 Playwright.
**Spec:** `docs/superpowers/specs/2026-12-03-chartcast-integration-design.md` (2026-12-03 사용자 승인)

## Global Constraints

- Astryx Neutral 0.7.16, 기존 의미색·한국어·현공 계산과 원본 보존 파일 유지.
- 새 기록은 IndexedDB에 보관하며 서버 전송을 추가하지 않는다.
- 기존 PC/모바일 URL과 기존 브라우저 저장 키를 보존한다.
- 실제 만상유서 계산 엔진이나 앱 내 가져오기를 검증했다고 표시하지 않는다.
- 주역 원문·출처·초안 상태를 보존한다. 새 자료·인물은 합성 테스트에만 쓴다.

## Review Focus

1. 저장 차단·용량 부족: 성공 표시나 원본 삭제 없이 복구 경로를 제공한다.
2. 중복 외부 ID·로컬 수정 충돌: 행별 검토 후 반영하며 조용히 덮어쓰지 않는다.
3. 미지원 JSON 필드·날짜·문자열 HTML: 원문 보존, 잘못된 행 설명, 텍스트 렌더링.
4. 사례 전환 중 현재 작업: 현재 인물/주택에 저장된 후 목표 주택을 연다.
5. 모바일·키보드: 선택·입력·검토·오류·도움말까지 접근할 수 있다.

### Task 1: 데이터 모델과 교환 계약

**Files:** Create `src/workspace-model.js`, `tests/workspace-model.test.cjs`.
**Interfaces:** `EunhoWorkspaceModel`: `emptyState()`, `previewChartcast(text,state)`, `applyChartcast(state,preview,choices)`, `exportChartcast(state,batchId)`, `parseBackup(text)`, `captureStorage(storage)`, `restoreStorage(storage,snapshot)`; JSON cloneable 상태(`cases`, `people`, `properties`, `batches`, `migration`, `activeCaseId`, `activePropertyId`).

- [x] 테스트 먼저: v5 검증, unknown 보존, 중복·충돌, 양력 불가능 날짜·시각 미상, XSS 문자열, 백업 스키마·참조, 저장 실패 롤백.
- [x] `node --test tests/workspace-model.test.cjs` 실패 확인 후 최소 구현.
- [x] 같은 명령 PASS 및 기존 계산 검사 확인. 작업·변경 이력과 커밋.

### Task 2: 저장·사례 수명주기

**Files:** Create `src/workspace-store.js`; Task 1 테스트에 도메인 작업 테스트 추가. Modify `src/compass-app.js` 스냅샷 브리지.
**Interfaces:** `EunhoWorkspaceStore.open()` → `{read(), mutate(fn), close()}`. 한 IndexedDB 트랜잭션에 전체 상태를 쓰며 완료 이벤트 후 성공. 모델에 `createCase`, `saveCase`, `addProperty`, `migrateLegacy` 추가. `window.CompassWorkspaceBridge.capture()`는 현재 메모리 상태를 직렬화한다.

- [x] 테스트 먼저: 마이그레이션 재시도·중복 방지, 인물·주택 분리, 한 사례의 복수 연결, 작업 전환과 원본 보존.
- [x] 저장 API와 도메인 함수를 구현하고 Node 검사 PASS.
- [x] 브라우저에서 실제 IndexedDB 저장→새로고침→다시 열기 및 기존 작업 복사 확인.

### Task 3: 작업 화면과 교환 UI

**Files:** Create `src/workspace-ui.js`, `src/workspace.css`; Modify `compass.html`, `compass-mobile.html`, `src/iching-circle-ui.js`(필요한 경우), `src/compass-app.js` 첫 안내. 기존 로더가 새 모듈을 로드한 뒤 `EunhoWorkspace.start()` 실행.
**Interfaces:** 데이터 저장소·모델·캡처 브리지. 기존 궁반·측정 UI는 재사용하고 주역 패널은 자료 화면으로 이동한다.

- [x] 풍수 분석 / 사례 기록 / 주역 자료 / 자료 교환 탐색 및 현재 사례 저장 표시.
- [x] 사례·인물 편집, 주택 추가·열기, 이름·태그 검색, 백업 다운로드·검토 후 복원.
- [x] v5 가져오기 미리보기, 추가·충돌·제외 수와 행별 skip/update/copy 선택, 원본 필드 보존 재출력.
- [x] 데이터 오류는 role=alert, 성공은 role=status. 실패 후 폼 입력 유지. 최초 안내는 비차단형.
- [x] 1440/390, 360 안전 폭, 다크, 키보드, 모든 새 오버레이·기존 안내 확인. 의미 있는 동작 회귀를 추가하고 기존 시각 기준은 변경 화면에 맞춰 갱신.

### Task 4: 검증·검토·인계

**Files:** `README.md`, `DESIGN.md`, `PRODUCT.md`, `RESULT.md`, `CHANGELOG.md`, 계획 상태.

- [x] 기존 계산·주역·DOM 검사, 새 모델·저장·동작 검사.
- [x] Gridlines 정렬, Impeccable·Giting 검사. 기존 구조 예외는 문서화하고 새 화면의 결함 수정.
- [x] fresh reviewer의 전체 diff 검토와 중요한 문제 수정.
- [x] 승인 범위 구현·미검증 항목을 기록하고 main에 fast-forward, push, 공개 페이지의 새 파일/화면 확인.
