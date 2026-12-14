import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import PrivatePageChrome from '@/common/navigation/PrivatePageChrome';
import { toAppPath } from '@/common/utils/routePath';
import {
  getActiveCode,
  subscribeDeviceStore,
} from '@/common/utils/deviceStore';
import { myHearingHubPath } from './myHearingPaths';
import { useGetMyHearingWarrantyDetail } from './hooks/useGetMyHearingWarrantyDetail';
import { formatDeviceDate } from './utils/formatMyHearingDevice';
import './features/myhearing-warranty-detail.scss';

function parseCustomerHearingAidId(value: string | undefined): number | null {
  if (!value?.trim()) {
    return null;
  }
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
}

/** 내 보청기 상세 — 보증 시작/만료와 수리 이력을 함께 보여준다. */
function MyHearingWarranty() {
  const { customerHearingAidId: customerHearingAidIdParam } = useParams();
  const customerHearingAidId = useMemo(
    () => parseCustomerHearingAidId(customerHearingAidIdParam),
    [customerHearingAidIdParam],
  );
  const [activeCode, setActiveCode] = useState(() => getActiveCode());

  useEffect(() => {
    return subscribeDeviceStore(() => setActiveCode(getActiveCode()));
  }, []);

  const { data, isFetched, isLoading } = useGetMyHearingWarrantyDetail(
    activeCode,
    customerHearingAidId,
  );
  const isReady = !!activeCode && isFetched && !isLoading;
  const device = data?.device ?? null;
  const repairs = data?.repairs ?? [];
  const sideTypeLabel = useMemo(() => {
    if (!device) {
      return null;
    }
    const parts = [device.sideLabel, device.typeLabel]
      .map((value) => value?.trim())
      .filter((value): value is string => !!value && value !== '-');
    return parts.length > 0 ? parts.join(' · ') : null;
  }, [device]);

  return (
    <>
      <PrivatePageChrome
        showBack
        backTo={toAppPath(myHearingHubPath('device'))}
        breadcrumb={[
          { label: '홈', to: toAppPath('/home') },
          {
            label: '내 청력 · 보청기',
            to: toAppPath(myHearingHubPath('device')),
          },
          { label: '보증 관리' },
        ]}
      />

      <div className="flex_col w-100 g-12px myhearing-warranty-detail">
        <p className="fw-600 lh-140 d-block">보증 관리</p>

        {!customerHearingAidId ? (
          <section className="shadow_wrap pd-16px">
            <p className="f-14px lh-140 t-grey t-center">
              잘못된 보청기 경로입니다.
            </p>
          </section>
        ) : !isReady ? (
          <section className="shadow_wrap pd-16px">
            <p className="f-14px lh-140 t-grey t-center">불러오는 중...</p>
          </section>
        ) : !device ? (
          <section className="shadow_wrap pd-16px">
            <p className="f-14px lh-140 t-grey t-center">
              보증 정보를 찾을 수 없습니다.
            </p>
          </section>
        ) : (
          <>
            <section className="shadow_wrap pd-16px myhearing-warranty-detail__device-card">
              <div className="myhearing-warranty-detail__head mb-14px">
                <div className="myhearing-warranty-detail__device">
                  <div className="myhearing-warranty-detail__icon-wrap">
                    <img
                      alt=""
                      src={`${import.meta.env.BASE_URL}assets/icons/doc_icon3.svg`}
                      aria-hidden="true"
                    />
                  </div>
                  <div className="myhearing-warranty-detail__device-text flex_col g-4px">
                    <b className="myhearing-warranty-detail__device-name lh-140 word_wrap">
                      {device.productDisplayName}
                    </b>
                    {sideTypeLabel ? (
                      <p className="f-14px lh-140 t-grey word_wrap">
                        {sideTypeLabel}
                      </p>
                    ) : null}
                    <p className="f-14px lh-140 t-grey word_wrap">
                      {device.franchiseName ?? '-'}
                    </p>
                  </div>
                </div>
                {device.warrantyDaysUntil != null ? (
                  <span
                    className={`plr-12px d-day ${
                      device.warrantyDaysUntil >= 0 ? 'blue' : 'grey'
                    }`}
                  >
                    {device.warrantyDaysUntil >= 0
                      ? `D-${device.warrantyDaysUntil}`
                      : `만료 ${Math.abs(device.warrantyDaysUntil)}일`}
                  </span>
                ) : null}
              </div>

              <div className="grid_2_wrap g-10px">
                <article className="myhearing-warranty-detail__date-box flex_col_center g-4px h-stretch">
                  <span className="f-14px lh-140 t-grey">보증 시작</span>
                  <b className="lh-140">
                    {formatDeviceDate(device.purchaseDate, true)}
                  </b>
                </article>
                <article className="myhearing-warranty-detail__date-box flex_col_center g-4px h-stretch">
                  <span className="f-14px lh-140 t-grey">보증 만료</span>
                  <b className="lh-140">
                    {formatDeviceDate(device.warrantyExpiresAt, true)}
                  </b>
                </article>
              </div>
            </section>

            <section className="shadow_wrap pd-16px myhearing-warranty-detail__repair-card">
              <div className="myhearing-warranty-detail__repair-head mb-14px">
                <b className="f-18px lh-140">수리 / AS 이력</b>
                <span className="myhearing-warranty-detail__repair-count">
                  {repairs.length.toLocaleString('ko-KR')}건
                </span>
              </div>

              {repairs.length === 0 ? (
                <p className="f-14px lh-140 t-grey t-center ptb-12px">
                  등록된 수리 / AS 이력이 없습니다.
                </p>
              ) : (
                <div className="myhearing-warranty-detail__repair-list">
                  {repairs.map((repair) => {
                    const paymentTone =
                      repair.paymentLabel.includes('유상')
                        ? 'paid'
                        : repair.paymentLabel.includes('무료') ||
                            repair.paymentLabel.includes('무상')
                          ? 'free'
                          : 'default';

                    return (
                      <article
                        key={repair.repairId}
                        className="myhearing-warranty-detail__repair"
                      >
                        <div
                          className="myhearing-warranty-detail__repair-icon"
                          aria-hidden="true"
                        >
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 16 16"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <circle
                              cx="8"
                              cy="8"
                              r="6.5"
                              stroke="#007956"
                              strokeWidth="1.4"
                            />
                            <path
                              d="M8 4.5V8L10.8 9.8"
                              stroke="#007956"
                              strokeWidth="1.4"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </div>
                        <div className="myhearing-warranty-detail__repair-main">
                          <b className="myhearing-warranty-detail__repair-title lh-140">
                            {repair.title}
                          </b>
                          <p className="f-14px lh-140 t-grey">
                            {repair.franchiseName ?? '-'}
                          </p>
                          <p className="f-14px lh-140 t-grey">
                            {formatDeviceDate(repair.repairDate, true)}
                          </p>
                        </div>
                        <span
                          className={`myhearing-warranty-detail__repair-payment myhearing-warranty-detail__repair-payment--${paymentTone}`}
                        >
                          {repair.paymentLabel}
                        </span>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>
          </>
        )}
      </div>
    </>
  );
}

export default MyHearingWarranty;
