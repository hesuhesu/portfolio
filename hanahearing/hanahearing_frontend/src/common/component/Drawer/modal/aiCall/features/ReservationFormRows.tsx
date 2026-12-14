import type { CustomerMiddleReserveType } from '../../../../../../page/customer/detail/middle/interface';
import ReservePurposeSelect from '../../../../fields/select/ReservePurposeSelect';
import { DEFAULT_RESERVE_PURPOSE } from '../../../../../constants/reservePurpose';
import RangeDatepicker from '../../../../datepicker/RangeDatepicker';
import type { AICallPageDraftState } from '../interface';
import { HearingAidTokens } from './HearingAidTokens';

/** 예약 타입 페이지 폼 행. */
export const ReservationFormRows = ({
  state,
  patchReserve,
  onOpenHearingAid,
  onRemoveHearingAid,
}: {
  state: AICallPageDraftState;
  patchReserve: (partial: Partial<CustomerMiddleReserveType>) => void;
  onOpenHearingAid: () => void;
  onRemoveHearingAid: (idx: number) => void;
}) => {
  const selectedHearingAidList = state.reserveDraft.hearingAidInfoList ?? [];
  return (
    <>
      <tr>
        <th>예약 일시</th>
        <td className="p-4px">
          <RangeDatepicker
            rangeWrapperClassName={'d-flex align-items-center range_5px'}
            format={'datetime-local'}
            value={state.reserveDraft.reserveAt}
            valueEnd={state.reserveDraft.reserveEndAt}
            onChange={(date) => patchReserve({ reserveAt: date })}
            onChangeEnd={(date) => patchReserve({ reserveEndAt: date })}
            timeIntervals={30}
            timeIntervalsEnd={30}
          />
        </td>
      </tr>
      <tr>
        <th>보청기 정보</th>
        <td className="p-4px">
          <HearingAidTokens
            items={selectedHearingAidList}
            onRemove={onRemoveHearingAid}
            onSelectClick={onOpenHearingAid}
          />
        </td>
      </tr>
      <tr>
        <th>예약 목적</th>
        <td className="p-4px">
          <ReservePurposeSelect
            value={state.reserveDraft.purpose ?? DEFAULT_RESERVE_PURPOSE}
            onChange={(purpose) => patchReserve({ purpose })}
          />
        </td>
      </tr>
      <tr>
        <th>예약 내용</th>
        <td className="p-4px">
          <textarea
            className="form-control h-117px"
            value={state.reserveDraft.content ?? ''}
            onChange={(e) => patchReserve({ content: e.target.value })}
          />
        </td>
      </tr>
    </>
  );
};
