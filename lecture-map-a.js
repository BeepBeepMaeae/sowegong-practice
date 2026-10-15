// 여섯 강의 PDF의 추출 본문과 인쇄 슬라이드 번호를 확인한 대응표.
// related는 같은 개념의 근거이며 문제의 특정 예시/정답까지 직접 뒷받침하지 않는다.
globalThis.LECTURE_MAP_A = {
  'p01-q01': [],
  'p01-q02': [
    { lecture: '06', pdfPage: 37, slidePage: 44, relation: 'direct', concept: 'flag에 따라 합·곱 기능을 선택하는 낮은 함수 응집도' },
    { lecture: '06', pdfPage: 38, slidePage: 45, relation: 'direct', concept: '논리적 응집도를 포함한 함수 응집도 순위' }
  ],
  'p02-q01': [{ lecture: '06', pdfPage: 29, slidePage: 33, relation: 'related', concept: 'ISO 26262의 ASIL A~D 등급별 설계 원칙 권고표. ASIL 풀네임은 없음' }],
  'p02-q02': [],
  'p03-q01': [{ lecture: '04', pdfPage: 78, slidePage: 94, relation: 'related', concept: '테스트 실행·결과 분석·버그 보고서. IEEE 829 산출물 구분은 없음' }],
  'p03-q02': [
    { lecture: '05', pdfPage: 41, slidePage: 45, relation: 'direct', concept: 'GoF 패턴 분류: Proxy는 구조, Command·Observer·Template Method는 행동' }
  ],
  'p04-q01': [],
  'p04-q02': [
    { lecture: '06', pdfPage: 66, slidePage: 73, relation: 'direct', concept: 'OCP: 기존 모듈 수정 없이 동작 확장' }
  ],
  'p04-q03': [
    { lecture: '06', pdfPage: 60, slidePage: 67, relation: 'direct', concept: 'HIS Number of Parameters 최대값 5' }
  ],
  'p05-q01': [{ lecture: '04', pdfPage: 78, slidePage: 94, relation: 'related', concept: '단위·통합·시스템·인수 시험 수준을 열거. 시험 유형과의 구분은 없음' }],
  'p06-q01': [
    { lecture: '06', pdfPage: 68, slidePage: 75, relation: 'direct', concept: 'DIP: 구현 대신 제공자 인터페이스에 의존' }
  ],
  'p06-q02': [
    { lecture: '06', pdfPage: 36, slidePage: 43, relation: 'related', concept: '강한 응집도와 유지보수성의 관계' },
    { lecture: '05', pdfPage: 41, slidePage: 45, relation: 'related', concept: 'Strategy를 포함한 GoF 행동 패턴 목록' }
  ],
  'p07-q01': [{ lecture: '04', pdfPage: 78, slidePage: 94, relation: 'related', concept: '단위·통합·시스템·인수 시험을 열거. 각 시험의 목적은 설명하지 않음' }],
  'p07-q02': [{ lecture: '06', pdfPage: 29, slidePage: 33, relation: 'related', concept: 'ISO 26262의 ASIL별 권고 수준 표시. 분기 커버리지 기준은 없음' }],
  'p07-q03': [
    { lecture: '06', pdfPage: 77, slidePage: 84, relation: 'direct', concept: '인터페이스는 구체 구현을 암시하지 않고 기능 추상화를 표현' }
  ],
  'p08-q01': [
    { lecture: '06', pdfPage: 47, slidePage: 54, relation: 'related', concept: 'Afferent coupling은 패키지 내부 클래스에 의존하는 외부 클래스 수' }
  ],
  'p09-q01': [],
  'p10-q01': [
    { lecture: '05', pdfPage: 41, slidePage: 45, relation: 'related', concept: 'Bridge는 GoF 구조 패턴' }
  ],
  'p11-q01': [
    { lecture: '06', pdfPage: 37, slidePage: 44, relation: 'direct', concept: '두 기능을 한 함수에 넣기보다 단일 기능 함수로 분리하여 응집도 강화' }
  ],
  'p14-q01': [
    { lecture: '06', pdfPage: 60, slidePage: 67, relation: 'direct', concept: 'CC는 복잡도, 매개변수 수·Fan In·Fan Out은 결합도/모듈화 지표' }
  ],
  'p15-q01': [],
  'p15-q02': [
    { lecture: '05', pdfPage: 24, slidePage: 25, relation: 'related', concept: '아키텍처 행동 뷰와 컴포넌트 행동 뷰에 Sequence Diagram 사용' }
  ],
  'p15-q03': [
    { lecture: '04', pdfPage: 26, slidePage: 26, relation: 'direct', concept: '2011 신뢰성 하위 특성: 성숙성·가용성·결함포용성·복구성' }
  ],
  'p15-q04': [
    { lecture: '02', pdfPage: 32, slidePage: 35, relation: 'related', concept: '요구사항과 구체 알고리즘·설계 선택 구분' },
    { lecture: '03', pdfPage: 90, slidePage: 91, relation: 'related', concept: '기능 요구 시나리오에서 내부 모듈·알고리즘 언급은 부적절' }
  ],
  'p15-q05': [
    { lecture: '06', pdfPage: 47, slidePage: 54, relation: 'related', concept: '패키지 간 의존에 따른 Afferent/Efferent coupling' }
  ],
  'p16-q01': [
    { lecture: '04', pdfPage: 60, slidePage: 65, relation: 'direct', concept: '성능 응답 측정: 지연·처리량·자원 사용 수준' },
    { lecture: '04', pdfPage: 63, slidePage: 72, relation: 'direct', concept: 'MTTF는 가용성 계산에 쓰이는 평균 고장 시간' }
  ],
  'p16-q02': [{ lecture: '03', pdfPage: 11, slidePage: 11, relation: 'related', concept: '활동 다이어그램을 행위 다이어그램으로 분류. 유스케이스 선후 표현 규칙은 없음' }],
  'p16-q03': [
    { lecture: '04', pdfPage: 58, slidePage: 59, relation: 'direct', concept: 'QA 시나리오 6요소: 자극·자극원·대상·환경·응답·응답 측정' }
  ],
  'p17-q01': [{ lecture: '05', pdfPage: 51, slidePage: 56, relation: 'related', concept: '설계 요소 사이의 의존성과 결합도. 일시적 의존과 지속적 연관의 구분은 없음' }]
};
