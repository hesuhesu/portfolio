import { useFormContext } from 'react-hook-form';
import { CustomerMiddleConsultationType } from '../interface';
import SingleDatepicker from '../../../../../common/component/datepicker/SingleDatepicker';
import React, { useEffect } from 'react';
import InputSelectUc from '../../../../../common/component/fields/select/InputSelectUc';
import InputTextUc from '../../../../../common/component/fields/text/InputTextUc';
import { useModal } from '../../../../../common/hooks/useModal';
import ConsultationSelectOwnedHearingAidInner from './modal/consultation/ConsultationSelectOwnedHearingAidInner';
import { useParams } from 'react-router-dom';
import EditorUc from '../../../../../common/component/editor/EditorUc';
import dayjs from 'dayjs';
import {
  CONSULTATION_TYPE1_OPTIONS,
  getConsultationType2Options,
  isConsultationType2Enabled,
  isConsultationType2ValidForType1,
} from '../../../../customer/detail/middle/utils/consultationTypeOptions';

interface Props {
  btnSave: () => any;
  btnCancel: () => any;
}

export default function Consultation({ btnSave, btnCancel }: Props) {
  const { id: customerId } = useParams();

  const { handleModal, resetModal } = useModal();
  const { watch, control, getValues, setValue } =
    useFormContext<CustomerMiddleConsultationType>();

  // 상담 분류1에 맞지 않는 분류2면 초기화 (방문상담·전화상담만 2뎁스)
  useEffect(() => {
    const type1 = watch().type1;
    const type2 = watch().type2;
    if (!isConsultationType2ValidForType1(type1, type2)) {
      setValue('type2', '');
    }
  }, [watch().type1]);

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
            setValue(
              'hearingAidInfoId',
              list.map((el) => el.customerHearingAidId).join('|'),
            );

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
      setValue(
        'hearingAidInfoId',
        list.map((el) => el.customerHearingAidId).join('|'),
      );
    }
  };

  useEffect(() => {
    setValue('consultationDate', dayjs().format('YYYY-MM-DDTHH:mm:ss'));
  }, [setValue]);

  return (
    <div className="card mycard mt-20px">
      <div className="card-body">
        <div className="table_stats">기본정보</div>
        <table className="table table-bordered my_table mw-unset m-0">
          <colgroup>
            <col style={{ width: '120px' }} />
            <col />
          </colgroup>
          <tbody>
            <tr>
              <th>
                상담 일시<span className="required">*</span>
              </th>
              <td className="p-5px">
                <SingleDatepicker
                  format={'datetime-local'}
                  value={watch().consultationDate ?? undefined}
                  onChange={(date) => setValue('consultationDate', date)}
                />
              </td>
            </tr>
            <tr>
              <th>보청기 정보</th>
              <td className="p-5px">
                <div className="tokens_outer flex-wrap">
                  <ul className="tokens_list mobile">
                    {watch().hearingAidInfoList?.map((el, idx) => (
                      <li>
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
              <th>상담 분류</th>
              <td className="p-5px">
                <div className="d-flex flex-column gap-4px">
                  <InputSelectUc control={control} name={'type1'}>
                    <option hidden selected value="">
                      선택
                    </option>
                    {CONSULTATION_TYPE1_OPTIONS.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </InputSelectUc>
                  <InputSelectUc
                    control={control}
                    name={'type2'}
                    disabled={!isConsultationType2Enabled(watch().type1)}
                  >
                    <option hidden selected value="">
                      선택
                    </option>
                    {getConsultationType2Options(watch().type1).map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </InputSelectUc>
                </div>
              </td>
            </tr>
            <tr>
              <th>제목</th>
              <td className="p-5px">
                <InputTextUc control={control} name={'title'} />
              </td>
            </tr>
            <tr className="h-267px">
              <th>상담 내용</th>
              <td className="p-5px">
                <table className="table inner_table mt-10px mb-5px my_table table_inner">
                  <colgroup>
                    {/* <col style={{ width: '100px' }} /> */}
                    <col />
                  </colgroup>
                  <thead>
                    <tr>
                      <th className="text-start ps-10px">Complain</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="p-4px">
                        <EditorUc
                          control={control}
                          name={'complain'}
                          content={watch('complain')}
                          height={200}
                        />
                      </td>
                    </tr>
                  </tbody>
                  <thead>
                    <tr>
                      <th className="text-start ps-10px">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="p-4px">
                        <EditorUc
                          control={control}
                          name={'action'}
                          content={watch('action')}
                          height={200}
                        />
                      </td>
                    </tr>
                  </tbody>
                  <thead>
                    <tr>
                      <th className="text-start ps-10px">Record</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="p-4px">
                        <EditorUc
                          control={control}
                          name={'record'}
                          content={watch('record')}
                          height={200}
                        />
                      </td>
                    </tr>
                  </tbody>
                  <thead>
                    <tr>
                      <th className="text-start ps-10px">Plan</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="p-4px">
                        <EditorUc
                          control={control}
                          name={'plan'}
                          content={watch('plan')}
                          height={200}
                        />
                      </td>
                    </tr>
                  </tbody>
                </table>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="card-footer">
        <div className="flex-center-between gap-12px">
          {/* 저장바 좌측 AI 요금 안내 — 데스크톱과 동일 경고색 */}
          <div className="d-flex align-items-center consultation-save-ai-warning">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="currentColor"
              className="consultation-save-ai-warning__icon"
              aria-hidden
            >
              <path d="M8.982 1.566a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767zM8 5c.535 0 .954.462.9.995l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 5.995A.905.905 0 0 1 8 5m.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2" />
            </svg>
            <span className="ms-8px small f-medium">
              저장 시 AI 자동체크가 실행되며, AI 이용 요금이 발생할 수 있습니다.
            </span>
          </div>
          <div className="flex-center-end flex-shrink-0">
            <button
              className="btn btn-primary color-3 w-60px btn_sm"
              type="button"
              onClick={btnSave}
            >
              저장
            </button>
            <button
              className="btn btn-light color-4 w-60px btn_sm ms-5px"
              type="button"
              onClick={btnCancel}
            >
              취소
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
