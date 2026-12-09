// 기말 수강생 제보 사진의 짧은 문제 예시를 강의자료로 확인해 재구성했다.
// 사진은 시험지 원문이나 정답을 제공하지 않는다. 영어 문제·보기는 학습용 번역이다.
globalThis.QUESTIONS_FINAL_REPORTED = [
  {
    id: 'final-reported-vv', page: null, lecture: 'F14', pdfPage: 9, slidePage: 20,
    topic: '품질 보증', type: 'choice', englishTranslated: true,
    promptEn: 'Before executing the software, a team inspects whether its design agrees with the requirements. Which classification of this activity is accurate?',
    prompt: '소프트웨어를 실행하기 전에 설계가 요구사항과 일치하는지 검토한다. 이 활동의 분류로 옳은 것은?',
    optionsEn: [
      'Static verification and validation can identify an existing defect.',
      'Fault tolerance prevents the defect from being introduced.',
      'Debugging is the name for this pre-execution inspection.',
      'A software failure must occur before the inconsistency can be found.'
    ],
    optionsKo: [
      '정적 검증·확인으로 기존 결함을 발견할 수 있다.',
      '결함 허용 기법으로 결함 도입 자체를 막는다.',
      '실행 전 검토를 디버깅이라고 부른다.',
      '불일치를 찾으려면 먼저 실행 중 실패가 발생해야 한다.'
    ],
    options: ['정적 V&V', '결함 허용', '디버깅', '실패 관찰'], answer: 0,
    explanation: '「14-SW품질보증.pdf」 PDF 9쪽은 검사·정적 분석을 기존 결함을 찾아 제거하는 V&V 활동으로 분류한다. 결함 예방, 결함 허용, 디버깅과 목적이 다르다. 사진에는 V&V 유형이라는 주제만 있어 상황과 보기는 학습용으로 재구성했다.',
    source: '기말 수강생 제보 사진 기반 재구성; 14-SW품질보증.pdf PDF 9쪽',
    sourceImage: '자료/소웨공/족보 사진/스크린샷 2026-12-05 054811.png'
  },
  {
    id: 'final-reported-cohesion', page: null, lecture: 'F06', pdfPage: 36, slidePage: 43,
    topic: '응집도', type: 'choice', englishTranslated: true,
    promptEn: 'One package contains invoice calculations and login-session management although the two functions change for unrelated reasons. Which change most directly strengthens package cohesion?',
    prompt: '한 패키지에 청구액 계산과 로그인 세션 관리가 함께 있고 두 기능은 서로 다른 이유로 바뀐다. 패키지 응집도를 가장 직접적으로 높이는 변경은?',
    optionsEn: [
      'Split the two groups into packages organized by their related functions.',
      'Keep one package but give both classes a shared naming prefix.',
      'Move both groups behind one interface while retaining their unrelated responsibilities.',
      'Replace the two groups with one longer function selected by a flag.'
    ],
    optionsKo: [
      '관련 기능별로 두 그룹을 별도 패키지로 나눈다.',
      '한 패키지를 유지하고 클래스 이름에 같은 접두어를 붙인다.',
      '서로 다른 책임을 유지한 채 하나의 인터페이스 뒤에 둔다.',
      '두 그룹을 flag로 선택하는 긴 함수 하나로 합친다.'
    ],
    options: ['기능별 패키지 분리', '이름 접두어 통일', '단일 인터페이스 추가', 'flag 함수 병합'], answer: 0,
    explanation: '「06-아키텍처 구조 설계.pdf」 PDF 36쪽은 패키지에서도 내부 요소의 기능적 관련성이 클수록 응집도가 강하다고 설명한다. 같은 이름이나 인터페이스만으로 서로 다른 책임이 관련 기능이 되지 않는다. 기존 족보의 함수 flag 응집도 문항과 다른 패키지 수준의 적용 문제다.',
    source: '기말 수강생 제보 사진 기반 재구성; 06-아키텍처 구조 설계.pdf PDF 36쪽',
    sourceImage: '자료/소웨공/족보 사진/스크린샷 2026-12-05 054811.png'
  },
  {
    id: 'final-reported-nonfunctional', page: null, lecture: 'F15', pdfPage: 17, slidePage: 17,
    topic: '테스트 유형', type: 'choice', englishTranslated: true,
    promptEn: 'The entire service is tested under a peak workload to check response time and availability. How should its test level and test type be classified?',
    prompt: '전체 서비스를 최대 부하에서 실행해 응답 시간과 가용성을 확인한다. 테스트 수준과 유형을 바르게 짝지은 것은?',
    optionsEn: [
      'System level; non-functional performance and availability types',
      'Unit level; functional type because the service is running',
      'Integration level; functional type because components exchange messages',
      'System level; unit type because response time is measured numerically'
    ],
    optionsKo: [
      '시스템 수준; 비기능 성능·가용성 유형',
      '단위 수준; 서비스가 실행되므로 기능 유형',
      '통합 수준; 컴포넌트가 통신하므로 기능 유형',
      '시스템 수준; 응답 시간을 수치로 재므로 단위 유형'
    ],
    options: ['시스템 수준·비기능 유형', '단위 수준·기능 유형', '통합 수준·기능 유형', '시스템 수준·단위 유형'], answer: 0,
    explanation: '「15-테스트개요.pdf」 PDF 17쪽은 테스트 수준과 기능·성능·가용성 같은 품질 특성별 유형을 별도 축으로 제시한다. 전체 서비스는 시스템 수준이며 성능·가용성은 비기능 유형이다. 사진의 non-functional testing 예시를 재구성했다.',
    source: '기말 수강생 제보 사진 기반 재구성; 15-테스트개요.pdf PDF 17쪽',
    sourceImage: '자료/소웨공/족보 사진/스크린샷 2026-12-05 054811.png'
  },
  {
    id: 'final-reported-equivalence', page: null, lecture: 'F16', pdfPage: 22, slidePage: 22,
    topic: '동등 분할', type: 'blank', englishTranslated: true,
    promptEn: 'For a quadratic-equation solver, the discriminant can be positive, zero, or negative, while a = 0 is invalid. How many equivalence classes are there including the invalid class?',
    prompt: '이차방정식 풀이 함수에서 판별식이 양수·0·음수인 경우와 a=0인 무효 입력을 구분한다. 무효 클래스를 포함한 동등 클래스는 총 몇 개인가?',
    answer: '4', aliases: ['4개', 'four'],
    explanation: '「16-블랙박스테스트.pdf」 PDF 22쪽 표는 판별식 b²−4ac의 세 결과를 유효 클래스 VEC-1~3으로, a=0을 무효 클래스 IEC-1로 구분한다. 따라서 총 4개다. 사진에는 상세 함수나 입력값이 없어 강의자료의 사례로 재구성했다.',
    source: '기말 수강생 제보 사진 기반 재구성; 16-블랙박스테스트.pdf PDF 22쪽',
    sourceImage: '자료/소웨공/족보 사진/스크린샷 2026-12-05 054811.png'
  },
  {
    id: 'final-reported-mcdc', page: null, lecture: 'F17', pdfPage: 34, slidePage: 34,
    topic: 'MC/DC', type: 'choice', englishTranslated: true,
    promptEn: 'For the decision A OR B, which set of test cases demonstrates that each condition independently changes the decision result?',
    prompt: '결정식 A OR B에서 각 조건이 다른 조건과 독립적으로 결정 결과를 바꾸는 것을 보여 주는 테스트 집합은?',
    optionsEn: [
      '(A,B) = (F,F), (T,F), (F,T)',
      '(A,B) = (T,T), (T,F), (F,T)',
      '(A,B) = (T,T), (F,F)',
      '(A,B) = (F,F), (T,F), (T,T)'
    ],
    optionsKo: [
      '(A,B) = (거짓,거짓), (참,거짓), (거짓,참)',
      '(A,B) = (참,참), (참,거짓), (거짓,참)',
      '(A,B) = (참,참), (거짓,거짓)',
      '(A,B) = (거짓,거짓), (참,거짓), (참,참)'
    ],
    options: ['FF·TF·FT', 'TT·TF·FT', 'TT·FF', 'FF·TF·TT'], answer: 0,
    explanation: '「17-화이트박스테스트.pdf」 PDF 34쪽은 MC/DC에서 한 원자 조건만 바꾸어 결정 결과가 달라지는 쌍을 각 조건마다 요구한다. FF↔TF는 A의 효과, FF↔FT는 B의 효과를 증명한다. 기존 족보의 세 조건 MC/DC 개수 문항과 다른 진리값 집합 판정이다.',
    source: '기말 수강생 제보 사진 기반 재구성; 17-화이트박스테스트.pdf PDF 34쪽',
    sourceImage: '자료/소웨공/족보 사진/스크린샷 2026-12-05 054811.png'
  },
  {
    id: 'final-reported-cc-npath', page: null, lecture: 'F06', pdfPage: 58, slidePage: 65,
    topic: '코드 메트릭', type: 'choice', englishTranslated: true,
    promptEn: 'A function executes two independent if statements in sequence; each has a true and a false path. Under the lecture formulas, what are its cyclomatic complexity (CC) and NPath?',
    prompt: '독립적인 if 문 두 개가 순서대로 실행되고 각 문장에는 참·거짓 경로가 있다. 강의자료 계산식에 따른 CC와 NPath는?',
    optionsEn: ['CC 3; NPath 4', 'CC 4; NPath 3', 'CC 2; NPath 4', 'CC 3; NPath 3'],
    optionsKo: ['CC 3; NPath 4', 'CC 4; NPath 3', 'CC 2; NPath 4', 'CC 3; NPath 3'],
    options: ['CC 3, NPath 4', 'CC 4, NPath 3', 'CC 2, NPath 4', 'CC 3, NPath 3'], answer: 0,
    explanation: '「06-아키텍처 구조 설계.pdf」 PDF 54쪽은 CC를 결정 수+1로, PDF 58쪽은 순차 경로 수를 곱해 NPath를 구한다. 독립적 if 두 개면 CC=2+1=3, NPath=2×2=4다. 사진의 CC·NPath 계산 예시를 새 구조로 재구성했다.',
    source: '기말 수강생 제보 사진 기반 재구성; 06-아키텍처 구조 설계.pdf PDF 54·58쪽',
    sourceImage: '자료/소웨공/족보 사진/스크린샷 2026-12-05 054817.png'
  },
  {
    id: 'final-reported-test-order', page: null, lecture: 'F15', pdfPage: 5, slidePage: 5,
    topic: '테스트 수준', type: 'choice', englishTranslated: true,
    promptEn: 'All individual units passed testing. Before testing the whole embedded system, the team checks interfaces between two components. Which test level is this?',
    prompt: '각 단위의 테스트를 마친 뒤 임베디드 시스템 전체를 테스트하기 전에 두 컴포넌트의 인터페이스를 검사한다. 이 단계의 테스트 수준은?',
    optionsEn: ['Unit testing', 'Integration testing', 'System testing', 'Acceptance testing'],
    optionsKo: ['단위 테스트', '통합 테스트', '시스템 테스트', '인수 테스트'],
    options: ['단위 테스트', '통합 테스트', '시스템 테스트', '인수 테스트'], answer: 1,
    explanation: '「15-테스트개요.pdf」 PDF 5쪽은 단위, 단위·컴포넌트 간 통합, 시스템 테스트 수준을 구분한다. 서로 다른 컴포넌트의 인터페이스 검사는 통합 테스트다. 사진의 테스트 순서 예시를 특정 검사 대상에 적용했다.',
    source: '기말 수강생 제보 사진 기반 재구성; 15-테스트개요.pdf PDF 5쪽',
    sourceImage: '자료/소웨공/족보 사진/스크린샷 2026-12-05 054811.png'
  },
  {
    id: 'final-reported-branch', page: null, lecture: 'F17', pdfPage: 14, slidePage: 14,
    topic: '분기 커버리지', type: 'blank', englishTranslated: true,
    promptEn: 'Two decisions D1 and D2 each have a true and a false branch. Test case 1 covers D1-true and D2-false; test case 2 covers D1-false and D2-true. What is their combined branch coverage percentage?',
    prompt: 'D1·D2에 각각 참·거짓 분기가 있다. TC1은 D1 참·D2 거짓, TC2는 D1 거짓·D2 참을 실행했다. 두 테스트의 합산 분기 커버리지는 몇 퍼센트인가?',
    answer: '100%', aliases: ['100', '100퍼센트', '100 percent'],
    explanation: '「17-화이트박스테스트.pdf」 PDF 14쪽의 분기 커버리지 정의는 실행된 분기 수/전체 분기 수다. D1·D2의 참·거짓 네 분기를 모두 실행했으므로 4/4=100%다. 각 테스트 하나만 보면 2/4다.',
    source: '기말 수강생 제보 사진 기반 재구성; 17-화이트박스테스트.pdf PDF 14쪽',
    sourceImage: '자료/소웨공/족보 사진/스크린샷 2026-12-05 054811.png'
  },
  {
    id: 'final-reported-fault-failure', page: null, lecture: 'F14', pdfPage: 4, slidePage: 15,
    topic: '결함과 실패', type: 'choice', englishTranslated: true,
    promptEn: 'A developer writes an incorrect formula. The wrong code remains dormant until a particular input causes a wrong result. Which mapping follows the lecture?',
    prompt: '개발자가 계산식을 잘못 작성했고, 그 코드가 특정 입력에서 실행되기 전까지는 잘못된 출력이 없었다. 강의자료의 분류와 맞는 것은?',
    optionsEn: [
      'Developer action: error; wrong code: defect; observed wrong output: failure',
      'Developer action: defect; wrong code: failure; observed wrong output: error',
      'Developer action: failure; wrong code: error; observed wrong output: defect',
      'Wrong code and wrong output are both static defects, regardless of execution'
    ],
    optionsKo: [
      '개발자의 행위: 오류, 잘못된 코드: 결함, 관찰된 잘못된 출력: 실패',
      '개발자의 행위: 결함, 잘못된 코드: 실패, 관찰된 출력: 오류',
      '개발자의 행위: 실패, 잘못된 코드: 오류, 관찰된 출력: 결함',
      '잘못된 코드와 출력은 실행 여부와 무관하게 모두 정적 결함'
    ],
    options: ['오류·결함·실패', '결함·실패·오류', '실패·오류·결함', '둘 다 정적 결함'], answer: 0,
    explanation: '「14-SW품질보증.pdf」 PDF 4쪽은 잘못된 결과를 만드는 개발자 행위를 error, 코드·문서에 나타난 정적 문제를 defect/fault, 실행 중 예상 행동에서 벗어난 동적 현상을 failure로 구분한다. 사진의 fault/failure 예시를 단계별 사례로 재구성했다.',
    source: '기말 수강생 제보 사진 기반 재구성; 14-SW품질보증.pdf PDF 4쪽',
    sourceImage: '자료/소웨공/족보 사진/스크린샷 2026-12-05 054811.png'
  },
  {
    id: 'final-reported-iso', page: null, lecture: 'F15', pdfPage: 30, slidePage: 31,
    topic: 'ISO 26262', type: 'choice', englishTranslated: true,
    promptEn: 'According to the ISO 26262 unit-testing table in the lecture, which coverage criterion becomes highly recommended (++) only at ASIL D?',
    prompt: '강의자료의 ISO 26262 단위 테스트 표에서 ASIL D에서만 ++로 높게 권장되는 커버리지 기준은?',
    optionsEn: ['Statement coverage', 'Branch coverage', 'MC/DC', 'Software-system safety requirement coverage'],
    optionsKo: ['문장 커버리지', '분기 커버리지', 'MC/DC', '소프트웨어 시스템의 안전 요구사항 커버리지'],
    options: ['문장 커버리지', '분기 커버리지', 'MC/DC', '안전 요구사항 커버리지'], answer: 2,
    explanation: '「15-테스트개요.pdf」 PDF 30쪽 ISO 26262 표에서 단위 테스트의 MC/DC는 ASIL A~C에 +, D에 ++다. 분기 커버리지는 B부터 ++이므로 D에서만 높은 권장 수준이 되는 항목이 아니다. 문장 커버리지는 모든 등급에서 ++다.',
    source: '기말 수강생 제보 사진 기반 재구성; 15-테스트개요.pdf PDF 30쪽',
    sourceImage: '자료/소웨공/족보 사진/스크린샷 2026-12-05 054820.png'
  },
  {
    id: 'final-reported-solid-code', page: null, lecture: 'F06', pdfPage: 68, slidePage: 75,
    topic: 'SOLID', type: 'choice', englishTranslated: true,
    promptEn: 'A report client directly calls BubbleSort. Switching to QuickSort requires changing the client. Which redesign first makes the client independent of the sorting implementation?',
    prompt: '보고서 클라이언트가 BubbleSort를 직접 호출해 QuickSort로 바꿀 때마다 클라이언트 코드를 수정해야 한다. 구현 의존성을 먼저 없애는 설계는?',
    optionsEn: [
      'Make the client depend on an ISort interface and inject its implementation.',
      'Move BubbleSort code into the client as a private method.',
      'Create a QuickSort subclass of the client while retaining direct concrete calls.',
      'Add a flag to the client to choose between two concrete sorting classes.'
    ],
    optionsKo: [
      '클라이언트가 ISort 인터페이스에 의존하고 구현 객체를 주입받는다.',
      'BubbleSort 코드를 클라이언트의 비공개 메서드로 옮긴다.',
      '구체 클래스 호출을 유지하며 QuickSort용 클라이언트 하위 클래스를 만든다.',
      '클라이언트에 flag를 추가해 두 구체 정렬 클래스를 고른다.'
    ],
    options: ['ISort 의존', '비공개 메서드 이동', '클라이언트 상속', 'flag 분기'], answer: 0,
    explanation: '「06-아키텍처 구조 설계.pdf」 PDF 68쪽은 Client가 Supplier 구현 대신 제공자 인터페이스에 의존하는 DIP를 설명한다. PDF 71쪽은 정렬 구현을 바꿔도 클라이언트를 수정하지 않는 OCP 적용 예를 보여준다. 사진의 SOLID 코드 선택 예시를 새 클라이언트 사례로 재구성했다.',
    source: '기말 수강생 제보 사진 기반 재구성; 06-아키텍처 구조 설계.pdf PDF 68·71쪽',
    sourceImage: '자료/소웨공/족보 사진/스크린샷 2026-12-05 054817.png'
  },
  {
    id: 'final-reported-solid-diagram', page: null, lecture: 'F06', pdfPage: 73, slidePage: 80,
    topic: 'SOLID', type: 'choice', englishTranslated: true,
    promptEn: 'In a class model, an interface has op1 and op2. Client B needs only op1 while Client C needs only op2. Which change best follows the principle highlighted by this relationship?',
    prompt: '클래스 모델의 인터페이스에 op1·op2가 함께 있다. Client B는 op1만, Client C는 op2만 사용한다. 이 관계에 가장 적합한 SOLID 개선은?',
    optionsEn: [
      'Split the interface so each client depends only on the operation it uses.',
      'Make both clients call op1 and op2 to increase interface reuse.',
      'Move the two operations into a shared concrete superclass of the clients.',
      'Keep one interface and add empty implementations for unused operations.'
    ],
    optionsKo: [
      '인터페이스를 분리해 각 클라이언트가 사용하는 연산에만 의존하게 한다.',
      '재사용을 높이도록 두 클라이언트가 op1·op2를 모두 호출하게 한다.',
      '두 연산을 클라이언트의 공통 구체 상위 클래스로 옮긴다.',
      '인터페이스를 유지하고 쓰지 않는 연산에는 빈 구현을 추가한다.'
    ],
    options: ['인터페이스 분리', '모든 연산 호출', '공통 구체 상속', '미사용 연산 빈 구현'], answer: 0,
    explanation: '「06-아키텍처 구조 설계.pdf」 PDF 66쪽의 ISP는 클라이언트가 쓰지 않는 인터페이스에 영향받지 않도록 분리하라는 원칙이다. PDF 73쪽은 op1·op2를 각 클라이언트에 맞게 나누는 도식이다. 사진에는 클래스 도식 자체가 없어 동일 개념을 텍스트 모델로 재구성했다.',
    source: '기말 수강생 제보 사진 기반 재구성; 06-아키텍처 구조 설계.pdf PDF 73쪽',
    sourceImage: '자료/소웨공/족보 사진/스크린샷 2026-12-05 054820.png'
  }
];

// Keep the correct option from clustering in the first position.
(() => {
  let choiceNumber = 0;
  for (const question of globalThis.QUESTIONS_FINAL_REPORTED) {
    if (question.type !== 'choice') continue;
    const target = choiceNumber++ % 4;
    const offset = (question.answer - target + 4) % 4;
    const order = [0, 1, 2, 3].map((index) => (index + offset) % 4);
    for (const key of ['optionsEn', 'optionsKo', 'options']) {
      question[key] = order.map((index) => question[key][index]);
    }
    question.answer = target;
  }
})();
