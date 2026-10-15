// 수강생 시험정보 사진에 적힌 문제 예시. 시험지 원문 캡처는 아니다.
globalThis.QUESTIONS_REPORTED = [
  {
    id: 'reported-uml', page: null, topic: 'UML', type: 'blank',
    promptEn: 'What does UML stand for? (                              )',
    prompt: 'UML은 무엇의 약자인가?',
    answer: 'Unified Modeling Language', aliases: ['통합 모델링 언어'],
    explanation: 'UML의 정식 명칭은 Unified Modeling Language이다. 제보 사진에는 질문 예시만 있고 정답은 없으므로 OMG의 공식 명칭으로 확인했다.',
    source: '수강생 시험정보 사진의 문제 예시; OMG 공식 명칭으로 정답 확인',
    sourceImage: 'KakaoTalk_20261014_181630815.jpg'
  },
  {
    id: 'reported-crud', page: null, topic: '유스케이스', type: 'boolean',
    promptEn: 'CRUD operations on data are represented as a single use case. (True/False)',
    prompt: '데이터에 대한 CRUD는 하나의 유스케이스로 표현한다. (O/X)',
    answer: true,
    explanation: '강의자료는 동일한 액터가 수행하는 관련 Create·Retrieve·Update·Delete를 하나의 유스케이스로 묶으라고 설명한다. 제보 문장은 이 동일 액터 조건을 생략했으므로 적용 범위를 함께 기억해야 한다.',
    source: '수강생 시험정보 사진의 문제 예시; 강의자료 03의 CRUD 병합 설명으로 판정',
    sourceImage: 'KakaoTalk_20261014_181630815.jpg'
  },
  {
    id: 'reported-fp', page: null, topic: '규모 측정', type: 'blank',
    promptEn: 'In software size measurement, what does FP stand for? (                              )',
    prompt: '소프트웨어 규모 측정에서 FP는 무엇의 약자인가?',
    answer: 'Function Point', aliases: ['기능 점수'],
    explanation: 'FP는 Function Point의 약자다. 강의자료 01에서 규모와 결함 밀도의 단위로 FP를 쓰며, 풀네임은 IFPUG 자료에서 확인했다.',
    source: '수강생 시험정보 사진의 약자 예시; 강의자료 01 및 IFPUG 자료로 확인',
    sourceImage: 'KakaoTalk_20261014_181630815_01.jpg'
  },
  {
    id: 'reported-qa', page: null, topic: '품질 요구사항', type: 'blank',
    promptEn: 'In a QA scenario for specifying quality requirements, what does QA stand for? (                              )',
    prompt: '품질 요구사항을 명세하는 QA 시나리오에서 QA는 무엇의 약자인가?',
    answer: 'Quality Attribute', aliases: ['품질 속성', '품질 특성'],
    explanation: '강의자료 02의 “QA(Quality Attribute) Scenario” 표기를 따른다. 다른 문맥에서 QA가 Quality Assurance를 뜻할 수 있으므로 이 문제는 QA 시나리오 문맥을 명시했다.',
    source: '수강생 시험정보 사진의 약자 예시; 강의자료 02의 풀네임으로 확인',
    sourceImage: 'KakaoTalk_20261014_181630815_01.jpg'
  },
  {
    id: 'reported-qm', page: null, topic: '품질 요구사항', type: 'blank',
    provisional: true,
    promptEn: 'In the software product quality model topic, what does QM stand for? (                              )',
    prompt: '소프트웨어 제품 품질 모델 문맥에서 QM은 무엇의 약자인가?',
    answer: 'Quality Model', aliases: ['품질 모델'],
    explanation: '강의자료 04에는 Software Product Quality Model이 나오지만 “QM”이라는 약어의 직접 표기는 없다. 제보 사진에도 문맥 없이 QM 약자만 적혀 있어, 이 정답은 품질 모델 문맥으로 복원한 학습용 해석이다.',
    source: '수강생 시험정보 사진의 약자 예시; 강의자료 04의 품질 모델 문맥으로 복원(약어 확장은 미확인)',
    sourceImage: 'KakaoTalk_20261014_181630815_01.jpg'
  },
  {
    id: 'reported-sequence', page: null, topic: 'UML', type: 'boolean',
    promptEn: 'A sequence diagram shows the relationships among interacting classes. (True/False)',
    prompt: 'Sequence Diagram은 상호작용하는 클래스들의 관계를 나타낸 것이다. (O/X)',
    answer: false,
    explanation: '시퀀스 다이어그램은 객체·역할의 생명선 사이에서 메시지가 오가는 시간 순서를 표현한다. 클래스 간 정적 관계를 표현하는 것은 클래스 다이어그램이다. 제보 문장의 “관계”가 상호작용 자체를 뜻한다면 해석이 달라질 수 있으나, 일반적인 UML 다이어그램 구분에 따라 X로 판정했다.',
    source: '수강생 시험정보 사진의 문제 예시; 강의자료 05의 시퀀스 다이어그램 설명으로 판정',
    sourceImage: 'KakaoTalk_20261015_041208232.png'
  },
  {
    id: 'reported-java-aggregation', page: null, topic: 'UML', type: 'choice',
    promptEn: 'In Java, A extends B and implements C. A receives a D object from outside, and the same D can be used by another object independently of A. Which UML class relationships best fit these facts?',
    prompt: 'Java에서 A는 B를 상속하고 C를 구현한다. D 객체는 외부에서 전달받으며 A와 독립적으로 존재하고 다른 객체도 공유할 수 있다. 가장 적절한 클래스 관계는?',
    options: ['A→B 일반화, A→C 실체화, A◇→D 집합', 'A→B 일반화, A→C 실체화, A◆→D 합성', 'A→B 실체화, A→C 일반화, A◇→D 집합', 'A→B 일반화, A→C 의존, A◆→D 합성'],
    optionsEn: ['A→B generalization, A→C realization, A◇→D shared aggregation', 'A→B generalization, A→C realization, A◆→D composition', 'A→B realization, A→C generalization, A◇→D shared aggregation', 'A→B generalization, A→C dependency, A◆→D composition'],
    optionsKo: ['A는 B 상속·C 구현·D 공유 집합', 'A는 B 상속·C 구현·D 합성', 'A는 B 실체화·C 일반화·D 공유 집합', 'A는 B 상속·C 의존·D 합성'],
    answer: 0,
    explanation: 'extends는 일반화, implements는 인터페이스 실체화다. 이 문제는 D가 A와 독립적으로 존속하고 공유될 수 있다고 명시했으므로 공유 집합(빈 마름모)을 고른다. 제보 사진에는 코드·선택지가 없어서 관계를 구별할 수 있도록 학습용 상황과 보기를 새로 작성했다. 단순한 Java 필드 참조만으로 UML 집합 관계를 확정할 수는 없다.',
    source: '수강생 시험정보 사진의 Java→클래스 다이어그램 주제를 바탕으로 작성한 학습용 문제',
    sourceImage: 'KakaoTalk_20261015_041208232.png'
  },
  {
    id: 'reported-structured-analysis', page: null, topic: '요구사항 분석', type: 'choice', provisional: true,
    promptEn: 'Which is least related to structured analysis? 1. DFD  2. C language  3. Structure chart  4. UML',
    prompt: '다음 중 구조적 분석과 가장 관련이 없는 것은? 1. DFD  2. C lang  3. structure chart  4. UML',
    options: ['DFD', 'C lang', 'structure chart', 'UML'],
    optionsEn: ['Data flow diagram (DFD)', 'C programming language', 'Structure chart', 'Unified Modeling Language (UML)'],
    optionsKo: ['자료 흐름도', 'C 프로그래밍 언어', '구조도', '통합 모델링 언어'],
    answer: 3,
    explanation: 'UML은 주로 객체지향 모델링 표기법이므로, 구조적 분석·설계 계열의 DFD·structure chart와 구별된다. 다만 C 언어 역시 분석 기법이 아니라 구현 언어다. 제보에는 정답 표시가 없고 “가장 관련 없는”의 기준도 불분명해 4번은 잠정 판정이다. 수업의 의도에 따라 2번도 가능하므로 직접 판정을 바꿀 수 있다.',
    source: '수강생 시험정보 사진의 문제 예시; 정답 표시가 없어 잠정 판정',
    sourceImage: 'KakaoTalk_20261015_041208232.png'
  }
];
for (const question of globalThis.QUESTIONS_REPORTED) question.englishTranslated = true;

// 새 제보와 동일하거나 매우 가까운 원본 족보 문항은 중복 생성하지 않는다.
for (const part of [globalThis.QUESTIONS_PART_1, globalThis.QUESTIONS_PART_2, globalThis.QUESTIONS_PART_3]) {
  for (const question of part || []) {
    if (['p30-q02', 'p16-q01', 'p26-q01'].includes(question.id)) question.reportImage = 'KakaoTalk_20261015_041208232.png';
  }
}
globalThis.QUESTIONS_REPORTED.find((question) => question.id === 'reported-fp').reportImage = 'KakaoTalk_20261015_041208232.png';
