import dayjs from 'dayjs';
import { useModal } from '../../../../common/hooks/useModal';
import { PostV1GymServiceInfoForm } from '../../../../interface/stamp_subscribe_service_management';
import Icon_4 from '/assets/icons/toast_icon_success.png';
import { formatNumberWithCommas } from '../../../../common/utils/formatNumberWithComas';
import PromoCertChart from '../../../../publishing/features/PromoCertChart';
import { useTranslation } from 'react-i18next';
import { useEffect, useState } from 'react';
import { usePostV1GymPgPaymentReq } from '../../../../hooks/pg/usePostV1GymPgPaymentReq';
import KISPGPayForm from '../../../../common/utils/KispgPayment';

const ActiveBody = ({
  postV1GymServiceInfo,
}: {
  postV1GymServiceInfo: PostV1GymServiceInfoForm;
}) => {
  const { t } = useTranslation();
  const { handleModal } = useModal();
  const { mutate: postV1GymPgPaymentReq } = usePostV1GymPgPaymentReq();
  const [paymentValues, setPaymentValues] = useState<{ [key: string]: string } | null>(null);
  const [url, setUrl] = useState<string>('');

  useEffect(() => {
    if (!postV1GymServiceInfo) return;
    console.log("data: ", postV1GymServiceInfo);
  }, [postV1GymServiceInfo])

  // 개월 수 계산 함수
  const getMonthDiff = (start: string, end: string): number => {
    const startDate = dayjs(start);
    const endDate = dayjs(end);
    const yearDiff = endDate.year() - startDate.year();
    const monthDiff = endDate.month() - startDate.month();
    return yearDiff * 12 + monthDiff + 1; // 시작/종료월 포함
  };

  // 계산 전제
  const monthCount = getMonthDiff(
    postV1GymServiceInfo?.SRVC_START_YMD,
    postV1GymServiceInfo?.SRVC_END_YMD,
  );
  const studentCount = postV1GymServiceInfo?.USE_STUDENT_A_CNT ?? 0;

  // 계산 값
  const servicePrice = studentCount * 10000 * monthCount;
  const vat = Math.floor(servicePrice * 0.1);
  const totalPrice = servicePrice + vat;

  function convertKey(key: string): string {
    const parts = key.split('_').filter(Boolean); // 연속 언더바 대비
    return parts
      .map((part, i) => {
        const lower = part.toLowerCase();
        return i === 0 ? lower : lower.charAt(0).toUpperCase() + lower.slice(1);
      })
      .join('');
  }

  function convertKeys(obj: Record<string, any>): Record<string, any> {
    const newObj: Record<string, any> = {};
    for (const key in obj) {
      const newKey = convertKey(key);
      newObj[newKey] = obj[key];
    }
    return newObj;
  }
  const handlePayment = async () => {
    // 1) KISPG 스크립트 로드 시도

    postV1GymPgPaymentReq({
      gym_id: postV1GymServiceInfo?.GYM_ID,
      g_master_id: postV1GymServiceInfo?.G_MASTER_ID,
    }, {
      onSuccess: async (data: any) => {
        try {
          const newData = convertKeys(data?.data?.data);

          setUrl(data?.data?.data?.CALL_URL);
          console.log("결제 시 데이터 : ", newData);
          setPaymentValues(newData); // 안되면 payReqType : 1 추가
        } catch (error) {
          console.error("결제창 실행 실패:", error);
        }
      },
    });
  };

  return (
    <>
      {paymentValues && <KISPGPayForm values={paymentValues} url={url} onClose={() => setPaymentValues(null)} />}
      {/* <!-- Main content section with padding --> */}
      <div className="padding_30_20">
        {/* <!-- First row with two equal columns --> */}
        <div className="row ">
          {/* <!-- Left card showing current subscription status --> */}
          <div className="col-lg-6 col-md-12 my_card_padding">
            <div className="card service_card  p-0">
              <div className="card-header card_blue_background card-header-size p-0 align-items-center card-header-radius">
                <div className="card-header card_blue_background card-header-size p-0 align-items-center card-header-radius">
                  <h3 className="card_heading mb-0 pt-4">{t('currentService')}</h3>
                </div>
              </div>
              <div className="card-body service_usage_card_size246 my_card_flex card-p-20">
                {postV1GymServiceInfo?.GYM_SRVC_STTS === 'D' ? ( // 서비스 중지
                  <div className="my_left_card text-center card_backcolor1 card-minwidth186 ">
                    <p className="mb-3 heading-usage-card1-top p-weight">
                      {t('monthlySubscription')}
                    </p>
                    <img
                      alt=""
                      src={`${import.meta.env.VITE_URL_PATH}/assets/icons/toast_icon_danger.png`}
                      className="p-center"
                    />
                    <h6 className="mt-3 heading-usage-card1-bottom color_red">
                      {t('stopService')}
                    </h6>
                    <div className="card card-service-usage-border  p-0">
                      <div className="card-body padding-20px-15px">
                        <p className="mb-2 heading-usage-card2-top fs-14px">
                          {t('serviceStopDate')}
                        </p>
                        <h6 className="heading-usage-card2-bottom2 fs-16px">
                          {dayjs(postV1GymServiceInfo?.SRVC_END_YMD).format('YYYY. MM. DD')}
                        </h6>
                      </div>
                    </div>
                  </div>
                ) : postV1GymServiceInfo?.SRVC_TYPE === 'A' ? ( // 무료 구독
                  <div className="my_left_card text-center card_backcolor1 card-minwidth186 ">
                    <p className="mb-3 heading-usage-card1-top p-weight">
                      {t('monthlySubscription')}
                    </p>
                    <img src={Icon_4} alt="Icon 4" className="p-center" />
                    <h6 className="mt-3 heading-usage-card1-bottom">{t('freeTrialActive')}</h6>
                    <div className="card card-service-usage-border  p-0">
                      <div className="card-body padding-20px-15px">
                        <p className="mb-2 heading-usage-card2-top fs-14px">
                          {t('freeTrialEndDate')}
                        </p>
                        <h6 className="heading-usage-card2-bottom2 fs-16px">
                          {dayjs(postV1GymServiceInfo?.SRVC_END_YMD).format('YYYY. MM. DD')}
                        </h6>
                      </div>
                    </div>
                  </div>
                ) : (
                  // 유료 구독
                  <div className="my_left_card text-center card_backcolor1 card-minwidth186 ">
                    <p className="mb-3 heading-usage-card1-top p-weight">
                      {t('monthlySubscription')}
                    </p>
                    <img src={Icon_4} alt="Icon 4" className="p-center" />
                    <h6 className="mt-3 heading-usage-card1-bottom">{t('serviceActive')}</h6>
                    <div className="card card-service-usage-border  p-0">
                      <div className="card-body padding-20px-15px">
                        <p className="mb-2 heading-usage-card2-top fs-14px">
                          {t('nextBillingPeriod')}
                        </p>
                        <h6 className="heading-usage-card2-bottom2 fs-16px">
                          {dayjs(postV1GymServiceInfo?.SRVC_END_YMD).format('YYYY. MM. DD')}
                        </h6>
                      </div>
                    </div>
                  </div>
                )}

                <div className="my_right_card card_backcolor2">
                  <div className="card_right_top">
                    <div className="my_card_content_flex">
                      <h6 className="heading-usage-card5-top mt-0 fs-16px">
                        {t('nextBillingAmount')}
                      </h6>
                      <input
                        type="text"
                        className="form-control form-control-1 w-148px"
                        value={`${postV1GymServiceInfo?.USE_STUDENT_A_CNT ? formatNumberWithCommas(postV1GymServiceInfo?.USE_STUDENT_A_CNT * 10000) : '-'} ${t('currencyUnitWon')}`}
                      ></input>
                    </div>
                    <div className="my_card_content_flex">
                      <h6 className="heading-usage-card5-top mt-0 fs-16px">
                        {t('currentStudentCount')}
                      </h6>
                      <input
                        type="text"
                        className="form-control form-control-1 w-148px"
                        value={`${postV1GymServiceInfo?.USE_STUDENT_A_CNT} ${t('peopleCount')}`}
                      ></input>
                    </div>
                  </div>
                  <div className="my_card_btn_wrap">
                    <button
                      className={`all_btn blue_btn height_46 fs14 p10 me-20`} // disable_btn
                      onClick={handlePayment}
                      style={{ width: '100%' }}
                    // disabled={}
                    >
                      {t('makePayment')}
                    </button>
                    {/* <button className="all_btn red_btn width_120 height_46 fs14 p10 me-20">
                      서비스 해지 신청
                    </button> */}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-6 col-md-12">
            <div className="card service_card  p-0">
              <div className="card-header card_blue_background card-header-size p-0 align-items-center card-header-radius">
                <h3 className="card_heading mb-0 pt-4">{t('certificateIssueInfo')}</h3>
              </div>

              <div className="card-body service_usage_card_size246 my_card_flex card-p-20">
                <div className="my_left_card pd_0px my_left_card_left">
                  <div className="my_minicard_wrap card_backcolor3">
                    <p className="heading-usage-card4-top fs-16px">{t('remainingCertificates')}</p>
                    <input
                      type="text"
                      className="form-control form-control-1 w-130px"
                      value={
                        postV1GymServiceInfo?.SRVC_TYPE === 'A'
                          ? t('unlimited')
                          : postV1GymServiceInfo?.SRVC_BDG_CNT - postV1GymServiceInfo?.USE_BDG_CNT
                      }
                    ></input>
                  </div>
                  <div className="my_minicard_wrap card_backcolor3">
                    <p className=" heading-usage-card4-top fs-16px">{t('issuedCertificates')}</p>
                    <input
                      type="text"
                      className="form-control form-control-1 w-130px"
                      value={`${postV1GymServiceInfo?.USE_BDG_CNT} ${t('countUnit')}`}
                    ></input>
                  </div>
                </div>
                <div className="my_right_card_chart pd_0px">
                  {/* <img src={Icon_5} alt="Icon 3" /> */}
                  <PromoCertChart data={postV1GymServiceInfo} />
                </div>
              </div>
            </div>
          </div>
          <div className=" col-md-12 pt-30">
            <div className="col-md-6">
              <h4 className="service-usage-heading-bottom mb-0">{t('paymentDetails')}</h4>
            </div>

            <div className="mt-20px card_backcolor3 my_card_flex  text-center card-p-20 h-134px my_card_bottom_pad">
              <div className="my_left_card card_backcolor4 left_card_bottom card-p-20">
                <h6 className="heading-usage-card1-bottom">{t('monthlySubscription')}</h6>
                <p className="heading-usage-card2-top fs-14px">
                  {t('feePerStudent1')}
                  <br className="my_card_br_control" /> {t('feePerStudent2')}
                </p>
              </div>
              <div className="my_right_card my_right_card_row card_backcolor4 card-p-20">
                <div className="my_bottom_minicard">
                  <p className="mb-2 heading-usage-card2-top fs-14px">{t('servicePeriod')}</p>
                  <h6 className="heading-usage-card2-bottom2 fs-16px">
                    {postV1GymServiceInfo?.SRVC_START_YMD} ~ <br className="my_card_br_control" />
                    {postV1GymServiceInfo?.SRVC_END_YMD}
                  </h6>
                </div>
                <div className="my_bottom_minicard">
                  <p className="mb-2 heading-usage-card2-top fs-14px">{t('currentStudentCount')}</p>
                  <h6 className="heading-usage-card2-bottom2 fs-16px">
                    {postV1GymServiceInfo?.USE_STUDENT_A_CNT} {t('peopleCount')}
                  </h6>
                </div>
                <div className="my_bottom_minicard">
                  <p className="mb-2 heading-usage-card2-top fs-14px">{t('serviceFee')}</p>
                  <h6 className="heading-usage-card2-bottom2 fs-16px">
                    {postV1GymServiceInfo?.SRVC_TYPE !== 'A'
                      ? `${formatNumberWithCommas(servicePrice)} ${t('currencyUnitWon')}`
                      : '-'}
                  </h6>
                </div>
                <div className="my_bottom_minicard">
                  <p className="mb-2 heading-usage-card2-top fs-14px">{t('vat10')}</p>
                  <h6 className="heading-usage-card2-bottom2 fs-16px">
                    {postV1GymServiceInfo?.SRVC_TYPE !== 'A'
                      ? `${formatNumberWithCommas(vat)} ${t('currencyUnitWon')}`
                      : '-'}
                  </h6>
                </div>
                <div className="my_bottom_minicard">
                  <p className="mb-2 heading-usage-card2-top fs-14px">{t('totalAmount')}</p>
                  <h6 className="heading-usage-card2-bottom2 fs-16px">
                    {postV1GymServiceInfo?.SRVC_TYPE !== 'A'
                      ? `${formatNumberWithCommas(totalPrice)} ${t('currencyUnitWon')}`
                      : '-'}
                  </h6>
                </div>
              </div>
            </div>
            <p className="mb-0 mt-10px text-usage-bottom-gray line_height140">
              {t('paymentNotice1')}
              <br />
              {t('paymentNotice2')}
              <br />
              {t('paymentNotice3')}
              <b> {t('paymentNotice4')}</b>
              {t('paymentNotice5')}
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default ActiveBody;
