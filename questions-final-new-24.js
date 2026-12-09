// 2024 기말 족보 스캔에서 글자와 정답을 강의자료와 대조한 문항.
// 스캔의 파란 선택/입력은 응시자의 답안이며 정답 근거로 사용하지 않는다.
const exam24 = (number, sourcePage, lecture, pdfPage, slidePage, topic, type, fields) => ({
  id: `final-24-q${String(number).padStart(2, '0')}`,
  page: null, lecture, pdfPage, slidePage, topic, type,
  source: '2024 기말 족보 원문·강의자료 대조',
  sourcePdf: '자료/소웨공/족보 사진/기말_고사_-_24_기말.pdf',
  sourcePage, englishOriginal: true,
  ...fields
});

globalThis.QUESTIONS_FINAL_NEW_24 = [
  exam24(19, 4, 'F14', 9, 20, '고장 허용', 'blank', {
    promptEn: '(          ) indicates that a system should work properly despite the presence of faults.',
    prompt: '결함이 존재해도 시스템이 올바르게 동작하도록 하는 특성을 무엇이라고 하는가?',
    answer: 'Fault tolerance', aliases: ['고장 허용', '결함 허용', '결함 포용성'],
    explanation: '고장 허용은 결함이 있는 상태에서도 필요한 동작을 계속 제공하는 것이다. 강의자료는 실패 감지와 복구를 관련 기법으로 설명한다.'
  }),
  exam24(21, 5, 'F06', 46, 53, '클래스 결합도 CBO', 'blank', {
    promptEn: 'In the following class diagram, what is the CBO of the book loan application screen class(도서대출신청화면 class)?',
    prompt: '다음 클래스 다이어그램에서 도서대출신청화면 클래스의 CBO는 얼마인가?',
    answer: '5', aliases: ['5개', 'five'],
    image: 'assets/diagrams/page-08-question-full.png',
    explanation: '이 클래스가 의존하는 네 클래스(로그인정보, 도서대출신청결과화면, 도서정보관리, 도서대출관리)와 이 클래스에 의존하는 도서상세조회화면 한 클래스를 더하면 5다.'
  }),
  exam24(31, 7, 'F14', 9, 20, 'V&V 약어', 'blank', {
    promptEn: 'What does V&V stand for?',
    prompt: 'V&V는 무엇의 약자인가?',
    answer: 'Verification and Validation', aliases: ['Verification & Validation', '검증과 확인', '검증 및 확인', '검증 및 타당성 확인'],
    explanation: 'V&V는 Verification and Validation의 약자다. 테스트, 인스펙션, 정적 분석 등은 결함 식별에 사용하는 V&V 활동이다.'
  }),
  exam24(35, 9, 'F06', 47, 54, '패키지 원심 결합도', 'blank', {
    promptEn: 'In the following class diagram, What is the Efferent coupling of the package P3?',
    prompt: '다음 클래스 다이어그램에서 패키지 P3의 원심 결합도(Ce)는 얼마인가?',
    answer: '2', aliases: ['2개', 'two'],
    image: 'assets/diagrams/page-08-question-full.png',
    explanation: 'P3가 의존하는 외부 클래스는 P4의 도서와 도서대출정보 두 개다. 따라서 Ce는 2다.'
  }),
  exam24(41, 10, 'F16', 22, 22, '동등 클래스 개수', 'blank', {
    promptEn: 'What is the number of equivalent classes including invalid one from the specification of the following function?\n\nint compare(int x, int y)\n• return 0 when x == y\n• return -1 when x < y\n• return 1 when x > y',
    prompt: '다음 함수의 명세에 따라 무효 클래스까지 고려하면 동등 클래스는 몇 개인가?\n\nint compare(int x, int y)\n• x == y이면 0\n• x < y이면 -1\n• x > y이면 1',
    answer: '3', aliases: ['3개', 'three'],
    explanation: '두 int 입력은 같음, 작음, 큼 중 정확히 하나에 속한다. 명세가 int 입력에 추가 제약을 두지 않으므로 별도의 무효 클래스가 없다.'
  }),
  exam24(42, 10, 'F06', 66, 73, '개방 폐쇄 원칙', 'choice', {
    promptEn: 'Which of the following design principle is the most relevant to Comparator<T> in Java, STL sort() in C++?',
    prompt: 'Java의 Comparator<T>와 C++의 STL sort()가 가장 관련 깊은 설계 원칙은?',
    optionsEn: ['SRP', 'LSP', 'ISP', 'OCP'],
    optionsKo: ['단일 책임 원칙', '리스코프 치환 원칙', '인터페이스 분리 원칙', '개방 폐쇄 원칙'],
    options: ['SRP', 'LSP', 'ISP', 'OCP'],
    answer: 3,
    explanation: '정렬 구현을 수정하지 않고 비교 기준을 바꿔 동작을 확장할 수 있으므로 OCP에 해당한다.'
  }),
  exam24(44, 11, 'F06', 58, 65, '정적 실행 경로 수', 'blank', {
    promptEn: 'What is the NPath value for the following function?\n\nvoid function(int i, int j, int k) {\n  int x = 0;\n  if (i >= 0) x++; else x--;\n  if (j >= 0) x++; else x--;\n  if (k >= 0) x++; else x--;\n}',
    prompt: '다음 함수의 NPath 값은 얼마인가?',
    answer: '8', aliases: ['8개', 'eight'],
    explanation: '독립적으로 순서대로 실행되는 세 if/else는 각각 경로가 두 개다. 가능한 정적 경로의 수는 2 × 2 × 2 = 8이다.'
  }),
  exam24(50, 12, 'F06', 39, 46, '클래스 응집도 LCOM', 'choice', {
    promptEn: 'Which of the following is the most related to "The degree of functional relatedness"?',
    prompt: '다음 중 기능적 관련성의 정도와 가장 밀접한 것은?',
    optionsEn: ['CBO', 'LCOM', 'DIT', 'CC'],
    optionsKo: ['객체 간 결합도', '메서드 응집도 부족', '상속 트리 깊이', '순환 복잡도'],
    options: ['CBO', 'LCOM', 'DIT', 'CC'],
    answer: 1,
    explanation: 'LCOM은 클래스 안 메서드들이 인스턴스 속성을 얼마나 공유하는지로 응집도 부족을 측정한다.'
  }),
  exam24(7, 1, 'F15', 4, 4, '테스트 수준의 순서', 'choice', {
    promptEn: 'Which of the following is the most appropriate sequence of tests?',
    prompt: '테스트 수준의 진행 순서로 가장 적절한 것은?',
    optionsEn: [
      'Unit testing, integration testing, acceptance testing, system testing',
      'Integration testing, unit testing, system testing, acceptance testing',
      'Unit testing, integration testing, system testing, acceptance testing',
      'Integration testing, unit testing, acceptance testing, system testing'
    ],
    optionsKo: [
      '단위 → 통합 → 인수 → 시스템', '통합 → 단위 → 시스템 → 인수',
      '단위 → 통합 → 시스템 → 인수', '통합 → 단위 → 인수 → 시스템'
    ],
    options: ['단위→통합→인수→시스템', '통합→단위→시스템→인수', '단위→통합→시스템→인수', '통합→단위→인수→시스템'],
    answer: 2,
    explanation: '「15-테스트개요.pdf」 PDF 4~5쪽은 단위·통합·시스템 테스트의 대상 범위를 작은 단위부터 전체 시스템으로 넓혀 설명하고, PDF 14쪽은 인수 테스트를 별도 수준으로 둔다. 족보의 순서 문항에서는 단위→통합→시스템→인수가 맞다.'
  }),
  exam24(9, 1, 'F14', 9, 20, '동적 V&V와 결함 위치', 'boolean', {
    promptEn: 'Dynamic V&V techniques can directly decide the location of defects through execution.',
    prompt: '동적 V&V 기법은 실행을 통해 결함의 위치를 직접 찾아낼 수 있다.',
    answer: false,
    explanation: '실행으로 관찰하는 것은 기대 동작과의 차이인 실패다. 실패의 원인이 되는 코드 위치는 디버깅 등을 통해 찾아야 한다.'
  }),
  exam24(14, 3, 'F15', 20, 20, '테스트 커버리지', 'blank', {
    promptEn: '(             ) refers to the degree to which testing has been performed.',
    prompt: '(             )는 테스트를 얼마나 충분히 수행했는지를 나타내는 정도다.',
    answer: 'Test coverage', aliases: ['testing coverage', 'coverage', '테스트 커버리지', '테스팅 커버리지'],
    explanation: '「15-테스트개요.pdf」 PDF 20쪽은 test coverage를 테스트가 수행된 정도를 백분율로 나타내는 정량적 척도로 정의한다.'
  }),
  exam24(24, 6, 'F16', 42, 42, '조합 테스트', 'choice', {
    promptEn: 'Among the combinatorial testing methods in IEEE 29119, which method generates the smallest number of test cases?',
    prompt: 'IEEE 29119의 조합 테스트 기법 중 테스트케이스를 가장 적게 만드는 것은?',
    optionsEn: ['Pair-wise', 'Each choice', 'Base choice', 'All combinations'],
    optionsKo: ['페어와이즈', '단일 선택', '기본 선택', '모든 조합'],
    options: ['페어와이즈', '단일 선택', '기본 선택', '모든 조합'], answer: 1,
    explanation: '「16-블랙박스테스트.pdf」 PDF 42쪽은 필요한 테스트케이스 수가 Each Choice→Base Choice→Pair-wise→All Combinations 순으로 늘어난다고 명시한다.'
  }),
  exam24(25, 6, 'F06', 39, 46, '결합도와 응집도 메트릭', 'choice', {
    promptEn: 'Which of the following is the least related to a coupling metric?',
    prompt: '다음 중 결합도 메트릭과 가장 거리가 먼 것은?',
    optionsEn: ['RFC', 'LCOM', 'Fan in', 'Fan out'],
    optionsKo: ['RFC', 'LCOM', 'Fan-in', 'Fan-out'],
    options: ['RFC', 'LCOM', 'Fan-in', 'Fan-out'], answer: 1,
    explanation: '「06-아키텍처 구조 설계.pdf」 PDF 39쪽은 LCOM을 클래스 내부 메서드 간 응집도 부족의 척도로 정의한다. PDF 44~46쪽은 Fan-in·Fan-out·RFC를 결합도와 연결한다.'
  }),
  exam24(28, 7, 'F13', 6, 6, '코드 스멜', 'blank', {
    promptEn: 'What is the name for a cause or sign of a maintenance problem that exists in code or design?',
    prompt: '코드 또는 설계에 존재해 유지보수 문제를 일으키거나 암시하는 징후를 무엇이라 하는가?',
    answer: 'Code smell', aliases: ['bad smell', 'code smells', 'bad smells', '코드 스멜', '나쁜 냄새'],
    explanation: '「13-Refactoring개요.pdf」 PDF 6쪽은 복잡한 표현식을 Bad Smell로 부르고 이를 개선하는 리팩터링을 제시한다. 족보 문항의 유지보수 문제 징후는 code smell이다.'
  }),
  exam24(30, 7, 'F17', 34, 34, 'MC/DC 테스트 집합', 'choice', {
    promptEn: 'Which of the following is NOT included in a minimal MC/DC test suite for “A and B”?',
    prompt: '결정식 A AND B의 최소 MC/DC 테스트 집합에 포함되지 않는 것은?',
    optionsEn: ['A = F, B = F', 'A = T, B = F', 'A = F, B = T', 'A = T, B = T'],
    optionsKo: ['A=거짓, B=거짓', 'A=참, B=거짓', 'A=거짓, B=참', 'A=참, B=참'],
    options: ['FF', 'TF', 'FT', 'TT'], answer: 0,
    explanation: '「17-화이트박스테스트.pdf」 PDF 34쪽의 MC/DC 조건에 따라 AND의 최소 집합은 TT·TF·FT다. TT↔FT가 A의 독립 영향, TT↔TF가 B의 독립 영향을 증명한다. FF는 이 최소 집합에 필요하지 않다.'
  }),
  exam24(36, 9, 'F06', 65, 72, 'ISP 약자', 'boolean', {
    promptEn: 'ISP stands for Implementation Separation Principle.',
    prompt: 'ISP는 Implementation Separation Principle의 약자다.',
    answer: false,
    explanation: '「06-아키텍처 구조 설계.pdf」 PDF 65쪽은 ISP를 Interface Segregation Principle(인터페이스 분리 원칙)로 적는다.'
  }),
  exam24(37, 9, 'F06', 31, 38, 'SRP 위반 징후', 'choice', {
    promptEn: 'What is the term for a situation contrary to SRP?',
    prompt: '단일 책임 원칙(SRP)에 반하는 상황을 가리키는 용어는?',
    optionsEn: ['Shotgun surgery', 'Divergent change', 'Duplicate code', 'Single change'],
    optionsKo: ['샷건 수술', '다방향 변경', '중복 코드', '단일 변경'],
    options: ['Shotgun surgery', 'Divergent change', 'Duplicate code', 'Single change'], answer: 1,
    explanation: '「06-아키텍처 구조 설계.pdf」 PDF 31쪽은 큰 컴포넌트의 낮은 응집도와 SRP 위반이 Divergent change smell로 이어진다고 한다. Shotgun surgery는 하나의 변경 때문에 여러 부분을 고쳐야 하는 징후다.'
  }),
  exam24(38, 9, 'F15', 30, 31, 'ISO 26262 커버리지', 'choice', {
    promptEn: 'Which test coverage is not required in the ISO 26262 table?',
    prompt: '강의자료의 ISO 26262 표에 요구 커버리지로 나오지 않는 것은?',
    optionsEn: ['Call coverage', 'Safety requirement coverage', 'MC/DC', 'Class coverage'],
    optionsKo: ['호출 커버리지', '안전 요구사항 커버리지', 'MC/DC', '클래스 커버리지'],
    options: ['호출 커버리지', '안전 요구사항 커버리지', 'MC/DC', '클래스 커버리지'], answer: 3,
    explanation: '「15-테스트개요.pdf」 PDF 30쪽의 ISO 26262 표에는 통합 테스트의 call coverage, 시스템 테스트의 safety requirement coverage, 단위 테스트의 MC/DC가 나온다. Class coverage는 표에 없다.'
  }),
  exam24(40, 10, 'F12', 38, 38, 'Template Method', 'choice', {
    promptEn: 'These are descriptions of one design pattern. Which of the following is the least appropriate?',
    prompt: 'Template Method 패턴에 대한 설명 중 가장 적절하지 않은 것은?',
    optionsEn: [
      'It can resolve a code duplication problem that may exist between multiple subclasses.',
      'A method that defines a skeleton is defined in an abstract class.',
      'In general, a function defining the skeleton is not overridden in a subclass.',
      'The method defining the skeleton should not invoke the abstract function because the behavior should be specific.'
    ],
    optionsKo: [
      '여러 하위 클래스의 중복 코드를 줄일 수 있다.',
      '알고리즘 골격을 정하는 메서드는 추상 클래스에 정의한다.',
      '골격을 정하는 메서드는 보통 하위 클래스에서 재정의하지 않는다.',
      '골격 메서드는 추상 연산을 호출해서는 안 된다.'
    ],
    options: ['하위 클래스 중복 감소', '추상 클래스의 골격 정의', '골격 메서드 재정의 자제', '추상 연산 호출 금지'], answer: 3,
    explanation: '「12-디자인패턴.pdf」 PDF 38쪽은 Template Method가 원시 연산을 호출하여 알고리즘 골격을 정의하고, 하위 클래스가 일부 단계를 재정의한다고 설명한다. 추상 연산 호출 금지라는 4번 주장은 반대다.'
  }),
  exam24(45, 11, 'F13', 5, 5, '리팩터링 목적', 'boolean', {
    promptEn: 'Refactoring involves removing existing defects in the program.',
    prompt: '리팩터링은 프로그램에 이미 존재하는 결함을 제거하는 작업이다.',
    answer: false,
    explanation: '「13-Refactoring개요.pdf」 PDF 5쪽은 기존 기능을 바꾸지 않고 내부 구조를 개선하여 이해도와 변경 용이성을 높이는 작업으로 정의한다. 결함을 찾아 수정하는 디버깅과 구분한다.'
  }),
  exam24(47, 12, 'F15', 14, 14, '화이트박스 테스트', 'choice', {
    promptEn: 'Which of the following is the most inappropriate description of testing?',
    prompt: '테스팅에 대한 설명 중 가장 적절하지 않은 것은?',
    optionsEn: [
      'White box testing is effective for identifying defects about extraneous or unexpected implementation.',
      'Requirements are typically the test basis for black box testing.',
      'Black box testing is usually applied in acceptance testing.',
      'White box testing is generally performed by independent testers.'
    ],
    optionsKo: [
      '화이트박스 테스트는 불필요하거나 예상 밖의 구현 결함을 찾는 데 효과적이다.',
      '블랙박스 테스트는 보통 요구사항을 테스트 근거로 삼는다.',
      '블랙박스 테스트는 인수 테스트에 흔히 쓰인다.',
      '화이트박스 테스트는 대체로 독립 테스터가 수행한다.'
    ],
    options: ['예상 밖 구현 결함', '블랙박스 근거는 요구사항', '인수 테스트에 블랙박스', '독립 테스터의 화이트박스'], answer: 3,
    explanation: '「15-테스트개요.pdf」 PDF 14쪽의 비교표에서 화이트박스 테스트는 구현을 알고 보통 개발자가, 블랙박스 테스트는 명세를 바탕으로 보통 독립 테스터가 수행한다고 구분한다.'
  }),
  exam24(48, 12, 'F15', 2, 2, '테스트의 목적', 'boolean', {
    promptEn: 'In general, the test is performed with the purpose of showing that the software is free of defects.',
    prompt: '일반적으로 테스트는 소프트웨어에 결함이 없음을 증명하기 위해 수행한다.',
    answer: false,
    explanation: '「15-테스트개요.pdf」 PDF 2쪽은 테스트 목적으로 구현 검증, 결함 검출, 동작 확신, 품질 측정을 제시한다. 테스트에 통과해도 결함이 전혀 없음을 증명하는 것은 아니다.'
  })
];
