# RFSim Software Verification & Validation

[검증 사이트 열기](https://sewonkim91.github.io/RFSim-Software-Verification-Validation/) · [검증 보고서 PDF](docs/output/pdf/RFSim-Verification-2026.12.27.1.pdf)

RFSim 계산 엔진의 공개 검증 문서입니다. **검증일은 2026년 12월 27일**입니다. RFSim 2026.12.27.1 버전은 검증 규격 2의 기존 79개 사례와 전원·Scope 추가 21개 사례에서 1,502개 검사를 통과했습니다. 총 645,877개 값을 비교했습니다.

- [DC 전원, 전력 채널, 정상상태 순간전력과 Transient Tones](https://sewonkim91.github.io/RFSim-Software-Verification-Validation/#updates)
- [기능별 결과](https://sewonkim91.github.io/RFSim-Software-Verification-Validation/#coverage)
- [이론식·LTspice·물리 법칙 검증](https://sewonkim91.github.io/RFSim-Software-Verification-Validation/#methods)
- [이론식 세부 검사 615건](https://sewonkim91.github.io/RFSim-Software-Verification-Validation/#theory)
- [LTspice 세부 검사 605건](https://sewonkim91.github.io/RFSim-Software-Verification-Validation/#ltspice)
- [물리 법칙 세부 검사 282건](https://sewonkim91.github.io/RFSim-Software-Verification-Validation/#physics)
- [판정 기준과 적용 범위](https://sewonkim91.github.io/RFSim-Software-Verification-Validation/#scope)

세부 검사에서 시험군을 선택하거나 항목명을 검색할 수 있습니다. 한도 대비 비율은 각 지점의 오차를 해당 지점의 허용 한도로 나눈 값의 최댓값입니다. 전체 1,502건의 최대 절대 오차를 공개합니다. 응용·복합 회로 중 242건은 측정점 이름을 일반화하고 한도 대비 비율을 1% 미만, 1% 이상 10% 미만, 10% 이상 50% 미만, 50% 이상 100% 이하의 네 구간으로 표시합니다. 구간으로 표시한 항목은 해당 구간의 하한을 기준으로 정렬합니다.

결과는 명시한 버전과 시험 조건에 한정됩니다. 자동 조합 및 무작위 시험 10,657개 조건은 이론식과 물리 법칙으로 전수 검사했고, 그중 6개를 LTspice로 대조했습니다. 실제 장비에 적용할 모델의 적합성은 별도 평가 대상입니다.
