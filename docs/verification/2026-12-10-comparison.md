# 저장본 비교 검증 — 2026-12-10

- 작업자: Codex. 합성 사례만 사용. 브랜치 `codex/dec10-property-comparison`, 기준 `350686b`.
- 동작: 사례 기록 → 저장본 비교 → 두 저장본 선택 → 다른 항목 필터 → Escape 종료. 사례 선택 → 저장본 복사 → 이름 입력 → 복사본 열기 → 방향 수정·저장·새로고침.

## 자동 검사

- `npm test`: Node 23개 통과(기존 16 + 비교/복사 7). 현공·주역 계산 대조 및 두 HTML의 DOM ID 177개 검사 통과.
- `npx playwright test workspace.spec.mjs comparison.spec.mjs --config playwright.local.config.mjs`: 최종 Chromium 25개 통과(기존 15 + 신규 10).
- 단위 검사: 빈 방향/연도, 대문과 건물 방향 분리, 고정/미고정 방향, 올해 시산과 주택 연도, 경계각, 동일 저장본, 깊은 복사와 사례 소유 관계, 입력 불변성.
- 브라우저: 선택/필터/닫기 초점, 복사본 저장·새로고침과 원본 보존, 검토 중 원본 변경 거절, 저장 공간 부족 시 롤백, 편집 중 사례 글 보존 및 쓰기 실패 상황의 읽기 전용 비교.
- 390/1440px × PC/모바일 URL: 긴 이름·HTML처럼 생긴 텍스트·미입력·경계각·밝은/어두운 모드. 문서/대화상자 가로 넘침 없음. 이름에서 실제 img 생성 없음. 마지막 서북궁과 고정 닫기 영역까지 확인.
- 테스트 선행: 모듈 미구현 Node 실패와 비교 버튼 미구현 브라우저 실패를 확인한 뒤 구현.
- 로그와 캡처는 로컬 `.qa/`, 버전 관리 제외. Windows에서 `python`과 4185 포트의 로컬 Playwright 설정 사용. 기존 Linux 시각 기준 이미지는 변경하지 않았다.

## 웹 구현 근거

Modern Web Guidance dialog·responsive-table·accessibility 지침에 따라 native dialog의 modal/초점/Escape 처리, caption과 행·열 scope, 표 구역 이름, label 연결, 색상 외 차이 표시를 적용했다. 기존 Astryx Neutral을 사용하며 새 라이브러리는 도입하지 않았다.

## 남은 범위

- 독립 검토: 분석→사례 이동의 자동 저장 문제를 수정했다. 분석에서 직접 비교하는 390/1440 회귀는 미저장 방향, 저장본, revision 불변을 확인한다(RED→GREEN). 검토에서 추가로 지적한 빈 building-heading은 기존 모델이 거절하는 입력이라 해당 지적은 철회됐다.
- 원격 PR: https://github.com/leftdrawer/fengshui_compass/pull/11. 첫 구현의 Linux 전체 CI https://github.com/leftdrawer/fengshui_compass/actions/runs/48374163074 성공. 최종 보완도 같은 검사 대상이다.

- 실제 휴대폰 센서, iOS Safari, 화면 읽기 프로그램과 실사용 자료 미검증.
- 계산은 기존 엔진을 그대로 사용. 올해 시산은 비교를 여는 현재 연도로 계산하며 저장 당시 연도 재현이라고 표시하지 않는다.
- main 병합과 운영 배포 전. 독립 검토 결과와 원격 동기화는 CHANGELOG/RESULT에 후속 기록한다.
