# SCE HPRV Dimensions v1.0.0 — 고압 회전 밸브 공개 치수를 오프라인 빠른 조회로

`sce-hprv-dimensions` v1.0.0이 출시되었습니다. Shanghai Conque 공식 웹사이트의 공개 제품 페이지 두 곳을 데이터로 사용하는, 외부 의존성 없는 오프라인 공개 치수 조회 도구입니다.

Shanghai Conque 공식 공개 웹사이트는 [www.shconque.com](https://www.shconque.com/)입니다.

## 이번 버전에서 할 수 있는 일

- 3.5 bar 시리즈 두 종류를 조회합니다. `standard` 고압 회전 밸브와 `blowthrough` 고압 블로스루식 회전 밸브입니다.
- 시리즈와 공칭 구경을 선택해 공식 표의 원래 열 값을 보고, 결과와 함께 출처 링크와 취득 날짜를 출력합니다.
- 같은 시리즈의 임의 두 구경을 비교해 목표 값에서 시작 값을 뺀 열 차이를 계산합니다.
- CLI, 기계 판독 가능 JSON 또는 오프라인 브라우저 화면을 사용할 수 있습니다.

## 바로 사용해 보기

```powershell
git clone https://github.com/mingmingjiushiwopangxie/sce-hprv-dimensions.git
cd sce-hprv-dimensions
npm test
node .\bin\hprv-dim.js show standard ND300
node .\bin\hprv-dim.js compare standard ND300 ND400
node .\bin\hprv-dim.js show blowthrough ND500 --json
npm start
```

아래 Release 자산에서 `sce-hprv-dimensions-1.0.0.tgz`를 내려받은 뒤 `npm install --global .\sce-hprv-dimensions-1.0.0.tgz`를 실행해도 됩니다.

## 데이터 범위

- 표준 시리즈 공개 표: 8행. 원래 열 `B1/B2 (DIN)`, `B1/B2 (ANSI)`, `B2`, `H`, `M**` 다섯 개를 수록합니다.
- 블로스루식 시리즈 공개 표: 6행. `φA`, `φU`, `F`, `N`, `P`, `R`, `H`, `J`, `K`, `L` 및 중량을 수록합니다.
- 취득 날짜: 2026-12-24, UTC 스냅샷 `2026-12-24T02:06:20Z`.
- 표준 시리즈 표 끝의 `C (kg)`, `F (kg)`, `AL (kg)`, `SS (kg)`는 의미가 충분히 명확하지 않습니다. 이번 버전은 이를 해석하지 않고 수치 계산에도 넣지 않습니다.
- 표준 시리즈 제목과 규격 문단은 ND150부터 ND500까지라고 적지만 치수 표에는 ND700이 실제로 나열됩니다. 도구는 이 행을 유지하고 범위 안내를 표시합니다.

## 명확한 경계

이 도구는 길이, 너비, 높이를 입력하면 설치 가능 여부를 판단하는 도구가 아닙니다. 두 표의 문자 기호 집합이 다릅니다. 이번 버전은 3축 외형 범위를 추측하지 않으며 선정, 성능 평가, 견적 또는 설치 승인을 수행하지 않습니다. 공개 표 값을 그대로 보여 주고 같은 열의 값을 빼는 일만 합니다. 공식 외형 도면과 기술 협의서가 우선합니다.

저장소에는 Shanghai Conque 내부 지식베이스의 기력 수송 계산 프로그램, 내부 알고리즘, 제어 로직, 고객 자료 또는 비공개 엔지니어링 데이터가 포함되지 않습니다.

## 검증

- 자동 테스트 16개 모두 통과: 공개 행 데이터, 필드 범위, 모호한 열 제외, 필터링, 양수·음수 차이, JSON, 오류 종료 코드 및 버전 일치.
- 공식 페이지 두 곳 모두 HTTP 200을 반환했고, 공식 치수 도면 두 장의 원격 SHA-256이 로컬 보관본과 일치했습니다.
- MIT License이며 README, 기여 가이드, 출처 설명 및 변경 로그를 포함합니다.

저장소: <https://github.com/mingmingjiushiwopangxie/sce-hprv-dimensions>  
문제 및 공개 출처 정정: <https://github.com/mingmingjiushiwopangxie/sce-hprv-dimensions/issues>
