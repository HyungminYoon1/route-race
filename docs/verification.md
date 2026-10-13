# Verification

## 2026-10-13 — Systematic edge audit / LOCAL ONLY

[Per-app inventory, boundary matrix, baseline additions and RED_GREEN evidence](edge-cases-20261013.md). 5 new Node tests; final 31/31, npm check and diff check PASS. Actual isolated muted Chrome primary/negative flows and 1440/390/320 views; repeatable tools/edge-browser.cjs retained (browser not in CI). Rules/storage contracts retained. Uncommitted; REMOTE_CI/LIVE NOT_RUN. Separate from the earlier maintenance below.

## 2026-10-13 — 반례와 설명 과제 / LOCAL

추가 화면 근거: 아래 QA 폴더의 `changed-guide-320.png`는 펼친 새 과제 부분의 원본 크기 캡처입니다(`capture.cjs`). 줄바꿈·잘림·320px 문서 폭을 확인했습니다. 확인한 격리 브라우저의 콘솔 오류·경고는 네 앱 모두0개입니다.

- 소스: 저장소 목록·깨끗한 시작 상태, architecture.md, README.md, decisions/verification, gitattributes/gitignore/package, HTML·모든 src, 실제 app 콜백 시험·Bellman–Ford oracle 시험, check/serve 전체 확인(VERIFIED). 나머지 모델/공유/저장 시험과 CSS는 목록·관련 검사/실행으로 확인했으며 전체 재감사는 하지 않았습니다(PARTIAL). api-spec.md/requirements.md/AGENTS.md 없음. 부모 목록만 확인(PARTIAL); 형제·갤러리·순위 서버 내용은 NOT_INSPECTED/NOT_MODIFIED.
- 오류 조사: 재현·수정할 신규 탐색 오류는 확인하지 못했습니다. 독립 오라클과 기존 추적·동률·종료·코덱 계약을 유지합니다.
- 개선: w별 비용/확장 수 반례, 한 칸 복구 전후 BFS/Dijkstra의 비용과 횟수 비교, 미로 막다른 가지의 g/h 후보 설명 과제. UI 변경 YES.
- 파일: dist/index.html, README.md, docs/decisions.md, docs/verification.md.
- 최종 로컬: `npm test`26/26, `npm run check` PASS, `git diff --check` PASS. 600개 도전·180개 별도 지도·60개 사용자 비용 지도 독립 오라클, 전체 코드 왕복과 독립 완료 제외 조건 유지. 모든 JS·생성·탐색·점수/완료·저장 모듈 변경 없음.
- 브라우저: 자기 loopback/격리 Playwright Chromium. RR1-lure-0의 A* 비용23/43칸; Weighted w1=23/43, w2=23/45, w4=61/20. 실제 반례 확인. 빈 지도에서 키보드로 험지3칸 설계: BFS29·Dijkstra19·차이10·독립 완료1/1. 되돌리기, 잘못된 RR1/RRM1 거절과 지도 보존, S 주변4벽으로 전 전략 경로 없음, reduced-motion 시작 정지·한 단계 추적 확인. 1440×1000/390×844/320×844에서 결과와 과제 열림 상태 가로 넘침 없음. 관찰한 pageerror0.
- 캡처: 무시된 `tmp/output/playwright/qa-20261013/`의 `weighted-counterexample-1440.png`, `build-complete-1440.png`, `build-complete-390.png`, `build-complete-320.png`, `unreachable-320.png`; desktop/mobile 육안 확인. `qa.cjs`와 선택자 `#weight`, `#finish`, `#map`, `[data-mode="weight"]`, `.conditions`.
- 근거(2026-10-13 확인): [UC Berkeley CS188 Informed Search](https://inst.eecs.berkeley.edu/~cs188/textbook/search/informed.html). g/h와 벽을 무시한 맨해튼 추정의 뜻을 대조했습니다. 이 앱의 일관적 추정·닫힌 칸 정책·w>1 한계는 architecture와 독립 oracle 시험에 따릅니다. 수치는 위 코드·이 구현의 결과이며 실행 시간 벤치마크가 아닙니다.
- 한계: 실제 터치·다른 엔진·스크린리더·페이지 숨김·동일 origin 갤러리 통합은 이번 브라우저 범위 밖. REMOTE_CI/LIVE NOT_RUN. 커밋/푸시/배포/다른 에이전트/외부 서비스 추가 없음.

## Scope

route-race: model source and focused tests, static asset/syntax checks, browser interaction, remote workflow and public site are separate evidence levels. Existing unrelated services remain outside this change.

## Evidence

### 편집 지도 공유·독립 완료 기록 / 2026-10-09 / LOCAL

- SOURCE: 지정 저장소 route-race의 architecture.md, README.md, docs/decisions.md 및 관련 모델/UI/HTML/CSS/도구/테스트 전체 확인: VERIFIED. api-spec.md, requirements.md는 파일 목록에 없음. 시작 시 git status --short는 빈 출력(기존 변경 없음). 루트 파일 목록과 배포 워크플로/설정도 확인했습니다. 이전 tmp 이미지와 .git 이력은 이번 기능의 입력이 아니므로 제외했습니다. 인접 저장소는 15개 ID 확인을 위한 이름 목록만 사용했고 내용은 NOT_INSPECTED. 다른 저장소 파일 변경 없음.
- LOCAL_MODEL: npm test 26/26 통과. 기존 13개 유지, 비용 1..99의 독립 Bellman–Ford 비교 60지도 추가, 전체 편집 지도/혼합 비용/S/E/다섯 w의 왕복 후 실제 네 전략 추적 동일성, 최대 600칸, 경로 없음/S=E, 엄격한 코드 거절을 검사했습니다. 원래 600개 도전+180개 독립 지도 오라클 검사도 그대로 통과합니다.
- LOCAL_STORAGE_DOUBLE: 메모리 저장소 대역으로 합법적인 험지3칸 해법(0 기반 y=5, x=4/5/6; 화면 6행 5/6/7열)의 성공과 무편집/엔드포인트 이동/단절/편집 초과/비용99/작은 지도 실패를 확인했습니다. 예제·가져오기·힌트·비독립 시도 제외, 최초 방문 무쓰기, 증거 재계산, 기존 날짜 유지, 14개 타 앱 요약 보존, 자체 삭제, 손상/초과/차단/용량 실패를 검사했습니다. 이는 실제 브라우저 저장소의 실행 증거가 아닙니다.
- LOCAL_UI_HANDLER_DOUBLE: 실제 app.js를 최소 DOM/캔버스/클립보드 대역과 실행했습니다. HTML 선택자 존재, 편집→내보내기→가져오기→동일 코드, w/비용 유지, 오류 코드 지도 유지, 가져온 원본 다시 시작, 30×20 캔버스 크기 및 가져오기 되돌림, 32단계 되돌리기 상한, 합법 설계 실제 비용차이10, 완료/삭제, 힌트 사용 후 닫기·가져오기 후 undo·WebMCP 편집/계산의 완료 제외, 클립보드 수동 복사 fallback, RR1-trap-2026 회귀 비교를 확인했습니다. 레이아웃·실제 클립보드 권한·브라우저 E2E를 증명하지 않습니다.
- LOCAL_STATIC: npm run check 통과. 공개 자산8개 구문/HTML 참조/추가 모듈 import 참조/CSP/엄격 UTF-8/BOM 없음/CRLF, model.js 순수 경계 유지 및 achievements.js의 UI/시간/저장 의존 없음 검사. git diff --check 통과. 모든 변경 텍스트 UTF-8 without BOM/CRLF.
- BROWSER_E2E / SCREENSHOTS / REMOTE_CI / LIVE: 이번 변경은 NOT_RUN. 메인이 아래 일반 UI 흐름으로 실행·캡처·통합·게시를 담당합니다. 이 저장소에서 커밋·푸시·프로비저닝·계정 접근·다른 에이전트 생성 없음.

#### 메인 담당자의 실제 화면 캡처 흐름

1. 이 저장소에서 `npm run dev -- 0` 실행 후 출력된 로컬 URL을 여세요. 초기 화면에서 첫 방문 자체가 완료 기록을 만들지 않는지 확인합니다. 기존 브라우저 기록이 있으면 "기기 완료 기록 → 완료 기록 지우기"를 사용합니다.
2. "기본 지도"를 누르고 "그릴 험지 비용"을 **9**로 바꾼 뒤 "험지 · 비용 9" 선택. 편집기에 Tab 또는 클릭으로 포커스를 놓고 출발 S에서 **오른쪽 → Space**를 누르면 화면 6행 3열에 비용9가 그려집니다. w를 **4**로 선택하고 "결과 보기"를 누릅니다.
3. "지도 코드 내보내기 · 가져오기"를 열고 "코드 만들기". 코드와 비용9 칸, w=4, 실제 경로/비용/확장 수를 캡처합니다. "현재 지도 복사"를 누르면 현재 상태의 새 코드를 복사합니다. 권한 거절 시 선택된 텍스트를 Ctrl+C로 복사합니다. 코드 만들기만으로 클립보드에 쓰지 않습니다.
4. 복사한 코드를 보관한 뒤 "빈 지도"(설계 비용5)로 교체합니다. 코드 칸에 원래 코드를 붙여넣고 "가져오기". 비용9/S/E/원본 배열 및 w=4 복원, "결과 보기" 후 이전 수치/경로 동일성을 캡처합니다. **가져오기 자체나 그 결과 보기는 완료 1/1을 만들면 안 됩니다.** "되돌리기" 한 번은 직전 빈 지도/설정으로 돌아갑니다.
5. 전체 S/E 보존을 확인하려면 다시 코드를 가져온 후 "출발 S" 도구로 평지 칸을 선택하고 "도착 E"도 다른 칸으로 옮깁니다. 새로운 코드를 생성·복사하고 위 교체/붙여넣기/가져오기를 반복하여 두 엔드포인트와 모든 칸이 그대로인지 확인합니다. "다시 시작"은 가져온 지도와 비용/w를 복원합니다.
6. 코드의 `"version":1`을 `"version":2`로 바꾸거나 `"extra":1`을 추가하여 가져오기. 오류와 기존 지도 유지 확인. 코드 8192자 초과·타일 수 불일치·벽 S/E·비용0/100도 거절해야 합니다. 단절 지도와 S=E는 유효하며 각각 경로 없음/비용0을 표시해야 합니다.
7. **힌트를 닫고** "빈 지도"를 눌러 새 독립 설계를 시작합니다. "험지 · 비용 5" 선택 후 편집기에 Tab으로 진입하여 **오른쪽×3 → Space → 오른쪽 → Space → 오른쪽 → Space**. "결과 보기"에서 **편집3/8, S/E 유지, BFS 비용29, Dijkstra 비용19, 차이10, 목표 달성**을 캡처합니다. "기기 완료 기록"을 열면 **독립 설계 완료1/1**. 새로고침 후1/1 유지 및 갤러리 요약의 날짜가 불필요하게 바뀌지 않는지 확인합니다.
8. "완료 기록 지우기" 후0/1 확인. 다른 앱의 기존 요약이 남아 있어야 합니다. 새 빈 지도에서 힌트를 열고 닫은 뒤 동일 해법을 실행하면 목표달성 표시와 별개로 완료 기록은0/1이어야 합니다. 힌트를 닫은 상태에서 다시 빈 지도를 시작하면 새 독립 시도가 됩니다.
9. 1280px 데스크톱과 390px/320px에서 공유 코드 영역·도구·기기 기록·완료 비교를 펼친 화면을 캡처합니다. 긴 코드 줄바꿈, 가로 넘침, 실제 터치·키보드, 저장소 차단, reduced-motion/페이지 숨김 재생 정지는 실제 브라우저에서 보완합니다. 파일 다운로드나 네트워크 공유는 구현하지 않았습니다.

이 흐름은 개발자 콘솔의 점수 삽입이나 내부 함수 호출 없이 일반 컨트롤만으로 재현할 수 있습니다. 일반 예측 미션과 RR1 생성 규칙은 유지하며, 갤러리 완료 수의 total=1은 원래 독립 설계 미션 하나를 뜻합니다.

### 도전·추적·미션 확장 QA 범위 / 2026-10-09 / LOCAL ONLY

검사 대상: 변경 전 저장소 입력 16개 파일(architecture, README, decisions, verification, .gitattributes, .gitignore, package.json, workflow, HTML/CSS/model/UI/app, 기존 모델 테스트, check/serve)을 전체 읽었습니다. 지정된 route-race 문서·코드·테스트는 VERIFIED입니다. 다른 서비스는 NOT_INSPECTED / 작업 범위 밖입니다. 이번 파일 변경은 route-race에만 있습니다.

| 기능 / 상태 | 검사 흐름 | 필요한 화면 증거 |
| --- | --- | --- |
| 초기 도전 | 지도, 새 시도, 코드 입력, 실행 버튼 확인 | 데스크톱 초기 화면 |
| 다섯 지형 | 선택→결과→코드 재현→동일 결과 | 지형/코드와 결과 |
| 새 시도 | 반복 새 시도→코드 변화→코드로 원본 복원 | 코드 표시 |
| 예측 | yes/no 선택→계산 잠금→맞음/다름→다시 시작 | 피드백과 비용 근거 |
| 설계 | build 선택→키보드 험지 3칸→비용 차이 10→undo | 달성/편집 수/초기화 |
| w 교환 | lure-0, w=4→비용 손실→w=1→기본 A*와 일치 | 보장 문구와 비교 |
| 추적 | 한 단계→g/h/우선값/후보→슬라이더 Home/End | 후보 표, 현재 칸, 완료 경로 |
| 재생 | 시작→진행→정지→단계→결과→다시 재생 | 진행 중·정지·완료 상태 |
| 편집 | 다섯 도구, Space/Enter, 클릭/드래그, undo/restart/sample/blank | 커서 지형, 도구, 결과 폐기 |
| 실패/경계 | 코드 범위 초과, 지도 단절, S=E, 편집 한도 초과 | 지도 보존/채점 불가/설계 재조정 |
| 작은 화면 | 390×844, 320×780, 결과/힌트/후보 표 | 레이아웃과 가로 넘침 확인 |
| 접근성/생명주기 | 키보드, 터치, reduced-motion, 페이지 숨김 | 실행한 환경과 미실행 항목 분리 |

기본 QA는 위 흐름을 기준으로 기능과 화면을 따로 확인합니다. 실패 코드·단절 지도·한도 초과를 정상 흐름 외 탐색 대상으로 삼습니다. 외부 링크·원격 배포는 열거나 실행하지 않습니다.

#### 이번 확장 실행 증거

- LOCAL_MODEL: `npm test` 13/13 통과. 원래 4개 회귀 테스트 + 새 독립 오라클/추적/입력/미션 테스트 9개. 다섯 가족×120시드=600개, 독립 생성180개, 각 가족 uint32 최대 시드, 단절/S=E/최대30×20/전부험지를 검사했습니다. BFS는 독립 단위 비용 오라클, Dijkstra/A*는 독립 가중치 Bellman-Ford와 대조했습니다. Weighted w=1/1.5/2/3/4의 경로 유효성과 w=1 동등성, w>1 실제 비용 손실 반례도 확인했습니다.
- LOCAL_STATIC: `npm run check` 통과. 공개 자산5개 구문/로컬 참조/메타데이터/CSP/엄격 UTF-8/BOM 없음/CRLF/모델의 UI·저장소 의존 없음 검사. 변경11개 텍스트 파일도 UTF-8 without BOM/CRLF 확인, `git diff --check` 통과.
- BROWSER_LOCAL_IAB: Codex 별도 로컬 IAB 탭 `http://127.0.0.1:54800/`에서 실제 클릭/선택/키보드/마우스 드래그로 위 흐름을 검사했습니다. 다섯 가족의 코드 재현 후 비교 텍스트가 동일했고, 새 시도12회의 코드가 서로 달랐습니다. 예측 일치/불일치/잠금/무예측/초기화, w=4 반례 및 w=1 동등성, 설계3칸 비용차이10 달성, 9칸 한도 초과, 지도 단절, S=E 비용0, undo/restart/sample/blank와 다섯 그리기 도구를 확인했습니다. 재생은 3→8단계 진행 후 정지, 한 단계와 슬라이더 Home/End를 확인했습니다.
- TRACE_LOCAL_IAB: 단계1에서 꺼낸 출발 g=0/h=17, 후보2칸과 다음 후보 표를 확인했습니다. 완료 시 남은 후보가 이후 탐색하지 않는다는 설명, 네 전략의 경로/비용/확장/최대 후보와 실제 갱신 수를 확인했습니다. 모델 테스트는 후보 순서·우선값·g 개선의 합법성을 별도로 재구성하여 대조합니다.
- RESPONSIVE_LOCAL_IAB: 1280×720, 390×844, 320×780. 초기 지도/도구, 힌트/피드백, 완료 경로, 후보 표를 스크린샷으로 확인했습니다. 페이지 가로 넘침 없음; 320px 완료 상태 후보 표 너비231px/부모231px로 맞습니다. 긴 문구 줄바꿈과 결과 읽기를 확인했습니다. 세로 스크롤을 사용하는 페이지입니다.
- WEBMCP_LOCAL_IAB: 실제 네 전략 요약 읽기와 missing paint mode 거절 확인. UI 조작 검증과 도구 호출 검증을 구분합니다.
- CONSOLE_LOCAL_IAB: 이 로컬 탭의 캡처된 warning/error 로그0개. 모든 브라우저나 서버 상태의 증거는 아닙니다.
- SCREENSHOT_LOCAL: `tmp/weighted-comparison.jpg`는 RR1-lure-0/w=4의 실제 경로/비용23 대61/확장43 대20 화면입니다. tmp는 무시되며 배포 자산이 아닙니다.
- NOT_RUN: 주 화면의 MAIN_VISIBLE QA(이 실행의 브라우저 도구가 visible=true를 허용하지 않음), 실제 터치 장치/터치 취소, OS reduced-motion 환경, 페이지 숨김/종료 이벤트의 브라우저 실행 검증, 독립 스크린리더, 다른 브라우저. 공유 포인터 처리와 생명주기 구현은 읽었지만 실행 증거로 승격하지 않았습니다. 위 재실행 흐름으로 메인 브라우저에서 보완할 수 있습니다.
- REMOTE/LIVE: NOT_RUN. 커밋·푸시·배포·원격 CI·공개 페이지 확인·새 에이전트 생성 없음. 이 기록은 새 코드를 공개 페이지가 실행한다는 증거가 아닙니다.

#### 주 브라우저에서 다시 실행하기 좋은 흐름

1. `npm run dev -- 0`의 로컬 URL을 여세요. `RR1-trap-2026`을 재현하고 "그렇다"→결과 보기. BFS 17회/비용65, Dijkstra 23회/비용23과 예측 일치를 확인합니다.
2. `RR1-lure-0`, w=4, "아니다"→결과 보기. A* 비용23/43칸, Weighted 비용61/20칸과 예측 불일치를 확인합니다. w=1로 바꾸면 예측·결과가 지워지고 두 전략의 비용/확장 수가 같아집니다.
3. 미션을 "8칸 비용 차이 설계"로 바꾸고 험지 도구 선택. 편집기에 Tab 진입, 오른쪽 3번→Space→오른쪽→Enter→오른쪽→Space. 결과 보기에서 편집3/8, 비용 차이10, 달성 확인. undo는 편집2/8과 이전 결과 폐기를 보여줍니다.
4. 미로/관문/황야를 각각 선택해 코드와 결과를 기록한 뒤 같은 코드로 재현하세요. 한 단계와 슬라이더 Home/End로 실제 후보 표·갱신·완료 경로를 비교합니다.
5. `RR1-maze-4294967296` 거절 시 기존 지도 유지. 기본 지도 S의 오른쪽·아래·왼쪽·위 칸을 벽으로 막으면 모든 전략 "경로 없음", 예측 채점 불가. 다시 시작하면 원본 복원.
6. 작은 화면에서 힌트를 열고 결과/후보 표/가중치 선택/지도 도구를 확인하세요. 터치 드래그와 취소, reduced-motion 시작 정지, 숨긴 페이지의 재생 정지는 주 브라우저에서 추가 확인할 수 있습니다.

이 확장은 커밋·푸시·배포·원격 쓰기를 하지 않았습니다. 원격 CI/공개 페이지/MAIN_VISIBLE QA는 로컬 모델 또는 별도 탭 검사로 대체 증명하지 않습니다.

### 최초 배포 전 로컬 검증 / 2026-10-09

- LOCAL: npm test 4/4 통과. npm run check로 모델/UI 구문, 로컬 자산 참조, 메타데이터, CSP, BOM 여부 통과.
- BROWSER_LOCAL: 기본 지도에서 BFS 17회/비용65, Dijkstra·A* 19회/비용19 확인. 지도 편집·키보드·불완전 입력 거절.
- RESPONSIVE_LOCAL: 390×844, 320×780에서 페이지 가로 넘침 없음. 현재 검사한 브라우저에서 경고/오류 로그 없음.
- WebMCP_LOCAL: 기능 감지가 되는 브라우저에서 등록된 읽기/조작 도구의 정상 호출과 의도한 잘못된 입력 거절을 확인. 이 기능이 없는 브라우저에서는 일반 UI로 사용합니다.

### 배포 결과의 별도 기록

이 문서는 최초 배포 직전의 로컬 증거입니다. 원격 CI·공개 사이트 증거와 혼동하지 않습니다.
배포 후 커밋별 CI와 공개 URL 확인 결과는 [WEB LAB 종합 검증 기록](https://github.com/HyungminYoon1/web-lab/blob/main/docs/verification.md)에 기록합니다.
이 저장소의 이후 변경은 [Actions](https://github.com/HyungminYoon1/route-race/actions)에서 해당 커밋의 결과를 별도로 확인해야 합니다.
