# 저장본 비교 구현 계획

> **For agentic workers:** Use superpowers:executing-plans. 사용자 3·4·5 실행 승인에 따라 기존 설계의 후속 기능을 진행한다.

**Goal:** 두 저장본을 훼손하지 않고 입력 조건과 궁반 차이를 비교한다.
**Architecture:** 순수 comparison 모듈은 저장 스냅샷과 기존 현공 엔진을 사용한다. workspace UI가 읽기 전용 비교 창과 같은 사례 안의 독립 복사를 연결한다.
**Tech Stack:** Vanilla JS, native dialog/table, IndexedDB, Node test, Playwright.
**Spec:** ../specs/2026-12-10-property-comparison-design.md

## Global Constraints
- Astryx Neutral 0.7.16, 기존 계산 규칙, 원본 파일, 로컬 개인정보 보관 유지.
- 새 저장 형식·서버·계산 엔진 도입 없음. 390/1440 및 모바일 진입 URL을 확인한다.

## Review Focus
- 빈 향·연도 값을 0도/현재 연도로 임의 확정하지 않는다.
- 올해 시산과 건축 연도, 대문 방향과 건물 방향을 혼동하지 않는다.
- 같은 저장본·미저장 입력·다른 탭 변경 중 비교가 자료를 쓰지 않는다.
- 복사 작업은 스냅샷 깊은 복사·소유 사례 확인을 거친다.
- 경계각의 미확정/시산·미고정 상태를 숨기지 않는다.

## Task 1: 순수 비교와 복사
- [x] tests/workspace-comparison.test.cjs에 위 경계 입력 및 원본 불변성 검사 작성, 실패 확인.
- [x] src/workspace-comparison.js에 describe(snapshot, year), compare(left,right,year), duplicateProperty(state,caseId,propertyId,name) 구현.
- [x] 단위 검사 및 기존 npm test 통과.

## Task 2: 실제 사용 흐름
- [x] tests/visual/comparison.spec.mjs: 비교·필터·복사·원본 보존·경계각·모바일 키보드/넘침 실패 확인.
- [x] 두 HTML 로더, src/workspace-ui.js, src/workspace.css를 수정하고 기존 텍스트/상태를 보존.
- [x] 브라우저 회귀, 390/1440 밝은/어두운 비교 창을 렌더 확인.
- [x] 변경 로그·RESULT·검증 기록 후 작업 브랜치 커밋, 독립 최종 검토. 분석 화면 직접 비교 진입을 RED→GREEN으로 보완, 최종 Node 23/Chromium 25 통과.
