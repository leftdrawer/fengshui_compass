# 은호당 풍수·명리 도구

<!-- impeccable:product-schema 1 -->

## Platform

web

## Product Purpose

현재 제품은 좌향·택운으로 현공비성 궁반을 만들고 방 배치와 유년 비성을 살피는 한국어 웹앱이다. 2026-12-03 사용자는 디자인 개선과 萬象有序(만상유서) 기능의 이식 또는 연동을 통한 통합 사용을 요청했다.

## Users

- 은호당 운영자가 사용할 도구이며, 현재 화면에는 일반 사용자와 풍수 학습자용 설명이 있다.
- 통합 기능을 일반 방문자에게 어느 범위까지 제공할지는 아직 결정되지 않았다.

## Operating Context

- 기존 앱은 PC와 모바일 웹에서 실행되고, 모바일에서는 방향 센서를 이용하거나 좌향을 직접 입력한다.
- 현공비성 7단계 흐름과 주역 보조 자료를 제공한다.
- 통합 요구는 풍수와 명리 기능을 함께 사용하는 것이다. 상담 기록·고객 수납 등 참고 앱의 모든 기능을 즉시 개발하라는 확정 요구로 확대하지 않는다.

## Capabilities and Constraints

- 기존 기술: 정적 HTML, CSS, 바닐라 JavaScript. 별도 빌드 없음. GitHub Pages 배포.
- 계산 핵심은 `src/xuankong-engine.js`, 현재 화면·센서·저장 상태 결합은 `src/compass-app.js`에 있다.
- 사용자는 원작자에게 사용·이식 허락을 받았다고 확인했다. 소스 코드는 아직 받지 않았다. 허락을 다시 요구하지 않는다.
- 공개 사이트에서 계산 API 또는 웹에서 실행할 전체 계산 엔진은 확인하지 못했다.
- 공식 사례 변환기에서 가상 사례를 생성하여 `schemaVersion: 5`의 JSON 다운로드를 확인했다. 원본 앱에서의 실제 가져오기, 앱 전체 백업 형식, 양방향 호환은 미검증이다.
- 원본 보존 파일 `compass_original.html`, `original_page.html`은 수정하지 않는다.

## Brand Commitments

- 은호당 서명·한국어 설명·현공 전문 용어를 유지한다.
- Astryx Neutral 0.7.16과 기존 제품 의미색을 따른다. 2026-12-03 사용자가 1차 설계를 승인했고, 공통 사례·풍수 작업·JSON 교환 화면을 구현했다.
- 서로 다른 술법의 계산 결과와 해석 출처를 구분한다.

## Evidence on Hand

- `README.md`, `AGENTS.md`, `DESIGN.md`, `CHANGELOG.md`, `src/`, `tests/visual/`.
- 공식 소개: https://chartcast.myzenstar.com/
- 공식 변환 안내: https://chartcast.myzenstar.com/import/
- 공개 변환기: https://chartcast.myzenstar.com/import/offline.html
- 조사와 제안: `docs/superpowers/specs/2026-12-03-chartcast-integration-design.md`.

## Accessibility & Inclusion

프로젝트 규칙에 따라 한국어 줄바꿈, 44px 터치 영역, 키보드 포커스, 밝은/어두운 화면, 동작 줄이기, 모바일 안전 영역을 지킨다. 새 통합 화면은 구현 후 1440px·390px와 접근 가능한 오버레이를 확인한다.
