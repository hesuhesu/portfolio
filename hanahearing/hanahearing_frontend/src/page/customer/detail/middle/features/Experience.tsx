import { useModal } from '../../../../../common/hooks/useModal';
import { useFormContext, useWatch } from 'react-hook-form';
import {
  defaultExperienceItem,
  ExperienceFile,
  ExperienceType,
  EXPERIENCE_TYPE,
  isCardOnlyExperienceType,
} from '../../../../experience/interface';
import InventorySelectInner from '../../../../../common/component/modal/common/InventorySelectInner';
import { InventoryElementType } from '../../../../product/management/interface/inventory';
import SingleDatepicker from '../../../../../common/component/datepicker/SingleDatepicker';
import InputTextareaUc from '../../../../../common/component/fields/textarea/InputTextareaUc';
import InputRadioUc from '../../../../../common/component/fields/radio/InputRadioUc';
import InputNumberUc from '../../../../../common/component/fields/number/InputNumberUc';
import RangeDatepicker from '../../../../../common/component/datepicker/RangeDatepicker';
import React, { useEffect, useRef, useState } from 'react';
import InputSelectUc from '../../../../../common/component/fields/select/InputSelectUc';
import dayjs from 'dayjs';
import ExperienceAcceptanceInner from './modal/experience/ExperienceAcceptanceInner';
import { useParams } from 'react-router-dom';
import { useAtomValue } from 'jotai';
import { franchiseIdAtom } from '../../../../../common/state';
import { useQueryClient } from '@tanstack/react-query';
import {
  CustomerAddress,
  CustomerPhoneNumber,
  GetCustomerCustomerIdForm,
} from '../../left/interface';
import { clonePresaleItemRow } from '../utils/clonePresaleItemRow';

interface Props {
  btnSave: () => any;
  btnCancel: () => any;
}

export default function Experience({ btnSave, btnCancel }: Props) {
  const qc = useQueryClient();
  const { id: customerId } = useParams();
  const data = qc.getQueryData([
    'getCustomerCustomerId',
    Number(customerId) ?? null,
  ]) as any;

  const customerData: GetCustomerCustomerIdForm = data?.data.result;
  // console.log(customerData);

  const { handleModal, resetModal } = useModal();
  const franchiseId = useAtomValue(franchiseIdAtom);
  const form = useFormContext<ExperienceType>();
  const { watch, control, getValues, setValue } = form;

  const itemDataList = useWatch({
    control,
    name: 'itemDataList',
  });
  const experienceType = useWatch({
    control,
    name: 'basicData.experienceType',
  });
  const isCardOnly = isCardOnlyExperienceType(experienceType);

  // 현장청음: 당일 고정·선수금 0·재고 연결 품목 제거
  useEffect(() => {
    if (!isCardOnly) {
      return;
    }
    const today = dayjs().format('YYYY-MM-DD');
    setValue('basicData.experienceStartAt', today);
    setValue('basicData.experienceEndAt', today);
    setValue('basicData.price', 0);
    setValue('experienceAcceptance.experienceStartAt', today);
    setValue('experienceAcceptance.experienceEndAt', today);

    const list = getValues('itemDataList') ?? [];
    if (list.some((item) => item.inventoryId != null)) {
      setValue(
        'itemDataList',
        list.filter((item) => item.inventoryId == null),
      );
    }
  }, [isCardOnly, setValue, getValues]);

  // 수정 시 기존 파일
  const existingFileList = getValues('existingFileList') as
    | ExperienceFile[]
    | undefined;

  const [signature, setSignature] = useState<File | ExperienceFile | null>(
    existingFileList?.find((f) => f.fileType === 'ACCEPTANCE_SIG') || null,
  );
  const [agentSignature, setAgentSignature] = useState<
    File | ExperienceFile | null
  >(
    existingFileList?.find((f) => f.fileType === 'ACCEPTANCE_AGENT_SIG') ||
      null,
  );

  // 재고 선택 모달 (다중 선택)
  const btnSelectInventory = () => {
    handleModal({
      isOpen: true,
      type: '',
      contents: (
        <InventorySelectInner
          btnSelect2={(dataList: InventoryElementType[]) => {
            if (dataList.length === 0) {
              handleModal({
                isOpen: true,
                contents: '재고를 선택해주세요.',
                type: 'alert',
                depth: 2,
              });
              return;
            }

            const existingList = getValues('itemDataList');
            const newItems = dataList.map((data) => ({
              ...defaultExperienceItem,
              inventoryId: data.inventoryId,
              productId: data.productId,
              productName: data.productName,
              side: data.side ?? '',
              hideSide: data.side ?? '',
              color: data.color ?? '',
              warrantyPeriod: '0',
              payAmount: '0',
              serialNumber: data.serialNumber ?? '',
              inventoryType: data.inventoryType ?? '',
              inventoryTypeName: data.inventoryTypeName ?? '',
            }));

            const itemDataList = [...existingList, ...newItems];
            setValue('itemDataList', itemDataList);

            resetModal(1);
          }}
          selectedInventoryList={itemDataList
            .map((item) => item.inventoryId)
            .filter((id): id is number => id != null)}
        />
      ),
      title: '재고 선택',
      className: 'my_modal',
      modalSize: 'xl',
    });
  };

  // 현장청음 — 상품 마스터만 선택
  const btnSelectProduct = () => {
    handleModal({
      isOpen: true,
      type: '',
      contents: (
        <InventorySelectInner
          btnSelect2={(dataList: InventoryElementType[]) => {
            if (dataList.length === 0) {
              handleModal({
                isOpen: true,
                contents: '상품을 선택해주세요.',
                type: 'alert',
                depth: 2,
              });
              return;
            }

            const existingList = getValues('itemDataList');
            const newItems = dataList.map((data) => ({
              ...defaultExperienceItem,
              inventoryId: null,
              productId: data.productId,
              productName: data.productName,
              side: '',
              hideSide: '',
              color: '',
              warrantyPeriod: '0',
              payAmount: '0',
              serialNumber: '',
              inventoryType: data.inventoryType ?? '',
              inventoryTypeName: '',
            }));

            setValue('itemDataList', [...existingList, ...newItems]);
            resetModal(1);
          }}
          selectedInventoryList={[]}
          hidePriceColumn={true}
          hideRadioButtons={true}
          initialMode="product"
        />
      ),
      title: '제품 선택',
      className: 'my_modal',
      modalSize: 'xl',
    });
  };

  // 재고 없음(선결제) — 상품 마스터만 선택
  const btnNewOrder = () => {
    handleModal({
      isOpen: true,
      type: '',
      contents: (
        <InventorySelectInner
          btnSelect2={(dataList: InventoryElementType[]) => {
            if (dataList.length === 0) {
              handleModal({
                isOpen: true,
                contents: '상품을 선택해주세요.',
                type: 'alert',
                depth: 2,
              });
              return;
            }

            const existingList = getValues('itemDataList');
            const newItems = dataList.map((data) => ({
              ...defaultExperienceItem,
              inventoryId: null,
              productId: data.productId,
              productName: data.productName,
              side: data.side ?? '',
              color: data.color ?? '',
              warrantyPeriod: '0',
              payAmount: '0',
              serialNumber: '',
              inventoryType: data.inventoryType ?? '',
              inventoryTypeName: '',
            }));

            setValue('itemDataList', [...existingList, ...newItems]);
            resetModal(1);
          }}
          selectedInventoryList={itemDataList
            .map((item) => item.inventoryId)
            .filter((id): id is number => id != null)}
          hidePriceColumn={true}
          hideRadioButtons={true}
          initialMode="product"
        />
      ),
      title: '재고 없음(선결제)',
      className: 'my_modal',
      modalSize: 'xl',
    });
  };

  const syncHearingAidFields = () => {
    const list = itemDataList ?? [];

    // 1,2. 목록 스캔해서 가장 앞의 Lt / Rt 찾기
    const ltItem = list.find((item) => item.side === 'Lt');
    const rtItem = list.find((item) => item.side === 'Rt');

    // 현재 값
    const currentLeftSerial = getValues(
      'experienceAcceptance.hearingAidModelLeftSerial',
    );
    const currentRightSerial = getValues(
      'experienceAcceptance.hearingAidModelRightSerial',
    );

    // 3. 필드 세팅 (없으면 자동으로 '' 들어감 → 삭제 대응)
    const newLeftSerial = ltItem?.serialNumber ?? '';
    const newRightSerial = rtItem?.serialNumber ?? '';

    // 불필요한 re-render 방지 (값이 바뀔 때만 set)
    if (currentLeftSerial !== newLeftSerial) {
      setValue(
        'experienceAcceptance.hearingAidModelLeft',
        ltItem?.productName ?? '',
      );
      setValue('experienceAcceptance.hearingAidModelLeftSerial', newLeftSerial);
    }

    if (currentRightSerial !== newRightSerial) {
      setValue(
        'experienceAcceptance.hearingAidModelRight',
        rtItem?.productName ?? '',
      );
      setValue(
        'experienceAcceptance.hearingAidModelRightSerial',
        newRightSerial,
      );
    }
  };

  useEffect(() => {
    syncHearingAidFields();
  }, [itemDataList]);

  // 추가된 상품(재고) 삭제
  const btnDeleteInventory = (idx: number) => {
    const list = getValues('itemDataList').filter((_, idx2) => idx !== idx2);
    setValue('itemDataList', list);
  };

  /** 선결제(재고없음) 행만 바로 아래 복제 */
  const btnCopyInventory = (idx: number) => {
    const list = [...getValues('itemDataList')];
    const cloned = clonePresaleItemRow(list[idx]);
    if (!cloned) {
      return;
    }
    list.splice(idx + 1, 0, cloned);
    setValue('itemDataList', list);
  };

  // T 동의서 파일 관리
  const [acceptanceFile, setAcceptanceFile] = useState<
    File | ExperienceFile | null
  >(existingFileList?.find((f) => f.fileType === 'ACCEPTANCE') || null);
  const acceptanceInputRef = useRef<HTMLInputElement | null>(null);

  // 신분증 사본 파일 관리
  const [idcopyFile, setIdcopyFile] = useState<File | ExperienceFile | null>(
    existingFileList?.find((f) => f.fileType === 'IDCOPY') || null,
  );
  const idcopyInputRef = useRef<HTMLInputElement | null>(null);

  // 공통 핸들러
  const handleUpload = (ref: React.RefObject<HTMLInputElement | null>) => {
    ref.current?.click();
  };

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    fieldName: 'acceptance' | 'idcopy',
    setFile: React.Dispatch<React.SetStateAction<File | ExperienceFile | null>>,
  ) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const file = e.target.files[0];

    setFile(file);
    setValue(fieldName, file);

    if (fieldName === 'acceptance') {
      setValue('basicData.acceptanceRemoveFlag', false);
    }
    if (fieldName === 'idcopy') {
      setValue('basicData.idcopyRemoveFlag', false);
    }

    e.target.value = '';
  };

  const handleRemoveFile = (
    setFile: React.Dispatch<React.SetStateAction<File | ExperienceFile | null>>,
    fieldName: 'acceptance' | 'idcopy',
  ) => {
    setFile(null);
    setValue(fieldName, null);
    if (fieldName === 'acceptance') {
      setValue('basicData.acceptanceRemoveFlag', true);
    }
    if (fieldName === 'idcopy') {
      setValue('basicData.idcopyRemoveFlag', true);
    }
  };

  const setSignatureCallback = (
    file: File | ExperienceFile,
    type: '' | 'agent',
  ) => {
    if (type === '') {
      setSignature(file);
    } else {
      setAgentSignature(file);
    }
  };
  const handleAcceptance = () => {
    handleModal({
      isOpen: true,
      type: '',
      title: 'T 동의정보',
      modalSize: 'xl',
      contents: (
        <ExperienceAcceptanceInner
          form={form as any}
          setSignatureCallback={setSignatureCallback}
        />
      ),
    });
  };

  useEffect(() => {
    if (!getValues('basicData.experienceId')) {
      setValue('basicData.receiptAt', dayjs().format('YYYY-MM-DD'));
    }

    // 동의정보 등록/수정 시 고객 데이터에서 가져와서 디폴트로 설정합니다
    if (customerData) {
      // 이름, 성별, 생년월일, 주소(대표주소), 사용자연락처(대표)
      // 가족연락처, 관계 - 대표 연락처를 제외한 id가 제일 빠른 데이터를 디폴트로 설정합니다.
      // 체험기간 - 기본정보에서 기간으로 입력한 일시를 디폴트로 설정합니다.
      // 보청기모델명, 시리얼번호 - 기본정보에서 입력한 재고를 디폴트로 설정합니다.
      const relationTypeList = [
        '남편',
        '부인',
        '따님',
        '아드님',
        '며느님',
        '사위',
        '아버지',
        '어머니',
      ];
      const address = (customerData.customerAddressList ?? []).find(
        (el: CustomerAddress) => el.defaultFlag,
      )?.address;
      const userTel = (customerData.customerPhoneNumberList ?? []).find(
        (el: CustomerPhoneNumber) => el.defaultFlag,
      )?.number;
      const family = (customerData.customerPhoneNumberList ?? []).filter(
        (el: CustomerPhoneNumber) => !el.defaultFlag,
      )?.[0];

      setValue('experienceAcceptance', {
        ...getValues('experienceAcceptance'),
        name: customerData.customerInfo?.name,
        gender: customerData.customerInfo?.gender,
        birth: customerData.customerInfo?.birth,
        address: address,
        userTel: userTel,
        familyTel: family?.number,
        familyTypeSelect:
          !family?.phoneType || family?.phoneType === ''
            ? ''
            : relationTypeList.includes(family?.phoneType)
              ? family?.phoneType
              : '직접입력',
        familyType: family?.phoneType,
        consenter: customerData.customerInfo?.name,
        writtenAt: dayjs().format('YYYY-MM-DD'),
      });
    }
  }, [setValue, getValues, customerData]);

  useEffect(() => {
    if (signature) {
      setValue('acceptanceSignature', signature as any);
    }
  }, [signature]);

  useEffect(() => {
    if (agentSignature) {
      setValue('acceptanceAgentSignature', agentSignature as any);
    }
  }, [agentSignature]);

  const btnOrders = () => {
    if (franchiseId) {
      const url = `${process.env.PUBLIC_URL}/order/register?f=${franchiseId}`;
      window.open(url, '_blank');
    }
  };

  return (
    <div className="card mycard mt-20px">
      <div className="card-body">
        <div className="d-flex align-items-end justify-content-between mb-15px">
          <div className="table_stats m-0">기본정보</div>
          <button className="btn btn-primary w-80px" onClick={btnOrders}>
            상품 주문
          </button>
        </div>
        <table className="table table-bordered my_table mw-unset">
          <colgroup>
            <col style={{ width: '200px' }} />
            <col />
          </colgroup>
          <tbody>
            {/* 공통 필드 섹션 */}
            <tr>
              <th>
                접수 일시<span className="required">*</span>
              </th>
              <td className="p-5px">
                <SingleDatepicker
                  format={'date'}
                  value={watch('basicData.receiptAt')}
                  onChange={(date) => setValue('basicData.receiptAt', date)}
                />
              </td>
            </tr>
            <tr>
              <th>
                {isCardOnly ? '제품 선택' : '재고 선택'}
                <span className="required">*</span>
              </th>
              <td className="p-5px">
                <div className="d-flex align-items-center gap-2">
                  {isCardOnly ? (
                    <button
                      className="btn btn-light color-3 w-80px btn_sm"
                      onClick={btnSelectProduct}
                    >
                      제품선택
                    </button>
                  ) : (
                    <>
                      <button
                        className="btn btn-light color-3 w-80px btn_sm"
                        onClick={btnSelectInventory}
                      >
                        재고 선택
                      </button>
                      <button
                        className="btn btn-outline-success color-3 btn_sm"
                        onClick={btnNewOrder}
                      >
                        재고없음(선결제)
                      </button>
                    </>
                  )}
                </div>
              </td>
            </tr>
            {!isCardOnly && (
              <tr className="borderline">
                <th>
                  선수금(보증금)<span className="required">*</span>
                </th>
                <td className="p-5px">
                  <div className="d-flex align-items-center gap-5px">
                    <InputNumberUc
                      control={control}
                      name={'basicData.price'}
                      disabled={!!getValues('basicData.experienceId')}
                    />
                    <span className="f-15 color-222">원</span>
                  </div>
                </td>
              </tr>
            )}
            {/* 재고별 필드 섹션 (반복) */}
            {watch('itemDataList').map((itemData, idx) => {
              const isPresale = !watch(`itemDataList.${idx}.inventoryId`);
              const showNoSide =
                watch(`itemDataList.${idx}.hideSide`) === '' ||
                watch(`itemDataList.${idx}.hideSide`) === null ||
                watch(`itemDataList.${idx}.hideSide`) === '-';

              if (isCardOnly) {
                return (
                  <tr key={idx} className="borderline">
                    <th>상품 정보</th>
                    <td className="p-5px">
                      <div className="tokens_outer">
                        <ul className="tokens_list">
                          <li>
                            <div>{itemData.productName}</div>
                            {!itemData.inventoryId && (
                              <button
                                type="button"
                                className="btn btn-light color-2 btn_sm ms-5px"
                                onClick={() => btnCopyInventory(idx)}
                              >
                                복사
                              </button>
                            )}
                            <button
                              className="btn btn-default p-0"
                              onClick={() => btnDeleteInventory(idx)}
                            >
                              <img
                                className="m-0"
                                src={
                                  process.env.PUBLIC_URL +
                                  '/assets/icons/btn_del_send2.png'
                                }
                                alt="삭제"
                              />
                            </button>
                          </li>
                        </ul>
                      </div>
                    </td>
                  </tr>
                );
              }

              return (
                <React.Fragment key={idx}>
                  <tr>
                    <th>상품 정보</th>
                    <td className="p-5px">
                      <div className="tokens_outer">
                        <ul className="tokens_list">
                          <li>
                            <div>{itemData.productName}</div>
                            {!itemData.inventoryId && (
                              <button
                                type="button"
                                className="btn btn-light color-2 btn_sm ms-5px"
                                onClick={() => btnCopyInventory(idx)}
                              >
                                복사
                              </button>
                            )}
                            <button
                              className="btn btn-default p-0"
                              onClick={() => btnDeleteInventory(idx)}
                              // TODO: 임시 disable
                              // disabled={!!getValues('basicData.experienceId')}
                            >
                              <img
                                className="m-0"
                                src={
                                  process.env.PUBLIC_URL +
                                  '/assets/icons/btn_del_send2.png'
                                }
                                alt="삭제"
                              />
                            </button>
                          </li>
                        </ul>
                      </div>
                    </td>
                  </tr>
                  {isPresale ? (
                    <tr>
                      <th>
                        판매 예정액<span className="required">*</span>
                      </th>
                      <td className="p-5px">
                        <div className="d-flex align-items-center gap-5px">
                          <InputNumberUc
                            control={control}
                            name={`itemDataList.${idx}.payAmount`}
                          />
                          <span className="f-15 color-222">원</span>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    <tr className="borderline">
                      <th>
                        재고 구분 / 판매가<span className="required">*</span>
                      </th>
                      <td className="p-5px">
                        <div className="d-flex align-items-center gap-5px">
                          <InputTextareaUc
                            value={itemData.inventoryTypeName || ''}
                            control={control}
                            disabled
                            name={`itemDataList.${idx}.inventoryTypeName`}
                          />
                          <span className="f-15 color-222">/</span>
                          <InputNumberUc
                            control={control}
                            name={`itemDataList.${idx}.payAmount`}
                          />
                          <span className="f-15 color-222">원</span>
                        </div>
                      </td>
                    </tr>
                  )}
                  <tr>
                    <th>시리얼번호</th>
                    <td className="p-5px">
                      <InputTextareaUc
                        control={control}
                        name={`itemDataList.${idx}.serialNumber`}
                        disabled={!watch(`itemDataList.${idx}.inventoryId`)}
                        placeholder={
                          watch(`itemDataList.${idx}.inventoryId`)
                            ? ''
                            : '선결제 품목은 주문 후 수정 가능합니다.'
                        }
                      />
                    </td>
                  </tr>
                  <tr>
                    <th>
                      방향
                      {showNoSide ? '' : <span className="required">*</span>}
                    </th>
                    <td className="p-5px">
                      <div className="d-flex gap-15px">
                        {showNoSide ? (
                          <span className="f-15 color-222">선택없음</span>
                        ) : (
                          <InputRadioUc
                            control={control}
                            name={`itemDataList.${idx}.side`}
                            disabled={!watch(`itemDataList.${idx}.inventoryId`)}
                            options={[
                              {
                                label: '선택',
                                id: `radioSelect${idx}`,
                                value: '',
                                checked:
                                  watch(`itemDataList.${idx}.side`) === '',
                              },
                              {
                                label: 'Rt',
                                id: `radioRt${idx}`,
                                value: 'Rt',
                                checked:
                                  watch(`itemDataList.${idx}.side`) === 'Rt',
                              },
                              {
                                label: 'Lt',
                                id: `radioLt${idx}`,
                                value: 'Lt',
                                checked:
                                  watch(`itemDataList.${idx}.side`) === 'Lt',
                              },
                            ]}
                          />
                        )}
                      </div>
                    </td>
                  </tr>
                  <tr className={isPresale ? 'borderline' : ''}>
                    <th>색상</th>
                    <td className="p-5px">
                      <InputTextareaUc
                        control={control}
                        name={`itemDataList.${idx}.color`}
                        disabled={!watch(`itemDataList.${idx}.inventoryId`)}
                        placeholder={
                          watch(`itemDataList.${idx}.inventoryId`)
                            ? ''
                            : '선결제 품목은 주문 후 수정 가능합니다.'
                        }
                      />
                    </td>
                  </tr>
                  {isPresale && (
                    <tr className="borderline">
                      <th>보증일</th>
                      <td className="p-5px">
                        <div className="d-flex align-items-center gap-10px">
                          <div className="d-flex align-items-center">
                            <InputNumberUc
                              className={'w-280px'}
                              control={control}
                              name={`itemDataList.${idx}.warrantyPeriod`}
                            />
                            <span className="ms-5px">개월</span>
                          </div>
                          |
                          <span className="f-15 color-222">
                            {dayjs(watch('basicData.receiptAt')).isValid()
                              ? dayjs(watch('basicData.receiptAt'))
                                  .add(
                                    Number(
                                      watch(
                                        `itemDataList.${idx}.warrantyPeriod`,
                                      ) ?? 0,
                                    ),
                                    'months',
                                  )
                                  .format('YYYY-MM-DD')
                              : ''}
                          </span>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              );
            })}
            {/* T 구분, T 기간, 코멘트 */}
            <tr className="borderline">
              <th>
                T 구분<span className="required">*</span>
              </th>
              <td className="p-5px">
                <InputSelectUc
                  control={control}
                  name={'basicData.experienceType'}
                >
                  <option value={''} hidden>
                    선택
                  </option>
                  <option value={EXPERIENCE_TYPE.EXP}>T 착용</option>
                  <option value={EXPERIENCE_TYPE.RENT}>대여</option>
                  <option value={EXPERIENCE_TYPE.ONSITE}>현장청음</option>
                </InputSelectUc>
              </td>
            </tr>
            <tr>
              <th>
                T 기간<span className="required">*</span>
              </th>
              <td className="p-5px">
                {isCardOnly ? (
                  <span className="f-15 color-222">
                    {dayjs(watch('basicData.experienceStartAt')).format(
                      'YYYY-MM-DD',
                    )}
                  </span>
                ) : (
                  <RangeDatepicker
                    rangeWrapperClassName={
                      'd-flex align-items-center range_5px'
                    }
                    value={getValues('basicData.experienceStartAt')}
                    valueEnd={getValues('basicData.experienceEndAt')}
                    onChange={(date) => {
                      setValue('basicData.experienceStartAt', date);
                      setValue('experienceAcceptance.experienceStartAt', date);
                    }}
                    onChangeEnd={(date) => {
                      setValue('basicData.experienceEndAt', date);
                      setValue('experienceAcceptance.experienceEndAt', date);
                    }}
                  />
                )}
              </td>
            </tr>
            <tr className="h-85px">
              <th>코멘트</th>
              <td className="p-5px">
                <InputTextareaUc
                  className="h-74px"
                  control={control}
                  name={'basicData.remark'}
                />
              </td>
            </tr>
            {!isCardOnly && (
              <tr>
                <th>T 동의정보</th>
                <td className="p-5px">
                  <div className="flex-center-end">
                    <button
                      className="btn btn-primary color-2 w-80px h-34px"
                      onClick={handleAcceptance}
                    >
                      입력하기
                    </button>
                  </div>
                </td>
              </tr>
            )}
            {/* 파일 업로드 섹션 */}
            {!isCardOnly && acceptanceFile && (
              <tr>
                <th>T 동의서 파일</th>
                <td className="p-5px">
                  <div className="flex-center-between">
                    <div className="d-flex">
                      {acceptanceFile && (
                        <>
                          {'name' in acceptanceFile
                            ? acceptanceFile.name
                            : acceptanceFile.fileOrgName}
                          <button
                            type="button"
                            className="btn btn-default p-0 ms-8px"
                            onClick={() =>
                              handleRemoveFile(setAcceptanceFile, 'acceptance')
                            }
                          >
                            <img
                              src={
                                process.env.PUBLIC_URL +
                                '/assets/icons/icon_btn_del_file.svg'
                              }
                              alt="삭제"
                            />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </td>
              </tr>
            )}
            {!isCardOnly && (
              <tr>
                <th>신분증 사본</th>
                <td className="p-5px">
                  <div className="flex-center-between">
                    <div className="d-flex">
                      {idcopyFile && (
                        <>
                          {'name' in idcopyFile
                            ? idcopyFile.name
                            : idcopyFile.fileOrgName}
                          <button
                            type="button"
                            className="btn btn-default p-0 ms-8px"
                            onClick={() =>
                              handleRemoveFile(setIdcopyFile, 'idcopy')
                            }
                          >
                            <img
                              src={
                                process.env.PUBLIC_URL +
                                '/assets/icons/icon_btn_del_file.svg'
                              }
                              alt="삭제"
                            />
                          </button>
                        </>
                      )}
                    </div>
                    <div className="ms-auto">
                      <button
                        type="button"
                        className="btn btn-light color-2 w-80px btn_sm"
                        onClick={() => handleUpload(idcopyInputRef)}
                      >
                        첨부파일
                      </button>
                      <input
                        type="file"
                        ref={idcopyInputRef}
                        style={{ display: 'none' }}
                        onChange={(e) =>
                          handleFileChange(e, 'idcopy', setIdcopyFile)
                        }
                        multiple
                      />
                    </div>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <div className="flex-center-end mt-20px">
          <button
            className="btn btn-primary color-3 btn_sm w-60px"
            onClick={() => {
              if (itemDataList.length === 0) {
                handleModal({
                  isOpen: true,
                  contents: isCardOnly
                    ? '상품을 선택해주세요.'
                    : '판매 품목을 추가해주세요.',
                  type: 'alert',
                  depth: 2,
                });

                return;
              }

              if (!isCardOnly) {
                const payAmountSum = itemDataList.reduce(
                  (acc, cur) =>
                    acc +
                    (isNaN(Number(cur.payAmount)) ? 0 : Number(cur.payAmount)),
                  0,
                );

                if (payAmountSum < watch('basicData.price')) {
                  handleModal({
                    isOpen: true,
                    contents: '판매 금액은 보증금보다 커야 합니다.',
                    type: 'alert',
                    depth: 2,
                  });

                  return;
                }
              }

              btnSave();
            }}
          >
            저장
          </button>
          <button
            className="btn btn-light color-4 btn_sm w-60px ms-5px"
            onClick={btnCancel}
          >
            취소
          </button>
        </div>
      </div>
    </div>
  );
}
