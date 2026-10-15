// 원본 45쪽 PDF의 16~30쪽. 정답 화면의 초록 체크를 우선 반영했다.
// 각 문항은 화면에 처음 등장한 쪽으로 귀속한다.
const part2Choice = (id, page, topic, prompt, options, answer, explanation, extra = {}) => ({
  id, page, topic, type: 'choice', prompt, options, answer,
  explanation, source: extra.source || '족보 표시 정답', ...extra
});
const part2Boolean = (id, page, topic, prompt, answer, explanation) => ({
  id, page, topic, type: 'boolean', prompt, answer, explanation, source: '족보 표시 정답'
});
const part2Blank = (id, page, topic, prompt, answer, aliases, explanation, source = '족보 표시 정답') => ({
  id, page, topic, type: 'blank', prompt, answer, aliases, explanation, source
});

globalThis.QUESTIONS_PART_2 = [
  part2Choice('p16-q01', 16, '품질 요구사항', '다음 중 성능 요구사항의 지표로 가장 거리가 먼 것은?',
    ['응답 시간(response time)', '처리량(throughput)', '자원 사용량(resource usage)', 'MTTF'], 3,
    'MTTF는 평균 고장 발생 시간으로 신뢰성 지표다. 나머지는 성능 지표다.'),
  part2Blank('p16-q02', 16, '요구사항 분석', '유스케이스 간 선후 관계를 표현할 때 권장되는 다이어그램은 (   ) 다이어그램이다.',
    '활동', ['activity', 'activity diagram', '활동 다이어그램'],
    '활동 다이어그램은 활동과 제어 흐름의 순서를 표현한다. 원문 입력 sequence는 오답 표시였다.', '강의자료'),
  part2Choice('p16-q03', 16, '품질 요구사항', '품질 요구사항을 명확히 서술하기 위한 QA 시나리오의 구성 항목이 아닌 것은?',
    ['조건(condition)', '환경(environment)', '대상(artifact)', '자극원(source of stimulus)'], 0,
    'QA 시나리오는 자극원, 자극, 환경, 대상, 응답, 응답 측정으로 구성된다.'),

  part2Choice('p17-q01', 17, '아키텍처 설계', '다음 중 의존(dependency) 관계에 해당하지 않는 것은?',
    ['연산의 인자 타입으로 제공자 클래스의 객체가 사용될 때', '클래스의 여러 연산에서 동일한 클래스 객체에 접근할 때', '연산에서 제공자 클래스의 객체를 생성할 때', '연산에서 제공자 클래스의 전역 객체에 접근할 때'], 1,
    '여러 연산에서 같은 객체를 지속적으로 접근하면 일시적인 의존보다 구조적 연관 관계에 가깝다.'),
  part2Choice('p17-q02', 17, '설계 원칙', '다음 중 설계 제약사항(design constraint)과 가장 관련이 적은 것은?',
    ['메서드 코드 줄 수(Method LOC)', '식별자 길이(Length of Identifiers)', '매개변수 개수(Number of Parameters)', '순환 복잡도(Cyclomatic Complexity)'], 1,
    '족보에서는 식별자 길이를 정답으로 표시한다. 다른 항목은 메서드 규모와 복잡도를 직접 제한하는 수치다.'),
  part2Blank('p17-q03', 17, '품질 요구사항', '잘못된 입력이나 스트레스가 많은 환경에서도 시스템이나 구성요소가 올바르게 작동할 수 있는 정도를 무엇이라 하는가?',
    '견고성', ['robustness', '강건성'], '이는 robustness의 정의다.'),

  part2Choice('p18-q01', 18, '아키텍처 설계', '사용자 입력을 받아 결과를 화면에 출력하는 동작과 가장 관련이 큰 클래스는?',
    ['경계 클래스(boundary class)', '엔티티 클래스(entity class)', '비즈니스 클래스(business class)', '제어 클래스(control class)'], 0,
    '경계 클래스는 액터와 시스템 사이의 입력 및 출력을 담당한다.'),
  part2Choice('p18-q02', 18, 'UML', '그림의 시퀀스 다이어그램과 가장 일관성 있는 클래스 다이어그램은?',
    ['ClassA에 do(), ClassB에 service()와 run(); A에서 B로 탐색', 'ClassA에 공개 service()와 비공개 run(), ClassB에 공개 do(); A에서 B로 탐색', 'ClassA에 공개 service()와 공개 run(), ClassB에 공개 do(); A에서 B로 탐색', '원본의 4번 도식(하단 잘림)'], 1,
    'service()와 자기 호출 run()은 ClassA의 연산, do()는 ClassB의 연산이다. A가 B에 메시지를 보낸다. 원본 정답 2번은 run()을 비공개로 표시하며, 3번은 공개로 표시한다. 원본 4번 도식은 PDF 하단에서 잘렸다.',
    { image: 'assets/diagrams/page-18-question.jpg', partialOptions: true }),

  part2Choice('p19-q01', 19, 'UML', '그림의 번호 1)~4)를 올바르게 설명한 것은?',
    ['1) 능동 클래스, 2) 발견 메시지, 3) 동기 메시지, 4) 소실 메시지', '1) 추상 클래스, 2) 발견 메시지, 3) 동기 메시지, 4) 소실 메시지', '1) 추상 클래스, 2) 발견 메시지, 3) 비동기 메시지, 4) 소실 메시지', '1) 능동 클래스, 2) 발견 메시지, 3) 비동기 메시지, 4) 소실 메시지'], 3,
    '이중 테두리는 능동 클래스, 출처 없는 메시지는 발견 메시지, 열린 화살촉은 비동기 메시지, 대상 없는 메시지는 소실 메시지를 뜻한다.',
    { image: 'assets/diagrams/page-19-question.jpg' }),

  part2Choice('p20-q01', 20, 'UML', 'UML 시퀀스 다이어그램에 대한 설명 중 가장 부적절한 것은?',
    ['생명선에는 클래스가 직접 사용된다', '생명선 간에 여러 유형의 메시지가 전달된다', '메시지는 시간 순서대로 표시된다', '클래스 다이어그램과 일관성이 필요하다'], 0,
    '생명선은 클래스 자체가 아니라 객체 또는 역할의 인스턴스를 나타낸다.'),
  part2Choice('p20-q02', 20, '요구사항 분석', '요구사항을 명확하게 기술하기 위한 방법으로 부적절한 것은?',
    ['도메인 용어 사용', '약간·많이 같은 모호한 용어 사용 자제', '가능하면 개발자가 사용하는 프로그래밍 언어 사용', '보다 구체적인 용어 사용'], 2,
    '요구사항은 이해관계자가 이해할 수 있는 도메인 언어로 기술한다. 프로그래밍 언어로 기술할 필요는 없다.'),
  part2Choice('p20-q03', 20, 'UML', '시퀀스 다이어그램에서 사용되는 메시지 유형이 아닌 것은?',
    ['비동기 메시지(asynchronous)', '동기 메시지(synchronous)', '이벤트 메시지(event message)', '소실 메시지(lost message)'], 2,
    '시퀀스 다이어그램에는 동기·비동기·소실 메시지 등이 있다. 이벤트 메시지는 이 분류의 유형이 아니다.'),

  part2Choice('p21-q01', 21, 'SW 설계', 'List와 Linked List 클래스를 식별할 때 분석과 설계의 결과물로 올바른 것은?',
    ['List: 설계, Linked List: 설계', 'List: 분석, Linked List: 분석', 'List: 설계, Linked List: 분석', 'List: 분석, Linked List: 설계'], 3,
    'List는 문제 영역의 추상 개념이며 Linked List는 이를 구현하는 구체 자료구조다. 원문에서 1번 선택은 오답 표시였다.',
    { source: '일반 개념 검토' }),
  part2Choice('p21-q02', 21, '요구사항 분석', '유스케이스 명세서를 구성하는 항목과 가장 거리가 먼 것은?',
    ['선행조건(pre-condition)', '제약사항(constraints)', '우선순위(priority)', '후행조건(post-condition)'], 1,
    '족보의 유스케이스 명세 항목에는 선행·후행조건과 우선순위가 포함되며, 여기서는 제약사항을 정답으로 표시한다.'),
  part2Choice('p21-q03', 21, '요구사항 분석', '요구사항 추출(elicitation) 작업과 가장 거리가 먼 것은?',
    ['수집된 요구사항에 우선순위를 부여한다', '시스템의 바운더리(boundary)를 결정한다', '프로젝트의 이해관계자를 분석한다'], 1,
    '원문은 시스템 경계 결정을 정답으로 표시한다. 이 문제의 선택지는 세 개뿐이다.'),

  part2Choice('p22-q01', 22, 'UML', '그림의 클래스 다이어그램에 대응하는 ClassA의 C++ 코드로 가장 올바른 것은?',
    ['private: static int count; vector<ClassB*> target;', 'private: int count; vector<ClassB*> target;', 'private: static int count; vector<ClassB> target;', 'private: int count; vector<ClassB> target;'], 0,
    '밑줄 친 count는 정적 속성, 1..* 다중성의 target은 여러 ClassB 객체를 가리키는 참조 목록으로 표현한다. 원문 선택 3번은 오답 표시였다.',
    { image: 'assets/diagrams/page-22-question.jpg', source: '강의자료' }),

  part2Choice('p23-q01', 23, '요구사항 분석', '기차표 예약에서 예약 완료, 예약 취소, 좌석 없을 때 예약 대기, 빈자리 발생 시 대기자 통보 기능이 있다. 이 요구사항에서 올바른 유스케이스 식별은?',
    ['예약, 예약취소, 예약대기, 예약대기통보', '예약', '예약, 예약취소', '예약, 예약취소, 예약대기'], 1,
    '예약 완료·취소·대기·통보를 하나의 예약 목표 안에서 발생하는 흐름으로 묶는다. 같은 문항이 다시 나온 원본 38쪽에서 “예약”에 정답 표시가 있다.',
    { source: '족보 표시 정답 (38쪽)' }),
  part2Choice('p23-q02', 23, '품질 요구사항', 'ISO 25010 제품 품질 모델의 주특성에 해당하지 않는 것은?',
    ['사용성(Usability)', '신뢰성(Reliability)', '안전성(Safety)', '성능 효율성(Performance Efficiency)'], 2,
    'ISO/IEC 25010의 제품 품질 주특성 목록에는 안전성이 독립 주특성으로 나열되지 않는다.'),
  part2Blank('p23-q03', 23, 'UML', '시퀀스 다이어그램에 표시되는 메시지는 클래스 다이어그램의 (   )과 일치해야 한다.',
    '연산', ['operation', 'operations', '메서드', 'method'],
    '메시지는 수신 객체의 클래스가 제공하는 연산 호출에 대응한다. 원문 입력 “역할”은 오답 표시였다.', '강의자료'),

  part2Choice('p24-q01', 24, '품질 요구사항', '신뢰성에 대한 지표로 가장 거리가 먼 것은?',
    ['결함률(defect rate)', '정확도(accuracy)', '용량(capacity)', 'MTBF'], 2,
    '용량은 성능 또는 자원 한계의 지표에 가깝다.'),
  part2Choice('p24-q02', 24, '요구사항 분석', '이해관계자 요구사항(stakeholder requirement)을 기술할 때 해당되지 않는 항목은?',
    ['문제 설명(problem description)', '제안된 해결책(proposed solution)', '우선순위(priority)', '영향받는 SW 요소(클래스·컴포넌트·모듈)'], 3,
    '구현 요소 수준의 영향 분석은 이해관계자 요구사항 자체의 기술 항목이 아니다.'),
  part2Boolean('p24-q03', 24, '요구사항 분석', '유스케이스는 개발자 관점에서의 기능 단위이다.', false,
    '유스케이스는 사용자가 얻는 가치와 시스템 기능을 사용자 관점에서 나타낸다.'),
  part2Choice('p24-q04', 24, 'SW 설계', '액터(Actor)와 가장 관련성이 큰 클래스 유형은?',
    ['외부 클래스(external class)', '인터페이스 클래스(interface class)', '제어 클래스(control class)', '경계 클래스(boundary class)'], 3,
    '경계 클래스가 액터와 시스템 사이의 접점을 나타낸다.'),

  part2Blank('p25-q01', 25, 'UML', '클래스 다이어그램에서는 클래스 사이의 연관, 집합, 일반화, 그리고 (   ) 관계를 표현한다.',
    '의존', ['dependency', '의존 관계'], '의존은 한 요소의 변경이 다른 요소에 영향을 줄 수 있는 관계다.'),
  part2Boolean('p25-q02', 25, '품질 요구사항', '메모리와 통신 대역폭 등도 성능 요구사항에 해당한다.', true,
    '자원 사용량과 통신 용량은 성능 요구사항에서 다루는 지표다.'),
  part2Choice('p25-q03', 25, '요구사항 분석', '유스케이스에 대한 설명으로 가장 부적절한 것은?',
    ['유스케이스에 따라 대안 시나리오의 수는 다를 수 있다', '시나리오에는 액터와 시스템 간 입출력이 드러나야 한다', '유스케이스는 사용자 관점의 시스템 기능 단위다', '시나리오를 간결히 하려면 한 단계에 가능한 한 많은 동작을 표현한다'], 3,
    '시나리오의 각 단계는 한 동작을 명확히 표현해야 한다.'),

  part2Choice('p26-q01', 26, 'UML', 'Java 코드 `class B extends A implements D { private E e = new E(); }`에 가장 적절한 클래스 다이어그램은?',
    ['B→A 일반화, B→D 실체화, B◇→E 집합', 'B→A 일반화, B→D 실체화, B◆→E 합성', 'B→A 일반화, B→D 의존, B◇→E 집합', 'B→A 일반화, B→D 의존, B◆→E 합성'], 1,
    'extends는 일반화, implements는 실체화다. 원문 2번 도식에는 E에 대한 합성 관계가 보인다. PDF가 2번 하단과 3·4번 도식을 잘라 선택지 설명은 복원했다. `new E()`만으로 엄밀히 합성 관계를 확정하기는 어렵다.',
    { image: 'assets/diagrams/page-26-question.jpg', source: '일반 개념 검토', partialOptions: true }),

  part2Choice('p27-q01', 27, 'UML', '집합(aggregation) 관계와 거리가 먼 것은?',
    ['역할명(role name)', '다중성(multiplicity)', '인터페이스(interface)', '방향성(navigability)'], 2,
    '인터페이스는 집합 관계의 끝에 붙는 역할명·다중성·탐색 방향과 다른 개념이다.'),
  part2Boolean('p27-q02', 27, '요구사항 분석', '액터는 사용자, 외부 시스템, 장치 등으로 분류된다.', true,
    '액터는 시스템 경계 밖에서 상호작용하는 사람·시스템·장치다.'),
  part2Blank('p27-q03', 27, 'SW 설계', '시스템과 외부 액터의 상호작용을 전담하는 클래스는 (   )이다.',
    '경계 클래스', ['boundary class', '바운더리 클래스', 'boundary'],
    '경계 클래스는 액터와 시스템 내부의 접점을 담당한다.'),
  part2Boolean('p27-q04', 27, '요구사항 분석', '개발 일정 및 예산에 대한 제약은 비즈니스 제약사항이다.', true,
    '일정과 예산은 사업 운영 조건에서 오는 제약이다.'),
  part2Blank('p27-q05', 27, '품질 요구사항', 'QA 시나리오에서 “평균 지연시간 2초”는 어떤 구성 요소인가? 사용자=자극원, 거래 시작=자극, 정상 운영=환경, 시스템의 거래 처리=응답.',
    '응답 측정', ['response measure', '응답 측정치', 'response measurement'],
    '평균 지연시간 2초는 응답을 어떤 기준으로 평가하는지 나타낸다.'),

  part2Boolean('p28-q01', 28, 'UML', '연관 관계는 연관된 클래스 객체 사이에 메시지 전달 등을 위한 통신 경로 역할을 한다.', true,
    '연관은 객체가 서로 참조하고 통신할 수 있는 구조적 연결이다.'),
  part2Choice('p28-q02', 28, '품질 요구사항', 'MTTR이 1분이고 MTTF가 99분일 때 가용성은?',
    ['99.9%', '99%', '90%', '1%'], 1,
    '가용성 = MTTF / (MTTF + MTTR) = 99 / 100 = 99%.'),
  part2Choice('p28-q03', 28, 'UML', '시퀀스 다이어그램의 결합 단편(combined fragment)에서 사용하는 상호작용 연산자가 아닌 것은?',
    ['opt', 'par', 'critical', 'synchronized'], 3,
    'opt·par·critical은 UML 결합 단편의 연산자다. synchronized는 이 목록에 없다.'),
  part2Choice('p28-q04', 28, '요구사항 분석', '각 요구사항에 대응하는 설계·구현·테스트 산출물을 결정할 수 있어야 한다. 가장 관련 있는 용어는?',
    ['추적 가능(traceable)', '연결(linked)', '관련(related)', '결정 가능(determinable)'], 0,
    '요구사항 추적성은 요구사항과 후속 산출물의 대응을 확인하는 성질이다.'),

  part2Boolean('p29-q01', 29, '품질 요구사항', '“엘리베이터 문이 열린 상태에서는 엘리베이터는 이동해서는 안 된다”는 안전성 요구사항이다.', true,
    '위험을 방지하기 위한 동작 제약으로 안전성을 다룬다.'),
  part2Choice('p29-q02', 29, '설계 원칙', '클래스 연산의 내부 알고리즘이 인자 등으로 외부에 드러나지 않게 하는 개념은?',
    ['캡슐화(encapsulation)', '응집도(cohesion)', '추상화(abstraction)', '정보 은닉(information hiding)'], 3,
    '정보 은닉은 내부 구현 결정을 외부 인터페이스에서 감춘다.'),
  part2Choice('p29-q03', 29, 'UML', '그림의 클래스 다이어그램에서 (A), (B), (C)의 관계를 올바르게 말한 것은?',
    ['(A) 연관, (B) 의존, (C) 상속', '(A) 메시지, (B) 의존, (C) 일반화', '(A) 메시지, (B) 실체화, (C) 상속', '(A) 연관, (B) 실체화, (C) 일반화'], 3,
    '실선 화살표는 방향 있는 연관, 인터페이스를 향한 점선 삼각형은 실체화, 상위 클래스를 향한 실선 삼각형은 일반화다.',
    { image: 'assets/diagrams/page-29-question.jpg' }),

  part2Blank('p30-q01', 30, '품질 요구사항', '“가동 중지 시간이 4%를 넘지 않아야 한다”는 어떤 품질 요구사항인가?',
    '가용성', ['availability'], '가동 가능한 시간의 비율을 제한하는 가용성 요구사항이다.'),
  part2Boolean('p30-q02', 30, '요구사항 분석', '액터는 시스템과 상호작용하는 시스템 내부의 존재이다.', false,
    '액터는 시스템 경계 밖에서 시스템과 상호작용한다.'),
  part2Choice('p30-q03', 30, 'SW 설계', '대표적인 개발 방법론에 해당하지 않는 것은?',
    ['객체지향 방법(object-oriented method)', '기능 기반 방법(function-based method)', '구조적 방법(structured method)', '컴포넌트 기반 방법(component-based method)'], 1,
    '원문은 기능 기반 방법을 정답으로 표시한다. 나머지는 대표적인 개발 방법론 명칭이다.'),
  part2Blank('p30-q04', 30, '요구사항 분석', '시스템이 제공하는 기능과 외부 엔터티의 관계를 표현하는 다이어그램은 (   )이다.',
    '유스케이스 다이어그램', ['use case diagram', '유스케이스도', 'usecase diagram'],
    '유스케이스 다이어그램은 액터와 시스템 기능 사이의 관계를 나타낸다.'),
  part2Blank('p30-q05', 30, '요구사항 분석', '여러 유스케이스에 공통으로 존재하는 이벤트 흐름을 별도 유스케이스로 추출하여 (   ) 관계로 표현한다.',
    '포함', ['include', 'include 관계', '포함 관계', '<<include>>'],
    '공통 흐름을 재사용할 때 포함(include) 관계로 분리한다. 원문 입력 “일반화”는 오답 표시였다.', '강의자료'),
  part2Choice('p30-q06', 30, 'UML', '클래스 간 메시지 전달에 필요한 협력 관계와 가장 거리가 먼 것은?',
    ['일반화(generalization)', '의존(dependency)', '연관(association)', '집합(aggregation)'], 0,
    '일반화는 상속·분류 관계로, 객체 간 메시지 전달을 위한 직접적인 협력 경로와 다르다. 원본 30쪽 하단이 잘려 3·4번 선택지는 의미에 따라 복원했다.', { partialOptions: true }),
];

// English text transcribed from source pages; diagram descriptions remain reconstructions.
const part2English = {
  'p16-q01': ['Which of the following is the farthest to being an indicator of performance requirements?', ['response time', 'throughput', 'resource usage', 'MTTF']],
  'p16-q02': ['(   ) diagram is recommended to describe the order between use cases'],
  'p16-q03': ['Which of the following is not an item that constitutes a QA scenario used to clearly describe quality requirements?', ['condition', 'environment', 'artifact', 'source of stimulus']],
  'p17-q01': ['Which of the following is NOT related to dependency?', ['When an object of a provider class is used as the argument type of an operation', 'When accessing the same class object in multiple operations of the class', 'When an operation creates an object of a provider class', 'When accessing the global object of the provider class in an operation']],
  'p17-q02': ['Which of the following is NOT the most related to design constraints?', ['Method Lines of Code (LOC)', 'Length of Identifiers', 'Number of Parameters', 'Cyclomatic Complexity (CC)']],
  'p17-q03': ['What kind of quality requirement is this? "The degree to which a system or component can function correctly in the presence of invalid inputs or stressful environment conditions"'],
  'p18-q01': ['Which of the following is most related to the action of receiving input from the user and displaying the results on the screen?', ['boundary class', 'entity class', 'business class', 'control class']],
  'p18-q02': ['Which Class diagram is the most consistent with the following Sequence diagram?', ['ClassA has do(); ClassB has service() and run(); navigation from A to B', 'ClassA has public service() and private run(); ClassB has public do(); navigation from A to B', 'ClassA has public service() and public run(); ClassB has public do(); navigation from A to B', 'Diagram 4 in the source (cropped at the bottom)'], true],
  'p19-q01': ['Which of the following is the most appropriate for describing each numbered item?', ['1) active class, 2) found message, 3) synchronous message, 4) lost message', '1) abstract class, 2) found message, 3) synchronous message, 4) lost message', '1) abstract class, 2) found message, 3) asynchronous message, 4) lost message', '1) active class, 2) found message, 3) asynchronous message, 4) lost message']],
  'p20-q01': ['Which of the following is NOT the most appropriate explanation for UML Sequence diagram?', ['Classes are used directly in lifelines.', 'Several types of messages are passed between lifelines.', 'Messages are displayed in the order of time', 'Consistency with class diagram is needed']],
  'p20-q02': ['Which of the following is NOT appropriate for describe requirements clearly?', ['Use domain terms', 'avoid ambiguous terms such as several, many, ...', 'Use programming languages used by programmers.', 'Use more specific terms']],
  'p20-q03': ['Which of the following is not the type of message used in Sequence Diagram?', ['asynchronous message', 'synchronous message', 'event message', 'lost message']],
  'p21-q01': ['When identifying List and Linked List classes, which of the following is correct as a result of analysis and design?', ['List: Design, Linked List: Design', 'List: Analysis, Linked List: Analysis', 'List: Design, Linked List: Analysis', 'List: Analysis, Linked List: Design']],
  'p21-q02': ['Which of the following is NOT the most related to the use case specification?', ['pre-condition', 'constraints', 'priority', 'post-condition']],
  'p21-q03': ['Which of the following is NOT the most related to requirement elicitation?', ['Prioritize stakeholder requirements', 'Determine the boundary of the system', 'Understand who are the stakeholders of the project.']],
  'p22-q01': ['What is the most appropriate C++ source code for Class A in the following Class diagram?', ['private: static int count; vector<ClassB*> target;', 'private: int count; vector<ClassB*> target;', 'private: static int count; vector<ClassB> target;', 'private: int count; vector<ClassB> target;']],
  'p23-q01': ['When reserving train tickets, you have the following functions: reservation complete; reservation cancellation; there are no seats so you are on the waiting list for a reservation; when a space becomes available, the person on the waiting list is notified. When identifying use cases based on these requirements, what are the correct use cases?', ['reservation, reservation cancelling, waiting for reservation, notification', 'reservation', 'reservation, reservation cancelling', 'reservation, reservation cancelling, waiting for reservation']],
  'p23-q02': ['From the following, select the one that does not correspond to the main characteristic in the ISO 25010 Product Quality Model.', ['Usability', 'Reliability', 'Safety', 'Performance Efficiency']],
  'p23-q03': ['The message displayed in the Sequence diagram must match (   ) in the Class diagram.'],
  'p24-q01': ['Which of the following is NOT most appropriate for measuring reliability?', ['defect rate', 'Accuracy', 'capacity', 'MTBF']],
  'p24-q02': ['Which of the following is not addressed in stakeholder requirements?', ['problem description', 'proposed solution', 'priority', 'affected software element (class, component, module, ...)']],
  'p24-q03': ['Use case is unit of functionalities from the viewpoint of developers.'],
  'p24-q04': ['Which of the following is the most relevant to Actor?', ['external class', 'interface class', 'control class', 'boundary class']],
  'p25-q01': ['The relations between classes in class diagram are association, aggregation, generalization, and (   ).'],
  'p25-q02': ['Memory and network bandwidth are also kind of performance requirements.'],
  'p25-q03': ['Which of the following is the least appropriate description of Use case?', ['Depending on the use case, the number of alternative scenarios may vary.', 'When describing a scenario, the input/output between the actor and the system should be displayed.', 'Use case is a unit of function provided by the system viewed by the user.', 'When describing a scenario, express as many actions as possible in one step to be concise.']],
  'p26-q01': ['Which class diagram is the most appropriate for the following Java source code?\nclass B extends A implements D {\n  private E e = new E();\n  // assume that any operation in class B does not return e;\n}', ['B→A generalization, B→D realization, B◇→E aggregation', 'B→A generalization, B→D realization, B◆→E composition', 'B→A generalization, B→D dependency, B◇→E aggregation', 'B→A generalization, B→D dependency, B◆→E composition'], true],
  'p27-q01': ['Which of the following is NOT related to aggregation?', ['role name', 'multiplicity', 'interface', 'navigability']],
  'p27-q02': ['Actor is classified into users, external systems, and devices.'],
  'p27-q03': ['(   ) is a class that interacts with an actor.'],
  'p27-q04': ['Development schedule and budget are business constraints.'],
  'p27-q05': ['Users (Source of stimulus) initiate transactions (Stimulus) under normal operations (Environment). The system processes the transactions (Response) with an average latency of two seconds (   ).'],
  'p28-q01': ['Association is a communication path between the objects of the associated classes.'],
  'p28-q02': ['What is the availability in the following cases? MTTR: 1 minute, MTTF: 99 minutes', ['99.9%', '99%', '90%', '1%']],
  'p28-q03': ["Which of the following is the most improbable interaction operator used in the sequence diagram's combined fragment?", ['opt', 'par', 'critical', 'synchronized']],
  'p28-q04': ['It should be possible to determine the design, implementation, and test artifacts that correspond to each requirement. Which term is most relevant to this?', ['Traceable', 'Linked', 'Related', 'Determinable']],
  'p29-q01': ['"An elevator should not move when its door is open" is a safety requirement.'],
  'p29-q02': ["When designing a class, the internal algorithm of the class' operations should not be exposed to the outside as arguments. What concept best expresses this?", ['encapsulation', 'cohesion', 'abstraction', 'information hiding']],
  'p29-q03': ['Which correctly states the relationship between (A), (B), and (C) shown in the following class diagram?', ['(A) Association, (B) Dependency, (C) Inheritance', '(A) Message, (B) Dependency, (C) Generalization', '(A) Message, (B) Realization, (C) Inheritance', '(A) Association, (B) Realization, (C) Generalization']],
  'p30-q01': ['What kind of quality requirement does the following statement belong to? "There shall be no more than 4% down time"'],
  'p30-q02': ['Actor is an entity inside a system that interacts with the system.'],
  'p30-q03': ['Which of the following is not a representative development methodology?', ['Object-oriented method', 'Function-based method', 'Structured method', 'Component-based method']],
  'p30-q04': ['(   ) is a diagram which describes the functionalities of a system by associating with external entities.'],
  'p30-q05': ['Flow of events that are common to several use cases are extracted and described by (   ) relation.'],
  'p30-q06': ['Relationships are needed for classes to collaborate with others. Which of the following is NOT the most related to such relationships.', ['generalization', 'dependency', 'association', 'aggregation'], true],
};

for (const question of globalThis.QUESTIONS_PART_2) {
  const [promptEn, optionsEn, englishTranslated] = part2English[question.id];
  question.promptEn = promptEn;
  if (question.type === 'choice') question.optionsEn = optionsEn;
  if (englishTranslated) question.englishTranslated = true;
}

const part2KoreanGlosses = {
  'p28-q03': ['선택적 실행', '병렬 실행', '임계 영역', '동기화']
};
for (const question of globalThis.QUESTIONS_PART_2) {
  if (part2KoreanGlosses[question.id]) question.optionsKo = part2KoreanGlosses[question.id];
}
