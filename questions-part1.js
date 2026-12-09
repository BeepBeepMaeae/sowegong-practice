// 원본 족보 1~15쪽: 반복 캡처는 최초 출현 위치에 한 번만 수록.
globalThis.QUESTIONS_PART_1 = [
  {
    id: 'p01-q01', page: 1, topic: '테스트', type: 'choice',
    promptEn: 'When the equivalence class of 20 < X <= 30 is identified, what is the least appropriate test input by boundary value analysis?',
    optionsEn: ['31', '19', '20', '30'],
    prompt: '20 < X <= 30 동치 클래스를 식별했을 때, 경곗값 분석의 시험 입력으로 가장 거리가 먼 값은?',
    options: ['31', '19', '20', '30'], answer: 1,
    explanation: '20과 30의 경계 및 인접값을 우선 고른다. 19는 하한 20에서 두 칸 떨어져 있다. 원본의 19 선택 표시는 수험자 응답이며 정답 표시는 확인되지 않았다.',
    source: '일반 개념 검토'
  },
  {
    id: 'p01-q02', page: 1, topic: '설계', type: 'blank',
    promptEn: 'A function whose internal statements are selected by a flag given by a parameter is said to have (    ) cohesion.',
    prompt: 'flag 매개변수로 함수 내부에서 실행할 문장을 선택하는 경우, 이를 (    ) 응집도라고 한다.',
    answer: '논리적', aliases: ['logical', 'logical cohesion', '논리적 응집도'],
    explanation: '관련된 여러 작업 가운데 플래그로 하나를 선택해 수행하면 논리적 응집도에 해당한다.',
    source: '일반 개념 검토'
  },
  {
    id: 'p02-q01', page: 2, topic: '안전성', type: 'blank',
    promptEn: 'What does ASIL stand for?',
    prompt: 'ASIL은 무엇의 약자인가?',
    answer: 'Automotive Safety Integrity Level', aliases: ['자동차 안전 무결성 수준', '자동차 안전성 무결성 수준'],
    explanation: 'ISO 26262의 Automotive Safety Integrity Level이다.',
    source: '일반 개념 검토'
  },
  {
    id: 'p02-q02', page: 2, topic: '테스트', type: 'blank',
    promptEn: 'How many test cases are required to perform multiple condition coverage 100% when there is an if statement as follows?\nif (a >= 0 && b == 0 || c > 10)\n  x = 10;\nelse\n  x = 20;',
    prompt: 'if (a >= 0 && b == 0 || c > 10) x = 10; else x = 20; 의 세 원자 조건에 대해 multiple condition coverage 100%에 필요한 테스트 케이스 수는?',
    answer: '8', aliases: ['8개', 'eight'],
    explanation: '원자 조건 3개의 참·거짓 조합은 2³ = 8개다. 실제 식의 단락 평가와 도달 가능성은 별도 고려가 필요하다.',
    source: '일반 개념 검토'
  },
  {
    id: 'p03-q01', page: 3, topic: '테스트', type: 'choice',
    promptEn: 'Which of the followings is not the artifact of "Test execution" task according to "IEEE 829 Standard for Software and System Test Documentation" ?',
    optionsEn: ['Test log', 'Anomaly report', 'Test report', 'Interim status report'],
    prompt: 'IEEE 829 Standard for Software and System Test Documentation의 Test execution 활동 산출물이 아닌 것은?',
    options: ['시험 로그', '이상 보고서', '시험 보고서', '중간 상태 보고서'], answer: 2,
    explanation: '테스트 실행 중에는 로그, 이상 보고서, 중간 상태 보고서가 작성된다. 최종 Test report는 종료·보고 단계의 산출물이다.',
    source: '일반 개념 검토'
  },
  {
    id: 'p03-q02', page: 3, topic: '디자인 패턴', type: 'choice',
    promptEn: 'Which of the following is a GoF design pattern that differs in type?',
    optionsEn: ['Proxy pattern', 'Command pattern', 'Observer pattern', 'Template method pattern'],
    prompt: '다음 GoF 디자인 패턴 중 나머지와 유형이 다른 것은?',
    options: ['프록시 패턴', '커맨드 패턴', '옵서버 패턴', '템플릿 메서드 패턴'], answer: 0,
    explanation: 'Proxy는 구조 패턴이고 Command, Observer, Template Method는 행동 패턴이다.',
    source: '일반 개념 검토'
  },
  {
    id: 'p04-q01', page: 4, topic: '테스트', type: 'blank',
    promptEn: 'How many test cases are required to perform MCDC 100% when there is an if statement as follows?\nif (a >= 0 && (b == 0 || c > 10))\n  x = 10;\nelse\n  x = 20;',
    prompt: 'if (a >= 0 && (b == 0 || c > 10)) x = 10; else x = 20; 의 세 원자 조건에 대해 MC/DC 100%에 필요한 최소 테스트 케이스 수는?',
    answer: '4', aliases: ['4개', 'four'],
    explanation: '각 원자 조건이 전체 결정의 결과를 독립적으로 바꾸는 쌍을 마련한다. 세 조건의 이 식은 최소 4개 조합으로 충족 가능하다.',
    source: '일반 개념 검토'
  },
  {
    id: 'p04-q02', page: 4, topic: '설계 원칙', type: 'boolean',
    promptEn: 'OCP intends to extend the behavior of a module by modifying only one existing function.',
    prompt: 'OCP는 기존 시스템을 확장하면서 기존 모듈 하나만 변경하는 것을 목표로 한다.',
    answer: false,
    explanation: '개방·폐쇄 원칙은 확장에는 열려 있고 기존 코드 수정에는 닫혀 있어야 한다는 뜻이다.',
    source: '일반 개념 검토'
  },
  {
    id: 'p04-q03', page: 4, topic: '품질', type: 'blank',
    promptEn: 'According to HIS, the maximum number of parameters allowed is (    ).',
    prompt: 'HIS 코드 메트릭 기준에서 Number of parameters의 권장 최대값은?',
    answer: '5', aliases: ['5개', 'five'],
    explanation: 'HIS PARAM 메트릭의 권장 상한은 5다. 참고: MathWorks HIS Code Complexity Metrics (https://www.mathworks.com/help/bugfinder/ug/his-metrics.html).',
    source: '일반 개념 검토'
  },
  {
    id: 'p05-q01', page: 5, topic: '테스트', type: 'choice',
    promptEn: 'Which of the followings is not considered as test types?',
    optionsEn: ['Performance testing', 'Availability testing', 'Functional testing', 'System testing'],
    prompt: '다음 중 Test type으로 분류되지 않는 것은?',
    options: ['성능 시험', '가용성 시험', '기능 시험', '시스템 시험'], answer: 3,
    explanation: 'System testing은 테스트 수준이다. 나머지는 시험 대상 특성에 따른 테스트 유형이다.',
    source: '일반 개념 검토'
  },
  {
    id: 'p06-q01', page: 6, topic: '설계 원칙', type: 'blank',
    promptEn: 'The design principle that is violated in the diagram (a) and met in the diagram (b) is (    ).',
    prompt: '그림 (a)에서 GUIWindow는 UnixGraphics 구현에 의존하지만 (b)에서는 IGraphics 인터페이스에 의존한다. (a)에서 위반하고 (b)에서 충족하는 설계 원칙은?',
    answer: '의존성 역전 원칙', aliases: ['DIP', 'Dependency Inversion Principle', '의존 역전 원칙'],
    explanation: '상위 모듈이 구체 구현이 아니라 추상화에 의존하도록 바뀌었다.',
    source: '일반 개념 검토', image: 'assets/diagrams/page-06-question.jpg'
  },
  {
    id: 'p06-q02', page: 6, topic: '유지보수', type: 'choice',
    promptEn: 'Which of the following is the least appropriate for maintenance?',
    optionsEn: ['Cohesion', 'Extract method', 'branch coverage', 'Strategy pattern'],
    prompt: '다음 중 유지보수성과 가장 거리가 먼 것은?',
    options: ['응집도', '메서드 추출', '분기 커버리지', '전략 패턴'], answer: 2,
    explanation: 'Branch coverage는 테스트 수행 범위를 나타내는 지표다. 나머지는 모듈의 응집도나 변경 용이성과 더 직접적으로 관련된다.',
    source: '일반 개념 검토'
  },
  {
    id: 'p07-q01', page: 7, topic: '테스트', type: 'choice',
    promptEn: 'Which of the following tests has a different purpose?',
    optionsEn: ['unit testing', 'integration testing', 'system testing', 'acceptance testing'],
    prompt: '다음 테스트 중 목적이 다른 하나는?',
    options: ['단위 시험', '통합 시험', '시스템 시험', '인수 시험'], answer: 3,
    explanation: '인수 테스트는 사용자의 요구 충족과 인수 여부를 판단한다. 앞의 세 테스트는 개발 산출물의 단계별 결함 검출에 초점이 있다.',
    source: '일반 개념 검토'
  },
  {
    id: 'p07-q02', page: 7, topic: '안전성', type: 'choice',
    promptEn: 'For What ASIL, is branch coverage NOT highly recommended according to ISO 26262?',
    optionsEn: ['ASIL D', 'ASIL B', 'ASIL A', 'ASIL C'],
    prompt: 'ISO 26262에서 Branch coverage가 highly recommended가 아닌 ASIL 등급은?',
    options: ['ASIL D', 'ASIL B', 'ASIL A', 'ASIL C'], answer: 2,
    explanation: 'ASIL A에서는 recommended, ASIL B·C·D에서는 highly recommended로 구분된다. 참고: Qt Coco Code Coverage Analysis (https://doc.qt.io/coco/code-coverage-analysis.html).',
    source: '일반 개념 검토'
  },
  {
    id: 'p07-q03', page: 7, topic: '설계', type: 'boolean',
    promptEn: 'It is recommended that the name and parameters of an operation reflects the internal algorithms of the operation.',
    prompt: '연산의 이름과 매개변수에 연산의 내부 알고리즘을 드러내는 것이 권장된다.',
    answer: false,
    explanation: '연산의 공개 인터페이스는 무엇을 하는지 표현해야 하며 구현 알고리즘을 노출하면 변경에 취약해진다.',
    source: '일반 개념 검토'
  },
  {
    id: 'p08-q01', page: 8, topic: '아키텍처', type: 'blank',
    promptEn: 'In the following class diagram, What is the Afferent coupling of package P3?',
    prompt: '그림의 클래스 다이어그램에서 패키지 P3의 Afferent coupling(Ca)은 얼마인가?',
    answer: '6', aliases: ['6개', 'six'],
    explanation: '2023 기말 족보 PDF 12쪽에는 클래스 다이어그램 전체와 정답 6이 있다. P3의 구심 결합도(Ca)는 P3 내부 클래스를 참조하는 외부 클래스의 수를 세며, 제공된 06-아키텍처 구조 설계.pdf PDF 47쪽(슬라이드 54쪽)의 정의와 일치한다. 풀이용 도표에서는 원본의 정답 표시를 제거했다.',
    source: '2023 기말 족보 PDF 12쪽·06-아키텍처 구조 설계.pdf PDF 47쪽',
    sourcePdf: '자료/소웨공/족보 사진/기말 23 족보.pdf', sourcePage: 12,
    image: 'assets/diagrams/page-08-question-full.png'
  },
  {
    id: 'p09-q01', page: 9, topic: '테스트', type: 'choice',
    promptEn: 'Test cases will be generated by Base choice for the following function.\nvoid format(type, size, method, filesystem)\nType: Primary, Logical, Single, Span\nSize: 10, 100, 500, 1000\nMethod: Quick, Slow\nFilesystem: FAT, FAT32, NTFS\nWhat is not the test case when Primary, 10, Quick, FAT is the base test case?',
    optionsEn: ['Primary, 100, Quick, FAT', 'Logical, 10, Quick, FAT', 'Logical, 100, Quick, FAT', 'Primary, 1000, Quick, FAT'],
    prompt: 'Base choice 테스트에서 기준 케이스가 (Primary, 10, Quick, FAT)일 때 생성되지 않는 케이스는?',
    options: ['기본, 100, 빠름, FAT', '논리적, 10, 빠름, FAT', '논리적, 100, 빠름, FAT', '기본, 1000, 빠름, FAT'], answer: 2,
    explanation: 'Base choice는 한 번에 한 매개변수만 기준값에서 다른 값으로 바꾼다. 3번은 Type과 Size를 동시에 바꾼다.',
    source: '일반 개념 검토'
  },
  {
    id: 'p10-q01', page: 10, topic: '디자인 패턴', type: 'blank',
    promptEn: '(    ) pattern is applied to the design in the following class diagram',
    prompt: 'GUIWindow가 IGraphics를 사용하고 UnixGraphics와 WindowsGraphics가 이를 구현하는 클래스 다이어그램에 적용된 패턴은?',
    answer: 'Bridge pattern', aliases: ['Bridge', '브리지 패턴', '브릿지 패턴', '가교 패턴'],
    explanation: 'GUIWindow 추상화와 운영체제별 Graphics 구현을 분리한다. GoF Bridge 패턴의 Window와 WindowImp 예시와 같은 구조다. 원본에는 정답 표시가 없다.',
    source: '일반 개념 검토', image: 'assets/diagrams/page-10-question.jpg'
  },
  {
    id: 'p11-q01', page: 11, topic: '설계', type: 'choice',
    promptEn: 'It is preferable to separate the draw() operation and erase() operation rather than the drawAndErase() operation.\nWhat concept is most related to this?',
    optionsEn: ['information hiding', 'polymorphism', 'encapsulation', 'cohesion'],
    prompt: 'drawAndErase() 하나보다 draw()와 erase() 연산으로 분리하는 것이 바람직하다는 주장과 가장 관련 깊은 개념은?',
    options: ['정보 은닉 (information hiding)', '다형성 (polymorphism)', '캡슐화 (encapsulation)', '응집도 (cohesion)'], answer: 3,
    explanation: '서로 다른 책임을 분리하면 각 연산이 한 가지 목적에 집중해 응집도가 높아진다.',
    source: '일반 개념 검토'
  },
  {
    id: 'p14-q01', page: 14, topic: '품질', type: 'choice',
    promptEn: 'Which metric is the least appropriate from modularity?',
    optionsEn: ['Cyclomatic complexity(CC)', 'Fan in', 'Number of parameters', 'Fan out'],
    prompt: '다음 중 모듈화와 가장 거리가 먼 메트릭은?',
    options: ['순환 복잡도(CC)', '팬인', '매개변수 수', '팬아웃'], answer: 0,
    explanation: 'Fan in/out과 매개변수 수는 모듈 간 연결·인터페이스를 나타낸다. CC는 모듈 내부의 제어 흐름 복잡도다.',
    source: '일반 개념 검토'
  },
  {
    id: 'p15-q01', page: 15, topic: '요구분석', type: 'choice',
    promptEn: 'Which of the following is the least appropriate from the type of class decided based on Use case?',
    optionsEn: ['interface class', 'entity class', 'boundary class', 'control class'],
    prompt: 'Use case를 바탕으로 결정되는 클래스 유형으로 가장 부적절한 것은?',
    options: ['인터페이스 클래스', '엔티티 클래스', '경계 클래스', '제어 클래스'], answer: 0,
    explanation: '유스케이스 분석에서 흔히 식별하는 BCE 클래스는 Boundary, Control, Entity다. 원본 채점 화면에서 1번이 정답으로 표시된다.',
    source: '족보 표시 정답'
  },
  {
    id: 'p15-q02', page: 15, topic: 'UML', type: 'boolean',
    promptEn: 'One or more sequence diagrams are used to realize the behavior of a use case.',
    prompt: '하나의 Use case 동작을 실현하기 위해 하나 이상의 Sequence diagram을 작성한다.',
    answer: true,
    explanation: '유스케이스의 시나리오별 상호작용을 하나 이상의 시퀀스 다이어그램으로 나타낼 수 있다. 원본 채점 화면에서 참이 정답으로 표시된다.',
    source: '족보 표시 정답'
  },
  {
    id: 'p15-q03', page: 15, topic: '품질', type: 'blank',
    promptEn: 'ISO/IEC 25010 subdivides reliability into maturity, availability, fault tolerance, and (    )',
    prompt: 'ISO/IEC 25010은 신뢰성을 성숙성, 가용성, 결함포용성, (    )으로 세분화한다.',
    answer: '복구성', aliases: ['recoverability', '회복성'],
    explanation: 'Reliability의 하위 특성은 maturity, availability, fault tolerance, recoverability다. 원본 채점 화면에서 recoverability가 정답으로 표시된다.',
    source: '족보 표시 정답'
  },
  {
    id: 'p15-q04', page: 15, topic: '요구분석', type: 'boolean',
    promptEn: 'The choice between bubble sort and quick sort is not considered during analysis.',
    prompt: 'Bubble sort와 quick sort 중 무엇을 사용할지는 분석 단계에서 고려하지 않는다.',
    answer: true,
    explanation: '구체 정렬 알고리즘 선택은 구현·상세 설계의 관심사다. 원본 채점 화면에서 참이 정답으로 표시된다.',
    source: '족보 표시 정답'
  },
  {
    id: 'p15-q05', page: 15, topic: '아키텍처', type: 'blank',
    promptEn: 'The most important relation between packages is (    ).',
    prompt: '패키지 사이의 가장 대표적인 관계는 (    )이다.',
    answer: 'dependency', aliases: ['의존 관계', '의존관계', '패키지 의존 관계'],
    explanation: 'UML 패키지 사이의 대표적 관계는 dependency(의존 관계)다. 원본에서는 “의존”이라는 축약 입력이 오답 처리되었다. 참고: IBM UML dependency relationships (https://www.ibm.com/docs/en/rsas/7.5.0?topic=diagrams-dependency-relationships).',
    source: '일반 개념 검토'
  }
];
