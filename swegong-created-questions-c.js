globalThis.SWEGONG_CREATED_QUESTIONS_C = [
  {
    id: 'created-05-01', unit: 5, lecture: '05', pdfPage: 5, slidePage: 6,
    topic: '설계 수준', type: 'choice',
    promptEn: 'A design team must decide one error-handling policy for every subsystem before defining individual classes. At which design level does this decision belong?',
    prompt: '개별 클래스를 정하기 전에 모든 하위 시스템에 적용할 오류 처리 정책을 결정한다. 어느 설계 수준의 결정인가?',
    optionsEn: ['Detailed design, because exceptions occur in methods', 'Component-level design, because components contain classes', 'Top-level design, because the policy applies across the system', 'Implementation, because errors can only be handled in code'],
    optionsKo: ['메서드에서 예외가 발생하므로 상세 설계', '컴포넌트에 클래스가 있으므로 컴포넌트 수준 설계', '시스템 전체에 적용되므로 최상위 설계', '코드에서만 오류를 다루므로 구현'],
    answer: 2,
    explanation: '최상위 설계는 시스템 전역 오류 처리 정책을 결정한다. 상세 설계는 클래스 내부 로직, 컴포넌트 수준 설계는 중간 수준 정책, 구현은 설계 결정의 실행 단계이므로 나머지 보기는 맞지 않다.',
    source: '강의자료 기반 창작 문제'
  },
  {
    id: 'created-05-02', unit: 5, lecture: '05', pdfPage: 5, slidePage: 6,
    topic: '설계 수준', type: 'choice',
    promptEn: 'Which decision is most specifically part of component-level design?',
    prompt: '다음 중 컴포넌트 수준 설계에 가장 직접적으로 속하는 결정은?',
    optionsEn: ['How many deployment nodes the system uses', 'Which public operations collaborating classes expose', 'Which algorithm one private method uses', 'Which variable name a developer uses in code'],
    optionsKo: ['시스템의 배포 노드 수', '협력하는 클래스의 공개 연산', '한 비공개 메서드의 알고리즘', '코드의 변수 이름'],
    answer: 1,
    explanation: '컴포넌트 수준 설계는 협력 객체와 클래스의 공개 연산·관계를 다룬다. 노드 수는 최상위 설계, 메서드 내부 알고리즘은 상세 설계, 변수 이름은 구현 세부 사항이다.',
    source: '강의자료 기반 창작 문제'
  },
  {
    id: 'created-05-03', unit: 5, lecture: '05', pdfPage: 7, slidePage: 8,
    topic: '아키텍처 개념', type: 'choice',
    promptEn: 'A diagram lists components but omits how they relate and what properties matter. Which statement best explains why it is insufficient as an architecture description?',
    prompt: '다이어그램에 컴포넌트만 나열하고 관계와 중요한 속성은 빠뜨렸다. 아키텍처 설명으로 부족한 이유는?',
    optionsEn: ['Architecture consists of elements, their relations, and relevant properties', 'Architecture is only the sequence of user actions', 'Architecture requires source code for every component', 'Architecture is complete when the number of elements is known'],
    optionsKo: ['아키텍처는 요소와 그 관계 및 관련 속성을 포함한다', '아키텍처는 사용자 동작 순서만 뜻한다', '아키텍처에는 모든 컴포넌트의 소스 코드가 필요하다', '요소 수만 알면 아키텍처가 완성된다'],
    answer: 0,
    explanation: '강의자료의 아키텍처 정의에는 소프트웨어 요소, 요소 간 관계, 두 대상의 속성이 포함된다. 사용자 동작만으로 한정하거나 모든 소스 코드를 요구하지 않으며, 요소 수만으로 관계와 속성을 알 수 없다.',
    source: '강의자료 기반 창작 문제'
  },
  {
    id: 'created-05-04', unit: 5, lecture: '05', pdfPage: 11, slidePage: 12,
    topic: '인프라 뷰', type: 'choice',
    promptEn: 'Which set of details belongs most directly in an infrastructure view?',
    prompt: '인프라 뷰에 가장 직접적으로 들어가는 정보의 묶음은?',
    optionsEn: ['Nodes, execution environments, and communication paths', 'Class operations, attributes, and inheritance', 'Use-case scenarios and message ordering', 'Artifact definitions and artifact-to-node assignments'],
    optionsKo: ['노드·실행 환경·통신 경로', '클래스 연산·속성·상속', '유스케이스 시나리오·메시지 순서', '산출물 정의·산출물의 노드 배치'],
    answer: 0,
    explanation: '인프라 뷰는 노드, 실행 환경, 통신 경로를 명세한다. 클래스의 구조는 구조 뷰, 시나리오와 메시지는 행동 뷰, 산출물의 배치는 배포 뷰에 가깝다.',
    source: '강의자료 기반 창작 문제'
  },
  {
    id: 'created-05-05', unit: 5, lecture: '05', pdfPage: 13, slidePage: 14,
    topic: '구조 뷰', type: 'choice',
    promptEn: 'A reviewer asks which interfaces a component provides and what each interface specifies. Which design view should answer first?',
    prompt: '검토자가 컴포넌트가 제공하는 인터페이스 목록과 각 인터페이스의 명세를 확인하려 한다. 우선 볼 설계 뷰는?',
    optionsEn: ['Behavior view', 'Deployment view', 'Infrastructure view', 'Structure view'],
    optionsKo: ['행동 뷰', '배포 뷰', '인프라 뷰', '구조 뷰'],
    answer: 3,
    explanation: '구조 뷰는 컴포넌트 다이어그램과 컴포넌트의 인터페이스 목록·명세를 포함한다. 행동 뷰는 동작, 배포 뷰는 산출물 배치, 인프라 뷰는 실행 노드와 경로를 다룬다.',
    source: '강의자료 기반 창작 문제'
  },
  {
    id: 'created-05-06', unit: 5, lecture: '05', pdfPage: 16, slidePage: 17,
    topic: '행동 뷰', type: 'choice',
    promptEn: 'To explain how components exchange messages while carrying out a particular use case, which view is the best starting point?',
    prompt: '특정 유스케이스 수행 중 컴포넌트가 메시지를 주고받는 과정을 설명하려 한다. 가장 알맞은 뷰는?',
    optionsEn: ['Structure view, because it lists interfaces', 'Behavior view, because it models runtime interactions', 'Infrastructure view, because it lists nodes', 'Deployment view, because it maps artifacts'],
    optionsKo: ['인터페이스를 나열하는 구조 뷰', '실행 중 상호작용을 나타내는 행동 뷰', '노드를 나열하는 인프라 뷰', '산출물을 배치하는 배포 뷰'],
    answer: 1,
    explanation: '행동 뷰는 시스템의 동작 모델과 유스케이스별 컴포넌트 상호작용을 나타낸다. 구조 뷰는 정적 구성, 인프라 뷰는 노드·경로, 배포 뷰는 산출물 배치가 중심이다.',
    source: '강의자료 기반 창작 문제'
  },
  {
    id: 'created-05-07', unit: 5, lecture: '05', pdfPage: 13, slidePage: 14,
    topic: '구조 뷰', type: 'boolean',
    promptEn: 'A structure view can include both a system structure diagram and specifications of component interfaces.',
    prompt: '구조 뷰에는 시스템 구조 다이어그램과 컴포넌트 인터페이스 명세가 함께 포함될 수 있다.',
    answer: true,
    explanation: '자료는 구조 뷰의 시스템 구조 모델과 컴포넌트 명세를 함께 제시한다. 컴포넌트 명세에는 인터페이스 목록과 인터페이스 명세가 포함된다.',
    source: '강의자료 기반 창작 문제'
  },
  {
    id: 'created-05-08', unit: 5, lecture: '05', pdfPage: 18, slidePage: 19,
    topic: '배포 뷰', type: 'choice',
    promptEn: 'Which pair of models is explicitly part of a deployment view?',
    prompt: '배포 뷰에 명시적으로 포함되는 두 모델의 조합은?',
    optionsEn: ['Component interface list and interface specification', 'Node specification and communication path specification', 'Artifact definition model and artifact deployment model', 'Use-case behavior model and interaction sequence model'],
    optionsKo: ['컴포넌트 인터페이스 목록과 인터페이스 명세', '노드 명세와 통신 경로 명세', '산출물 정의 모델과 산출물 배포 모델', '유스케이스 행동 모델과 상호작용 순서 모델'],
    answer: 2,
    explanation: '배포 뷰는 산출물 정의 모델과 산출물 배포 모델을 포함한다. 인터페이스 목록·명세는 구조 뷰, 노드·경로 명세는 인프라 뷰, 유스케이스별 상호작용은 행동 뷰에 속한다.',
    source: '강의자료 기반 창작 문제'
  }
];
