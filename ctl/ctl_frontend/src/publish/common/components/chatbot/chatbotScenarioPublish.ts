/**
 * @file AI 챗봇 퍼블 — 질의 유형별 대화 시나리오
 * @description 검증 결과 / 업체 룰 / 위험도 등급 / 범위 외 거부 4종
 */

export type ChatScenarioType =
  | 'verification'
  | 'companyRules'
  | 'riskLevel'
  | 'refusal'
  | 'generic';

export type ChatMessagePublish = {
  type: 'send' | 'receive';
  text: string;
  time: string;
  showSendName?: boolean;
  variant?: 'default' | 'refusal';
};

export type ChatRoomPublishItem = {
  id: number;
  name: string;
  time: string;
  message: string;
  scenarioType: ChatScenarioType;
};

/** 목록 초기 대화방 — 주요 질문 유형 4종 */
export const INITIAL_CHAT_SCENARIO_ROOMS: ChatRoomPublishItem[] = [
  {
    id: 1,
    scenarioType: 'verification',
    name: 'AI 챗봇',
    time: '12분 전',
    message: 'KRPUS2504-0031 검증 결과 알려줘',
  },
  {
    id: 2,
    scenarioType: 'companyRules',
    name: 'AI 챗봇',
    time: '28분 전',
    message: '씨티엘로지스틱스 적용 룰 목록 보여줘',
  },
  {
    id: 3,
    scenarioType: 'riskLevel',
    name: 'AI 챗봇',
    time: '1시간 전',
    message: '위험도 D3 등급 기준이 뭐야?',
  },
  {
    id: 4,
    scenarioType: 'refusal',
    name: 'AI 챗봇',
    time: '2시간 전',
    message: '오늘 서울 날씨 알려줘',
  },
];

const WELCOME_RECEIVE: ChatMessagePublish = {
  type: 'receive',
  text: '안녕하세요.\n검증 결과, 업체별 룰, 위험도 등급 관련 질문을 도와드립니다.',
  time: '오전 9:00',
  showSendName: true,
};

/** 질의 유형별 대화 메시지 (사용자 질문 → AI 답변) */
export const getChatScenarioMessages = (
  scenarioType: ChatScenarioType,
): ChatMessagePublish[] => {
  switch (scenarioType) {
    case 'verification':
      return [
        WELCOME_RECEIVE,
        {
          type: 'send',
          text: 'KRPUS2504-0031 검증 결과 알려줘',
          time: '오후 2:10',
        },
        {
          type: 'receive',
          text: `[B/L 검증 결과 요약]

B/L No.: KRPUS2504-0031
Invoice No.: INV-2026-04-0140
Risk Score: 82점
위험도 등급: D3 (관리자 승인 필요)
가중 합산: 82점
이탈 Rule: 3건 / 전체 10건

[이탈 Rule]
· R-01 이전 단가 대비 +10% 초과
· R-06 BL-PL 포장수량 불일치
· R-09 Part Master 미등록

승인 상태: 대기`,
          time: '오후 2:10',
          showSendName: false,
        },
      ];

    case 'companyRules':
      return [
        WELCOME_RECEIVE,
        {
          type: 'send',
          text: '씨티엘로지스틱스 적용 룰 목록 보여줘',
          time: '오후 1:45',
        },
        {
          type: 'receive',
          text: `[업체별 적용 룰 목록]
업체명: 씨티엘로지스틱스

총 10건 (활성 10건)

· R-01 이전 단가 대비 +10% 초과
  Risk 15 / Weight 1.0
· R-02 HS코드 불일치
  Risk 10 / Weight 0.5
· R-06 BL-PL 포장수량 불일치
  Risk 12 / Weight 1.0
· R-09 Part Master 미등록
  Risk 20 / Weight 1.5
… 외 6건

공통 룰 + 업체 커스텀 룰이 함께 적용됩니다.`,
          time: '오후 1:45',
          showSendName: false,
        },
      ];

    case 'riskLevel':
      return [
        WELCOME_RECEIVE,
        {
          type: 'send',
          text: '위험도 D3 등급 기준이 뭐야?',
          time: '오후 11:20',
        },
        {
          type: 'receive',
          text: `[위험도 등급 안내]

D0 — 특이사항 없음
· 자동 처리 가능 구간

D1 — User 검토
· 담당자 확인 후 진행

D2 — 팀장 승인
· 팀장 승인 후 진행

D3 — 관리자 승인 필요
· Risk Score·가중 합산 기준 초과 시
· 관리자 승인 없이는 완료 처리되지 않습니다.

현재 KRPUS2504-0031 건은 D3 등급입니다.`,
          time: '오후 11:20',
          showSendName: false,
        },
      ];

    case 'refusal':
      return [
        WELCOME_RECEIVE,
        {
          type: 'send',
          text: '오늘 서울 날씨 알려줘',
          time: '오전 10:05',
        },
        {
          type: 'receive',
          text: `죄송합니다. 해당 질문에는 답변드리기 어렵습니다.

저는 아래 주제만 안내할 수 있습니다.
· 선적서류 검증 결과
· 업체별 룰 목록
· 위험도 등급 (D0~D3)

위 범위에서 다시 질문해 주세요.`,
          time: '오전 10:05',
          showSendName: false,
          variant: 'refusal',
        },
      ];

    case 'generic':
    default:
      return [
        {
          type: 'receive',
          text: '안녕하세요.\n검증 결과, 업체별 룰, 위험도 등급 중 궁금한 내용을 입력해 주세요.',
          time: '방금 전',
          showSendName: true,
        },
      ];
  }
};

/** 새 문의 시 목록 미리보기 문구 */
export const getNewChatRoomPreview = (): Pick<
  ChatRoomPublishItem,
  'message' | 'time'
> => ({
  message: '새 상담이 시작되었습니다.',
  time: '방금 전',
});
