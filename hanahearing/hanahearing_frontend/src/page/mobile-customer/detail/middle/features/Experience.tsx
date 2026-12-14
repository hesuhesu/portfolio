import { useModal } from '../../../../../common/hooks/useModal';
import { useFormContext } from 'react-hook-form';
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
import { clonePresaleItemRow } from '../../../../customer/detail/middle/utils/clonePresaleItemRow';

interface Props {
  btnSave: () => any;
  btnCancel: () => any;
}

export default function Experience({ btnSave, btnCancel }: Props) {
  const { handleModal, resetModal } = useModal();
  const { watch, control, getValues, setValue } =
    useFormContext<ExperienceType>();

  const experienceType = watch('basicData.experienceType');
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

    const list = getValues('itemDataList') ?? [];
    if (list.some((item) => item.inventoryId != null)) {
      setValue(
        'itemDataList',
        list.filter((item) => item.inventoryId == null),
      );
    }
  }, [isCardOnly, setValue, getValues]);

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

            setValue('itemDataList', [...existingList, ...newItems]);
            resetModal(1);
          }}
          selectedInventoryList={watch('itemDataList')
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
          selectedInventoryList={watch('itemDataList')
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

  // 수정 시 기존 파일
  const existingFileList = getValues('existingFileList') as
    | ExperienceFile[]
    | undefined;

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

  useEffect(() => {
    if (!getValues('basicData.experienceId')) {
      setValue('basicData.receiptAt', dayjs().format('YYYY-MM-DD'));
    }
  }, [setValue, getValues]);

  return (
    <div className="card mycard mt-20px">
      <div className="card-body">
        <div className="table_stats">기본정보</div>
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
                        disabled={!!getValues('basicData.experienceId')}
                      >
                        재고 선택
                      </button>
                      <button
                        className="btn btn-outline-success color-3 btn_sm"
                        onClick={btnNewOrder}
                        disabled={!!getValues('basicData.experienceId')}
                      >
                        재고없음(선결제)
                      </button>
                    </>
                  )}
                </div>
              </td>
            </tr>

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
                            {!getValues('basicData.experienceId') && (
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
                            )}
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
                            {!getValues('basicData.experienceId') && (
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
                            )}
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
                            disabled={getValues('isFirstPaymentDone') === true}
                          />
                          <span className="f-15 color-222">원</span>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    <tr className="borderline">
                      <th>
                        재고 구분 / 선수금<span className="required">*</span>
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
                            disabled={getValues('isFirstPaymentDone') === true}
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
                    onChange={(date) =>
                      setValue('basicData.experienceStartAt', date)
                    }
                    onChangeEnd={(date) =>
                      setValue('basicData.experienceEndAt', date)
                    }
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

            {/* 파일 업로드 섹션 */}
            {!isCardOnly && (
              <tr>
                <th>T 동의서</th>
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
                    <div className="ms-auto">
                      <button
                        type="button"
                        className="btn btn-light color-2 w-80px btn_sm"
                        onClick={() => handleUpload(acceptanceInputRef)}
                      >
                        첨부파일
                      </button>
                      <input
                        type="file"
                        ref={acceptanceInputRef}
                        style={{ display: 'none' }}
                        onChange={(e) =>
                          handleFileChange(e, 'acceptance', setAcceptanceFile)
                        }
                        multiple
                      />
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
            onClick={btnSave}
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
