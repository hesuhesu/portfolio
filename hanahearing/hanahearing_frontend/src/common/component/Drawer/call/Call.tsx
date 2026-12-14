import { useAtomValue } from 'jotai';
import React, { useEffect, useRef, useState } from 'react';
import Offcanvas from 'react-bootstrap/Offcanvas';
import { franchiseIdAtom, franchiseNameAtom } from '../../../../common/state';
import List from './features/List';
import { useCallAgain } from './hooks/useCallAgain';
import { useFirstCall } from './hooks/useFirstCall';
import { usePostCallHistory } from './hooks/usePostCallHistory';
import {
  collapseRecentEventsByCallId,
  collapseRecentEventsByPhoneNumber,
  dedupeCallListByPhoneNumber,
  eventAtFromCallId,
  filterProcessedNeedingPost,
  findCallListMergeIndex,
  logCallPollDebug,
  mergeEventAtRange,
  mergeProcessedIntoCallList,
  type ProcessedCallEvent,
  rawEventToProcessed,
  statusPriority,
  supplementFromActiveCalls,
} from './utils/callEventProcessing';

interface Props {
  toggle: {
    showCall: boolean;
    setShowCall: React.Dispatch<React.SetStateAction<boolean>>;
  };
}

/** recentEvents(+activeCalls) → 축약된 ProcessedCallEvent[] */
function buildProcessedFromPollBatch(
  rawEvents: Array<Parameters<typeof rawEventToProcessed>[0]>,
  franchiseId: number | null,
  activeCalls: Parameters<typeof supplementFromActiveCalls>[1],
  knownEventIds: Set<string>,
  knownStatuses: Map<string, string>,
): ProcessedCallEvent[] {
  let processed = rawEvents
    .map((event) => rawEventToProcessed(event, franchiseId))
    .filter((e): e is ProcessedCallEvent => e !== null);

  processed = supplementFromActiveCalls(
    processed,
    activeCalls,
    franchiseId,
    knownEventIds,
    knownStatuses,
  );
  processed = collapseRecentEventsByCallId(processed);
  processed = collapseRecentEventsByPhoneNumber(processed);
  return processed;
}

/** 최근 통화 목록 Drawer (callManager 폴링 → 백엔드 저장 → UI) */
const Call = ({ toggle }: Props) => {
  const franchiseId = useAtomValue(franchiseIdAtom);
  const franchiseName = useAtomValue(franchiseNameAtom);
  const [currentEventId, setCurrentEventId] = useState<string>('');
  const [flag, setFlag] = useState<boolean>(true); // 2초 안에 안 끝날 경우를 상정해서 구현한 코드
  const [list, setList] = useState<any[]>([]);
  const listRef = useRef(list);
  listRef.current = list;
  const firstPollDone = useRef(false); // firstCall 직후 즉시 폴링 1회 제어
  const { data: firstCall } = useFirstCall();
  const { data: callAgain, refetch: refetchCallAgain } = useCallAgain({
    currentEventId: currentEventId,
    flag: flag,
  });
  const { mutate: postCallHistory } = usePostCallHistory(); // 통화 기록 신규 등록

  useEffect(() => {
    toggle.setShowCall(true);
  }, [list]);

  // 첫 렌더링 시 callManager에서 currentEventId 세팅
  useEffect(() => {
    if (!firstCall) return;
    const id = firstCall?.data?.data?.currentEventId;
    if (id) {
      setCurrentEventId(id);
      firstPollDone.current = false;
    }
  }, [firstCall]);

  // firstCall 직후 1회 즉시 폴링 (첫 recentEvents 공백 완화)
  useEffect(() => {
    if (!currentEventId || firstPollDone.current) return;
    firstPollDone.current = true;
    void refetchCallAgain();
  }, [currentEventId, refetchCallAgain]);

  // callAgain 으로 들어온 recentEvents 처리
  useEffect(() => {
    if (!callAgain) return;

    const process = async () => {
      setFlag(false);

      try {
        const data = callAgain?.data?.data;
        const newId = data?.currentEventId;
        if (newId) setCurrentEventId(newId);

        const rawEvents = data?.recentEvents ?? [];
        const activeCalls = data?.activeCalls;
        const knownStatuses = new Map(
          listRef.current.map((item) => [
            String(item.eventId),
            String(item.callStatus ?? ''),
          ]),
        );
        const knownEventIds = new Set(knownStatuses.keys());

        const processed = buildProcessedFromPollBatch(
          rawEvents,
          franchiseId,
          activeCalls,
          knownEventIds,
          knownStatuses,
        );

        logCallPollDebug('drawer', {
          recentEvents: rawEvents,
          activeCalls,
          processed,
        });

        if (processed.length === 0) {
          return;
        }

        // BE 응답 전에 벨/통화중 아이콘 즉시 표시 (신규는 맨 앞)
        setList((prev) => {
          const merged = mergeProcessedIntoCallList(prev, processed, {
            franchiseId,
            franchiseName: franchiseName || '',
          });
          localStorage.setItem('recentEvents', JSON.stringify(merged));
          return merged;
        });

        // 동일 상태 반복 POST 방지 (통화중 스팸·onSuccess 유실 완화)
        const toPost = filterProcessedNeedingPost(
          processed,
          knownStatuses,
          listRef.current,
        );
        if (toPost.length === 0) return;

        postCallHistory(toPost, {
          onSuccess: (res) => {
            if (String(res?.data?.code) === '0000') {
              const newData = res?.data?.result || [];

              // stale list 클로저 방지: 함수형 setState로 최신 prev에 merge
              setList((prev) => {
                let merged = [...prev];

                newData.forEach((newItem: any) => {
                  let idx = merged.findIndex(
                    (oldItem) => oldItem.eventId === newItem.eventId,
                  );
                  const fromCallId = eventAtFromCallId(
                    String(newItem?.eventId ?? ''),
                  );
                  // BE 페이로드에는 eventAt이 없음 → callId DBID로 복원 후 번호 합침 시도
                  if (idx < 0) {
                    idx = findCallListMergeIndex(merged, {
                      eventId: String(newItem?.eventId ?? ''),
                      phoneNumber: String(newItem?.phoneNumber ?? ''),
                      callStatus: String(
                        newItem?.callStatus ?? 'RECEIVE_WAITING',
                      ),
                      franchiseId: newItem?.franchiseId ?? franchiseId,
                      eventAt: fromCallId,
                      eventAtMax: fromCallId,
                    });
                  }
                  // stub의 franchiseTxt:"" 가 기존 센터명을 지우지 않도록 non-empty만 채택
                  const incomingTxt =
                    typeof newItem?.franchiseTxt === 'string'
                      ? newItem.franchiseTxt.trim()
                      : '';
                  const prevTxt =
                    idx !== -1 && typeof merged[idx]?.franchiseTxt === 'string'
                      ? merged[idx].franchiseTxt.trim()
                      : '';
                  // 드로어는 현재 선택 가맹만 표시 — BE leg franchise가 달라도 선택 센터 유지
                  const franchiseTxt =
                    (typeof franchiseName === 'string' && franchiseName.trim()
                      ? franchiseName.trim()
                      : '') ||
                    incomingTxt ||
                    prevTxt ||
                    '';
                  const incomingStatus = newItem?.callStatus;
                  const prevStatus =
                    idx !== -1 ? merged[idx]?.callStatus : undefined;
                  const callStatus =
                    incomingStatus &&
                    (!prevStatus ||
                      statusPriority(incomingStatus) >=
                        statusPriority(prevStatus))
                      ? incomingStatus
                      : prevStatus;
                  // 선택 가맹(atom) 우선 — BE가 다른 franchiseId를 주면 visibleItems에서 사라짐
                  const franchiseIdMerged =
                    franchiseId ??
                    (idx !== -1 ? merged[idx]?.franchiseId : undefined) ??
                    newItem?.franchiseId;

                  // ...newItem spread가 eventAt:undefined로 덮어쓰지 않도록 명시 복원
                  const range = mergeEventAtRange(
                    idx !== -1 ? merged[idx] : {},
                    fromCallId,
                  );

                  const nextItem =
                    idx !== -1
                      ? {
                          ...merged[idx],
                          ...newItem,
                          phoneNumber:
                            merged[idx]?.phoneNumber || newItem?.phoneNumber,
                          // BE가 배열을 주면 조회 확정([]=미등록). 생략/null이면 stub(조회중) 유지
                          phoneNumberInfo: Array.isArray(
                            newItem?.phoneNumberInfo,
                          )
                            ? newItem.phoneNumberInfo
                            : merged[idx]?.phoneNumberInfo,
                          franchiseTxt,
                          franchiseId: franchiseIdMerged,
                          callStatus: callStatus ?? merged[idx]?.callStatus,
                          eventAt: range.eventAt,
                          eventAtMax: range.eventAtMax,
                        }
                      : {
                          ...newItem,
                          franchiseTxt,
                          ...(franchiseIdMerged != null
                            ? { franchiseId: franchiseIdMerged }
                            : {}),
                          ...(callStatus ? { callStatus } : {}),
                          eventAt: range.eventAt ?? fromCallId,
                          eventAtMax: range.eventAtMax ?? fromCallId,
                        };

                  // 최신 통화를 맨 앞(가시 영역)에 쌓음
                  if (idx !== -1) {
                    merged.splice(idx, 1);
                  }
                  merged = [nextItem, ...merged];
                });

                // 동시 팬아웃(eligible) 중복 정리: END 등 비-eligible 항목은 유지
                merged = dedupeCallListByPhoneNumber(merged);
                localStorage.setItem('recentEvents', JSON.stringify(merged));
                return merged;
              });
            }
          },
        });
      } finally {
        // 연산 성공/실패/조기 종료 상관없이 무조건 true
        setFlag(true);
      }
    };
    process();
    // postCallHistory(mutate)는 안정 참조 — deps에 넣으면 불필요 재처리
  }, [callAgain, franchiseId, franchiseName]);

  return (
    <Offcanvas
      className="my_canvas_call canvas1"
      show={toggle?.showCall}
      onHide={() => toggle?.setShowCall((prev) => !prev)}
      placement={'bottom'}
      backdrop={false} // 배경 클릭 방지
      scroll={true} // 내부 스크롤 허용
      enforceFocus={false} // focus 강제 제어 끔 (중요!)
      autoFocus={false} // 열릴 때 자동 포커스 방지
      restoreFocus={false} // 닫힐 때 focus 복구 안 함
    >
      <Offcanvas.Header closeButton>
        <Offcanvas.Title className="">
          <img
            className="icon"
            src={process.env.PUBLIC_URL + '/assets/icons/icon_hdr_canv1.png'}
            alt=""
          />
          <div>
            최근
            <br />
            통화 목록
          </div>
        </Offcanvas.Title>
      </Offcanvas.Header>
      <Offcanvas.Body>
        <List list={list} setList={setList} />
      </Offcanvas.Body>
    </Offcanvas>
  );
};

export default Call;
