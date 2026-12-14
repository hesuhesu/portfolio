import BannerSlide from '../../../../common/components/bannerSlide/BannerSlide';
import { formatComma } from '../../../../common/utils/formatComma';
import { getFileServerBaseUrl } from '../../../../common/utils/getFileServerBaseUrl';
import {
  GetDashboardBalanceForm,
  GetDashboardBannerForm,
  GetDashboardOrderForm,
  GetDashboardPaymentForm,
} from '../../../../interfaces/대시보드';

// const banners = [
//   {
//     imageUrl: `${import.meta.env.VITE_URL_PATH}/assets/images/banner1.png`,
//     linkUrl: 'https://shop.straumann.com/kr/ko_kr',
//     target: '_blank',
//   },
//   {
//     imageUrl: `${import.meta.env.VITE_URL_PATH}/assets/images/banner2.png`,
//     linkUrl: 'https://shop.straumann.com/kr/ko_kr',
//     target: '_blank',
//   },
// ];

const TopSection = ({
  getDashboardOrder,
  getDashboardPayment,
  getDashboardBalance,
  getDashboardBanner,
}: {
  getDashboardOrder: GetDashboardOrderForm;
  getDashboardPayment: GetDashboardPaymentForm;
  getDashboardBalance: GetDashboardBalanceForm;
  getDashboardBanner: GetDashboardBannerForm[];
}) => {
  const fileBaseUrl = getFileServerBaseUrl();
  // 임시 구조
  const bannerForm = getDashboardBanner?.map((banner) => ({
    imageUrl: `${fileBaseUrl}/Banner/${banner.bannerId}/${banner.url}`,
    linkUrl: banner.connectAddress,
    target: '_blank',
  }));

  return (
    <>
      <div className='dashoboard_sec mb-20px grid_lg_c'>
        <div className='flex_row g-20px'>
          <section className='main_contents dash'>
            <div className='flex_row_between'>
              <span className='top_title'>
                연도별
                <br />
                주문금액
              </span>
              <div className='top_right_wrap'>
                <div className='top_icon icon2 mb-20px' />
                {/* <span className='data_text up'>1,000,000원</span> */}
              </div>
            </div>
            <p className='amount_text'>
              {!Number.isNaN(Number(getDashboardOrder.orderAmount))
                ? formatComma(Number(getDashboardOrder.orderAmount))
                : '-'}
              <span>원</span>
            </p>
          </section>
          <section className='main_contents dash'>
            <div className='flex_row_between'>
              <span className='top_title'>
                연도별
                <br />
                입금금액
              </span>
              <div className='top_right_wrap'>
                <div className='top_icon icon3 mb-20px' />
                {/* <span className='data_text down'>500,000원</span> */}
              </div>
            </div>
            <p className='amount_text'>
              {!Number.isNaN(Number(getDashboardPayment.paymentAmount))
                ? formatComma(Number(getDashboardPayment.paymentAmount))
                : '-'}
              <span>원</span>
            </p>
          </section>
          <section className='main_contents dash'>
            <div className='flex_row_between'>
              <span className='top_title'>현재 잔액</span>
              <div className='top_right_wrap'>
                <div className='top_icon icon1 mb-20px' />
                {/* <span className='data_text down'>500,000원</span> */}
              </div>
            </div>
            <p className='amount_text'>
              {!Number.isNaN(Number(getDashboardBalance.balanceAmount))
                ? formatComma(Number(getDashboardBalance.balanceAmount))
                : '-'}
              <span>원</span>
            </p>
          </section>
        </div>

        <BannerSlide
          banners={bannerForm.length > 0 ? bannerForm : []}
          // width={605}
          // height={132}
          autoSlideInterval={5000}
          showDots={true}
        />
      </div>
    </>
  );
};

export default TopSection;
