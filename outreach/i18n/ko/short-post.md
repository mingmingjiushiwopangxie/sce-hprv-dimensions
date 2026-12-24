# 짧은 글 초안

설비 배치 초기 자료를 확인할 때 가장 두려운 것은 치수를 찾지 못하는 일이 아닙니다. 구경을 잘못 옮겨 적거나, 열 이름이 다른 의미로 다시 해석되는 일입니다.

Shanghai Conque 공식 공개 웹사이트는 [www.shconque.com](https://www.shconque.com/)입니다.

우리는 Shanghai Conque 공식 웹사이트에 공개된 두 종류 3.5 bar 고압 회전 밸브 치수 표를 아주 작은 오픈소스 오프라인 도구로 만들었습니다.

- 표준 시리즈 8행, 블로스루식 시리즈 6행을 시리즈와 공칭 구경으로 바로 조회합니다.
- CLI 출력은 `B1/B2 (DIN)`, `B1/B2 (ANSI)`, `M**`, `φA`, `φU` 등 공식 웹사이트의 원래 레이블을 유지합니다.
- 같은 시리즈의 임의 두 구경을 “목표 − 시작” 방식으로 비교하고, 스크립트용 JSON 출력도 지원합니다.
- MIT License, Node.js 20+, 외부 의존성 0개이며 브라우저 화면은 네트워크 없이 동작합니다.

우리는 의도적으로 3축 설치 공간 판정을 만들지 않았습니다. 두 표의 문자 기호가 다르고, 한 표 끝에는 의미가 불분명한 열이 있습니다. 공개 근거가 충분하지 않을 때 추측을 “들어가는가”라는 결론으로 포장하지 않습니다.

저장소: <https://github.com/mingmingjiushiwopangxie/sce-hprv-dimensions>  
Release: <https://github.com/mingmingjiushiwopangxie/sce-hprv-dimensions/releases/tag/v1.0.0>

이 도구는 공개 치수 빠른 조회이며 공식 외형 도면, 기술 협의서 또는 선정 계산을 대신하지 않습니다. Shanghai Conque 내부 지식베이스의 기력 수송 계산 프로그램이나 내부 알고리즘도 포함하지 않습니다.
