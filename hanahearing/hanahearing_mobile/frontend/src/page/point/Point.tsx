import { useEffect, useMemo, useState } from 'react';
import { endOfWeek, format, startOfWeek } from 'date-fns';
import { useQueryClient } from '@tanstack/react-query';
import type { GiftItem, MyGiftCoupon } from '@/api/point';
import PrivatePageChrome from '@/common/navigation/PrivatePageChrome';
import { pointBreadcrumb } from '@/common/navigation/breadcrumbPresets';
import {
  getActiveCode,
  subscribeDeviceStore,
} from '@/common/utils/deviceStore';
import { useGetMyPoint } from '@/page/home/hooks/useGetMyPoint';
import { useGetEmaCalendar } from '@/page/listening-record/hooks/useGetEmaCalendar';
import { useGetEmaCalendarDaily } from '@/page/listening-record/hooks/useGetEmaCalendarDaily';
import { formatPointAmount } from './constants/pointPolicy';
import CouponDetailModal from './features/CouponDetailModal';
import CouponExchangeModal from './features/CouponExchangeModal';
import PointEarnTab from './features/PointEarnTab';
import PointExchangeModal from './features/PointExchangeModal';
import PointExchangeTab from './features/PointExchangeTab';
import PointHeaderSection from './features/PointHeaderSection';
import PointHistoryTab from './features/PointHistoryTab';
import { useGetGiftList } from './hooks/useGetGiftList';
import { useGetMyGiftCoupons } from './hooks/useGetMyGiftCoupons';
import { useGetPointHistory } from './hooks/useGetPointHistory';
import { useGetPointConfig } from './hooks/useGetPointConfig';
import { useGetPointSummary } from './hooks/useGetPointSummary';
import { usePostGiftCouponUse } from './hooks/usePostGiftCouponUse';
import { usePostGiftRedeem } from './hooks/usePostGiftRedeem';
import { usePostPointCashExchange } from './hooks/usePostPointCashExchange';

type PointTab = 'earn' | 'exchange' | 'history';

/** 적립금 허브 — API 연동 */
function Point() {
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState<PointTab>('earn');
  const [activeCode, setActiveCode] = useState(() => getActiveCode());
  const [redeemError, setRedeemError] = useState<string | null>(null);
  const [cashExchangeError, setCashExchangeError] = useState<string | null>(
    null,
  );
  const [selectedGift, setSelectedGift] = useState<GiftItem | null>(null);
  const [selectedCoupon, setSelectedCoupon] = useState<MyGiftCoupon | null>(
    null,
  );
  const [isCashExchangeOpen, setIsCashExchangeOpen] = useState(false);
  const [isCouponExchangeOpen, setIsCouponExchangeOpen] = useState(false);
  const [isCouponDetailOpen, setIsCouponDetailOpen] = useState(false);

  const today = format(new Date(), 'yyyy-MM-dd');
  const weekRef = useMemo(() => new Date(), []);
  const weekStart = startOfWeek(weekRef, { weekStartsOn: 0 });
  const weekEnd = endOfWeek(weekRef, { weekStartsOn: 0 });
  const sameCalendarMonth =
    format(weekStart, 'yyyy-MM') === format(weekEnd, 'yyyy-MM');

  const { data: pointBalance, isLoading: isPointLoading } =
    useGetMyPoint(activeCode);
  const { data: summary, isLoading: isSummaryLoading } =
    useGetPointSummary(activeCode);
  const { data: pointConfig } = useGetPointConfig();
  const { data: dailyData, isLoading: isDailyLoading } = useGetEmaCalendarDaily(
    activeCode,
    today,
  );
  const { data: calendarDataA } = useGetEmaCalendar(activeCode, weekStart);
  const { data: calendarDataB } = useGetEmaCalendar(
    activeCode,
    sameCalendarMonth ? weekStart : weekEnd,
  );
  const calendarDays = useMemo(() => {
    if (sameCalendarMonth) {
      return calendarDataA?.days ?? [];
    }
    const dayMap = new Map(
      [...(calendarDataA?.days ?? []), ...(calendarDataB?.days ?? [])].map(
        (day) => [day.date, day],
      ),
    );
    return Array.from(dayMap.values());
  }, [calendarDataA?.days, calendarDataB?.days, sameCalendarMonth]);
  const { data: historyData, isLoading: isHistoryLoading } = useGetPointHistory(
    activeCode,
    0,
    activeTab === 'history',
  );
  const { data: giftData, isLoading: isGiftLoading } = useGetGiftList(
    activeCode,
    activeTab === 'exchange',
  );
  const { data: couponData, isLoading: isCouponLoading } = useGetMyGiftCoupons(
    activeCode,
    activeTab === 'exchange',
  );

  const { mutate: redeemGift, isPending: isRedeeming } = usePostGiftRedeem(
    (message) => setRedeemError(message),
  );
  const { mutate: cashExchange, isPending: isCashExchanging } =
    usePostPointCashExchange((message) => setCashExchangeError(message));
  const { mutate: useCoupon, isPending: isUsingCoupon } = usePostGiftCouponUse(
    () => setRedeemError('쿠폰 처리에 실패했습니다.'),
  );

  useEffect(
    () =>
      subscribeDeviceStore(() => {
        setActiveCode(getActiveCode());
      }),
    [],
  );

  useEffect(() => {
    if (!activeCode) return;
    queryClient.invalidateQueries({ queryKey: ['myPoint'] });
    queryClient.invalidateQueries({ queryKey: ['pointSummary'] });
    queryClient.invalidateQueries({ queryKey: ['pointHistory'] });
    queryClient.invalidateQueries({ queryKey: ['giftList'] });
    queryClient.invalidateQueries({ queryKey: ['myGiftCoupons'] });
  }, [activeCode, queryClient]);

  const handleOpenCashExchange = (_gift: GiftItem) => {
    setCashExchangeError(null);
    setIsCashExchangeOpen(true);
  };

  const handleOpenCouponExchange = (gift: GiftItem) => {
    setRedeemError(null);
    setSelectedGift(gift);
    setIsCouponExchangeOpen(true);
  };

  const handleConfirmCouponExchange = () => {
    if (!selectedGift) return;
    redeemGift(selectedGift.giftId, {
      onSuccess: () => {
        setRedeemError(null);
        setIsCouponExchangeOpen(false);
        setSelectedGift(null);
      },
    });
  };

  const handleCashExchangeSubmit = (payload: {
    bank: string;
    accountName: string;
    accountNumber: string;
    amount: number;
  }) => {
    setCashExchangeError(null);
    cashExchange(payload, {
      onSuccess: () => {
        setCashExchangeError(null);
        setIsCashExchangeOpen(false);
      },
    });
  };

  const handleOpenCouponDetail = (coupon: MyGiftCoupon) => {
    setSelectedCoupon(coupon);
    setIsCouponDetailOpen(true);
  };

  const handleUseCouponComplete = () => {
    if (!selectedCoupon) return;
    useCoupon(selectedCoupon.giftCouponId, {
      onSuccess: () => {
        setIsCouponDetailOpen(false);
        setSelectedCoupon(null);
      },
    });
  };

  const formattedBalance = isPointLoading
    ? '-'
    : formatPointAmount(pointBalance ?? 0);
  const numericBalance = pointBalance ?? 0;

  return (
    <>
      <PrivatePageChrome breadcrumb={pointBreadcrumb()} />

      <PointHeaderSection
        formattedBalance={formattedBalance}
        isBalanceLoading={isPointLoading}
        summary={summary}
        isSummaryLoading={isSummaryLoading}
      />

      <section className="tab_menu_wrap mb-16px">
        <button
          type="button"
          className={`tabmenu_btn maxw-133px ${activeTab === 'earn' ? 'active' : ''}`}
          onClick={() => setActiveTab('earn')}
        >
          포인트 적립
        </button>
        <button
          type="button"
          className={`tabmenu_btn maxw-88px ${activeTab === 'exchange' ? 'active' : ''}`}
          onClick={() => setActiveTab('exchange')}
        >
          교환
        </button>
        <button
          type="button"
          className={`tabmenu_btn maxw-88px ${activeTab === 'history' ? 'active' : ''}`}
          onClick={() => setActiveTab('history')}
        >
          내역
        </button>
      </section>

      {activeTab === 'earn' ? (
        <PointEarnTab
          dailyRounds={dailyData?.rounds ?? []}
          isDailyLoading={isDailyLoading}
          summary={summary}
          calendarDays={calendarDays}
          emaCompletePoints={pointConfig?.emaCompletePoints}
          emaCommentPoints={pointConfig?.emaCommentPoints}
        />
      ) : null}

      {activeTab === 'exchange' ? (
        <PointExchangeTab
          gifts={giftData?.gifts ?? []}
          coupons={couponData?.coupons ?? []}
          isGiftLoading={isGiftLoading}
          isCouponLoading={isCouponLoading}
          isRedeeming={isRedeeming || isCashExchanging}
          redeemError={redeemError}
          onOpenCashExchange={handleOpenCashExchange}
          onOpenCouponExchange={handleOpenCouponExchange}
          onOpenCouponDetail={handleOpenCouponDetail}
        />
      ) : null}

      {activeTab === 'history' ? (
        <PointHistoryTab
          items={historyData?.content ?? []}
          isLoading={isHistoryLoading}
        />
      ) : null}

      <PointExchangeModal
        isOpen={isCashExchangeOpen}
        pointBalance={numericBalance}
        isSubmitting={isCashExchanging}
        errorMessage={cashExchangeError}
        onClose={() => {
          setIsCashExchangeOpen(false);
          setCashExchangeError(null);
        }}
        onSubmit={handleCashExchangeSubmit}
      />

      <CouponExchangeModal
        isOpen={isCouponExchangeOpen}
        gift={selectedGift}
        pointBalance={numericBalance}
        isSubmitting={isRedeeming}
        onClose={() => {
          setIsCouponExchangeOpen(false);
          setSelectedGift(null);
        }}
        onConfirm={handleConfirmCouponExchange}
      />

      <CouponDetailModal
        isOpen={isCouponDetailOpen}
        coupon={selectedCoupon}
        isSubmitting={isUsingCoupon}
        onClose={() => {
          setIsCouponDetailOpen(false);
          setSelectedCoupon(null);
        }}
        onUseComplete={handleUseCouponComplete}
      />
    </>
  );
}

export default Point;
