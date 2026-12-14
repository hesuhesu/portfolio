import { useAtomValue } from 'jotai';
import React, { useEffect, useRef, useState } from 'react';
import Offcanvas from 'react-bootstrap/Offcanvas';
import { franchiseIdAtom } from '../../../../common/state';
import {
  collapseRecentEventsByCallId,
  collapseRecentEventsByPhoneNumber,
  dedupeCallListByPhoneNumber,
  logCallPollDebug,
  type ProcessedCallEvent,
  rawEventToProcessed,
  supplementFromActiveCalls,
} from '../../../../common/component/Drawer/call/utils/callEventProcessing';
import List from './features/List';
import { useCallAgain } from '../../../../common/component/Drawer/call/hooks/useCallAgain';
import { useFirstCall } from './hooks/useFirstCall';
import { usePostCallHistory } from './hooks/usePostCallHistory';

interface Props {
  toggle: {
    showCall: boolean;
    setShowCall: React.Dispatch<React.SetStateAction<boolean>>;
  };
}

/** 최근 통화 목록 Drawer — dashboard 전용 (callManager 폴링 → 백엔드 저장 → UI) */
const Call = ({ toggle }: Props) => {
  const franchiseId = useAtomValue(franchiseIdAtom);
  const [currentEventId, setCurrentEventId] = useState<string>('');
  const [flag, setFlag] = useState<boolean>(true); // 2초 안에 안 끝날 경우를 상정해서 구현한 코드
  const [list, setList] = useState<any[]>([]);
  const firstPollDone = useRef(false); // firstCall 직후 즉시 폴링 1회 제어
  const { data: firstCall } = useFirstCall();
  const { data: callAgain, refetch: refetchCallAgain } = useCallAgain({
    currentEventId: currentEventId,
    flag: flag,
  });
  const { mutate: postCallHistory } = usePostCallHistory(); // 통화 기록 신규 등록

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

        // 데이터 가공: callManager status → 앱 callStatus 변환
        let processed = rawEvents
          .map((event: Parameters<typeof rawEventToProcessed>[0]) =>
            rawEventToProcessed(event, franchiseId),
          )
          .filter(
            (e: ProcessedCallEvent | null): e is ProcessedCallEvent =>
              e !== null,
          );

        // activeCalls로 ringing 등 누락된 이벤트 보완 (이미 list에 있는 통화는 제외)
        const knownEventIds = new Set(list.map((item) => item.eventId));
        processed = supplementFromActiveCalls(
          processed,
          activeCalls,
          franchiseId,
          knownEventIds,
        );
        // 동일 callId 배치를 우선순위 기반으로 1건 축약
        processed = collapseRecentEventsByCallId(processed);
        // 다회선 CID 팬아웃: 동일 발신번호는 1건(통화중 > 407 부재중)
        processed = collapseRecentEventsByPhoneNumber(processed);

        logCallPollDebug('dashboard-drawer', {
          recentEvents: rawEvents,
          activeCalls,
          processed,
        });

        if (processed.length === 0) return;

        postCallHistory(processed, {
          onSuccess: (res) => {
            if (String(res?.data?.code) === '0000') {
              const newData = res?.data?.result || [];

              // eventId(callId) 기준으로 중복 제거 + 새로운 데이터로 교체
              const merged = [...list];

              newData.forEach((newItem: any) => {
                const idx = merged.findIndex(
                  (oldItem) =>
                    oldItem.eventId === newItem.eventId &&
                    oldItem.phoneNumber === newItem.phoneNumber,
                );
                if (idx !== -1) {
                  // 기존 항목 덮어쓰기
                  merged[idx] = {
                    ...newItem,
                    phoneNumber: merged[idx]?.phoneNumber,
                    phoneNumberInfo:
                      newItem?.phoneNumberInfo !== null &&
                      newItem?.phoneNumberInfo?.length > 0
                        ? newItem?.phoneNumberInfo
                        : merged[idx]?.phoneNumberInfo,
                  };
                } else {
                  // 새 항목 추가
                  merged.push(newItem);
                }
              });

              setList(dedupeCallListByPhoneNumber(merged));
            }
          },
        });
      } finally {
        // 연산 성공/실패/조기 종료 상관없이 무조건 true
        setFlag(true);
      }
    };
    process();
  }, [callAgain]);

  return (
    <Offcanvas
      className="my_canvas canvas1"
      show={toggle?.showCall}
      onHide={() => toggle?.setShowCall((prev) => !prev)}
      placement="end"
      backdrop={false} // 배경 클릭 방지
      scroll={true} // 내부 스크롤 허용
      enforceFocus={false} // focus 강제 제어 끔 (중요!)
      autoFocus={false} // 열릴 때 자동 포커스 방지
      restoreFocus={false} // 닫힐 때 focus 복구 안 함
    >
      <Offcanvas.Header closeButton>
        <Offcanvas.Title className="d-flex align-items-center w-100 text-center">
          <img
            className="me-15px ms-5px"
            src={process.env.PUBLIC_URL + '/assets/icons/icon_hdr_canv1.png'}
            alt=""
          />
          <div className="w-100">최근 통화 목록</div>
        </Offcanvas.Title>
      </Offcanvas.Header>
      <Offcanvas.Body>
        <List list={list} setList={setList} />
      </Offcanvas.Body>
    </Offcanvas>
  );
};

export default Call;
