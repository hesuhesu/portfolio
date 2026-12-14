export const TARGET_OPTIONS = [
  { value: 'K', label: '유치원' },
  { value: 'E', label: '초등' },
  { value: 'M', label: '중등' },
  { value: 'H', label: '고등' },
  { value: 'SPECIAL', label: '특수반' },
  { value: 'TOCARE', label: '요양호' },
  { value: 'W', label: '교직원' },
  { value: 'C', label: '산업체' },
];

export const month = [
  { label: '3월', value: '03' },
  { label: '4월', value: '04' },
  { label: '5월', value: '05' },
  { label: '6월', value: '06' },
  { label: '7월', value: '07' },
  { label: '8월', value: '08' },
  { label: '9월', value: '09' },
  { label: '10월', value: '10' },
  { label: '11월', value: '11' },
  { label: '12월', value: '12' },
  { label: '1월', value: '01' },
  { label: '2월', value: '02' },
];

export const semester = [
  { label: '1학기', value: '1' },
  { label: '2학기', value: '2' },
];

// 코드 상단에 매핑 객체 추가
export const schoolTypeMap: Record<string, string> = {
  A: '병설',
  K: '유치원',
  E: '초등학교',
  M: '중학교',
  H: '고등학교',
  S: '특수학교',
  C: '사업체',
};

export const METHOD_OPTIONS_USER = [
  { value: 'FEATURE_REQUEST', label: '기능요청' },
  { value: 'ETC', label: '기타' },
];

export const METHOD_LABELS: Record<string, string> = {
  FEATURE_REQUEST: '기능요청',
  ETC: '기타',
  REJECT: '반려',
};

export const METHOD_OPTIONS_ADMIN = [
  { value: 'FEATURE_REQUEST', label: '기능요청' },
  { value: 'ETC', label: '기타' },
  { value: 'REJECT', label: '반려' },
];

export const unitList = [
  // 💊 가장 많이 쓰는 기본 단위
  { label: 'mg', value: 'mg' },
  { label: 'g', value: 'g' },
  { label: 'mcg(µg)', value: 'mcg' },
  { label: 'ml', value: 'ml' },
  { label: 'L', value: 'L' },
  { label: 'IU', value: 'IU' },

  // 🔸 의약품 제형(알약·시럽·캡슐 등)
  { label: '정', value: '정' },
  { label: '캡슐', value: '캡슐' },
  { label: '포', value: '포' },
  { label: '앰플', value: '앰플' },
  { label: '바이알', value: '바이알' },
  { label: '스프레이(puff)', value: 'puff' },
  { label: '드롭(gtt)', value: 'gtt' },
  { label: '시럽', value: '시럽' },
  { label: '현탁액', value: '현탁액' },

  // 🔹 처치 / 외용제
  { label: '크림', value: '크림' },
  { label: '연고', value: '연고' },
  { label: '젤', value: '젤' },
  { label: '로션', value: '로션' },
  { label: '패치', value: '패치' },
  { label: '펌프', value: '펌프' },
  { label: '패드', value: '패드' },

  // 🔹 처치량/횟수
  { label: '회', value: '회' },
  { label: 'mL/hr', value: 'mL/hr' },
  { label: 'L/min', value: 'L/min' },

  // 🔹 기타 의료 규격
  { label: 'mm', value: 'mm' },
  { label: 'cm', value: 'cm' },
  { label: 'Fr(프렌치)', value: 'Fr' },
  { label: 'G(게이지)', value: 'G' },

  // 🔸 비교적 적게 쓰지만 사용 가능
  { label: 'cc', value: 'cc' },
  { label: 'kg', value: 'kg' },
  { label: 'lb', value: 'lb' },
  { label: 'OZ', value: 'OZ' },
];

export type BodyPartMeta = {
  key: string;
  group: string;
  parent?: string;
  depth: number;
};

export const BODY_PART_META: BodyPartMeta[] = [
  // 손톱 계열
  { key: '손톱', group: '손톱', depth: 1 },

  { key: '엄지 손톱', group: '손톱', parent: '손톱', depth: 2 },
  { key: '검지 손톱', group: '손톱', parent: '손톱', depth: 2 },
  { key: '중지 손톱', group: '손톱', parent: '손톱', depth: 2 },
  { key: '약지 손톱', group: '손톱', parent: '손톱', depth: 2 },
  { key: '새끼 손톱', group: '손톱', parent: '손톱', depth: 2 },

  { key: '좌측 엄지 손톱', group: '손톱', parent: '엄지 손톱', depth: 3 },
  { key: '우측 엄지 손톱', group: '손톱', parent: '엄지 손톱', depth: 3 },

  { key: '좌측 검지 손톱', group: '손톱', parent: '검지 손톱', depth: 3 },
  { key: '우측 검지 손톱', group: '손톱', parent: '검지 손톱', depth: 3 },

  { key: '좌측 중지 손톱', group: '손톱', parent: '중지 손톱', depth: 3 },
  { key: '우측 중지 손톱', group: '손톱', parent: '중지 손톱', depth: 3 },

  { key: '좌측 약지 손톱', group: '손톱', parent: '약지 손톱', depth: 3 },
  { key: '우측 약지 손톱', group: '손톱', parent: '약지 손톱', depth: 3 },

  { key: '좌측 새끼 손톱', group: '손톱', parent: '새끼 손톱', depth: 3 },
  { key: '우측 새끼 손톱', group: '손톱', parent: '새끼 손톱', depth: 3 },

  // 손가락 계열
  { key: '손가락', group: '손가락', depth: 1 },

  { key: '엄지 손가락', group: '손가락', parent: '손가락', depth: 2 },
  { key: '검지 손가락', group: '손가락', parent: '손가락', depth: 2 },
  { key: '중지 손가락', group: '손가락', parent: '손가락', depth: 2 },
  { key: '약지 손가락', group: '손가락', parent: '손가락', depth: 2 },
  { key: '새끼 손가락', group: '손가락', parent: '손가락', depth: 2 },

  { key: '좌측 엄지 손가락', group: '손가락', parent: '엄지 손가락', depth: 3 },
  { key: '우측 엄지 손가락', group: '손가락', parent: '엄지 손가락', depth: 3 },

  { key: '좌측 검지 손가락', group: '손가락', parent: '검지 손가락', depth: 3 },
  { key: '우측 검지 손가락', group: '손가락', parent: '검지 손가락', depth: 3 },

  { key: '좌측 중지 손가락', group: '손가락', parent: '중지 손가락', depth: 3 },
  { key: '우측 중지 손가락', group: '손가락', parent: '중지 손가락', depth: 3 },

  { key: '좌측 약지 손가락', group: '손가락', parent: '약지 손가락', depth: 3 },
  { key: '우측 약지 손가락', group: '손가락', parent: '약지 손가락', depth: 3 },

  { key: '좌측 새끼 손가락', group: '손가락', parent: '새끼 손가락', depth: 3 },
  { key: '우측 새끼 손가락', group: '손가락', parent: '새끼 손가락', depth: 3 },

  // 발톱 계열
  { key: '발톱', group: '발톱', depth: 1 },

  { key: '엄지 발톱', group: '발톱', parent: '발톱', depth: 2 },
  { key: '검지 발톱', group: '발톱', parent: '발톱', depth: 2 },
  { key: '중지 발톱', group: '발톱', parent: '발톱', depth: 2 },
  { key: '약지 발톱', group: '발톱', parent: '발톱', depth: 2 },
  { key: '새끼 발톱', group: '발톱', parent: '발톱', depth: 2 },

  { key: '좌측 엄지 발톱', group: '발톱', parent: '엄지 발톱', depth: 3 },
  { key: '우측 엄지 발톱', group: '발톱', parent: '엄지 발톱', depth: 3 },

  { key: '좌측 검지 발톱', group: '발톱', parent: '검지 발톱', depth: 3 },
  { key: '우측 검지 발톱', group: '발톱', parent: '검지 발톱', depth: 3 },

  { key: '좌측 중지 발톱', group: '발톱', parent: '중지 발톱', depth: 3 },
  { key: '우측 중지 발톱', group: '발톱', parent: '중지 발톱', depth: 3 },

  { key: '좌측 약지 발톱', group: '발톱', parent: '약지 발톱', depth: 3 },
  { key: '우측 약지 발톱', group: '발톱', parent: '약지 발톱', depth: 3 },

  { key: '좌측 새끼 발톱', group: '발톱', parent: '새끼 발톱', depth: 3 },
  { key: '우측 새끼 발톱', group: '발톱', parent: '새끼 발톱', depth: 3 },

  // 발가락 계열
  { key: '발가락', group: '발가락', depth: 1 },

  { key: '엄지 발가락', group: '발가락', parent: '발가락', depth: 2 },
  { key: '검지 발가락', group: '발가락', parent: '발가락', depth: 2 },
  { key: '중지 발가락', group: '발가락', parent: '발가락', depth: 2 },
  { key: '약지 발가락', group: '발가락', parent: '발가락', depth: 2 },
  { key: '새끼 발가락', group: '발가락', parent: '발가락', depth: 2 },

  { key: '좌측 엄지 발가락', group: '발가락', parent: '엄지 발가락', depth: 3 },
  { key: '우측 엄지 발가락', group: '발가락', parent: '엄지 발가락', depth: 3 },

  { key: '좌측 검지 발가락', group: '발가락', parent: '검지 발가락', depth: 3 },
  { key: '우측 검지 발가락', group: '발가락', parent: '검지 발가락', depth: 3 },

  { key: '좌측 중지 발가락', group: '발가락', parent: '중지 발가락', depth: 3 },
  { key: '우측 중지 발가락', group: '발가락', parent: '중지 발가락', depth: 3 },

  { key: '좌측 약지 발가락', group: '발가락', parent: '약지 발가락', depth: 3 },
  { key: '우측 약지 발가락', group: '발가락', parent: '약지 발가락', depth: 3 },

  { key: '좌측 새끼 발가락', group: '발가락', parent: '새끼 발가락', depth: 3 },
  { key: '우측 새끼 발가락', group: '발가락', parent: '새끼 발가락', depth: 3 },

  // 귀 계열
  { key: '귀', group: '귀', depth: 1 },
  { key: '좌측 귀', group: '귀', parent: '귀', depth: 2 },
  { key: '우측 귀', group: '귀', parent: '귀', depth: 2 },

  // 눈썹 계열
  { key: '눈썹', group: '눈썹', depth: 1 },
  { key: '좌측 눈썹', group: '눈썹', parent: '눈썹', depth: 2 },
  { key: '우측 눈썹', group: '눈썹', parent: '눈썹', depth: 2 },

  // 눈 계열
  { key: '눈', group: '눈', depth: 1 },
  { key: '좌측 눈', group: '눈', parent: '눈', depth: 2 },
  { key: '우측 눈', group: '눈', parent: '눈', depth: 2 },

  // 뺨 계열
  { key: '뺨', group: '뺨', depth: 1 },
  { key: '좌측 뺨', group: '뺨', parent: '뺨', depth: 2 },
  { key: '우측 뺨', group: '뺨', parent: '뺨', depth: 2 },

  // 쇄골 계열
  { key: '쇄골', group: '쇄골', depth: 1 },
  { key: '좌측 쇄골', group: '쇄골', parent: '쇄골', depth: 2 },
  { key: '우측 쇄골', group: '쇄골', parent: '쇄골', depth: 2 },

  // 어깨 계열
  { key: '어깨', group: '어깨', depth: 1 },
  { key: '좌측 어깨', group: '어깨', parent: '어깨', depth: 2 },
  { key: '우측 어깨', group: '어깨', parent: '어깨', depth: 2 },

  // 가슴 계열
  { key: '가슴', group: '가슴', depth: 1 },
  { key: '좌측 가슴', group: '가슴', parent: '가슴', depth: 2 },
  { key: '우측 가슴', group: '가슴', parent: '가슴', depth: 2 },

  // 명치 계열
  { key: '명치', group: '명치', depth: 1 },
  { key: '좌측 명치', group: '명치', parent: '명치', depth: 2 },
  { key: '우측 명치', group: '명치', parent: '명치', depth: 2 },

  // 늑골궁 계열
  { key: '늑골궁', group: '늑골궁', depth: 1 },
  { key: '좌측 늑골궁', group: '늑골궁', parent: '늑골궁', depth: 2 },
  { key: '우측 늑골궁', group: '늑골궁', parent: '늑골궁', depth: 2 },

  // 골반 계열
  { key: '골반', group: '골반', depth: 1 },
  { key: '좌측 골반', group: '골반', parent: '골반', depth: 2 },
  { key: '우측 골반', group: '골반', parent: '골반', depth: 2 },

  // 귀뒤 계열
  { key: '귀뒤', group: '귀뒤', depth: 1 },
  { key: '좌측 귀뒤', group: '귀뒤', parent: '귀뒤', depth: 2 },
  { key: '우측 귀뒤', group: '귀뒤', parent: '귀뒤', depth: 2 },

  // 등 계열
  { key: '등', group: '등', depth: 1 },
  { key: '좌측 등', group: '등', parent: '등', depth: 2 },
  { key: '우측 등', group: '등', parent: '등', depth: 2 },

  // 허리 측면 계열
  { key: '허리측면', group: '허리측면', depth: 1 },
  { key: '좌측 허리측면', group: '허리측면', parent: '허리측면', depth: 2 },
  { key: '우측 허리측면', group: '허리측면', parent: '허리측면', depth: 2 },

  // 허리 계열
  { key: '허리', group: '허리', depth: 1 },
  { key: '좌측 허리', group: '허리', parent: '허리', depth: 2 },
  { key: '우측 허리', group: '허리', parent: '허리', depth: 2 },

  // 엉덩이 계열
  { key: '엉덩이', group: '엉덩이', depth: 1 },
  { key: '좌측 엉덩이', group: '엉덩이', parent: '엉덩이', depth: 2 },
  { key: '우측 엉덩이', group: '엉덩이', parent: '엉덩이', depth: 2 },

  // 발목 계열
  { key: '발목', group: '발목', depth: 1 },
  { key: '좌측 발목', group: '발목', parent: '발목', depth: 2 },
  { key: '우측 발목', group: '발목', parent: '발목', depth: 2 },

  // 복숭아뼈 계열
  { key: '복숭아뼈', group: '복숭아뼈', depth: 1 },
  { key: '좌측 복숭아뼈', group: '복숭아뼈', parent: '복숭아뼈', depth: 2 },
  { key: '우측 복숭아뼈', group: '복숭아뼈', parent: '복숭아뼈', depth: 2 },

  // 발꿈치 계열
  { key: '발꿈치', group: '발꿈치', depth: 1 },
  { key: '좌측 발꿈치', group: '발꿈치', parent: '발꿈치', depth: 2 },
  { key: '우측 발꿈치', group: '발꿈치', parent: '발꿈치', depth: 2 },

  // 발바닥 계열
  { key: '발바닥', group: '발바닥', depth: 1 },
  { key: '좌측 발바닥', group: '발바닥', parent: '발바닥', depth: 2 },
  { key: '우측 발바닥', group: '발바닥', parent: '발바닥', depth: 2 },
];

export const DUMMY_AI_RESPONSE_MAP: {
  keywords: string[];
  response: string;
}[] = [
  // ======================
  // 통증 / 증상
  // ======================
  {
    keywords: ['아파', '아픔', '통증', '몸이'],
    response: `많이 힘드시겠어요.  
어디가 어떻게 아프신지 조금 더 자세히 알려주실 수 있을까요?`,
  },
  {
    keywords: ['머리', '두통'],
    response: `두통이 있으시군요.  
언제부터 시작되었고 얼마나 지속되고 있나요?`,
  },
  {
    keywords: ['배', '복통'],
    response: `복통이 있으시군요.  
식사 후에 더 심해지거나 특정 부위가 아픈가요?`,
  },
  {
    keywords: ['목', '인후'],
    response: `목이 불편하시군요.  
침 삼킬 때 통증이 있는지도 알려주세요.`,
  },
  {
    keywords: ['기침'],
    response: `기침이 계속 나오시나요?  
마른기침인지 가래가 있는지도 중요합니다.`,
  },
  {
    keywords: ['콧물', '코막힘'],
    response: `감기 증상일 수 있어요.  
열이나 몸살 증상도 함께 있나요?`,
  },
  {
    keywords: ['열', '발열'],
    response: `발열이 있다면 주의가 필요합니다.  
현재 체온을 측정해 보셨나요?`,
  },
  {
    keywords: ['어지러', '현기증'],
    response: `어지럼증이 느껴지는군요.  
갑자기 일어날 때 심해지지는 않나요?`,
  },
  {
    keywords: ['구토', '토'],
    response: `구토 증상이 있다면 탈수 위험도 있습니다.  
물 섭취는 가능하신가요?`,
  },
  {
    keywords: ['설사'],
    response: `설사가 지속된다면 장염일 수 있습니다.  
증상이 며칠째 계속되고 있나요?`,
  },

  // ======================
  // 감정 / 상태
  // ======================
  {
    keywords: ['피곤', '피로'],
    response: `최근 많이 피로하셨군요.  
충분한 휴식을 취하셨는지도 중요합니다.`,
  },
  {
    keywords: ['스트레스'],
    response: `스트레스가 심하면 신체 증상으로 나타날 수 있어요.  
최근 특별히 힘든 일이 있으셨나요?`,
  },
  {
    keywords: ['우울', '힘들어'],
    response: `그렇게 느끼실 수 있어요.  
혼자 감당하려 하지 않으셔도 됩니다.`,
  },
  {
    keywords: ['불안'],
    response: `불안감이 지속된다면 상담이 도움이 될 수 있어요.  
언제부터 그런 느낌이 드셨나요?`,
  },
  {
    keywords: ['잠', '수면', '불면'],
    response: `수면의 질은 건강에 매우 중요해요.  
잠드는 데 어려움이 있으신가요, 자주 깨시나요?`,
  },

  // ======================
  // 일상 / 잡담
  // ======================
  {
    keywords: ['안녕', '하이', 'ㅎㅇ', 'hello'],
    response: `안녕하세요 😊  
무엇을 도와드릴까요?`,
  },
  {
    keywords: ['고마워', '감사', 'ㄱㅅ', 'ㄳ'],
    response: `도움이 되었다니 다행이에요!  
다른 궁금한 점도 언제든 말씀해 주세요.`,
  },
  {
    keywords: ['잘했어', '굿'],
    response: `칭찬해 주셔서 감사합니다 😄  
더 열심히 도와드릴게요.`,
  },
  {
    keywords: ['뭐해'],
    response: `지금은 상담을 도와드리고 있어요 🙂  
궁금한 점이 있으신가요?`,
  },
  {
    keywords: ['심심'],
    response: `잠깐 이야기 나누는 것도 괜찮아요.  
어떤 이야기를 해볼까요?`,
  },

  // ======================
  // 병원 / 진료
  // ======================
  {
    keywords: ['병원'],
    response: `병원 방문이 필요한 증상인지 함께 확인해 볼게요.  
증상이 언제부터 시작되었나요?`,
  },
  {
    keywords: ['진료'],
    response: `진료를 받기 전 증상을 정리해 두시면 도움이 됩니다.`,
  },
  {
    keywords: ['약'],
    response: `현재 복용 중인 약이 있다면 알려주세요.`,
  },
  {
    keywords: ['응급'],
    response: `응급 상황일 수 있습니다.  
의식 저하나 심한 통증이 있다면 즉시 병원을 방문하세요.`,
  },
  {
    keywords: ['예약'],
    response: `병원 예약 관련 안내가 필요하신가요?`,
  },

  // ======================
  // 기타 (범용)
  // ======================
  {
    keywords: ['모르겠어'],
    response: `괜찮아요.  
천천히 생각나는 대로 말씀해 주셔도 됩니다.`,
  },
  {
    keywords: ['도와줘'],
    response: `물론입니다.  
어떤 도움이 필요하신가요?`,
  },
  {
    keywords: ['괜찮아'],
    response: `다행이에요 🙂  
그래도 증상이 다시 나타나면 꼭 알려주세요.`,
  },
  {
    keywords: ['아직', '계속'],
    response: `증상이 계속된다면 추가 확인이 필요해요.  
조금 더 설명해 주실 수 있을까요?`,
  },
];
