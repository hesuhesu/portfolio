import { ProductManagementModifyType } from '../../interface/detail';
import { useForm, useFormContext } from 'react-hook-form';
import { defaultProductManagementCreateFile } from '../../interface/create';
import { useGetProductListCategory } from '../../list/hooks/useGetProductListCategory';
import { useGetProductListManufacturer } from '../../list/hooks/useGetProductListManufacturer';
import { useGetProductListPlatform } from '../../list/hooks/useGetProductListPlatform';
import useFileUploaderDnd from '../../../../../common/component/file/useFileUploaderDnd';
import React, { useEffect, useRef } from 'react';
import InputSelectUc from '../../../../../common/component/fields/select/InputSelectUc';
import InputTextUc from '../../../../../common/component/fields/text/InputTextUc';
import InputNumberUc from '../../../../../common/component/fields/number/InputNumberUc';
import InputRadioUc from '../../../../../common/component/fields/radio/InputRadioUc';
import dayjs from 'dayjs';
import { useModal } from '../../../../../common/hooks/useModal';
import RangeDatepicker from '../../../../../common/component/datepicker/RangeDatepicker';

interface Props {
  aliasList: string[];
  setAliasList: React.Dispatch<React.SetStateAction<string[]>>;
}

export default function BasicModify({ aliasList, setAliasList }: Props) {
  const { handleModal } = useModal();
  const { control, setValue, watch, reset } =
    useFormContext<ProductManagementModifyType>();

  const watchModifyParam = watch();

  // 제조사 셀렉트 옵션
  const { manufacturerOptionList } = useGetProductListManufacturer(true);

  // 카테고리 셀렉트 옵션
  const { categoryOptionList } = useGetProductListCategory('', true);

  // 플랫폼 셀렉트 옵션
  const { platformOptionList, platformList } = useGetProductListPlatform(
    String(watchModifyParam.manufacturerId ?? ''),
    '',
    true,
  );

  // 대표이미지 업로더
  const { Uploader, files } = useFileUploaderDnd({
    fileDomain: 'product',
    fileList: watchModifyParam.thumbnail ? [watchModifyParam.thumbnail] : [],
    multiple: false,
    accept: 'image/*',
  });

  // 대표이미지 추가 시 입력 데이터의 대표이미지 데이터 동기화
  useEffect(() => {
    const f = files.at(0);
    if (f) {
      setValue('thumbnail', f);
      setValue('thumbnailMetaJson', {
        ...defaultProductManagementCreateFile,
        fileKey: f instanceof File ? '' : f.fileKey,
        fileType: 'THUMBNAIL',
        fileOrgName: f instanceof File ? f.name : f.fileOrgName,
        description: 'temp',
      });
    } else {
      setValue('thumbnail', null);
      setValue('thumbnailMetaJson', null);
    }
  }, [files]);

  // 수정 상태 진입 시 초기화
  useEffect(() => {
    reset();
  }, []);

  // 제조사 변경 시에만 플랫폼·형태·출력 초기화 (마운트 시 기존 값 유지)
  const skipManufacturerResetRef = useRef(true);
  useEffect(() => {
    if (skipManufacturerResetRef.current) {
      skipManufacturerResetRef.current = false;
      return;
    }
    setValue('platformId', 0);
    setValue('hearingAidType', null);
    setValue('hearingAidOutput', null);
    setValue('hearingAidOutputList', []);
  }, [watch('manufacturerId')]);

  // 선택한 플랫폼의 보조금 지원 여부(canSubsidy)를 폼에 반영
  // 플랫폼 마스터의 canSubsidy 가 null/undefined 인 레거시 데이터일 경우 폼을 덮어쓰지 않는다
  // (스키마가 z.boolean() 이라 null 이 들어가면 저장 시 Zod 가 거절함)
  useEffect(() => {
    const pid = watch('platformId');
    if (!pid || (pid as any) === '') return;

    const next = platformList?.find(
      (el: any) => el.platformId == pid,
    )?.canSubsidy;

    if (typeof next === 'boolean') {
      setValue('canSubsidy', next);
    }
  }, [watch('platformId')]);

  const canSubsidyValue = watch('canSubsidy');

  // 추가 검색 키워드 form
  const form = useForm<{ currentAlias: string }>({
    defaultValues: { currentAlias: '' },
  });
  const deleteAlias = (idx: number) => {
    const list = aliasList.filter((_, idx2) => idx !== idx2);

    setAliasList(list);
  };
  const addAlias = () => {
    const str = form.getValues('currentAlias');

    if (str.trim() === '') {
      handleModal({
        isOpen: true,
        type: 'alert',
        contents: '추가할 검색 키워드를 입력해주세요.',
      });

      return;
    }

    setAliasList([...aliasList, form.getValues('currentAlias')]);
    form.setValue('currentAlias', '');
  };

  return (
    <div className="card mycard mb-20px">
      <div className="card-body">
        <div className="d-flex align-items-start justify-content-between mb-20px">
          <h3 className="card_heading">기본정보</h3>
        </div>

        <div className="table_scroll">
          <table className="table table-bordered my_table table_detail">
            <colgroup>
              <col style={{ width: '200px' }} />
              <col style={{ width: '37.5%' }} />
              <col style={{ width: '200px' }} />
              <col />
            </colgroup>
            <tbody>
              <tr>
                <th>
                  상품분류<span className="required">*</span>
                </th>
                <td className="px-6px">
                  <div className="d-flex align-items-center">
                    <InputSelectUc
                      className={'w-300px'}
                      control={control}
                      name={'categoryId'}
                    >
                      {categoryOptionList.map((item) => item)}
                    </InputSelectUc>
                  </div>
                </td>
                <th rowSpan={4}>대표이미지</th>
                <td className="px-6px" rowSpan={4}>
                  <Uploader />
                </td>
              </tr>
              <tr>
                <th>
                  제조사<span className="required">*</span>
                </th>
                <td className="px-6px">
                  <InputSelectUc
                    className={'w-300px'}
                    control={control}
                    name={'manufacturerId'}
                  >
                    {manufacturerOptionList.map((item) => item)}
                  </InputSelectUc>
                </td>
              </tr>
              <tr>
                <th>
                  플랫폼<span className="required">*</span>
                </th>
                <td className="px-6px">
                  <InputSelectUc
                    className={'w-300px'}
                    control={control}
                    name={'platformId'}
                  >
                    {platformOptionList.map((item) => item)}
                  </InputSelectUc>
                </td>
              </tr>
              <tr>
                <th>
                  상품명(한글명)<span className="required">*</span>
                  {/*{watch('productCode') && watch('productCode') !== '' && (
                    <span className="returns_at_txt">(상품코드)</span>
                  )}*/}
                </th>
                <td className="px-6px">
                  <div className="d-flex align-items-center">
                    <InputTextUc
                      className={'w-300px'}
                      control={control}
                      name={'productName'}
                    />
                    <InputTextUc
                      className={'w-285px'}
                      control={control}
                      name={'productNameKor'}
                    />
                    {/*{watch('productCode') && watch('productCode') !== '' && (
                      <span className="returns_at_txt ms-3px">
                        ({watch('productCode')})
                      </span>
                    )}*/}
                  </div>
                </td>
              </tr>
              <tr>
                <th>H본부가</th>
                <td className="px-6px">
                  <div className="d-flex align-items-center">
                    {watch('available') ? (
                      <InputNumberUc
                        className={'w-300px me-5px'}
                        control={control}
                        name={'hqPrice'}
                      />
                    ) : (
                      <input
                        type="text"
                        className="form-control text-end w-300px me-5px"
                        value={0}
                        disabled
                      />
                    )}
                    원
                  </div>
                </td>
                <th>PH지점가</th>
                <td className="px-6px">
                  <div className="d-flex align-items-center">
                    {watch('available') ? (
                      <InputNumberUc
                        className={'w-300px me-5px'}
                        control={control}
                        name={'phPrice'}
                      />
                    ) : (
                      <input
                        type="text"
                        className="form-control text-end w-300px me-5px"
                        value={0}
                        disabled
                      />
                    )}
                    원
                  </div>
                </td>
              </tr>
              <tr>
                <th>S지점가</th>
                <td className="px-6px">
                  <div className="d-flex align-items-center">
                    {watch('available') ? (
                      <InputNumberUc
                        className={'w-300px me-5px'}
                        control={control}
                        name={'newFranchisePrice'}
                      />
                    ) : (
                      <input
                        type="text"
                        className="form-control text-end w-300px me-5px"
                        value={0}
                        disabled
                      />
                    )}
                    원
                  </div>
                </td>
                <th>G지점가</th>
                <td className="px-6px">
                  <div className="d-flex align-items-center">
                    {watch('available') ? (
                      <InputNumberUc
                        className={'w-300px me-5px'}
                        control={control}
                        name={'franchisePrice'}
                      />
                    ) : (
                      <input
                        type="text"
                        className="form-control text-end w-300px me-5px"
                        value={0}
                        disabled
                      />
                    )}
                    원
                  </div>
                </td>
              </tr>
              <tr>
                <th>메디치지점가</th>
                <td className="px-6px">
                  <div className="d-flex align-items-center">
                    {watch('available') ? (
                      <InputNumberUc
                        className={'w-300px me-5px'}
                        control={control}
                        name={'specialPrice1'}
                      />
                    ) : (
                      <input
                        type="text"
                        className="form-control text-end w-300px me-5px"
                        value={0}
                        disabled
                      />
                    )}
                    원
                  </div>
                </td>
                <th>SP2지점가</th>
                <td className="px-6px">
                  <div className="d-flex align-items-center">
                    {watch('available') ? (
                      <InputNumberUc
                        className={'w-300px me-5px'}
                        control={control}
                        name={'specialPrice2'}
                      />
                    ) : (
                      <input
                        type="text"
                        className="form-control text-end w-300px me-5px"
                        value={0}
                        disabled
                      />
                    )}
                    원
                  </div>
                </td>
              </tr>
              <tr>
                <th>S 프로모션가</th>
                <td className="border-0 px-6px">
                  <div className="d-flex align-items-center">
                    {watch('available') ? (
                      <InputNumberUc
                        className={'w-300px me-5px'}
                        control={control}
                        name={'promotionPrice'}
                      />
                    ) : (
                      <input
                        type="text"
                        className="form-control text-end w-300px me-5px"
                        value={0}
                        disabled
                      />
                    )}
                    원
                  </div>
                </td>
                <th>S 프로모션 여부</th>
                <td className="border-0 px-6px">
                  <div className="d-flex gap-18px">
                    {watch('available') ? (
                      <InputRadioUc
                        control={control}
                        name={'isPromotion'}
                        options={[
                          {
                            label: 'S 프로모션',
                            id: 'flexCheckDefault1',
                            value: true,
                            checked: !!watchModifyParam.isPromotion,
                          },
                          {
                            label: '종료',
                            id: 'flexCheckDefault2',
                            value: false,
                            checked: !watchModifyParam.isPromotion,
                          },
                        ]}
                      />
                    ) : (
                      <InputRadioUc
                        control={control}
                        name={'isPromotion'}
                        options={[
                          {
                            label: 'S 프로모션',
                            id: 'flexCheckDefault1',
                            value: true,
                            checked: false,
                          },
                          {
                            label: '종료',
                            id: 'flexCheckDefault2',
                            value: false,
                            checked: true,
                          },
                        ]}
                        disabled
                      />
                    )}
                  </div>
                </td>
              </tr>
              <tr>
                <th>S 프로모션 적용기간</th>
                <td className="px-6px" colSpan={3}>
                  <div className="frm_row mb-0">
                    <RangeDatepicker
                      rangeWrapperClassName={
                        'd-flex align-items-center range_5px w-fit'
                      }
                      className={'w-135px'}
                      classNameEnd={'w-135px'}
                      showButtons={false}
                      value={
                        (watchModifyParam.promotionStartDate ?? '') as string
                      }
                      valueEnd={
                        (watchModifyParam.promotionEndDate ?? '') as string
                      }
                      max={
                        (watchModifyParam.promotionEndDate ?? undefined) as
                          | string
                          | undefined
                      }
                      minEnd={
                        (watchModifyParam.promotionStartDate ?? undefined) as
                          | string
                          | undefined
                      }
                      onChange={(date) =>
                        setValue(
                          'promotionStartDate',
                          date?.trim() ? date : null,
                        )
                      }
                      onChangeEnd={(date) =>
                        setValue('promotionEndDate', date?.trim() ? date : null)
                      }
                      disabled={
                        !watch('available') || !watchModifyParam.isPromotion
                      }
                      disabledEnd={
                        !watch('available') || !watchModifyParam.isPromotion
                      }
                    />
                  </div>
                </td>
              </tr>
              <tr>
                <th>H 프로모션가</th>
                <td className="border-0 px-6px">
                  <div className="d-flex align-items-center">
                    {watch('available') ? (
                      <InputNumberUc
                        className={'w-300px me-5px'}
                        control={control}
                        name={'manufacturerPromotionPrice'}
                      />
                    ) : (
                      <input
                        type="text"
                        className="form-control text-end w-300px me-5px"
                        disabled
                        value={0}
                      />
                    )}
                    원
                  </div>
                </td>
                <th>H 프로모션 여부</th>
                <td className="border-0 px-6px">
                  <div className="d-flex gap-18px">
                    {watch('available') ? (
                      <InputRadioUc
                        control={control}
                        name={'isManufacturerPromotion'}
                        options={[
                          {
                            label: 'H 프로모션',
                            id: 'flexCheckManufacturer1',
                            value: true,
                            checked: !!watchModifyParam.isManufacturerPromotion,
                          },
                          {
                            label: '종료',
                            id: 'flexCheckManufacturer2',
                            value: false,
                            checked: !watchModifyParam.isManufacturerPromotion,
                          },
                        ]}
                      />
                    ) : (
                      <InputRadioUc
                        control={control}
                        name={'isManufacturerPromotion'}
                        options={[
                          {
                            label: 'H 프로모션',
                            id: 'flexCheckManufacturer1',
                            value: true,
                            checked: false,
                          },
                          {
                            label: '종료',
                            id: 'flexCheckManufacturer2',
                            value: false,
                            checked: true,
                          },
                        ]}
                        disabled
                      />
                    )}
                  </div>
                </td>
              </tr>
              <tr>
                <th>H 프로모션 적용기간</th>
                <td className="px-6px" colSpan={3}>
                  <div className="frm_row mb-0">
                    <RangeDatepicker
                      rangeWrapperClassName={
                        'd-flex align-items-center range_5px w-fit'
                      }
                      className={'w-135px'}
                      classNameEnd={'w-135px'}
                      showButtons={false}
                      value={
                        (watchModifyParam.manufacturerPromotionStartDate ??
                          '') as string
                      }
                      valueEnd={
                        (watchModifyParam.manufacturerPromotionEndDate ??
                          '') as string
                      }
                      max={
                        (watchModifyParam.manufacturerPromotionEndDate ??
                          undefined) as string | undefined
                      }
                      minEnd={
                        (watchModifyParam.manufacturerPromotionStartDate ??
                          undefined) as string | undefined
                      }
                      onChange={(date) =>
                        setValue(
                          'manufacturerPromotionStartDate',
                          date?.trim() ? date : null,
                        )
                      }
                      onChangeEnd={(date) =>
                        setValue(
                          'manufacturerPromotionEndDate',
                          date?.trim() ? date : null,
                        )
                      }
                      disabled={
                        !watch('available') ||
                        !watchModifyParam.isManufacturerPromotion
                      }
                      disabledEnd={
                        !watch('available') ||
                        !watchModifyParam.isManufacturerPromotion
                      }
                    />
                  </div>
                </td>
              </tr>
              <tr>
                <th>자사상품 여부</th>
                <td className="px-6px">
                  <div className="d-flex gap-18px">
                    <InputRadioUc
                      control={control}
                      name={'ownBrand'}
                      options={[
                        {
                          label: '자사상품',
                          id: 'flexCheckDefault3',
                          value: true,
                          checked: !!watchModifyParam.ownBrand,
                        },
                        {
                          label: '자사상품 아님',
                          id: 'flexCheckDefault4',
                          value: false,
                          checked: !watchModifyParam.ownBrand,
                        },
                      ]}
                    />
                  </div>
                </td>
                <th>판매상태</th>
                <td className="px-6px">
                  <div className="d-flex gap-18px">
                    <InputRadioUc
                      control={control}
                      name={'available'}
                      options={[
                        {
                          label: '판매 중',
                          id: 'flexCheckDefault5',
                          value: true,
                          checked: !!watchModifyParam.available,
                        },
                        {
                          label: '단종',
                          id: 'flexCheckDefault6',
                          value: false,
                          checked: !watchModifyParam.available,
                        },
                      ]}
                    />
                  </div>
                </td>
              </tr>
              <tr>
                <th>보조금 지원 여부</th>
                <td className="px-6px">
                  <div className="d-flex gap-18px">
                    <InputRadioUc
                      control={control}
                      name={'canSubsidy'}
                      options={[
                        {
                          label: '지원',
                          id: 'flexCheckDefault9',
                          value: true,
                          checked: !!watchModifyParam.canSubsidy,
                        },
                        {
                          label: '미지원',
                          id: 'flexCheckDefault10',
                          value: false,
                          checked: !watchModifyParam.canSubsidy,
                        },
                      ]}
                    />
                  </div>
                </td>
                <th>영세/과세</th>
                <td className="px-6px">
                  <div className="d-flex gap-18px">
                    <InputRadioUc
                      control={control}
                      name={'taxType'}
                      options={[
                        {
                          label: '영세',
                          id: 'flexCheckDefault7',
                          value: 'Z',
                          checked: watchModifyParam.taxType === 'Z',
                        },
                        {
                          label: '과세',
                          id: 'flexCheckDefault8',
                          value: 'T',
                          checked: watchModifyParam.taxType === 'T',
                        },
                      ]}
                    />
                  </div>
                </td>
              </tr>
              <tr>
                <th>표준코드</th>
                <td className="px-6px">
                  <InputTextUc
                    className={'w-300px'}
                    control={control}
                    name={'stdCode'}
                    readOnly={!canSubsidyValue}
                  />
                </td>
                <th>등록일</th>
                <td>{dayjs().isValid() && dayjs().format('YYYY-MM-DD')}</td>
              </tr>
              <tr>
                <th>주문 필요 여부</th>
                <td className="px-6px">
                  <div className="d-flex gap-18px">
                    <InputRadioUc
                      control={control}
                      name={'orderRequired'}
                      options={[
                        {
                          label: '필요',
                          id: 'orderRequiredYesModify',
                          value: true,
                          checked: watchModifyParam.orderRequired !== false,
                        },
                        {
                          label: '불필요',
                          id: 'orderRequiredNoModify',
                          value: false,
                          checked: watchModifyParam.orderRequired === false,
                        },
                      ]}
                    />
                  </div>
                </td>
                <th></th>
                <td></td>
              </tr>
              <tr>
                <th>추가 검색 키워드</th>
                <td className="px-6px" colSpan={4}>
                  <div className="d-flex align-items-center">
                    <InputTextUc
                      className={'w-150px me-5px'}
                      control={form.control}
                      name={'currentAlias'}
                    />
                    <button
                      className="btn btn_xs w-54px btn-light color-3 px-0 me-5px h-34px"
                      onClick={addAlias}
                    >
                      추가
                    </button>
                    <div className="tokens_outer">
                      <ul className="tokens_list">
                        {(aliasList ?? []).map((el, idx) => (
                          <li>
                            <div>{el}</div>
                            <button
                              className="btn btn-default p-0"
                              onClick={() => deleteAlias(idx)}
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
                    </div>
                  </div>
                </td>
              </tr>
              <tr>
                <th>비고</th>
                <td className="px-6px" colSpan={3}>
                  <InputTextUc
                    className={'w-100'}
                    control={control}
                    name={'remarks'}
                  />
                </td>
              </tr>
              <tr>
                <th>반품가능 개월 수</th>
                <td className="px-6px" colSpan={3}>
                  <InputNumberUc
                    className={'w-100'}
                    control={control}
                    name={'returnableMonths'}
                    textAlign="text-start"
                    thousandSeparator={false}
                    allowNegative={false}
                  />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
