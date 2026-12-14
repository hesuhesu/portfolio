import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useAtomValue } from 'jotai';
import { jwtInfo } from '../../state';
import { useModal } from '../../hooks/useModal';
import useGoToNavigation from '../../hooks/useGoNavigation';
import { getCookie, setCookie, getNext5AM } from '../../utils/cookieUtils';
import { useGetSurveyPendingPrompt } from '../../hooks/survey/useGetSurveyPendingPrompt';
import { SurveyPickModalInner } from './SurveyPickModalInner';
import {
  hasFromSurveyPromptSearch,
  hasOpenPendingPickSearch,
  surveyInputPathWithPrompt,
} from './surveyPromptQuery';
import type { SurveySummary } from '../../../page/board/survey/interface';

const SURVEY_DISMISS_COOKIE = 'hanahearing_surveyPromptDismissed';

function pendingSurveyIdsKey(list: SurveySummary[]): string {
  return [...list]
    .map((s) => s.surveyId)
    .sort((a, b) => a - b)
    .join(',');
}

/** 공지 게이트 이후 미참여·진행중 설문 안내. 안내/선택 취소·미참여 소진 시 공지와 동일하게 다음 5시까지 쿠키 스누즈. 가맹(role 2·3)만 대상 */
export const SurveyPromptChecker: React.FC = () => {
  const [searchParams] = useSearchParams();
  const searchString = searchParams.toString()
    ? `?${searchParams.toString()}`
    : '';

  const jwt = useAtomValue(jwtInfo);
  const userId = jwt?.userId != null ? Number(jwt.userId) : null;
  // 본부(1)·제조사(4)는 설문 프롬프트 제외 — Menu.tsx 역할 구분과 동일
  const isFranchiseAccount = jwt?.role === '2' || jwt?.role === '3';

  const [localDismissed, setLocalDismissed] = useState(
    () => getCookie(SURVEY_DISMISS_COOKIE) === 'true',
  );

  const queryEnabled = !!userId && !localDismissed && isFranchiseAccount;
  const {
    data: pendingList,
    isFetched,
    isSuccess,
    isError,
  } = useGetSurveyPendingPrompt({ userId, enabled: queryEnabled });

  const { handleModal, resetModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  const emptyHandledRef = useRef(false);
  /** null: 아직 인트로 전. 비-null: 마지막으로 안내한 미참여 설문 id 집합 키 */
  const lastPromptedIdsRef = useRef<string | null>(null);
  const errorHandledRef = useRef(false);
  /** 제출 직후 management?openPendingPick=1 처리 중복 방지(같은 search당 1회) */
  const openPendingPickHandledSearchRef = useRef<string | null>(null);

  const snoozeUntilNext5am = useCallback(() => {
    setCookie(SURVEY_DISMISS_COOKIE, 'true', getNext5AM());
    setLocalDismissed(true);
  }, []);

  const openPickModal = useCallback(
    (items: SurveySummary[]) => {
      handleModal({
        isOpen: true,
        depth: 1,
        type: '',
        title: '',
        noHeader: true,
        modalSize: 'lg',
        className: 'my_modal my_modal_1000',
        backdrop: 'static',
        keyboard: false,
        contents: (
          <SurveyPickModalInner
            items={items}
            onDismiss={() => {
              snoozeUntilNext5am();
              resetModal(1);
            }}
            onPickSurvey={(surveyId) => {
              resetModal(1);
              goToNavigation(surveyInputPathWithPrompt(surveyId), {}, false);
            }}
          />
        ),
      });
    },
    [handleModal, resetModal, goToNavigation, snoozeUntilNext5am],
  );

  const openIntroModal = useCallback(
    (pending: SurveySummary[]) => {
      handleModal({
        isOpen: true,
        depth: 1,
        type: 'warning',
        title: '설문조사 안내',
        // 취소·헤더 X·onHide와 동일 — 공지 미읽음 없음과 같이 다음 5시까지 쿠키 스누즈
        closeAction: () => {
          snoozeUntilNext5am();
        },
        backdrop: 'static',
        keyboard: false,
        contents: (
          <>
            진행 중인 설문조사가 {pending.length}건 있습니다.
            <br />
            설문조사 완료 후 서비스를 이용할 수 있습니다.
            <br />
            (예상 소요시간 3-5분)
            <br />
            시작하시겠습니까?
          </>
        ),
        // CustomModal.confirm()이 finally에서 resetModal 하므로, 선택 모달은 한 틱 뒤에 연다(OrderList 선결제와 동일)
        callback: () => {
          window.setTimeout(() => {
            openPickModal(pending);
          }, 0);
        },
      });
    },
    [handleModal, openPickModal, snoozeUntilNext5am],
  );

  // 제출 직후: management?fromSurveyPrompt=1&openPendingPick=1 → 선택 모달 후 쿼리 제거
  useEffect(() => {
    if (!queryEnabled) return;
    if (!isFetched || !isSuccess || pendingList === undefined) return;

    if (
      !hasOpenPendingPickSearch(searchString) ||
      !hasFromSurveyPromptSearch(searchString)
    ) {
      openPendingPickHandledSearchRef.current = null;
      return;
    }

    if (pendingList.length === 0) {
      goToNavigation('board/survey/management', {}, true);
      return;
    }

    if (openPendingPickHandledSearchRef.current === searchString) {
      return;
    }
    openPendingPickHandledSearchRef.current = searchString;
    lastPromptedIdsRef.current = pendingSurveyIdsKey(pendingList);

    openPickModal(pendingList);
    window.setTimeout(() => {
      goToNavigation('board/survey/management', {}, true);
    }, 0);
  }, [
    queryEnabled,
    isFetched,
    isSuccess,
    pendingList,
    searchString,
    openPickModal,
    goToNavigation,
  ]);

  useEffect(() => {
    if (!queryEnabled) return;
    if (!isFetched) return;

    if (isError) {
      if (!errorHandledRef.current) {
        errorHandledRef.current = true;
        setLocalDismissed(true);
      }
      return;
    }

    if (!isSuccess || pendingList === undefined) return;

    if (pendingList.length === 0) {
      // 제출 직후 트리거 URL만 있는데 목록이 비면 스누즈 없이 목록으로 정리
      if (
        hasOpenPendingPickSearch(searchString) &&
        hasFromSurveyPromptSearch(searchString)
      ) {
        lastPromptedIdsRef.current = null;
        goToNavigation('board/survey/management', {}, true);
        return;
      }
      if (emptyHandledRef.current) return;
      emptyHandledRef.current = true;
      lastPromptedIdsRef.current = null;
      snoozeUntilNext5am();
      return;
    }

    // 제출 직후 선택 모달 트리거는 위 이펙트 전용 — 여기서는 인트로·스누즈만
    if (
      hasOpenPendingPickSearch(searchString) &&
      hasFromSurveyPromptSearch(searchString)
    ) {
      return;
    }

    const ids = pendingSurveyIdsKey(pendingList);

    if (lastPromptedIdsRef.current === null) {
      lastPromptedIdsRef.current = ids;
      openIntroModal(pendingList);
    }
  }, [
    queryEnabled,
    isFetched,
    isSuccess,
    isError,
    pendingList,
    searchString,
    openIntroModal,
    snoozeUntilNext5am,
    goToNavigation,
  ]);

  return null;
};
