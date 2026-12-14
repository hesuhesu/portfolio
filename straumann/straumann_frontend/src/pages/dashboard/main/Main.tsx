import { useAtomValue } from 'jotai';
import { jwtInfo } from '../../../common/state';
import { useGetDashboardBalance } from '../../../hooks/대시보드/useGetDashboardBalance';
import { useGetDashboardBanner } from '../../../hooks/대시보드/useGetDashboardBanner';
import { useGetDashboardContract } from '../../../hooks/대시보드/useGetDashboardContract';
import { useGetDashboardMonthMaterial } from '../../../hooks/대시보드/useGetDashboardMonthMaterial';
import { useGetDashboardOrder } from '../../../hooks/대시보드/useGetDashboardOrder';
import { useGetDashboardPayment } from '../../../hooks/대시보드/useGetDashboardPayment';
import { useGetDashboardPurchase } from '../../../hooks/대시보드/useGetDashboardPurchase';
import { useGetDashboardTransaction } from '../../../hooks/대시보드/useGetDashboardTransaction';
import { useGetDashboardVendorSales } from '../../../hooks/대시보드/useGetDashboardVendorSales';
import BottomSection from './features/BottomSection';
import MiddleSection from './features/MiddleSection';
import FirstSection from './features/TopSection';
import { isVendor } from '../../../common/utils/role';

const Main = () => {
  const jwt = useAtomValue(jwtInfo);

  // 연도별 주문 금액
  const { data: getDashboardOrder, isFetched: isOrderFetched } =
    useGetDashboardOrder();
  // 연도별 입금 금액
  const { data: getDashboardPayment, isFetched: isPaymentFetched } =
    useGetDashboardPayment();
  // 현재 잔액
  const { data: getDashboardBalance, isFetched: isBalanceFetched } =
    useGetDashboardBalance();
  // 배너
  const { data: getDashboardBanner, isFetched: isDashboardBannerFetched } =
    useGetDashboardBanner();

  // 최근 1년 자주 구매한 제품 Top 10
  const { data: getDashboardPurhcase, isFetched: isPurchaseFetched } =
    useGetDashboardPurchase();

  // 제품별 월매출
  const { data: getDashboardMonthMaterial, isFetched: isMonthMaterialFetched } =
    useGetDashboardMonthMaterial({
      data: undefined,
      enabled: !isVendor(jwt?.role),
    });
  // 거래처 매출 순위
  const { data: getDashboardVendorSales, isFetched: isVendorSalesFetched } =
    useGetDashboardVendorSales({
      data: undefined,
      enabled: !isVendor(jwt?.role),
    });
  // 최근 거래 내역
  const { data: getDashboardTransaction, isFetched: isTransactionFetched } =
    useGetDashboardTransaction({
      data: undefined,
      enabled: isVendor(jwt?.role),
    });
  // 계약 목록 조회
  const { data: getDashboardContract, isFetched: isContractFetched } =
    useGetDashboardContract();

  const isTopDataFetched =
    isOrderFetched &&
    isPaymentFetched &&
    isBalanceFetched &&
    isDashboardBannerFetched;
  const isMiddleDataFetched = isPurchaseFetched;
  const isBottomDataFetched =
    isVendor(jwt?.role)
      ? isTransactionFetched && isContractFetched
      : isMonthMaterialFetched && isVendorSalesFetched && isContractFetched;

  return (
    <>
      {isTopDataFetched && isMiddleDataFetched && isBottomDataFetched && (
        <div className='fadeIn-1'>
          <h3 className='title web'>대시보드</h3>
          <FirstSection
            getDashboardOrder={getDashboardOrder}
            getDashboardPayment={getDashboardPayment}
            getDashboardBalance={getDashboardBalance}
            getDashboardBanner={getDashboardBanner}
          />
          <MiddleSection getDashboardPurhcase={getDashboardPurhcase} />
          <BottomSection
            getDashboardMonthMaterial={getDashboardMonthMaterial}
            getDashboardVendorSales={getDashboardVendorSales}
            getDashboardTransaction={getDashboardTransaction}
            getDashboardContract={getDashboardContract}
          />
        </div>
      )}
    </>
  );
};

export default Main;
