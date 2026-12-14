import { useNavigate } from 'react-router-dom';
import { toAppPath } from '@/common/utils/routePath';
import { buildMyCareDocumentHubPath } from '@/page/mycare/mycareDocumentPaths';
import { myHearingWarrantyPath } from '@/page/myhearing/myHearingPaths';
import type { HearingAidDeviceCard } from '@/page/myhearing/interface/myHearingDevices';
import {
  formatDeviceDate,
  formatDocumentSummary,
  formatRepairSummary,
  formatWarrantySubtitle,
  resolveDeviceHeaderClass,
  resolveEarIconClass,
} from '@/page/myhearing/utils/formatMyHearingDevice';
import './myhearing-device-card.scss';

interface MyHearingDeviceCardProps {
  device: HearingAidDeviceCard;
  ready: boolean;
  documentCount: number;
  documentCountReady: boolean;
}

/** 내 보청기 탭 — 좌/우 보청기 카드 */
export function MyHearingDeviceCard({
  device,
  ready,
  documentCount,
  documentCountReady,
}: MyHearingDeviceCardProps) {
  const navigate = useNavigate();
  const headerClass = resolveDeviceHeaderClass(device.side);
  const earClass = resolveEarIconClass(device.side);
  const canOpenDocuments = documentCountReady && documentCount > 0;

  const handleOpenDocuments = () => {
    if (!canOpenDocuments) {
      return;
    }
    navigate(
      toAppPath(
        buildMyCareDocumentHubPath(
          device.saleId != null ? { saleId: device.saleId } : undefined,
        ),
      ),
    );
  };

  const handleOpenWarranty = () => {
    navigate(toAppPath(myHearingWarrantyPath(device.customerHearingAidId)));
  };

  return (
    <section className="hc_wrap mb-12px">
      <div className={`header_sec ${headerClass} flex_row g-12px`}>
        <div className={`white_op_wrap ear_icon ${earClass}`}>
          <b className="f-20px lh-140 t-white">{device.sideLabel}</b>
        </div>
        <div className="flex_col g-4px">
          <b className="lh-140 t-white word_wrap">
            {ready ? device.productDisplayName : '-'}
          </b>
          <p className="lh-140 t-white">{ready ? device.typeLabel : '-'}</p>
        </div>
      </div>
      <div className="contents_sec">
        <div className="grid_2_wrap ptb-16px br-bottom">
          <div className="flex_col_center g-4px br-right">
            <span className="f-14px lh-140 t-grey">구매일</span>
            <b className="lh-140">
              {formatDeviceDate(device.purchaseDate, ready)}
            </b>
          </div>
          <div className="flex_col_center g-4px">
            <span className="f-14px lh-140 t-grey">구매 센터</span>
            <b className="lh-140">
              {ready && device.franchiseName ? device.franchiseName : '-'}
            </b>
          </div>
        </div>

        <button
          type="button"
          className="flex_row_between_center ptb-12px plr-15px br-bottom"
          onClick={handleOpenWarranty}
        >
          <div className="flex_row_center g-14px">
            <img
              alt=""
              src={`${import.meta.env.BASE_URL}assets/icons/doc_icon3.svg`}
              aria-hidden="true"
            />
            <div className="flex_col g-6px">
              <b className="f-18px lh-140">보증 관리</b>
              <p className="f-14px lh-140 t-grey word_wrap">
                {formatWarrantySubtitle(
                  device.warrantyExpiresAt,
                  device.warrantyDaysUntil,
                  ready,
                )}
              </p>
            </div>
          </div>
          <div className="s_arrow" aria-hidden="true" />
        </button>

        <article className="flex_row_center g-14px ptb-12px plr-15px br-bottom">
          <img
            alt=""
            src={`${import.meta.env.BASE_URL}assets/icons/exchange_ico2.svg`}
            aria-hidden="true"
          />
          <div className="flex_col g-6px">
            <b className="f-18px lh-140">수리 / AS 이력</b>
            <p className="f-14px lh-140 t-grey word_wrap">
              {formatRepairSummary(device, ready)}
            </p>
          </div>
        </article>

        <button
          type="button"
          className="myhearing-device-card__document-row flex_row_between_center ptb-12px plr-15px"
          disabled={!canOpenDocuments}
          onClick={handleOpenDocuments}
          aria-label={
            canOpenDocuments
              ? `문서함 ${documentCount}건 보기`
              : '등록된 서류 없음'
          }
        >
          <div className="flex_row_center g-14px">
            <img
              alt=""
              src={`${import.meta.env.BASE_URL}assets/icons/ico_document.svg`}
              aria-hidden="true"
            />
            <div className="flex_col g-6px">
              <b className="f-18px lh-140">문서함</b>
              <p className="f-14px lh-140 t-grey word_wrap">
                {formatDocumentSummary(documentCount, documentCountReady)}
              </p>
            </div>
          </div>
          <div className="s_arrow" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
