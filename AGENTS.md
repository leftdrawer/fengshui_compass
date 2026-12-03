# AGENTS.md — fengshui_compass

> 상위 규칙 `C:\AI Projects\AGENTS.md`를 함께 따른다. 작업 전 이 폴더 `CHANGELOG.md` 맨 위 항목부터 읽는다.

## 목적
- 현공비성 풍수 나침반 정적 웹앱(한국어). 시각 기반은 Astryx Neutral 0.7.16이고, Apple HIG는 보조 기준이다. 자세한 것은 `DESIGN.md`, `README.md`.

## 실행
- 빌드 없음. 저장소 루트에서 `python -m http.server 8080` 후 `http://localhost:8080/`.

## 주의
- 작업 공간은 `src/workspace-model.js`(순수 계약), `workspace-store.js`(IndexedDB 트랜잭션), `workspace-ui.js`(화면), `workspace.css`로 나눈다. 기존 계산 앱은 반드시 `EunhoWorkspace.prepare()` 이후 실행해 활성 주택을 복원한다. 풍수 작업 키는 탭별 메모리 저장소를 사용하고 명시적 저장 시 IndexedDB에 쓴다. 기존 localStorage 원본은 마이그레이션 사본으로 보존한다.
- 만상유서 지원은 v5 인물 입력 JSON 부분 계약이다. 계산 엔진 이식이나 원본 앱 왕복 검증 완료로 표현하지 않는다. 백업 검토에서 원본 파일 전체 보관 범위를 표시한다.
- `npm test`, `npm run test:workspace`를 사용한다. 시각 기준은 Linux만 커밋하고, 수동 `visual` 워크플로의 `refresh_baselines`로 생성한 artifact를 검토한 뒤 반영한다. 개인정보 대신 합성 fixture만 사용한다.
- `compass_original.html`·`original_page.html`은 원본 보존용이다. 고치지 않는다.
- git 원격이 있으므로 상위 규칙의 동기화 절차를 따른다.
