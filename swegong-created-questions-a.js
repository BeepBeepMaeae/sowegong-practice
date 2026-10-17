// 강의자료 기반 창작 문제: 1장 8문항, 2장 11문항.
// 영어 문항과 보기는 강의자료를 토대로 새로 작성한 문장이다.
globalThis.SWEGONG_CREATED_QUESTIONS_A = [
  {
    id: 'created-01-01', unit: 1, lecture: '01', pdfPage: 17, slidePage: 17,
    topic: '소프트웨어의 특성', type: 'choice',
    promptEn: 'A project manager cannot judge implementation progress by inspecting a partly built physical product. Which software characteristic best explains this difficulty?',
    prompt: '부분적으로 완성된 물리적 제품을 눈으로 살피듯 구현 진도를 판단하기 어렵다. 이를 가장 잘 설명하는 소프트웨어 특성은?',
    optionsEn: [
      'Changing requirements make the amount of remaining work uncertain.',
      'Custom-built work gives fewer visible assembly milestones than product manufacturing.',
      'Software is invisible, making its state difficult to inspect and evaluate.',
      'Defects may be detected long after the work that introduced them.'
    ],
    optionsKo: [
      '요구사항 변경으로 남은 작업량을 예측하기 어려워진다.',
      '맞춤 개발에서는 제품 제조보다 눈에 보이는 조립 이정표가 적다.',
      '소프트웨어는 보이지 않아 상태를 파악하고 평가하기 어렵다.',
      '결함을 유입한 작업보다 한참 뒤에야 결함이 발견될 수 있다.'
    ],
    answer: 2,
    explanation: '정답은 소프트웨어의 비가시성이다. ① 요구 변경에 따른 추정 문제, ② 맞춤 개발의 특성, ④ 결함 발견 지연도 프로젝트를 어렵게 하지만, 부분 완성품을 눈으로 직접 평가할 수 없는 이유는 비가시성이다.',
    source: '강의자료 기반 창작 문제'
  },
  {
    id: 'created-01-02', unit: 1, lecture: '01', pdfPage: 18, slidePage: 18,
    topic: '소프트웨어의 고장', type: 'choice',
    promptEn: 'A stable program begins failing immediately after a feature update. Which explanation best fits the lecture’s model of software failure?',
    prompt: '안정적으로 작동하던 프로그램이 기능 업데이트 직후 실패하기 시작했다. 강의자료의 소프트웨어 고장 모델에 가장 맞는 설명은?',
    optionsEn: [
      'The update may have introduced faults; software itself does not physically wear out.',
      'The deployed executable has entered a wear-out phase because it has run for a long time.',
      'The failure rise is best explained by the fixed age of the executable rather than the changed build.',
      'The update reset the program’s failure rate, so the new failures reflect normal aging.'
    ],
    optionsKo: [
      '변경이 결함을 유입했을 수 있으며, 소프트웨어 자체는 물리적으로 마모되지 않는다.',
      '배포된 실행 파일을 오래 사용해 마모 단계에 진입했다.',
      '변경된 빌드보다 실행 파일의 사용 기간이 고장 증가를 더 잘 설명한다.',
      '업데이트로 고장률이 초기화됐으므로 새 고장은 정상적인 노화다.'
    ],
    answer: 0,
    explanation: '소프트웨어는 하드웨어처럼 물리적으로 닳지 않지만 변경 과정에서 새로운 결함이 생길 수 있다. ②·③은 시간이 흐른 데 따른 실행 파일의 마모를 원인으로 잘못 본다. ④ 업데이트가 고장률을 초기화하거나 소프트웨어가 노화한다는 모델은 강의자료의 설명과 다르다.',
    source: '강의자료 기반 창작 문제'
  },
  {
    id: 'created-01-03', unit: 1, lecture: '01', pdfPage: 24, slidePage: 24,
    topic: '결함 발견 시점', type: 'choice',
    promptEn: 'Two identical requirements defects are found, one during requirements review and the other after deployment. What is the main reason to discover the defect earlier?',
    prompt: '동일한 요구사항 결함을 하나는 요구사항 검토 중, 다른 하나는 배포 후 발견했다. 일찍 발견하는 주된 이유는?',
    optionsEn: [
      'A late discovery can be handled by relaxing acceptance criteria without revisiting the design.',
      'Reports from deployed users usually make late correction cheaper than requirements review.',
      'Deferring correction until implementation stabilizes avoids most requirements rework.',
      'Late discovery can require correcting downstream work as well as the original defect.'
    ],
    optionsKo: [
      '늦게 발견한 결함은 설계를 재검토하지 않고 인수 기준을 완화해 처리할 수 있다.',
      '배포 후 사용자 제보가 있어 요구사항 검토 때보다 수정 비용이 낮아진다.',
      '구현이 안정될 때까지 수정을 미루면 요구사항 재작업을 대부분 피할 수 있다.',
      '늦게 발견하면 원래 결함뿐 아니라 그 뒤의 산출물도 고쳐야 할 수 있다.'
    ],
    answer: 3,
    explanation: '결함 발견이 늦으면 후속 산출물까지 고쳐야 해 비용이 커질 수 있다. ① 인수 기준 완화는 요구사항 결함의 해결이 아닐 수 있다. ② 사용자 제보가 수정 범위를 줄여 주는 것은 아니다. ③ 수정 보류는 잘못된 요구가 설계·구현에 반영될 시간을 늘린다.',
    source: '강의자료 기반 창작 문제'
  },
  {
    id: 'created-01-04', unit: 1, lecture: '01', pdfPage: 29, slidePage: 32,
    topic: '실시간 소프트웨어', type: 'choice',
    promptEn: 'A controller computes the correct braking command but sends it after the safety deadline. How should this result be assessed for real-time software?',
    prompt: '제어기가 올바른 제동 명령을 계산했으나 안전상 정해진 기한이 지난 뒤 전송했다. 실시간 소프트웨어의 관점에서 어떻게 평가해야 하는가?',
    optionsEn: [
      'The result is functionally correct, and the delay is a separate usability issue.',
      'It fails because correctness depends on both the result and timely response.',
      'It passes if the average response time across other requests remains below the deadline.',
      'The delay should be assessed against a different deadline during peak resource use.'
    ],
    optionsKo: [
      '기능적으로는 올바르고 지연은 별도의 사용성 문제다.',
      '결과와 응답 시점을 모두 만족해야 하므로 실패다.',
      '다른 요청의 평균 응답 시간이 기한보다 짧으면 통과다.',
      '최대 자원 사용 상태에서는 다른 기한을 적용해 지연을 평가해야 한다.'
    ],
    answer: 1,
    explanation: '실시간 소프트웨어의 정확성에는 논리적 결과와 정해진 시간 안의 응답이 모두 포함된다. ① 시간 위반은 별개 사용성 문제로 분리할 수 없다. ③ 다른 요청의 평균이 안전 기한을 넘긴 이 요청을 보상하지 않는다. ④ 문제에서 정한 안전 기한을 자원 사용 상태에 따라 임의로 바꿀 수 없다.',
    source: '강의자료 기반 창작 문제'
  },
  {
    id: 'created-01-05', unit: 1, lecture: '01', pdfPage: 26, slidePage: 26,
    topic: '소프트웨어 유형', type: 'choice',
    promptEn: 'A program manages processor time, memory, files, and device access while offering common services to many applications. Which type best describes its role?',
    prompt: '여러 응용 프로그램에 공통 서비스를 제공하면서 프로세서 시간, 메모리, 파일, 장치 접근을 관리하는 프로그램의 유형은?',
    optionsEn: ['Business software', 'Engineering and scientific software', 'System software', 'Embedded software'],
    optionsKo: ['비즈니스 소프트웨어', '공학·과학 소프트웨어', '시스템 소프트웨어', '임베디드 소프트웨어'],
    answer: 2,
    explanation: '시스템 소프트웨어는 응용 프로그램의 실행 환경과 공통 서비스를 제공하고 하드웨어 자원을 관리한다. ①은 업무 처리·의사결정을 지원한다. ②는 수치 분석·시뮬레이션에 집중한다. ④는 물리적 제품 안에서 장치별 기능을 제어한다.',
    source: '강의자료 기반 창작 문제'
  },
  {
    id: 'created-01-06', unit: 1, lecture: '01', pdfPage: 21, slidePage: 21,
    topic: '유지보수', type: 'boolean',
    promptEn: 'Even if an ERP system has no known defect, a change in tax regulations can still create maintenance work. (True/False)',
    prompt: 'ERP 시스템에 알려진 결함이 없어도 세법 변경으로 유지보수 작업이 생길 수 있다. (참/거짓)',
    answer: true,
    explanation: '강의자료는 법·세금 규정의 변경을 ERP 시스템 유지보수 비용 증가의 사례로 든다. 유지보수는 결함 수정에만 한정되지 않는다.',
    source: '강의자료 기반 창작 문제'
  },
  {
    id: 'created-01-07', unit: 1, lecture: '01', pdfPage: 28, slidePage: 30,
    topic: '공학·과학 소프트웨어', type: 'choice',
    promptEn: 'A program uses a mathematical fluid-flow model to simulate several wing shapes before a prototype is built. Which software type best matches its primary purpose?',
    prompt: '시제품을 만들기 전에 수학적 유동 모델로 여러 날개 형상을 시뮬레이션하는 프로그램의 주된 유형은?',
    optionsEn: ['Business software', 'System software', 'Embedded software', 'Engineering and scientific software'],
    optionsKo: ['비즈니스 소프트웨어', '시스템 소프트웨어', '임베디드 소프트웨어', '공학·과학 소프트웨어'],
    answer: 3,
    explanation: '수학적 모델과 데이터를 활용한 수치 시뮬레이션은 공학·과학 소프트웨어의 역할이다. ①은 업무 처리·의사결정 지원, ②는 공통 실행 환경 제공, ③은 물리적 제품 내부의 장치 제어가 주목적이다.',
    source: '강의자료 기반 창작 문제'
  },
  {
    id: 'created-01-08', unit: 1, lecture: '01', pdfPage: 19, slidePage: 19,
    topic: '개발 작업의 분포', type: 'boolean',
    promptEn: 'In the lecture’s custom-built software project example, coding accounts for more effort than analysis, design, and testing combined. (True/False)',
    prompt: '강의자료의 맞춤 개발 프로젝트 예시에서는 코딩의 작업 비중이 분석·설계·시험을 합친 비중보다 크다. (참/거짓)',
    answer: false,
    explanation: '예시의 비중은 분석·설계 40%, 코딩 20%, 시험 40%다. 코딩 20%는 나머지 두 활동을 합친 80%보다 작다. 특정 예시의 수치이며 모든 프로젝트에 적용되는 고정 비율은 아니다.',
    source: '강의자료 기반 창작 문제'
  },
  {
    id: 'created-02-01', unit: 2, lecture: '02', pdfPage: 28, slidePage: 31,
    topic: '기술·사업 제약', type: 'choice',
    promptEn: 'Which pair classifies the constraints in the lecture correctly?',
    prompt: '다음 중 강의자료에 맞게 제약사항을 분류한 것은?',
    optionsEn: [
      'Existing PostgreSQL infrastructure: business; delivery budget: technical',
      'Existing PostgreSQL infrastructure: technical; delivery budget: technical',
      'Existing PostgreSQL infrastructure: business; delivery budget: business',
      'Existing PostgreSQL infrastructure: technical; delivery budget: business'
    ],
    optionsKo: [
      '기존 PostgreSQL 기반 시설: 사업 제약; 납품 예산: 기술 제약',
      '기존 PostgreSQL 기반 시설: 기술 제약; 납품 예산: 기술 제약',
      '기존 PostgreSQL 기반 시설: 사업 제약; 납품 예산: 사업 제약',
      '기존 PostgreSQL 기반 시설: 기술 제약; 납품 예산: 사업 제약'
    ],
    answer: 3,
    explanation: '기존 DB 사용은 선택 가능한 기술을 제한하고, 예산은 비용 측면의 사업 제약이다. ① 두 분류가 뒤바뀌었다. ② 예산을 기술 제약으로 잘못 분류했다. ③ DB 선택을 사업 제약으로 잘못 분류했다.',
    source: '강의자료 기반 창작 문제'
  },
  {
    id: 'created-02-02', unit: 2, lecture: '02', pdfPage: 13, slidePage: 14,
    topic: '인터페이스 유효 범위', type: 'choice',
    promptEn: 'An elevator button event stores selectedFloorCode as UInt8, but the interface specifies a valid range of 0–33. How should code 200 be handled?',
    prompt: '엘리베이터 버튼 이벤트의 selectedFloorCode는 UInt8이지만 인터페이스 유효 범위는 0~33이다. 코드 200은 어떻게 처리해야 하는가?',
    optionsEn: [
      'Accept it because the data type can represent 200.',
      'Reject it because it violates the specified valid range despite fitting UInt8.',
      'Accept it only if it arrives within the timing limit.',
      'Treat it as an accuracy deviation between the encoded and actual floor.'
    ],
    optionsKo: [
      '자료형이 200을 표현할 수 있으므로 수용한다.',
      'UInt8로 표현 가능해도 명세된 유효 범위를 벗어나므로 거부한다.',
      '제한 시간 안에 도착했을 때만 수용한다.',
      '인코딩된 층과 실제 층의 정확도 편차로 취급한다.'
    ],
    answer: 1,
    explanation: '자료형이 표현할 수 있는 값과 인터페이스의 유효 범위는 다르다. ① UInt8의 표현 범위만 본 오답이다. ③ 시간 조건은 범위 위반을 정당화하지 않는다. ④ 이 사례는 측정 오차가 아니라 명시된 코드 범위 위반이다.',
    source: '강의자료 기반 창작 문제'
  },
  {
    id: 'created-02-03', unit: 2, lecture: '02', pdfPage: 12, slidePage: 13,
    topic: '인터페이스 입력·출력', type: 'choice',
    promptEn: 'In an elevator management system, which classification of two interface items is correct from the software system’s perspective?',
    prompt: '엘리베이터 관리 소프트웨어의 관점에서 두 인터페이스 항목의 입력·출력 분류가 맞는 것은?',
    optionsEn: [
      'HallCallButtonPressed: output; MotorControlCommand: input',
      'HallCallButtonPressed: input; MotorControlCommand: input',
      'HallCallButtonPressed: input; MotorControlCommand: output',
      'HallCallButtonPressed: output; MotorControlCommand: output'
    ],
    optionsKo: [
      'HallCallButtonPressed: 출력; MotorControlCommand: 입력',
      'HallCallButtonPressed: 입력; MotorControlCommand: 입력',
      'HallCallButtonPressed: 입력; MotorControlCommand: 출력',
      'HallCallButtonPressed: 출력; MotorControlCommand: 출력'
    ],
    answer: 2,
    explanation: '호출 버튼 신호는 외부 장치에서 시스템으로 들어오는 입력이고, 모터 제어 명령은 시스템에서 제어기로 나가는 출력이다. ① 방향이 모두 반대다. ② 모터 명령을 입력으로 잘못 분류했다. ④ 버튼 신호를 출력으로 잘못 분류했다.',
    source: '강의자료 기반 창작 문제'
  },
  {
    id: 'created-02-04', unit: 2, lecture: '02', pdfPage: 27, slidePage: 30,
    topic: 'QA 시나리오 적용', type: 'choice',
    promptEn: 'In a quality attribute scenario, “the console, network, and status repository are available under normal operation” describes which element?',
    prompt: '품질 속성 시나리오에서 “정상 운영 중 관제 화면, 통신망, 상태 저장소를 사용할 수 있다”는 어느 요소에 해당하는가?',
    optionsEn: ['Environment', 'Source of stimulus', 'Response', 'Response measure'],
    optionsKo: ['환경', '자극원', '응답', '응답 측정'],
    answer: 0,
    explanation: '해당 문장은 자극이 발생하는 운영 조건인 환경을 설명한다. ② 자극원은 요청을 내는 관리자 등이다. ③ 응답은 시스템이 수행하는 검증·선정·명령 생성이다. ④ 응답 측정은 2초·요청의 95%처럼 결과를 측정하는 기준이다.',
    source: '강의자료 기반 창작 문제'
  },
  {
    id: 'created-02-05', unit: 2, lecture: '02', pdfPage: 37, slidePage: 40,
    topic: '요구사항 일관성', type: 'choice',
    promptEn: 'One requirement says an assignment result shall appear within 3 seconds; another says the same result shall appear only after 5 seconds. Which criterion is violated most directly?',
    prompt: '동일한 배정 결과를 “3초 이내 표시”와 “5초가 지난 뒤에만 표시”라고 각각 요구했다. 가장 직접적으로 위반한 명세 요건은?',
    optionsEn: ['Completeness', 'Traceability', 'Feasibility', 'Consistency'],
    optionsKo: ['완전성', '추적 가능성', '구현 가능성', '일관성'],
    answer: 3,
    explanation: '같은 상황에 대한 두 시간 조건을 동시에 만족할 수 없어 일관성에 어긋난다. ① 누락 여부가 핵심이 아니다. ② 산출물 간 추적 문제도 아니다. ③ 개별 조건의 구현 가능성보다 상호 충돌이 직접 문제다.',
    source: '강의자료 기반 창작 문제'
  },
  {
    id: 'created-02-06', unit: 2, lecture: '02', pdfPage: 37, slidePage: 40,
    topic: '요구사항 정확성', type: 'choice',
    promptEn: 'A requirement is precise, testable, and affordable, but it specifies 18°C even though the stakeholder actually asked for 25°C. Which criterion is violated most directly?',
    prompt: '요구사항이 명확하고 시험·구현도 가능하지만, 이해관계자가 실제로 원한 25°C 대신 18°C로 명세했다. 가장 직접적으로 위반한 요건은?',
    optionsEn: ['Correctness', 'Consistency', 'Traceability', 'Feasibility'],
    optionsKo: ['정확성', '일관성', '추적 가능성', '구현 가능성'],
    answer: 0,
    explanation: '정확한 요구사항은 이해관계자가 실제로 원하는 바를 올바르게 서술해야 한다. ② 다른 명세와의 충돌은 제시되지 않았다. ③ 추적 연결의 부재도 아니다. ④ 실현 가능한 잘못된 요구도 정확성은 위반한다.',
    source: '강의자료 기반 창작 문제'
  },
  {
    id: 'created-02-07', unit: 2, lecture: '02', pdfPage: 14, slidePage: 15,
    topic: '인터페이스 유효 조건', type: 'boolean',
    promptEn: 'At the top floor, a hall-call event with direction=UP is valid because the direction field is a single bit. (True/False)',
    prompt: '최상층에서 direction=UP인 층 호출 이벤트는 방향 필드가 1비트이므로 유효하다. (참/거짓)',
    answer: false,
    explanation: '1비트 필드는 UP 값을 표현할 수 있지만, 강의자료의 유효 범위 규칙은 최상층에서 DOWN만 허용한다. 표현 가능성과 맥락상 유효성은 다르다.',
    source: '강의자료 기반 창작 문제'
  },
  {
    id: 'created-02-08', unit: 2, lecture: '02', pdfPage: 21, slidePage: 22,
    topic: '품질 특성', type: 'blank',
    promptEn: 'Under ISO/IEC 25010:2011, which compatibility subcharacteristic means a system can share an environment and resources with another product without adversely affecting it? (          )',
    prompt: 'ISO/IEC 25010:2011에서 다른 제품에 악영향을 주지 않고 환경과 자원을 공유할 수 있음을 뜻하는 호환성의 하위 특성은? (          )',
    answer: 'Co-existence', aliases: ['coexistence', 'co existence', '공존성', '공존'],
    explanation: '호환성의 하위 특성 중 Co-existence(공존성)는 같은 환경의 다른 제품을 방해하지 않고 함께 운영되는 성질이다. Interoperability(상호운용성)는 정보를 교환하고 활용하는 성질이므로 다르다.',
    source: '강의자료 기반 창작 문제'
  },
  {
    id: 'created-02-09', unit: 2, lecture: '02', pdfPage: 22, slidePage: 23,
    topic: '이식성', type: 'choice',
    promptEn: 'An elevator application moves to another operating system by changing only its installation package and settings, with no application-source changes. Which quality characteristic does the lecture use for this example?',
    prompt: '엘리베이터 애플리케이션을 다른 운영체제로 옮길 때 소스코드 대신 설치 패키지와 설정만 바꾼다. 강의자료에서 이 사례로 설명한 품질 특성은?',
    optionsEn: ['Compatibility', 'Portability', 'Maintainability', 'Reliability'],
    optionsKo: ['호환성', '이식성', '유지보수성', '신뢰성'],
    answer: 1,
    explanation: '강의자료는 운영체제 변경 시 소스코드를 고치지 않고 설치 패키지와 설정만 바꿔 설치하는 사례를 이식성으로 분류한다. ①은 다른 시스템과의 공존·상호운용, ③은 변경·분석·시험의 용이성, ④는 정해진 조건에서의 지속적 기능 수행에 가깝다.',
    source: '강의자료 기반 창작 문제'
  },
  {
    id: 'created-02-10', unit: 2, lecture: '02', pdfPage: 11, slidePage: 12,
    topic: '인터페이스 허용 오차', type: 'choice',
    promptEn: 'A sensor interface permits a reported temperature to differ from the measured temperature by no more than ±0.5°C. Which interface-item field should record this allowance?',
    prompt: '센서 인터페이스가 보고 온도와 실측 온도의 차이를 ±0.5°C까지만 허용한다. 이 허용치를 기록할 인터페이스 항목 필드는?',
    optionsEn: ['Accuracy / tolerance', 'Data format', 'Valid range', 'Timing'],
    optionsKo: ['정확도 / 허용 오차', '데이터 형식', '유효 범위', '시점'],
    answer: 0,
    explanation: '측정값과 실제값 사이에 허용되는 편차는 정확도·허용 오차다. ②는 값의 표현 구조, ③은 입력 자체가 허용되는 값의 범위, ④는 입력·출력이 일어나야 하는 시간이다.',
    source: '강의자료 기반 창작 문제'
  },
  {
    id: 'created-02-11', unit: 2, lecture: '02', pdfPage: 40, slidePage: 43,
    topic: '요구사항 문장', type: 'choice',
    promptEn: 'Which sentence best follows the lecture’s guidance for a mandatory requirement stated positively and in the active voice?',
    prompt: '필수 요구사항을 긍정문·능동태로 쓰라는 강의자료의 지침에 가장 잘 맞는 문장은?',
    optionsEn: [
      'The administrator shall be sent a fault alert by the system within 2 seconds after a sensor fault is detected.',
      'The system shall not delay sending a fault alert to the administrator after detecting a sensor fault.',
      'The system shall send a fault alert to the administrator within 2 seconds after detecting a sensor fault.',
      'The system should send a fault alert to the administrator within 2 seconds after detecting a sensor fault.'
    ],
    optionsKo: [
      '센서 장애가 감지된 후 2초 이내에 시스템에 의해 관리자에게 장애 경보가 보내져야 한다.',
      '시스템은 센서 장애를 감지한 후 관리자에게 장애 경보 전송을 지연해서는 안 된다.',
      '시스템은 센서 장애를 감지한 후 2초 이내에 관리자에게 장애 경보를 전송해야 한다.',
      '시스템은 센서 장애를 감지한 후 2초 이내에 관리자에게 장애 경보를 전송하는 것이 좋다.'
    ],
    answer: 2,
    explanation: '③은 시스템을 주어로, 수행 동작과 기한을 명시한 긍정적 필수 요구사항이다. ① 같은 내용을 수동태로 썼다. ② 부정문이며 전송 기한이 빠졌다. ④ should는 필수보다 권고 수준이다.',
    source: '강의자료 기반 창작 문제'
  }
];
