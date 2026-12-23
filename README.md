# RFSim Software Verification & Validation

[검증 사이트 열기](https://sewonkim91.github.io/RFSim-Software-Verification-Validation/) · [검증 보고서 PDF](docs/output/pdf/RFSim-Verification-2026.12.23.1.pdf)

RFSim 계산 엔진의 공개 검증 문서입니다. **검증일은 2026년 12월 23일**입니다. RFSim 2026.12.23.1 버전은 검증 규격 2에 따라 79개 사례에서 1,326개 검사를 통과했습니다.

- [기능별 결과](https://sewonkim91.github.io/RFSim-Software-Verification-Validation/#coverage)
- [이론식·LTspice·물리 법칙 검증](https://sewonkim91.github.io/RFSim-Software-Verification-Validation/#methods)
- [이론식 세부 검사 578건](https://sewonkim91.github.io/RFSim-Software-Verification-Validation/#theory)
- [LTspice 세부 검사 484건](https://sewonkim91.github.io/RFSim-Software-Verification-Validation/#ltspice)
- [물리 법칙 세부 검사 264건](https://sewonkim91.github.io/RFSim-Software-Verification-Validation/#physics)
- [판정 기준과 적용 범위](https://sewonkim91.github.io/RFSim-Software-Verification-Validation/#scope)

세부 검사에서 시험군을 선택하거나 항목명을 검색할 수 있습니다. 한도 대비 비율은 각 지점의 오차를 해당 지점의 허용 한도로 나눈 값의 최댓값입니다. 일부 응용·복합 회로의 명칭은 일반화했으며 해당 회로의 절대 오차는 공개하지 않습니다.

결과는 명시한 버전과 시험 조건에 한정됩니다. 자동 조합 및 무작위 시험 10,657개 조건은 이론식과 물리 법칙으로 전수 검사했고, 그중 6개를 LTspice로 대조했습니다. 실제 장비에 적용할 모델의 적합성은 별도 평가 대상입니다.
