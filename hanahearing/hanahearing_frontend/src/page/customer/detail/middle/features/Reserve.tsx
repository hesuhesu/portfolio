import { useParams } from 'react-router-dom';
import { useModal } from '../../../../../common/hooks/useModal';
import { useFormContext } from 'react-hook-form';
import { CustomerMiddleReserveType } from '../interface';
import {
  DEFAULT_RESERVE_PURPOSE,
  isGeneralPurpose,
  RESERVE_PURPOSE_GENERAL_OPTIONS,
  RESERVE_PURPOSE_TOP_LEVEL_RADIO,
} from '../../../../../common/constants/reservePurpose';
import React, { useEffect } from 'react';
import ConsultationSelectOwnedHearingAidInner from './modal/consultation/ConsultationSelectOwnedHearingAidInner';
import InputTextareaUc from '../../../../../common/component/fields/textarea/InputTextareaUc';
import RangeDatepicker from '../../../../../common/component/datepicker/RangeDatepicker';
import dayjs from 'dayjs';
import { useAtomValue } from 'jotai/index';
import { franchiseIdAtom } from '../../../../../common/state';

interface Props {
  btnSave: (isValidSuccess: boolean) => any;
  btnCancel: () => any;
}

function ReservePurposeRadioRow({
  value,
  onChange,
}: {
  value: number;
  onChange: (value: number) => void;
}) {
  const purpose = value >= 1 && value <= 11 ? value : DEFAULT_RESERVE_PURPOSE;
  const generalSelected = isGeneralPurpose(purpose);
  const generalSelectValue = generalSelected
    ? purpose
    : DEFAULT_RESERVE_PURPOSE;
  const radioGroupName = 'reserve-purpose-top';

  return (
    <div className="d-flex align-items-center gap-25px flex-wrap">
      <div className="form-check m-0">
        <input
          className="form-check-input"
          type="radio"
          id="reserve-purpose-general"
          name={radioGroupName}
          checked={generalSelected}
          onChange={() =>
            onChange(generalSelected ? purpose : DEFAULT_RESERVE_PURPOSE)
          }
        />
        <label className="form-check-label" htmlFor="reserve-purpose-general">
          일반
        </label>
      </div>

      <select
        className="form-select"
        style={{ width: 'auto', minWidth: '160px', maxWidth: '220px' }}
        value={String(generalSelectValue)}
        disabled={!generalSelected}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label="일반 예약 목적 상세"
      >
        {RESERVE_PURPOSE_GENERAL_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label.replace(/^일반-/, '')}
          </option>
        ))}
      </select>

      {RESERVE_PURPOSE_TOP_LEVEL_RADIO.map((o) => (
        <div key={o.value} className="form-check m-0">
          <input
            className="form-check-input"
            type="radio"
            id={`reserve-purpose-${o.value}`}
            name={radioGroupName}
            checked={purpose === o.value}
            onChange={() => onChange(o.value)}
          />
          <label
            className="form-check-label"
            htmlFor={`reserve-purpose-${o.value}`}
          >
            {o.label}
          </label>
        </div>
      ))}
    </div>
  );
}

export default function Reserve({ btnSave, btnCancel }: Props) {
  const franchiseId = useAtomValue(franchiseIdAtom) ?? 0;
  const { id: customerId } = useParams();

  const { handleModal, resetModal } = useModal();
  const { watch, control, getValues, setValue } =
    useFormContext<CustomerMiddleReserveType>();

  // 보청기 정보 선택하기 모달
  const btnSelectOwnedHearingAid = () => {
    handleModal({
      isOpen: true,
      type: '',
      contents: (
        <ConsultationSelectOwnedHearingAidInner
          customerId={customerId ?? '0'}
          btnSelect={(data) => {
            if (data.length === 0) {
              handleModal({
                isOpen: true,
                contents: '보청기를 선택해주세요.',
                type: 'alert',
                depth: 2,
              });

              return;
            }

            const list = [...(getValues('hearingAidInfoList') ?? []), ...data];

            setValue('hearingAidInfoList', list);

            resetModal(1);
          }}
        />
      ),
      title: '보청기 선택',
      className: 'my_modal modal_600',
      modalSize: 'md',
    });
  };

  // 선택한 보청기 제거
  const removeHearingAid = (idx: number) => {
    const list = getValues('hearingAidInfoList')?.filter(
      (_, idx2) => idx !== idx2,
    );

    if (list) {
      setValue('hearingAidInfoList', list);
    }
  };

  // 시작일시 지정 - 종료일시가 없으면 시작일시를 +30분한 일시로 자동완성
  function handleStartChange(dateStr: string) {
    setValue('reserveAt', dateStr);
  }

  useEffect(() => {
    if (watch('reserveAt')) {
      const startDate = dayjs(watch('reserveAt'));
      const currentEndStr = watch('reserveEndAt');

      const plus30 = startDate.add(30, 'minute');

      if (!currentEndStr || dayjs(currentEndStr).isBefore(plus30)) {
        setValue('reserveEndAt', plus30.format('YYYY-MM-DDTHH:mm:ss'));
      }
    }
  }, [watch('reserveAt')]);

  // 종료일시 지정 - 시작일시가 없으면 시작일시를 -30분한 일시로 자동완성
  function handleEndChange(dateStr: string) {
    setValue('reserveEndAt', dateStr);
  }

  useEffect(() => {
    if (watch('reserveEndAt')) {
      const endDate = dayjs(watch('reserveEndAt'));
      const currentStartStr = watch('reserveAt');

      const minus30 = endDate.subtract(30, 'minute');

      if (!currentStartStr || dayjs(currentStartStr).isAfter(minus30)) {
        setValue('reserveAt', minus30.format('YYYY-MM-DDTHH:mm:ss'));
      }
    }
  }, [watch('reserveEndAt')]);

  // validAt(예약 시간대 중복 검증)
  // const {
  //   isFetched: isValidDone,
  //   isSuccess: isValidSuccess,
  //   isError: isValidError,
  // } = useGetCustomerMiddleReserveValidAt({
  //   reserveAt: watch('reserveAt'),
  //   reserveEndAt: watch('reserveEndAt'),
  //   reserveId: watch('reserveId'),
  //   franchiseId,
  // });

  useEffect(() => {
    const now = dayjs();

    const rounded =
      now.minute() < 15
        ? now.minute(0)
        : now.minute() < 45
          ? now.minute(30)
          : now.add(1, 'hour').minute(0);

    if (watch('reserveAt') === '') {
      setValue('reserveAt', rounded.format('YYYY-MM-DDTHH:mm:ss'));
    }
    if (watch('reserveEndAt') === '') {
      setValue(
        'reserveEndAt',
        rounded.add(30, 'minute').format('YYYY-MM-DDTHH:mm:ss'),
      );
    }
  }, [setValue]);

  return (
    <div className="card mycard mt-20px">
      <div className="card-body">
        <div className="table_stats mb-15px">기본정보</div>
        <table className="table table-bordered my_table mw-unset m-0">
          <colgroup>
            <col style={{ width: '200px' }} />
            <col />
          </colgroup>
          <tbody>
            <tr>
              <th>
                예약 일시<span className="required">*</span>
              </th>
              <td className="p-5px">
                <RangeDatepicker
                  rangeWrapperClassName={'d-flex align-items-center range_5px'}
                  format={'datetime-local'}
                  value={watch('reserveAt')}
                  valueEnd={watch('reserveEndAt')}
                  onChange={handleStartChange}
                  onChangeEnd={handleEndChange}
                  timeIntervals={30}
                  timeIntervalsEnd={30}
                />
              </td>
            </tr>
            <tr>
              <th>보청기 정보</th>
              <td className="p-5px">
                <div className="tokens_outer">
                  <ul className="tokens_list">
                    {watch('hearingAidInfoList').map((el, idx) => (
                      <li key={idx}>
                        <div>
                          {(el.productDetailData as any)?.productDetailData
                            ? (el.productDetailData as any)?.productDetailData
                                ?.productName
                            : (el.productDetailData as any)?.productName}
                        </div>
                        <button
                          className="btn btn-default p-0"
                          onClick={() => removeHearingAid(idx)}
                        >
                          <img
                            className="m-0"
                            src={
                              process.env.PUBLIC_URL +
                              '/assets/icons/btn_del_send2.png'
                            }
                            alt=""
                          />
                        </button>
                      </li>
                    ))}
                  </ul>
                  <button
                    className="btn btn-success color-2 w-80px btn_sm"
                    onClick={btnSelectOwnedHearingAid}
                  >
                    선택하기
                  </button>
                </div>
              </td>
            </tr>
            <tr>
              <th>예약 목적</th>
              <td className="p-5px">
                <ReservePurposeRadioRow
                  value={watch('purpose') ?? DEFAULT_RESERVE_PURPOSE}
                  onChange={(purpose) => setValue('purpose', purpose)}
                />
              </td>
            </tr>
            <tr className="h-85px">
              <th>예약 내용</th>
              <td className="p-5px">
                <InputTextareaUc
                  className="h-74px"
                  control={control}
                  name={'content'}
                />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="card-footer">
        <div className="flex-center-end">
          <button
            className="btn btn-primary color-3 w-60px btn_sm"
            onClick={() => btnSave(true)}
          >
            저장
          </button>
          <button
            className="btn btn-light color-4 w-60px btn_sm ms-5px"
            onClick={btnCancel}
          >
            취소
          </button>
        </div>
      </div>
    </div>
  );
}
