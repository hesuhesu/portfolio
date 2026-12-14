import type { CustomerMiddleCardOwnedHearingAidInfoType } from '../../../../../../page/customer/detail/middle/interface';
import { getHearingAidProductName } from '../utils/hearingAid';

/** 예약·상담 공통 보청기 토큰 목록 + 선택 버튼. */
export const HearingAidTokens = ({
  items,
  onRemove,
  onSelectClick,
}: {
  items: CustomerMiddleCardOwnedHearingAidInfoType[];
  onRemove: (idx: number) => void;
  onSelectClick: () => void;
}) => (
  <div className="tokens_outer">
    <ul className="tokens_list">
      {items.map((el, idx) => (
        <li key={`${el.customerHearingAidId ?? 'none'}_${idx}`}>
          <div>{getHearingAidProductName(el.productDetailData)}</div>
          <button
            type="button"
            className="btn btn-default p-0"
            onClick={() => onRemove(idx)}
          >
            <img
              className="m-0"
              src={process.env.PUBLIC_URL + '/assets/icons/btn_del_send2.png'}
              alt=""
            />
          </button>
        </li>
      ))}
    </ul>
    <button
      type="button"
      className="btn btn-success color-2 w-80px btn_sm"
      onClick={onSelectClick}
    >
      선택하기
    </button>
  </div>
);
