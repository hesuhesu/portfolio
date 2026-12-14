import { useModal } from '../../../../../common/hooks/useModal';
import RepairSymptomAndReworkInner from './modal/repair/RepairSymptomAndReworkInner';
import { FormProvider, useFormContext } from 'react-hook-form';
import SingleDatepicker from '../../../../../common/component/datepicker/SingleDatepicker';
import { RepairType } from '../../../../repair/interface';
import InputSelectUc from '../../../../../common/component/fields/select/InputSelectUc';
import EditorUc from '../../../../../common/component/editor/EditorUc';
import React, { useEffect } from 'react';
import InputTextareaUc from '../../../../../common/component/fields/textarea/InputTextareaUc';
import ConsultationSelectOwnedHearingAidInner from './modal/consultation/ConsultationSelectOwnedHearingAidInner';
import { useParams } from 'react-router-dom';
import {
  CustomerMiddleCardOwnedHearingAidInfoType,
  CustomerMiddleRepairSchemaInfoType,
} from '../interface';
import dayjs from 'dayjs';

interface Props {
  btnSave: () => any;
  btnCancel: () => any;
}

export default function Repair({ btnSave, btnCancel }: Props) {
  const { id: customerId } = useParams();
  const { handleModal, resetModal } = useModal();

  const form = useFormContext<RepairType>();

  // 보청기 정보 선택 버튼
  const btnSelectHearingAid = () => {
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

            form.setValue(
              'hearingAidInfoId',
              Number(
                (data.at(0) as CustomerMiddleCardOwnedHearingAidInfoType)
                  .customerHearingAidId as string,
              ),
            );
            form.setValue(
              'hearingAidInfo',
              data.at(0) as CustomerMiddleRepairSchemaInfoType,
            );

            resetModal(1);
          }}
          isMulti={false}
        />
      ),
      title: '보청기 선택',
      className: 'my_modal modal_600',
      modalSize: 'md',
    });
  };

  // 상품 증상, 셀 재제작 버튼
  const btnSymptomAndRework = () => {
    handleModal({
      isOpen: true,
      type: '',
      contents: (
        <FormProvider {...form}>
          <RepairSymptomAndReworkInner />
        </FormProvider>
      ),
      title: '상품 증상 선택',
      className: 'my_modal',
      modalSize: 'xl',
    });
  };

  // 선택한 보청기 정보 삭제
  const btnRemoveHearingAid = () => {
    form.setValue('hearingAidInfo', null);
  };

  // 등록 시에만 접수일시 기본값 오늘 날짜 (수정 시에는 reset(card)로 넣은 기존 접수일시 유지)
  // form 의존 시 setValue가 리렌더 유발해 무한 루프 → 마운트 시 1회만 실행
  useEffect(() => {
    if (!form.getValues('repairId')) {
      form.setValue('repairDate', dayjs().format('YYYY-MM-DD'));
    }
  }, []);

  return (
    <>
      <div className="card mycard mt-20px">
        <div className="card-body">
          <div className="table_stats">기본정보</div>
          <table className="table table-bordered my_table mw-unset">
            <colgroup>
              <col style={{ width: '200px' }} />
              <col />
            </colgroup>
            <tbody>
              <tr>
                <th>
                  접수 일시<span className="required">*</span>
                </th>
                <td className="p-5px">
                  <div>
                    <SingleDatepicker
                      wrapperClassName={'align-middle'}
                      value={form.watch('repairDate')}
                      onChange={(date) => form.setValue('repairDate', date)}
                    />
                  </div>
                </td>
              </tr>
              <tr>
                <th>
                  보청기 정보<span className="required">*</span>
                </th>
                <td className="p-5px">
                  <div className="tokens_outer">
                    <ul className="tokens_list">
                      {form.watch('hearingAidInfo') && (
                        <li>
                          <div>
                            {
                              (
                                form.watch('hearingAidInfo')
                                  ?.productDetailData as any
                              )?.productDetailData?.productName
                            }
                          </div>
                          {form.watch('repairId') === null && (
                            <button
                              className="btn btn-default p-0"
                              onClick={btnRemoveHearingAid}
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
                          )}
                        </li>
                      )}
                    </ul>
                    {form.watch('repairId') === null && (
                      <button
                        className="btn btn-success color-2 w-80px btn_sm"
                        onClick={btnSelectHearingAid}
                      >
                        선택하기
                      </button>
                    )}
                  </div>
                </td>
              </tr>
              <tr>
                <th>
                  수리 분류<span className="required">*</span>
                </th>
                <td className="p-5px">
                  <InputSelectUc control={form.control} name={'repairType'}>
                    <option value={''} hidden>
                      선택
                    </option>
                    <option value={'INHOUSE'}>자사 수리</option>
                    <option value={'FACTORY'}>제조사 수리</option>
                  </InputSelectUc>
                </td>
              </tr>
              <tr>
                <th>
                  가격 분류<span className="required">*</span>
                </th>
                <td className="p-5px">
                  <InputSelectUc control={form.control} name={'paymentType'}>
                    <option value={''} hidden>
                      선택
                    </option>
                    <option value={'PAID'}>유상</option>
                    <option value={'FREE'}>무상</option>
                    <option value={'TBD'}>제조사 상담 후 결정</option>
                  </InputSelectUc>
                </td>
              </tr>
              <tr>
                <th>상품 증상 / 셀 재제작</th>
                <td className="p-5px">
                  <div className="flex-center-between">
                    <div className="f-15 color-222"></div>
                    <button
                      className="btn btn-success color-2 w-80px btn_sm"
                      onClick={btnSymptomAndRework}
                    >
                      선택하기
                    </button>
                  </div>
                </td>
              </tr>
              <tr>
                <th>인도 예정일</th>
                <td className="p-5px">
                  <SingleDatepicker
                    wrapperClassName={'align-middle'}
                    value={form.watch('deliveryDate') ?? ''}
                    onChange={(date) => form.setValue('deliveryDate', date)}
                  />
                </td>
              </tr>
              <tr className="h-85px">
                <th>
                  수리 내용<span className="required">*</span>
                </th>
                <td className="p-5px">
                  <InputTextareaUc
                    className={'h-74px'}
                    control={form.control}
                    name={'content'}
                  />
                </td>
              </tr>
              <tr className="h-85px">
                <th>참고</th>
                <td className="p-5px">
                  <EditorUc
                    control={form.control}
                    name={'remark'}
                    content={form.watch('remark')}
                    height={200}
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
              onClick={btnSave}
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
    </>
  );
}
