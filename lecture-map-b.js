// 제공된 01~06 강의 PDF 대조. PDF 페이지와 인쇄 슬라이드 번호를 구별한다.
// related는 정답 전체의 직접 근거가 아닌 관련 개념이다. []는 충분한 근거 미확인.
globalThis.LECTURE_MAP_B = {
  'p17-q02': [{lecture:'06',pdfPage:60,slidePage:67,relation:'related',concept:'산업체 설계 지표 제한: LOC·CC·매개변수 수'}],
  'p17-q03': [{lecture:'04',pdfPage:96,slidePage:115,relation:'related',concept:'AI 시스템 강건성: 부정확한 입력·악조건에서도 정확성 유지'}],
  'p18-q01': [{lecture:'02',pdfPage:11,slidePage:12,relation:'related',concept:'소프트웨어와 외부 개체 사이의 인터페이스 및 입력·출력. 경계 클래스 명칭은 없음'}],
  'p18-q02': [{lecture:'05',pdfPage:16,slidePage:17,relation:'related',concept:'구조 모델과 객체 메시지 기반 동작 모델'}],
  'p19-q01': [{lecture:'05',pdfPage:20,slidePage:21,relation:'related',concept:'시퀀스 다이어그램의 생명선·메시지. 문제 속 발견·소실 메시지 표기는 없음'}],
  'p20-q01': [{lecture:'05',pdfPage:20,slidePage:21,relation:'direct',concept:'시퀀스 다이어그램의 생명선은 인스턴스·메시지'}],
  'p20-q02': [
    {lecture:'02',pdfPage:42,slidePage:45,relation:'direct',concept:'명확한 요구사항: 구체적인 용어'},
    {lecture:'02',pdfPage:45,slidePage:48,relation:'direct',concept:'모호하고 주관적인 요구사항 용어 사용 금지'}
  ],
  'p20-q03': [{lecture:'05',pdfPage:20,slidePage:21,relation:'related',concept:'시퀀스 다이어그램의 메시지 개념. 메시지 유형별 표기는 없음'}],
  'p21-q01': [{lecture:'05',pdfPage:5,slidePage:6,relation:'related',concept:'상세 설계에서 자료구조와 알고리즘 결정'}],
  'p21-q02': [{lecture:'03',pdfPage:60,slidePage:60,relation:'related',concept:'유스케이스 명세: 선행조건·후행조건·이벤트 흐름'}],
  'p21-q03': [{lecture:'02',pdfPage:5,slidePage:5,relation:'related',concept:'요구사항 추출·분석·명세·검증 단계'}],
  'p22-q01': [{lecture:'05',pdfPage:23,slidePage:24,relation:'related',concept:'클래스의 속성·연산과 클래스 간 도식. C++ 코드 변환 규칙은 없음'}],
  'p23-q01': [{lecture:'03',pdfPage:30,slidePage:30,relation:'direct',concept:'예약·예약 취소 등 관련 시나리오를 하나의 유스케이스로 병합'}],
  'p23-q02': [
    {lecture:'04',pdfPage:4,slidePage:4,relation:'direct',concept:'ISO 25010:2011 제품 품질 주특성: Safety 없음'},
    {lecture:'04',pdfPage:46,slidePage:46,relation:'related',concept:'ISO 25010:2023에는 Safety 추가: 문항의 2011 기준과 구별'}
  ],
  'p23-q03': [{lecture:'05',pdfPage:16,slidePage:17,relation:'related',concept:'객체 간 연산 호출을 메시지로 표현한 동작 모델'}],
  'p24-q01': [
    {lecture:'04',pdfPage:27,slidePage:27,relation:'direct',concept:'신뢰성 성숙도 지표: MTBF·고장률'},
    {lecture:'04',pdfPage:15,slidePage:15,relation:'direct',concept:'용량은 성능 효율성의 하위 특성'}
  ],
  'p24-q02': [{lecture:'02',pdfPage:3,slidePage:3,relation:'related',concept:'이해관계자 니즈와 소프트웨어 요구사항 구분'}],
  'p24-q03': [{lecture:'03',pdfPage:6,slidePage:6,relation:'direct',concept:'유스케이스는 사용자 관점의 기능 단위'}],
  'p24-q04': [{lecture:'02',pdfPage:11,slidePage:12,relation:'related',concept:'외부 개체와 소프트웨어 사이의 인터페이스. 경계 클래스 명칭은 없음'}],
  'p25-q01': [{lecture:'05',pdfPage:20,slidePage:21,relation:'related',concept:'구조 뷰의 클래스·인터페이스·실체화·의존 관계'}],
  'p25-q02': [{lecture:'04',pdfPage:14,slidePage:14,relation:'direct',concept:'성능 자원 활용 지표: 메모리·대역폭 이용률'}],
  'p25-q03': [{lecture:'03',pdfPage:88,slidePage:89,relation:'direct',concept:'시나리오 각 단계는 하나의 동작, 액터·시스템 입출력 명시'}],
  'p26-q01': [{lecture:'05',pdfPage:20,slidePage:21,relation:'related',concept:'클래스·인터페이스의 실체화와 의존 관계. Java 상속·합성의 정확한 도식은 없음'}],
  'p27-q01': [],
  'p27-q02': [{lecture:'03',pdfPage:5,slidePage:5,relation:'direct',concept:'액터의 유형: 사람·하드웨어 장치·외부 시스템'}],
  'p27-q03': [{lecture:'02',pdfPage:11,slidePage:12,relation:'related',concept:'외부 액터와 소프트웨어 사이의 입출력 인터페이스. 경계 클래스 자체는 없음'}],
  'p27-q04': [{lecture:'02',pdfPage:28,slidePage:31,relation:'direct',concept:'비즈니스 제약: 일정·예산·인력·프로세스'}],
  'p27-q05': [
    {lecture:'04',pdfPage:58,slidePage:59,relation:'direct',concept:'QA 시나리오 응답 측정의 정의'},
    {lecture:'04',pdfPage:60,slidePage:65,relation:'direct',concept:'성능 응답 측정: 평균 지연시간'}
  ],
  'p28-q01': [{lecture:'03',pdfPage:7,slidePage:7,relation:'related',concept:'액터·유스케이스 연관은 메시지를 주고받는 통신 관계'}]
};
