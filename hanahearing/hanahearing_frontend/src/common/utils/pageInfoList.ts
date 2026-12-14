// utils/pageInfoList.ts
export interface PageInfo {
  path: string;
  b_title: string;
  b_text1?: string;
  b_text2?: string;
  b_text3?: string;
  role?: string[];
}

const path = process.env.REACT_APP_URL_PATH ?? '';

export const pageInfoList: PageInfo[] = [
  // 대시보드
  {
    path: `${path}/dashboard`,
    b_title: '대시보드',
    b_text1: '대시보드',
    b_text2: '대시보드',
  },

  // 일정관리
  {
    path: `${path}/schedule`,
    b_title: '대시보드',
    b_text1: '대시보드',
    b_text2: '일정관리',
  },

  // 고객
  {
    path: `${path}/customer/management`,
    b_title: '고객관리',
    b_text1: '고객관리',
    b_text2: '고객조회',
  },
  {
    path: `${path}/customer/merge`,
    b_title: '고객관리',
    b_text1: '고객관리',
    b_text2: '중복고객 병합',
  },
  {
    path: `${path}/customer/upload`,
    b_title: '고객관리',
    b_text1: '고객관리',
    b_text2: '고객자료 업로드',
  },
  {
    path: `${path}/customer/register`,
    b_title: '고객관리',
    b_text1: '고객관리',
    b_text2: '고객등록',
  },

  // 주문
  {
    path: `${path}/order/management`,
    b_title: '주문관리',
    b_text1: '주문관리',
    b_text2: '주문목록',
  },
  {
    path: `${path}/order/management/detail`,
    b_title: '주문관리',
    b_text1: '주문관리',
    b_text2: '주문관리상세',
  },
  {
    path: `${path}/order/register`,
    b_title: '주문관리',
    b_text1: '주문관리',
    b_text2: '주문등록',
  },
  {
    path: `${path}/order/success`,
    b_title: '주문관리',
    b_text1: '주문관리',
    b_text2: '주문완료',
  },
  {
    path: `${path}/order/cancel`,
    b_title: '주문관리',
    b_text1: '주문관리',
    b_text2: '주문취소',
  },
  {
    path: `${path}/order/search`,
    b_title: '주문조회',
    b_text1: '주문조회',
    b_text2: '',
  },
  {
    path: `${path}/order/detail/search`,
    b_title: '주문조회',
    b_text1: '주문조회',
    b_text2: '주문상세조회',
  },

  // 상품
  {
    path: `${path}/product/bulk-update/create`,
    b_title: '상품관리',
    b_text1: '상품관리',
    b_text2: '일괄적용 등록',
    role: ['1'],
  },
  {
    path: `${path}/product/bulk-update/:id/edit`,
    b_title: '상품관리',
    b_text1: '상품관리',
    b_text2: '일괄적용 수정',
    role: ['1'],
  },
  {
    path: `${path}/product/bulk-update/:id`,
    b_title: '상품관리',
    b_text1: '상품관리',
    b_text2: '일괄적용 상세',
    role: ['1'],
  },
  {
    path: `${path}/product/bulk-update`,
    b_title: '상품관리',
    b_text1: '상품관리',
    b_text2: '일괄적용',
    role: ['1'],
  },
  {
    path: `${path}/product/management`,
    b_title: '상품관리',
    b_text1: '상품관리',
    b_text2: '상품관리',
    role: ['1'],
  },
  {
    path: `${path}/product/management`,
    b_title: '상품조회',
    b_text1: '상품조회',
    b_text2: '',
  },
  {
    path: `${path}/product/category`,
    b_title: '상품관리',
    b_text1: '상품관리',
    b_text2: '상품분류',
  },

  // 입고(본부)
  {
    path: `${path}/incoming/search`,
    b_title: '입고조회',
    b_text1: '입고조회',
    b_text2: '',
  },
  {
    path: `${path}/incoming/detail_hq`,
    b_title: '입고조회',
    b_text1: '입고조회',
    b_text2: '',
  },
  // 입고(가맹점)
  {
    path: `${path}/inventory/management`,
    b_title: '재고관리',
    b_text1: '재고관리',
    b_text2: '',
  },
  {
    path: `${path}/incoming/management`,
    b_title: '입고관리',
    b_text1: '입고관리',
    b_text2: '',
  },
  {
    path: `${path}/incoming/detail`,
    b_title: '입고관리',
    b_text1: '입고관리',
    b_text2: '',
  },
  {
    path: `${path}/incoming/modify`,
    b_title: '입고관리',
    b_text1: '입고관리',
    b_text2: '입고수정',
  },
  {
    path: `${path}/incoming/register`,
    b_title: '입고관리',
    b_text1: '입고관리',
    b_text2: '입고등록',
  },
  {
    path: `${path}/incoming/register_hq`,
    b_title: '입고조회',
    b_text1: '입고조회',
    b_text2: '입고등록',
  },

  // 가맹점
  {
    path: `${path}/franchise`,
    b_title: '가맹점관리',
    b_text1: '가맹점관리',
    b_text2: '',
  },

  // SMS
  {
    path: `${path}/sms/management`,
    b_title: '자동문자 발송관리',
    b_text1: '자동문자 발송관리',
    b_text2: '자동발송 관리',
  },
  {
    path: `${path}/sms/detail`,
    b_title: '자동문자 발송관리',
    b_text1: '자동문자 발송관리',
    b_text2: '저장문구 관리',
  },

  // 예치금 / 후입금 (본부)
  {
    path: `${path}/deposit/deposit_search_hq`,
    b_title: '예치금/후입금 조회',
    b_text1: '예치금/후입금 조회',
    b_text2: '예치금 조회',
  },
  {
    path: `${path}/deposit/post_deposit_search_hq`,
    b_title: '예치금/후입금 조회',
    b_text1: '예치금/후입금 조회',
    b_text2: '후입금 조회',
  },
  // 예치금 / 후입금 (가맹점)
  {
    path: `${path}/deposit/deposit_search`,
    b_title: '예치금/후입금',
    b_text1: '예치금/후입금',
    b_text2: '예치금 조회',
  },
  {
    path: `${path}/deposit/post_deposit_search`,
    b_title: '예치금/후입금',
    b_text1: '예치금/후입금',
    b_text2: '후입금 조회',
  },

  // 계정수락
  {
    path: `${path}/account`,
    b_title: '계정수락',
    b_text1: '계정수락',
    b_text2: '',
  },

  // 설정
  {
    path: `${path}/setup`,
    b_title: '설정',
    b_text1: '설정',
    b_text2: '',
  },

  // 게시판(공지사항)
  {
    path: `${path}/board/announcement/main`,
    b_title: '게시판',
    b_text1: '게시판',
    b_text2: '공지사항',
  },
  {
    path: `${path}/board/announcement/detail`,
    b_title: '게시판',
    b_text1: '게시판',
    b_text2: '공지사항',
  },
  {
    path: `${path}/board/announcement/register`,
    b_title: '게시판',
    b_text1: '게시판',
    b_text2: '공지사항 등록',
  },
  {
    path: `${path}/board/announcement/modify`,
    b_title: '게시판',
    b_text1: '게시판',
    b_text2: '공지사항 수정',
  },

  // 게시판(설문조사)
  {
    path: `${path}/board/survey/management_hq`,
    b_title: '게시판',
    b_text1: '게시판',
    b_text2: '설문조사',
  },
  {
    path: `${path}/board/survey/management`,
    b_title: '게시판',
    b_text1: '게시판',
    b_text2: '설문조사',
  },
  {
    path: `${path}/board/survey/register`,
    b_title: '게시판',
    b_text1: '게시판',
    b_text2: '설문조사',
    b_text3: '설문지 등록',
  },
  {
    path: `${path}/board/survey/modify`,
    b_title: '게시판',
    b_text1: '게시판',
    b_text2: '설문조사',
    b_text3: '설문지 수정',
  },
  {
    path: `${path}/board/survey/answer`,
    b_title: '게시판',
    b_text1: '게시판',
    b_text2: '설문조사',
    b_text3: '설문지 사용자 응답',
  },
  {
    path: `${path}/board/survey/input`,
    b_title: '게시판',
    b_text1: '게시판',
    b_text2: '설문조사',
    b_text3: '설문지 입력',
  },
  {
    path: `${path}/board/survey/result`,
    b_title: '게시판',
    b_text1: '게시판',
    b_text2: '설문조사',
    b_text3: '설문지 응답 결과',
  },

  // 게시판(자료실)
  {
    path: `${path}/board/library/main`,
    b_title: '게시판',
    b_text1: '게시판',
    b_text2: '자료실',
  },
  {
    path: `${path}/board/library/detail`,
    b_title: '게시판',
    b_text1: '게시판',
    b_text2: '자료실',
  },
  {
    path: `${path}/board/library/register`,
    b_title: '게시판',
    b_text1: '게시판',
    b_text2: '자료실 등록',
  },
  {
    path: `${path}/board/library/modify`,
    b_title: '게시판',
    b_text1: '게시판',
    b_text2: '자료실 수정',
  },

  // 게시판(1대 1 문의)
  {
    path: `${path}/board/qna/main`,
    b_title: '게시판',
    b_text1: '게시판',
    b_text2: '1:1 문의',
  },
  {
    path: `${path}/board/qna/detail`,
    b_title: '게시판',
    b_text1: '게시판',
    b_text2: '1:1 문의',
  },
  {
    path: `${path}/board/qna/register`,
    b_title: '게시판',
    b_text1: '게시판',
    b_text2: '1:1 문의 등록',
  },
  {
    path: `${path}/board/qna/modify`,
    b_title: '게시판',
    b_text1: '게시판',
    b_text2: '1:1 문의 수정',
  },

  // 청구서
  {
    path: `${path}/bill/search/invoice`,
    b_title: '청구서/명세서 조회',
    b_text1: '청구서/명세서 조회',
    b_text2: '청구서 조회',
  },
  {
    path: `${path}/bill/search/spec`,
    b_title: '청구서/명세서 조회',
    b_text1: '청구서/명세서 조회',
    b_text2: '명세서 조회',
  },
  {
    path: `${path}/bill/management`,
    b_title: '청구서 관리',
    b_text1: '청구서 관리',
    b_text2: '',
  },

  // 청구서 관리
  {
    path: `${path}/hq_invoice`,
    b_title: '청구서 관리',
    b_text1: '청구서 관리',
    b_text2: '',
  },

  // 건강보험 급여 관리
  {
    path: `${path}/bill/insurance`,
    b_title: '건강보험 급여 관리',
    b_text1: '건강보험 급여 관리',
    b_text2: '건강보험 급여 관리',
  },
  {
    path: `${path}/insurance/accessory/management`,
    b_title: '건강보험 급여 관리',
    b_text1: '건강보험 급여 관리',
    b_text2: '보청기 구입 급여 청구',
  },
  {
    path: `${path}/insurance/accessory/detail`,
    b_title: '건강보험 급여 관리',
    b_text1: '건강보험 급여 관리',
    b_text2: '보청기 구입 급여 청구',
  },
  {
    path: `${path}/insurance/device/management`,
    b_title: '건강보험 급여 관리',
    b_text1: '건강보험 급여 관리',
    b_text2: '후기 적합관리 급여 청구',
  },
  {
    path: `${path}/insurance/device/detail`,
    b_title: '건강보험 급여 관리',
    b_text1: '건강보험 급여 관리',
    b_text2: '후기 적합관리 급여 청구',
  },

  // 매출입현황
  {
    path: `${path}/revenues/management`,
    b_title: '매출입 현황',
    b_text1: '매출입 현황',
    b_text2: '매입 관리',
  },
  {
    path: `${path}/revenues`,
    b_title: '매출 현황',
    b_text1: '매출 현황',
    b_text2: '매출 현황',
    role: ['3'],
  },
  {
    path: `${path}/revenues`,
    b_title: '매출입 현황',
    b_text1: '매출입 현황',
    b_text2: '매출입 현황',
  },
  {
    path: `${path}/revenues`,
    b_title: '매출입 현황',
    b_text1: '매출입 현황',
    b_text2: '매출입 현황',
  },

  // 통계
  {
    path: `${path}/statistics/new-statistics`,
    b_title: '통계',
    b_text1: '통계',
    b_text2: '매출입 통계',
  },
  {
    path: `${path}/statistics/sales_revenue`,
    b_title: '통계',
    b_text1: '통계',
    b_text2: '매출입 통계(구)',
  },
  {
    path: `${path}/statistics/customer`,
    b_title: '통계',
    b_text1: '통계',
    b_text2: '고객 통계',
  },

  // 세금계산서
  {
    path: `${path}/tax`,
    b_title: '세금계산서 발급조회',
    b_text1: '세금계산서 발급조회',
    b_text2: '',
  },

  // 이용약관 및 개인정보처리방침
  {
    path: `${path}/policy/service`,
    b_title: '이용약관 및 개인정보처리방침',
    b_text1: '이용약관',
    b_text2: '',
  },
  {
    path: `${path}/policy/privacy`,
    b_title: '이용약관 및 개인정보처리방침',
    b_text1: '개인정보처리방침',
    b_text2: '',
  },

  // 판매관리
  {
    path: `${path}/sales/management`,
    b_title: '판매조회',
    b_text1: '판매조회',
    b_text2: '',
  },
  {
    path: `${path}/sales`,
    b_title: '판매조회',
    b_text1: '판매조회',
    b_text2: '',
  },
  // 수리조회
  {
    path: `${path}/repair/management`,
    b_title: '수리조회',
    b_text1: '수리조회',
    b_text2: '',
  },

  // R 관리
  {
    path: `${path}/returns/management`,
    b_title: 'R 관리',
    b_text1: 'R 관리',
    b_text2: '',
  },
  {
    path: `${path}/returns/create`,
    b_title: 'R 관리',
    b_text1: 'R 관리',
    b_text2: 'R 등록',
  },
  {
    path: `${path}/returns`,
    b_title: 'R 관리',
    b_text1: 'R 관리',
    b_text2: '',
  },

  // 본부 처리 내역
  {
    path: `${path}/hq_processing`,
    b_title: '본부처리내역',
    b_text1: '본부처리내역',
    b_text2: '',
  },

  // 여정 롤백 (본부)
  {
    path: `${path}/service-journey-rollback`,
    b_title: '여정 롤백',
    b_text1: '여정 롤백',
    b_text2: '',
  },

  // 인센티브
  {
    path: `${path}/incentive`,
    b_title: '인센티브조회',
    b_text1: '인센티브조회',
    b_text2: '',
  },

  // T
  {
    path: `${path}/trial`,
    b_title: 'T 관리',
    b_text1: 'T 관리',
    b_text2: '',
  },

  // 청취기록 문항 관리
  {
    path: `${path}/app/ema_manage/tab1`,
    b_title: '청취기록 문항 관리',
    b_text1: '청취기록 문항 관리',
    b_text2: '질문 관리',
  },
  {
    path: `${path}/app/ema_manage/tab2`,
    b_title: '청취기록 문항 관리',
    b_text1: '청취기록 문항 관리',
    b_text2: '분기 규칙',
  },
  {
    path: `${path}/app/ema_manage/tab3`,
    b_title: '청취기록 문항 관리',
    b_text1: '청취기록 문항 관리',
    b_text2: '적립금 관리',
  },
  {
    path: `${path}/app/ema_manage/tab4`,
    b_title: '청취기록 문항 관리',
    b_text1: '청취기록 문항 관리',
    b_text2: '월간 리포트 설정',
  },
];
