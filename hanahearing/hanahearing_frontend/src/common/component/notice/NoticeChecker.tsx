import React, { useEffect, useState, useCallback, useRef } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useGetUnreadNotices } from '../../hooks/notice/useGetUnreadNotices';
import { NoticeModalInner } from './NoticeModalInner';
import { NoticeItem } from './types';
import { useModal } from '../../hooks/useModal';
import { getCookie, setCookie, getNext5AM } from '../../utils/cookieUtils';

const COOKIE_KEY = 'hanahearing_noticeViewed';

export type NoticeCheckerProps = {
  /** 공지 모달을 띄우지 않는 모든 경로(쿠키 스킵·미읽음 없음·읽음 완료·조회 실패)에서 단 한 번 호출 */
  onGateComplete?: () => void;
};

export const NoticeChecker: React.FC<NoticeCheckerProps> = ({
  onGateComplete,
}) => {
  const [shouldCheck, setShouldCheck] = useState(false);
  const [unreadNotices, setUnreadNotices] = useState<NoticeItem[]>([]);

  const queryClient = useQueryClient();
  const {
    data: unreadNoticesData,
    isLoading,
    isError,
  } = useGetUnreadNotices(shouldCheck);
  const { handleModal, resetModal } = useModal();

  const gateFiredRef = useRef(false);
  const fireGateComplete = useCallback(() => {
    if (gateFiredRef.current) return;
    gateFiredRef.current = true;
    onGateComplete?.();
  }, [onGateComplete]);

  // 1. 마운트 시 쿠키 확인 → shouldCheck 설정 (쿠키 유효 시 공지 API 생략 후 게이트 완료)
  useEffect(() => {
    const isCookieValid = getCookie(COOKIE_KEY) === 'true';

    if (isCookieValid) {
      setShouldCheck(false);
      fireGateComplete();
      return;
    }

    setShouldCheck(true);
  }, [fireGateComplete]);

  // 2. 미읽음 API 결과 처리 (공지 모달이 필요 없으면 즉시 게이트 완료)
  useEffect(() => {
    if (!shouldCheck) return;
    if (isLoading) return;
    if (isError) {
      fireGateComplete();
      return;
    }
    if (unreadNoticesData === undefined) return;

    if (unreadNoticesData.length === 0) {
      setCookie(COOKIE_KEY, 'true', getNext5AM());
      fireGateComplete();
      return;
    }

    setUnreadNotices(unreadNoticesData);
  }, [shouldCheck, isLoading, isError, unreadNoticesData, fireGateComplete]);

  const handleAllComplete = useCallback(() => {
    setCookie(COOKIE_KEY, 'true', getNext5AM());
    resetModal(1);
    setUnreadNotices([]);
    setShouldCheck(false);

    queryClient.invalidateQueries({ queryKey: ['unreadNotices'] });
    fireGateComplete();
  }, [resetModal, queryClient, fireGateComplete]);

  // 3. 읽지 않은 공지사항이 있을 때 모달 표시
  useEffect(() => {
    if (unreadNotices.length > 0) {
      handleModal({
        isOpen: true,
        modalSize: 'lg',
        noHeader: true,
        className: 'my_modal my_modal_1000',
        contents: (
          <NoticeModalInner
            notices={unreadNotices}
            onComplete={handleAllComplete}
          />
        ),
        type: '',
        depth: 1,
        backdrop: 'static',
        keyboard: false,
      });
    }
    // handleModal·handleAllComplete는 안정적이라 unreadNotices 변화만 구독 (중복 오픈 방지)
  }, [unreadNotices]);

  return null;
};
