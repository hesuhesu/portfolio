import {
  mapCallManagerStatus,
  rawEventToProcessed,
  collapseRecentEventsByCallId,
  collapseRecentEventsByPhoneNumber,
  supplementFromActiveCalls,
  mergeProcessedIntoCallList,
  phoneCollapsePriority,
  shouldMergeCallByPhoneNumber,
  dedupeCallListByPhoneNumber,
  isWithinPhoneCollapseWindow,
  eventAtFromCallId,
  PHONE_COLLAPSE_WINDOW_MS,
  formatCidCustomerLabel,
  filterProcessedNeedingPost,
  isCustomerLookupPending,
  type ProcessedCallEvent,
} from './callEventProcessing';

// --- mapCallManagerStatus ---

describe('mapCallManagerStatus', () => {
  it('incoming-ringing → RECEIVE_WAITING', () => {
    expect(mapCallManagerStatus('incoming-ringing')).toBe('RECEIVE_WAITING');
  });

  it('incoming-connected → RECEIVE_ING', () => {
    expect(mapCallManagerStatus('incoming-connected')).toBe('RECEIVE_ING');
  });

  it('busy → ON_CALL', () => {
    expect(mapCallManagerStatus('busy')).toBe('ON_CALL');
  });

  it('unknown → UNKNOWN', () => {
    expect(mapCallManagerStatus('unknown')).toBe('UNKNOWN');
  });

  it('mode=2 + ended → RECEIVE_END', () => {
    expect(mapCallManagerStatus('ended', 2)).toBe('RECEIVE_END');
  });

  it('mode=1 + ended → SEND_END', () => {
    expect(mapCallManagerStatus('ended', 1)).toBe('SEND_END');
  });

  it('mode 있지만 ended 아닌 경우 → undefined', () => {
    expect(mapCallManagerStatus('incoming-ringing', 2)).toBeUndefined();
  });

  it('매핑 테이블에 없는 status → undefined', () => {
    expect(mapCallManagerStatus('some-unknown-status')).toBeUndefined();
  });

  it('failed → RECEIVE_MISS (407 CallFailed activeCalls)', () => {
    expect(mapCallManagerStatus('failed')).toBe('RECEIVE_MISS');
  });

  it('incoming-missed → RECEIVE_MISS', () => {
    expect(mapCallManagerStatus('incoming-missed')).toBe('RECEIVE_MISS');
  });
});

// --- rawEventToProcessed ---

describe('rawEventToProcessed', () => {
  const baseEvent = {
    callId: 'call_001',
    caller: '01012345678',
    callee: '0232889305',
    status: 'incoming-ringing',
  };

  it('정상 이벤트를 ProcessedCallEvent로 변환', () => {
    const result = rawEventToProcessed(baseEvent, 1);
    expect(result).toMatchObject({
      eventId: 'call_001',
      phoneNumber: '01012345678',
      callStatus: 'RECEIVE_WAITING',
      franchiseId: 1,
      franchisePhoneNumber: '0232889305',
    });
    expect(typeof result?.eventAt).toBe('number');
    expect(result?.eventAtMax).toBe(result?.eventAt);
  });

  it('timestamp가 있으면 eventAt으로 사용', () => {
    const result = rawEventToProcessed(
      { ...baseEvent, timestamp: '2026-07-29T06:51:57.077Z' },
      1,
    );
    expect(result?.eventAt).toBe(
      new Date('2026-07-29T06:51:57.077Z').getTime(),
    );
  });

  it('callId DBID에서 eventAt 파싱', () => {
    const result = rawEventToProcessed(
      {
        ...baseEvent,
        callId: 'call_260729155154155714',
      },
      1,
    );
    expect(result?.eventAt).toBe(eventAtFromCallId('call_260729155154155714'));
  });

  it('unknown status → null 반환', () => {
    const result = rawEventToProcessed({ ...baseEvent, status: 'unknown' }, 1);
    expect(result).toBeNull();
  });

  it('070 callee → null (UI·POST 무시)', () => {
    expect(
      rawEventToProcessed({ ...baseEvent, callee: '07042889307' }, 1),
    ).toBeNull();
    expect(
      rawEventToProcessed({ ...baseEvent, callee: '070-4288-9307' }, 1),
    ).toBeNull();
  });

  it('non-070 callee는 유지', () => {
    expect(
      rawEventToProcessed({ ...baseEvent, callee: '0232889305' }, 1),
    ).not.toBeNull();
  });

  it('매핑 안 되는 status → null 반환', () => {
    const result = rawEventToProcessed(
      { ...baseEvent, status: 'garbage-status' },
      1,
    );
    expect(result).toBeNull();
  });

  it('caller 없으면 phoneNumber 빈 문자열', () => {
    const result = rawEventToProcessed(
      { callId: 'call_002', status: 'incoming-ringing', callee: '02' },
      1,
    );
    expect(result?.phoneNumber).toBe('');
  });

  it('additionalData.mode가 있으면 mode 경로 사용', () => {
    const result = rawEventToProcessed(
      { ...baseEvent, status: 'ended', additionalData: { mode: 2 } },
      1,
    );
    expect(result?.callStatus).toBe('RECEIVE_END');
  });
});

// --- collapseRecentEventsByCallId ---

describe('collapseRecentEventsByCallId', () => {
  it('동일 callId에서 부재중(최종)이 대기보다 우선', () => {
    const events: ProcessedCallEvent[] = [
      {
        eventId: 'call_001',
        phoneNumber: '010',
        callStatus: 'RECEIVE_WAITING',
        franchiseId: 1,
      },
      {
        eventId: 'call_001',
        phoneNumber: '010',
        callStatus: 'RECEIVE_MISS',
        franchiseId: 1,
      },
    ];
    const result = collapseRecentEventsByCallId(events);
    expect(result).toHaveLength(1);
    // 201 ringing + 407 miss → RECEIVE_MISS (부재중 아이콘)
    expect(result[0].callStatus).toBe('RECEIVE_MISS');
  });

  it('동일 callId에서 대기 뒤에 부재중이 와도 부재중 유지', () => {
    const events: ProcessedCallEvent[] = [
      {
        eventId: 'call_001',
        phoneNumber: '010',
        callStatus: 'RECEIVE_MISS',
        franchiseId: 1,
      },
      {
        eventId: 'call_001',
        phoneNumber: '010',
        callStatus: 'RECEIVE_WAITING',
        franchiseId: 1,
      },
    ];
    const result = collapseRecentEventsByCallId(events);
    expect(result).toHaveLength(1);
    expect(result[0].callStatus).toBe('RECEIVE_MISS');
  });

  it('서로 다른 callId는 각각 유지', () => {
    const events: ProcessedCallEvent[] = [
      {
        eventId: 'call_001',
        phoneNumber: '010',
        callStatus: 'RECEIVE_MISS',
        franchiseId: 1,
      },
      {
        eventId: 'call_002',
        phoneNumber: '011',
        callStatus: 'ON_CALL',
        franchiseId: 1,
      },
    ];
    const result = collapseRecentEventsByCallId(events);
    expect(result).toHaveLength(2);
  });

  it('빈 배열 → 빈 배열', () => {
    expect(collapseRecentEventsByCallId([])).toEqual([]);
  });
});

// --- supplementFromActiveCalls ---

describe('supplementFromActiveCalls', () => {
  const franchiseId = 1;

  it('activeCalls undefined → processed 그대로 반환', () => {
    const processed: ProcessedCallEvent[] = [];
    const result = supplementFromActiveCalls(processed, undefined, franchiseId);
    expect(result).toEqual([]);
  });

  it('activeCalls 빈 배열 → processed 그대로 반환', () => {
    const processed: ProcessedCallEvent[] = [];
    const result = supplementFromActiveCalls(processed, [], franchiseId);
    expect(result).toEqual([]);
  });

  it('recentEvents에 없는 ringing activeCall을 보충', () => {
    const processed: ProcessedCallEvent[] = [];
    const activeCalls = [
      {
        callId: 'call_new',
        caller: '01099998888',
        callee: '0232889305',
        status: 'incoming-ringing',
      },
    ];
    const result = supplementFromActiveCalls(
      processed,
      activeCalls,
      franchiseId,
    );
    expect(result).toHaveLength(1);
    expect(result[0].eventId).toBe('call_new');
    expect(result[0].callStatus).toBe('RECEIVE_WAITING');
  });

  it('recentEvents에 이미 같은 callId가 있으면 보충 안 함', () => {
    const processed: ProcessedCallEvent[] = [
      {
        eventId: 'call_001',
        phoneNumber: '010',
        callStatus: 'RECEIVE_ING',
        franchiseId,
      },
    ];
    const activeCalls = [
      {
        callId: 'call_001',
        caller: '010',
        callee: '02',
        status: 'incoming-connected',
      },
    ];
    const result = supplementFromActiveCalls(
      processed,
      activeCalls,
      franchiseId,
    );
    expect(result).toHaveLength(1);
  });

  it('목록에 WAITING만 있고 activeCalls가 connected면 ING로 업그레이드', () => {
    const processed: ProcessedCallEvent[] = [];
    const activeCalls = [
      {
        callId: 'call_upgrade',
        caller: '01072329972',
        callee: '0232889305',
        status: 'incoming-connected',
      },
    ];
    const known = new Set(['call_upgrade']);
    const knownStatuses = new Map([['call_upgrade', 'RECEIVE_WAITING']]);
    const result = supplementFromActiveCalls(
      processed,
      activeCalls,
      franchiseId,
      known,
      knownStatuses,
    );
    expect(result).toHaveLength(1);
    expect(result[0].callStatus).toBe('RECEIVE_ING');
  });

  it('목록 상태와 activeCalls 상태가 같으면 업그레이드 안 함', () => {
    const processed: ProcessedCallEvent[] = [];
    const activeCalls = [
      {
        callId: 'call_same',
        caller: '010',
        callee: '02',
        status: 'incoming-connected',
      },
    ];
    const result = supplementFromActiveCalls(
      processed,
      activeCalls,
      franchiseId,
      new Set(['call_same']),
      new Map([['call_same', 'RECEIVE_ING']]),
    );
    expect(result).toHaveLength(0);
  });

  it('busy/ended 같은 terminal status는 보충 대상이 아님', () => {
    const processed: ProcessedCallEvent[] = [];
    const activeCalls = [
      { callId: 'call_busy', caller: '010', callee: '02', status: 'busy' },
      { callId: 'call_ended', caller: '010', callee: '02', status: 'ended' },
    ];
    const result = supplementFromActiveCalls(
      processed,
      activeCalls,
      franchiseId,
    );
    expect(result).toHaveLength(0);
  });

  it('activeCalls failed(407)는 RECEIVE_MISS로 보충', () => {
    const processed: ProcessedCallEvent[] = [];
    const activeCalls = [
      {
        callId: 'call_failed',
        caller: '01072329972',
        callee: '0232889305',
        status: 'failed',
      },
    ];
    const result = supplementFromActiveCalls(
      processed,
      activeCalls,
      franchiseId,
    );
    expect(result).toHaveLength(1);
    expect(result[0].callStatus).toBe('RECEIVE_MISS');
  });

  it('activeCalls 070 callee는 보충하지 않음', () => {
    const result = supplementFromActiveCalls(
      [],
      [
        {
          callId: 'call_070',
          caller: '01072329972',
          callee: '07049231876',
          status: 'failed',
        },
      ],
      franchiseId,
    );
    expect(result).toHaveLength(0);
  });

  // *** 이번 버그 재현 케이스 ***

  it('[버그 수정] knownEventIds 없으면 — 이미 표시된 통화도 매번 보충됨', () => {
    const processed: ProcessedCallEvent[] = [];
    const activeCalls = [
      {
        callId: 'call_260526131629833246',
        caller: '01038776691',
        callee: '0232889305',
        status: 'incoming-connected',
      },
    ];

    // knownEventIds를 안 넘기면 → 매번 보충 (수정 전 동작)
    const result = supplementFromActiveCalls(
      processed,
      activeCalls,
      franchiseId,
      // knownEventIds 생략
    );
    expect(result).toHaveLength(1);
    expect(result[0].callStatus).toBe('RECEIVE_ING');
  });

  it('[버그 수정] knownEventIds에 해당 callId가 있으면 → 보충 안 함 (스피너 반복 방지)', () => {
    const processed: ProcessedCallEvent[] = [];
    const activeCalls = [
      {
        callId: 'call_260526131629833246',
        caller: '01038776691',
        callee: '0232889305',
        status: 'incoming-connected',
      },
    ];

    // list에 이미 있는 callId를 knownEventIds로 전달 → 보충 건너뜀
    const knownEventIds = new Set(['call_260526131629833246']);
    const result = supplementFromActiveCalls(
      processed,
      activeCalls,
      franchiseId,
      knownEventIds,
    );
    expect(result).toHaveLength(0);
  });

  it('[버그 수정] knownEventIds에 없는 새 통화만 보충', () => {
    const processed: ProcessedCallEvent[] = [];
    const activeCalls = [
      {
        callId: 'call_old',
        caller: '01011111111',
        callee: '02',
        status: 'incoming-connected',
      },
      {
        callId: 'call_new',
        caller: '01022222222',
        callee: '02',
        status: 'incoming-ringing',
      },
    ];

    // call_old는 이미 UI에 있고, call_new는 새로운 통화
    const knownEventIds = new Set(['call_old']);
    const result = supplementFromActiveCalls(
      processed,
      activeCalls,
      franchiseId,
      knownEventIds,
    );
    expect(result).toHaveLength(1);
    expect(result[0].eventId).toBe('call_new');
    expect(result[0].callStatus).toBe('RECEIVE_WAITING');
  });
});

// --- 실제 폴링 시나리오 통합 테스트 ---

describe('실제 폴링 시나리오 (recentEvents + activeCalls + list 연동)', () => {
  it('recentEvents=[], activeCalls에 connected, list에 이미 있음 → 빈 결과 (POST 안 함)', () => {
    // 사용자가 보고한 실제 API 응답 시뮬레이션
    const rawEvents: any[] = [];
    const activeCalls = [
      {
        callId: 'call_260526131629833246',
        caller: '01038776691',
        callee: '0232889305',
        status: 'incoming-connected',
      },
    ];
    const existingList = [
      { eventId: 'call_260526131629833246', phoneNumber: '01038776691' },
    ];

    // 1단계: rawEvents 변환 (빈 배열)
    let processed = rawEvents
      .map((e: any) => rawEventToProcessed(e, 1))
      .filter((e): e is ProcessedCallEvent => e !== null);

    // 2단계: activeCalls 보충 (기존 list의 eventId 전달)
    const knownEventIds = new Set(existingList.map((i) => i.eventId));
    processed = supplementFromActiveCalls(
      processed,
      activeCalls,
      1,
      knownEventIds,
    );

    // 3단계: 축약
    processed = collapseRecentEventsByCallId(processed);

    // 결과: 빈 배열 → postCallHistory 호출 안 함 → 스피너 안 뜸
    expect(processed).toHaveLength(0);
  });

  it('recentEvents=[], activeCalls에 ringing, list에 없음 → 1건 보충 (신규 수신)', () => {
    const rawEvents: any[] = [];
    const activeCalls = [
      {
        callId: 'call_newcall',
        caller: '01099990000',
        callee: '0232889305',
        status: 'incoming-ringing',
      },
    ];
    const existingList: any[] = [];

    let processed = rawEvents
      .map((e: any) => rawEventToProcessed(e, 1))
      .filter((e): e is ProcessedCallEvent => e !== null);

    const knownEventIds = new Set(existingList.map((i: any) => i.eventId));
    processed = supplementFromActiveCalls(
      processed,
      activeCalls,
      1,
      knownEventIds,
    );
    processed = collapseRecentEventsByCallId(processed);

    expect(processed).toHaveLength(1);
    expect(processed[0].callStatus).toBe('RECEIVE_WAITING');
  });

  it('recentEvents에 ringing+busy 동시 → busy(ON_CALL) 우선', () => {
    const rawEvents = [
      {
        callId: 'call_001',
        caller: '010',
        callee: '02',
        status: 'incoming-ringing',
      },
      { callId: 'call_001', caller: '010', callee: '02', status: 'busy' },
    ];

    let processed = rawEvents
      .map((e) => rawEventToProcessed(e, 1))
      .filter((e): e is ProcessedCallEvent => e !== null);

    processed = collapseRecentEventsByCallId(processed);

    expect(processed).toHaveLength(1);
    // ON_CALL > RECEIVE_WAITING → 상대 통화중 유지
    expect(processed[0].callStatus).toBe('ON_CALL');
  });

  it('201 ringing + 407 missed 동시 → RECEIVE_MISS (부재중 아이콘)', () => {
    const rawEvents = [
      {
        callId: 'call_260713180943817649',
        caller: '01072329972',
        callee: '0232889305',
        status: 'incoming-ringing',
      },
      {
        callId: 'call_260713180943817649',
        caller: '01072329972',
        callee: '0232889305',
        status: 'incoming-missed',
      },
    ];

    let processed = rawEvents
      .map((e) => rawEventToProcessed(e, 1))
      .filter((e): e is ProcessedCallEvent => e !== null);

    processed = collapseRecentEventsByCallId(processed);

    expect(processed).toHaveLength(1);
    expect(processed[0].callStatus).toBe('RECEIVE_MISS');
  });
});

describe('mergeProcessedIntoCallList', () => {
  const opts = { franchiseId: 2, franchiseName: '강남센터' };

  it('신규 통화는 기존 목록 맨 앞에 쌓인다', () => {
    const prev = [
      {
        eventId: 'call_old',
        phoneNumber: '01011111111',
        callStatus: 'RECEIVE_MISS',
        franchiseTxt: '강남센터',
      },
    ];
    const processed: ProcessedCallEvent[] = [
      {
        eventId: 'call_new',
        phoneNumber: '01072329972',
        callStatus: 'RECEIVE_WAITING',
        franchiseId: 2,
      },
    ];
    const result = mergeProcessedIntoCallList(prev, processed, opts);
    expect(result.map((r) => r.eventId)).toEqual(['call_new', 'call_old']);
  });

  it('연속 신규도 마지막 수신이 맨 앞에 온다', () => {
    const processed: ProcessedCallEvent[] = [
      {
        eventId: 'call_a',
        phoneNumber: '0101',
        callStatus: 'RECEIVE_MISS',
        franchiseId: 2,
      },
      {
        eventId: 'call_b',
        phoneNumber: '0102',
        callStatus: 'RECEIVE_WAITING',
        franchiseId: 2,
      },
    ];
    const result = mergeProcessedIntoCallList([], processed, opts);
    expect(result.map((r) => r.eventId)).toEqual(['call_b', 'call_a']);
  });

  it('상태 갱신 시에도 해당 통화를 맨 앞으로 올린다', () => {
    const prev = [
      {
        eventId: 'call_old',
        phoneNumber: '0100',
        callStatus: 'RECEIVE_MISS',
        franchiseTxt: '강남센터',
      },
      {
        eventId: 'call_live',
        phoneNumber: '01072329972',
        callStatus: 'RECEIVE_WAITING',
        franchiseTxt: '강남센터',
      },
    ];
    const processed: ProcessedCallEvent[] = [
      {
        eventId: 'call_live',
        phoneNumber: '01072329972',
        callStatus: 'RECEIVE_ING',
        franchiseId: 2,
      },
    ];
    const result = mergeProcessedIntoCallList(prev, processed, opts);
    expect(result[0].eventId).toBe('call_live');
    expect(result[0].callStatus).toBe('RECEIVE_ING');
    expect(result[1].eventId).toBe('call_old');
  });

  it('다회선: 활성 카드가 있으면 다른 callId 부재중은 합치지 않고 버림', () => {
    const t0 = 1_000_000;
    const prev = [
      {
        eventId: 'call_real',
        phoneNumber: '01056096287',
        callStatus: 'RECEIVE_ING',
        franchiseTxt: '강남센터',
        eventAt: t0,
        eventAtMax: t0,
      },
    ];
    const processed: ProcessedCallEvent[] = [
      {
        eventId: 'call_phantom',
        phoneNumber: '01056096287',
        callStatus: 'RECEIVE_MISS',
        franchiseId: 2,
        franchisePhoneNumber: '07042889307',
        eventAt: t0 + 800,
        eventAtMax: t0 + 800,
      },
    ];
    const result = mergeProcessedIntoCallList(prev, processed, opts);
    expect(result).toHaveLength(1);
    expect(result[0].eventId).toBe('call_real');
    expect(result[0].callStatus).toBe('RECEIVE_ING');
  });

  it('다회선: 부재중 슬롯에 실제 연결(ING)이 오면 eventId를 승격', () => {
    const t0 = 1_000_000;
    const prev = [
      {
        eventId: 'call_phantom',
        phoneNumber: '01056096287',
        callStatus: 'RECEIVE_MISS',
        franchiseTxt: '강남센터',
        eventAt: t0,
        eventAtMax: t0,
      },
    ];
    const processed: ProcessedCallEvent[] = [
      {
        eventId: 'call_real',
        phoneNumber: '01056096287',
        callStatus: 'RECEIVE_ING',
        franchiseId: 2,
        franchisePhoneNumber: '0232889305',
        eventAt: t0 + 500,
        eventAtMax: t0 + 500,
      },
    ];
    const result = mergeProcessedIntoCallList(prev, processed, opts);
    expect(result).toHaveLength(1);
    expect(result[0].eventId).toBe('call_real');
    expect(result[0].callStatus).toBe('RECEIVE_ING');
  });

  it('종료된 통화 후 동일 번호 신규 수신은 새 카드', () => {
    const prev = [
      {
        eventId: 'call_ended',
        phoneNumber: '01056096287',
        callStatus: 'RECEIVE_END',
        franchiseTxt: '강남센터',
        eventAt: 1_000,
        eventAtMax: 1_000,
      },
    ];
    const processed: ProcessedCallEvent[] = [
      {
        eventId: 'call_new',
        phoneNumber: '01056096287',
        callStatus: 'RECEIVE_WAITING',
        franchiseId: 2,
        eventAt: 2_000,
        eventAtMax: 2_000,
      },
    ];
    const result = mergeProcessedIntoCallList(prev, processed, opts);
    expect(result.map((r) => r.eventId)).toEqual(['call_new', 'call_ended']);
  });

  it('동일 번호라도 3초 초과 신규 수신은 새 카드(부재중 슬롯 유지)', () => {
    const t0 = 1_000_000;
    const prev = [
      {
        eventId: 'call_old_miss',
        phoneNumber: '01056096287',
        callStatus: 'RECEIVE_MISS',
        franchiseTxt: '강남센터',
        eventAt: t0,
        eventAtMax: t0,
      },
    ];
    const processed: ProcessedCallEvent[] = [
      {
        eventId: 'call_new',
        phoneNumber: '01056096287',
        callStatus: 'RECEIVE_WAITING',
        franchiseId: 2,
        eventAt: t0 + PHONE_COLLAPSE_WINDOW_MS + 500,
        eventAtMax: t0 + PHONE_COLLAPSE_WINDOW_MS + 500,
      },
    ];
    const result = mergeProcessedIntoCallList(prev, processed, opts);
    expect(result.map((r) => r.eventId)).toEqual(['call_new', 'call_old_miss']);
  });
});

// --- collapseRecentEventsByPhoneNumber / 다회선 팬아웃 ---

describe('collapseRecentEventsByPhoneNumber', () => {
  const t0 = Date.UTC(2026, 6, 29, 6, 51, 57);

  it('동일 발신·서로 다른 callId(ING+MISS+MISS) → ING 1건', () => {
    const events: ProcessedCallEvent[] = [
      {
        eventId: 'call_260729155154155714',
        phoneNumber: '01056096287',
        callStatus: 'RECEIVE_ING',
        franchiseId: 1,
        franchisePhoneNumber: '0232889305',
        eventAt: t0,
        eventAtMax: t0,
      },
      {
        eventId: 'call_260729155156736084',
        phoneNumber: '01056096287',
        callStatus: 'RECEIVE_MISS',
        franchiseId: 1,
        franchisePhoneNumber: '07042889307',
        eventAt: t0 + 500,
        eventAtMax: t0 + 500,
      },
      {
        eventId: 'call_260729155156734862',
        phoneNumber: '01056096287',
        callStatus: 'RECEIVE_MISS',
        franchiseId: 1,
        franchisePhoneNumber: '07042889306',
        eventAt: t0 + 1000,
        eventAtMax: t0 + 1000,
      },
    ];
    const result = collapseRecentEventsByPhoneNumber(events);
    expect(result).toHaveLength(1);
    expect(result[0].eventId).toBe('call_260729155154155714');
    expect(result[0].callStatus).toBe('RECEIVE_ING');
    expect(result[0].eventAt).toBe(t0);
    expect(result[0].eventAtMax).toBe(t0 + 1000);
  });

  it('동일 번호라도 3초 초과면 별도 통화로 유지', () => {
    const events: ProcessedCallEvent[] = [
      {
        eventId: 'call_first',
        phoneNumber: '01056096287',
        callStatus: 'RECEIVE_MISS',
        franchiseId: 1,
        eventAt: t0,
        eventAtMax: t0,
      },
      {
        eventId: 'call_later',
        phoneNumber: '01056096287',
        callStatus: 'RECEIVE_WAITING',
        franchiseId: 1,
        eventAt: t0 + PHONE_COLLAPSE_WINDOW_MS + 1,
        eventAtMax: t0 + PHONE_COLLAPSE_WINDOW_MS + 1,
      },
    ];
    const result = collapseRecentEventsByPhoneNumber(events);
    expect(result).toHaveLength(2);
    expect(result.map((r) => r.eventId)).toEqual(['call_first', 'call_later']);
  });

  it('발신번호 없으면 callId별로 유지', () => {
    const events: ProcessedCallEvent[] = [
      {
        eventId: 'call_a',
        phoneNumber: '',
        callStatus: 'RECEIVE_MISS',
        franchiseId: 1,
      },
      {
        eventId: 'call_b',
        phoneNumber: '',
        callStatus: 'RECEIVE_MISS',
        franchiseId: 1,
      },
    ];
    expect(collapseRecentEventsByPhoneNumber(events)).toHaveLength(2);
  });
});

describe('다회선 CID 팬아웃 폴링 시나리오 (2026-07-29 재현)', () => {
  it('callId 축약 후 번호 축약 → POST/UI 1건', () => {
    const rawEvents = [
      {
        callId: 'call_260729155154155714',
        caller: '01056096287',
        callee: '0232889305',
        status: 'incoming-connected',
      },
      {
        callId: 'call_260729155156736084',
        caller: '01056096287',
        callee: '07042889307',
        status: 'failed',
      },
      {
        callId: 'call_260729155156734862',
        caller: '01056096287',
        callee: '07042889306',
        status: 'failed',
      },
    ];

    let processed = rawEvents
      .map((e) => rawEventToProcessed(e, 1))
      .filter((e): e is ProcessedCallEvent => e !== null);
    processed = collapseRecentEventsByCallId(processed);
    processed = collapseRecentEventsByPhoneNumber(processed);

    expect(processed).toHaveLength(1);
    expect(processed[0].callStatus).toBe('RECEIVE_ING');
    expect(processed[0].franchisePhoneNumber).toBe('0232889305');
  });
});

describe('phoneCollapsePriority / shouldMergeCallByPhoneNumber', () => {
  it('ING > MISS', () => {
    expect(phoneCollapsePriority('RECEIVE_ING')).toBeGreaterThan(
      phoneCollapsePriority('RECEIVE_MISS'),
    );
  });

  it('활성 슬롯에는 팬아웃 합침', () => {
    expect(shouldMergeCallByPhoneNumber('RECEIVE_ING', 'RECEIVE_MISS')).toBe(
      true,
    );
  });

  it('종료 슬롯에는 신규 대기를 합치지 않음', () => {
    expect(shouldMergeCallByPhoneNumber('RECEIVE_END', 'RECEIVE_WAITING')).toBe(
      false,
    );
  });
});

describe('dedupeCallListByPhoneNumber', () => {
  const t0 = 1_000_000;

  it('동일 phoneNumber 중복(MISS)에서는 앞 항목만 남긴다', () => {
    const list = [
      {
        eventId: 'miss_a',
        phoneNumber: '01088353770',
        callStatus: 'RECEIVE_MISS',
        eventAt: t0,
        eventAtMax: t0,
      },
      {
        eventId: 'miss_b',
        phoneNumber: '01088353770',
        callStatus: 'RECEIVE_MISS',
        eventAt: t0 + 400,
        eventAtMax: t0 + 400,
      },
    ];

    const result = dedupeCallListByPhoneNumber(list);
    expect(result).toHaveLength(1);
    expect(result[0].eventId).toBe('miss_a');
  });

  it('동일 phoneNumber에서는 IN(통화중)이 MISS보다 우선해 남긴다', () => {
    const list = [
      {
        eventId: 'miss',
        phoneNumber: '01088353770',
        callStatus: 'RECEIVE_MISS',
        eventAt: t0,
        eventAtMax: t0,
      },
      {
        eventId: 'ing',
        phoneNumber: '01088353770',
        callStatus: 'RECEIVE_ING',
        eventAt: t0 + 200,
        eventAtMax: t0 + 200,
      },
    ];

    const result = dedupeCallListByPhoneNumber(list);
    expect(result).toHaveLength(1);
    expect(result[0].eventId).toBe('ing');
  });

  it('동일 번호라도 3초 초과 두 통화는 둘 다 유지', () => {
    const list = [
      {
        eventId: 'miss_old',
        phoneNumber: '01088353770',
        callStatus: 'RECEIVE_MISS',
        eventAt: t0,
        eventAtMax: t0,
      },
      {
        eventId: 'wait_new',
        phoneNumber: '01088353770',
        callStatus: 'RECEIVE_WAITING',
        eventAt: t0 + PHONE_COLLAPSE_WINDOW_MS + 1,
        eventAtMax: t0 + PHONE_COLLAPSE_WINDOW_MS + 1,
      },
    ];

    const result = dedupeCallListByPhoneNumber(list);
    expect(result).toHaveLength(2);
  });
});

describe('isWithinPhoneCollapseWindow', () => {
  it('구간 끝에서 3초 이내면 true', () => {
    const a = { eventAt: 1000, eventAtMax: 2000 };
    const b = {
      eventAt: 2000 + PHONE_COLLAPSE_WINDOW_MS,
      eventAtMax: 2000 + PHONE_COLLAPSE_WINDOW_MS,
    };
    expect(isWithinPhoneCollapseWindow(a, b)).toBe(true);
  });

  it('구간 끝에서 3초 초과면 false', () => {
    const a = { eventAt: 1000, eventAtMax: 2000 };
    const b = {
      eventAt: 2000 + PHONE_COLLAPSE_WINDOW_MS + 1,
      eventAtMax: 2000 + PHONE_COLLAPSE_WINDOW_MS + 1,
    };
    expect(isWithinPhoneCollapseWindow(a, b)).toBe(false);
  });

  it('eventAt 없고 callId도 없으면 false', () => {
    expect(
      isWithinPhoneCollapseWindow({ eventAt: undefined }, { eventAt: 1 }),
    ).toBe(false);
  });

  it('eventAt 없어도 callId DBID로 윈도우 판단 가능', () => {
    expect(
      isWithinPhoneCollapseWindow(
        { eventId: 'call_260730101422101722' },
        { eventId: 'call_260730101424599476' },
      ),
    ).toBe(true);
  });
});

describe('CID 고객 조회 pending', () => {
  const opts = { franchiseId: 2, franchiseName: '인천주안센터' };

  it('신규 stub의 phoneNumberInfo는 null(조회중)', () => {
    const processed: ProcessedCallEvent[] = [
      {
        eventId: 'call_cid',
        phoneNumber: '01024358571',
        callStatus: 'RECEIVE_WAITING',
        franchiseId: 2,
      },
    ];
    const result = mergeProcessedIntoCallList([], processed, opts);
    expect(result[0].phoneNumberInfo).toBeNull();
    expect(isCustomerLookupPending(result[0].phoneNumberInfo)).toBe(true);
    expect(formatCidCustomerLabel(result[0].phoneNumberInfo)).toBe('조회중');
  });

  it('확정 빈 배열은 미등록, 1건은 이름', () => {
    expect(formatCidCustomerLabel([])).toBe('미등록');
    expect(
      formatCidCustomerLabel([
        { customerInfo: { name: '김성국', customerAlias: '' } },
      ]),
    ).toBe('김성국');
  });

  it('조회중이어도 동일 status면 재POST', () => {
    const processed: ProcessedCallEvent[] = [
      {
        eventId: 'call_1',
        phoneNumber: '01024358571',
        callStatus: 'RECEIVE_WAITING',
        franchiseId: 2,
      },
    ];
    const known = new Map([['call_1', 'RECEIVE_WAITING']]);
    const list = [{ eventId: 'call_1', phoneNumberInfo: null }];
    expect(filterProcessedNeedingPost(processed, known, list)).toHaveLength(1);
    expect(
      filterProcessedNeedingPost(processed, known, [
        { eventId: 'call_1', phoneNumberInfo: [] },
      ]),
    ).toHaveLength(0);
  });
});
