import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import CenterInfoBtnPublish from '@/publishing/common/components/button/CenterInfoBtnPublish';
import { clearSession } from '@/common/utils/auth';
import {
  getActiveCode,
  setActiveAccountByCode,
  subscribeDeviceStore,
} from '@/common/utils/deviceStore';
import { toAppPath } from '@/common/utils/routePath';
import { openTelLink } from '@/common/utils/telLink';
import { useGetAccountSummaries } from './hooks/useGetAccountSummaries';
import { useGetHomeSummary } from './hooks/useGetHomeSummary';
import { useGetMyPoint } from './hooks/useGetMyPoint';
import { usePostAccountTermsAgree } from './hooks/usePostAccountTermsAgree';
import TermsAgreement from '@/page/login/features/TermsAgreement';
import HomeAccordions from './features/HomeAccordions';
import PointRouletteAmount from './features/PointRouletteAmount';
import { useGetPointConfig } from '@/page/point/hooks/useGetPointConfig';
import { POINT_PATHS } from '@/page/point/pointPaths';
import { MYCARE_DOCUMENT_PATHS } from '@/page/mycare/mycareDocumentPaths';
import { formatNextReserveAt } from './utils/formatNextReserveAt';

function formatPhoneNumber(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (!digits) {
    return '';
  }
  if (digits.startsWith('02')) {
    if (digits.length === 9) {
      return digits.replace(/(02)(\d{3})(\d{4})/, '$1-$2-$3');
    }
    if (digits.length === 10) {
      return digits.replace(/(02)(\d{4})(\d{4})/, '$1-$2-$3');
    }
  }
  if (digits.length === 10) {
    return digits.replace(/(\d{3})(\d{3})(\d{4})/, '$1-$2-$3');
  }
  if (digits.length === 11) {
    return digits.replace(/(\d{3})(\d{4})(\d{4})/, '$1-$2-$3');
  }
  return phone;
}

/** 홈 — 퍼블 HomePublish1 기반 */
function Home() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { data: accounts = [], isSuccess: isAccountsLoaded } =
    useGetAccountSummaries();
  const [activeCode, setActiveCode] = useState(() => getActiveCode());
  const { mutate: agreeTerms, isPending: isTermsAgreeing } =
    usePostAccountTermsAgree();
  const { data: pointBalance, isLoading: isPointLoading } =
    useGetMyPoint(activeCode);
  const { data: homeSummary, isLoading: isHomeSummaryLoading } =
    useGetHomeSummary(activeCode);
  const { data: pointConfig } = useGetPointConfig();

  const nextCheckupSubtitle =
    homeSummary?.reservePurposeLabel?.trim() ||
    (homeSummary?.nextReserveAt ? '예약 일정' : '예약된 점검 일정이 없습니다');

  const nextCheckupDateTime = formatNextReserveAt(homeSummary?.nextReserveAt);

  const nextCheckupDday =
    homeSummary?.daysUntil != null
      ? homeSummary.daysUntil === 0
        ? 'D-day'
        : `D-${homeSummary.daysUntil}`
      : isHomeSummaryLoading
        ? '-'
        : null;

  const documentCount = homeSummary?.documentCount ?? 0;

  useEffect(
    () =>
      subscribeDeviceStore(() => {
        setActiveCode(getActiveCode());
      }),
    [],
  );

  const activeAccount =
    accounts.find((item) => item.code === activeCode) ?? accounts[0];

  /** franchise_tel — 파이프(|) 구분 시 첫 번호만 홈 카드에 노출 */
  const franchiseTel = activeAccount?.franchiseTel?.split('|')[0]?.trim() || '';
  const franchiseTelDisplay = formatPhoneNumber(franchiseTel);
  const canCallCenter = !!franchiseTel;

  const handleCenterCall = () => {
    openTelLink(franchiseTel);
  };

  const handleDeviceReset = () => {
    clearSession();
    queryClient.clear();
    navigate(toAppPath('login'), { replace: true });
  };

  const handleAddOtp = () => {
    navigate(`${toAppPath('login/otp')}?return=home`);
  };

  const handleSelectAccount = (code: string) => {
    if (!setActiveAccountByCode(code)) return;
    setActiveCode(code);
    queryClient.invalidateQueries({ queryKey: ['accountSummaries'] });
  };

  const handleTermsComplete = (termsIds: number[]) => {
    if (isTermsAgreeing) return;
    agreeTerms(termsIds);
  };

  const handleListeningRecordStart = () => {
    navigate(toAppPath('home/listening-record'));
  };

  const showTermsAgreement =
    isAccountsLoaded &&
    !!activeCode &&
    !!activeAccount &&
    activeAccount.code === activeCode &&
    !activeAccount.termsAgreed;

  return (
    <>
      {showTermsAgreement ? (
        <TermsAgreement
          onComplete={handleTermsComplete}
          isSubmitting={isTermsAgreeing}
        />
      ) : null}
      <section className="top_sec pt-16px pb-8px flex_row_between_center">
        <span className="user_name">
          <b>{activeAccount?.customerName ?? '고객'}</b>님
        </span>
        <CenterInfoBtnPublish
          accounts={accounts}
          activeCode={activeCode}
          onSelectAccount={handleSelectAccount}
          onAddOtp={handleAddOtp}
          onLogout={handleDeviceReset}
        />
      </section>

      <button
        type="button"
        className="maincard earn_maincard mb-16px"
        onClick={handleListeningRecordStart}
        aria-label="청취 기록 시작"
      >
        <b className="earn_main_text">
          청취 기록
          <br />
          시작!
        </b>
        <div className="earn_info">
          최소 {pointConfig?.emaCompletePoints ?? '-'}원 적립!
        </div>
        <div className="listening-figure" aria-hidden="true">
          <video
            className="listening-video"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
          >
            <source
              src={`${import.meta.env.BASE_URL}assets/videos/ema-banner-no-waves-v4.mp4`}
              type="video/mp4"
            />
          </video>
        </div>
      </button>

      <button
        type="button"
        className="shadow_wrap earn_card mb-16px"
        onClick={() => navigate(toAppPath(POINT_PATHS.hub))}
      >
        <span className="fw-700 f-18px lh-140 t-orange3">보유 포인트</span>
        <div className="flex_row_center g-14px">
          <PointRouletteAmount
            key={activeCode}
            amount={pointBalance}
            isLoading={isPointLoading}
            className="f-20px lh-140 t-right t-brown"
          />
          <div className="s_arrow yellow" aria-hidden="true" />
        </div>
      </button>

      <article className="shadow_wrap ptb-16px plr-20px flex_row_between_center mb-16px">
        <div className="flex_row_center g-14px">
          <div className="date_icon" aria-hidden="true" />
          <div className="flex_col g-6px">
            <b className="f-18px lh-140">다음 점검일</b>
            <p className="f-14px lh-140 t-grey">{nextCheckupSubtitle}</p>
            {nextCheckupDateTime ? (
              <p className="f-14px lh-140 t-grey">{nextCheckupDateTime}</p>
            ) : null}
          </div>
        </div>
        {nextCheckupDday ? (
          <span className="d-day red">{nextCheckupDday}</span>
        ) : null}
      </article>

      <div className="grid_2_wrap g-12px mb-16px home_quick_cards">
        <button
          type="button"
          className="grey_wrap home_doc_card flex_col justify_start g-14px h-stretch"
          onClick={() => navigate(toAppPath(MYCARE_DOCUMENT_PATHS.hub))}
        >
          <div className="home_doc_card_header">
            <span className="greybg_title">
              <img
                alt="전화기 아이콘"
                src={`${import.meta.env.BASE_URL}assets/icons/ico_doc.svg`}
                aria-hidden="true"
              />
              <span className="greybg_title__text">문서함</span>
            </span>
            <span className="home_doc_card_header__title">
              <span className="home_doc_card_header__count">
                (
                <b>
                  {isHomeSummaryLoading
                    ? '0'
                    : documentCount.toLocaleString('ko-KR')}
                </b>
                )
              </span>
            </span>
            <div className="s_arrow" aria-hidden="true" />
          </div>
          <p className="t-left f-14px lh-140 t-grey3 word_wrap">
            계약서 · 보증서 · 영수증
          </p>
        </button>
        <button
          type="button"
          className="grey_wrap flex_col justify_start g-7px h-stretch"
          onClick={handleCenterCall}
          disabled={!canCallCenter}
          aria-label={
            canCallCenter ? '센터전화 걸기' : '등록된 센터 전화번호 없음'
          }
        >
          <div className="flex_row_between_center">
            <span className="greybg_title">
              <img
                alt=""
                src={`${import.meta.env.BASE_URL}assets/icons/ico_call.svg`}
                aria-hidden="true"
              />
              <span className="greybg_title__text">센터전화</span>
            </span>
            <div className="s_arrow" aria-hidden="true" />
          </div>
          <div className="home_call_card_body">
            <b className="f-15px lh-140 t-grey3 word_wrap">
              {franchiseTelDisplay || '-'}
            </b>
            <p className="f-14px lh-140 t-grey3 word_wrap">평일 9:00 - 18:00</p>
          </div>
        </button>
      </div>

      <HomeAccordions activeCode={activeCode} />
    </>
  );
}

export default Home;
