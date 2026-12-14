import { useForm, useFormContext } from 'react-hook-form';
import InputTextUc from '../../../../../common/component/fields/text/InputTextUc';
import InputSelectUc from '../../../../../common/component/fields/select/InputSelectUc';
import { useGetProductListCategory } from '../../list/hooks/useGetProductListCategory';
import { useGetProductListManufacturer } from '../../list/hooks/useGetProductListManufacturer';
import { useGetProductListPlatform } from '../../list/hooks/useGetProductListPlatform';
import InputNumberUc from '../../../../../common/component/fields/number/InputNumberUc';
import InputRadioUc from '../../../../../common/component/fields/radio/InputRadioUc';
import useFileUploaderDnd from '../../../../../common/component/file/useFileUploaderDnd';
import {
  defaultProductManagementCreateFile,
  ProductManagementModifyType,
} from '../../interface/create';
import React, { useEffect } from 'react';
import { useModal } from '../../../../../common/hooks/useModal';
import RangeDatepicker from '../../../../../common/component/datepicker/RangeDatepicker';

interface Props {
  aliasList: string[];
  setAliasList: React.Dispatch<React.SetStateAction<string[]>>;
}

export default function Basic({ aliasList, setAliasList }: Props) {
  const { handleModal } = useModal();
  const { control, setValue, watch } =
    useFormContext<ProductManagementModifyType>();

  const watchCreateParam = watch();

  // 제조사 셀렉트 옵션
  const { manufacturerOptionList } = useGetProductListManufacturer(true);

  // 카테고리 셀렉트 옵션
  const { categoryOptionList } = useGetProductListCategory('', true);

  // 플랫폼 셀렉트 옵션
  const { platformOptionList, platformList } = useGetProductListPlatform(
    String(watch('manufacturerId') ?? ''),
    '',
    true,
  );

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

  // 상품분류에 따라 과세, 영세 타입 조절
  useEffect(() => {
    if (watchCreateParam.categoryId == 1) {
      setValue('taxType', 'Z');
    } else {
      setValue('taxType', 'T');
    }
  }, [watchCreateParam.categoryId]);

  // 대표이미지 업로더
  const { Uploader, files } = useFileUploaderDnd({
    fileDomain: 'product',
    fileList: [],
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
        fileKey: '',
        fileType: 'THUMBNAIL',
        fileOrgName: f instanceof File ? f.name : f.fileOrgName,
        description: 'temp',
      });
    } else {
      setValue('thumbnail', null);
      setValue('thumbnailMetaJson', null);
    }
  }, [files]);

  const canSubsidyValue = watch('canSubsidy');

  // 추가 검색 키워드 입력 form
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
                    disabled={watchCreateParam.manufacturerId === 0}
                  >
                    {platformOptionList.map((item) => item)}
                  </InputSelectUc>
                </td>
              </tr>
              <tr>
                <th>
                  상품명<span className="required">*</span>
                </th>
                <td className="px-6px">
                  <InputTextUc
                    className={'w-300px'}
                    control={control}
                    name={'productName'}
                  />
                </td>
              </tr>
              <tr>
                <th>H본부가</th>
                <td className="px-6px">
                  <div className="d-flex align-items-center">
                    <InputNumberUc
                      className={'w-300px me-5px'}
                      control={control}
                      name={'hqPrice'}
                    />
                    원
                  </div>
                </td>
                <th>PH지점가</th>
                <td className="px-6px">
                  <div className="d-flex align-items-center">
                    <InputNumberUc
                      className={'w-300px me-5px'}
                      control={control}
                      name={'phPrice'}
                    />
                    원
                  </div>
                </td>
              </tr>
              <tr>
                <th>S지점가</th>
                <td className="px-6px">
                  <div className="d-flex align-items-center">
                    <InputNumberUc
                      className={'w-300px me-5px'}
                      control={control}
                      name={'newFranchisePrice'}
                    />
                    원
                  </div>
                </td>
                <th>G지점가</th>
                <td className="px-6px">
                  <div className="d-flex align-items-center">
                    <InputNumberUc
                      className={'w-300px me-5px'}
                      control={control}
                      name={'franchisePrice'}
                    />
                    원
                  </div>
                </td>
              </tr>
              <tr>
                <th>메디치지점가</th>
                <td className="px-6px">
                  <div className="d-flex align-items-center">
                    <InputNumberUc
                      className={'w-300px me-5px'}
                      control={control}
                      name={'specialPrice1'}
                    />
                    원
                  </div>
                </td>
                <th>SP2지점가</th>
                <td className="px-6px">
                  <div className="d-flex align-items-center">
                    <InputNumberUc
                      className={'w-300px me-5px'}
                      control={control}
                      name={'specialPrice2'}
                    />
                    원
                  </div>
                </td>
              </tr>
              <tr>
                <th>S 프로모션가</th>
                <td className="border-0 px-6px">
                  <div className="d-flex align-items-center">
                    <InputNumberUc
                      className={'w-300px me-5px'}
                      control={control}
                      name={'promotionPrice'}
                    />
                    원
                  </div>
                </td>
                <th>S 프로모션 여부</th>
                <td className="border-0 px-6px">
                  <div className="d-flex gap-18px">
                    <InputRadioUc
                      control={control}
                      name={'promotion'}
                      options={[
                        {
                          label: 'S 프로모션',
                          id: 'flexCheckDefault1',
                          value: true,
                          checked: !!watchCreateParam.promotion,
                        },
                        {
                          label: '종료',
                          id: 'flexCheckDefault2',
                          value: false,
                          checked: !watchCreateParam.promotion,
                        },
                      ]}
                    />
                  </div>
                </td>
              </tr>
              <tr>
                <th>S 프로모션 적용기간</th>
                <td className="border-0 px-6px" colSpan={3}>
                  <div className="frm_row mb-0">
                    <RangeDatepicker
                      rangeWrapperClassName={
                        'd-flex align-items-center range_5px w-fit'
                      }
                      className={'w-135px'}
                      classNameEnd={'w-135px'}
                      showButtons={false}
                      value={
                        (watchCreateParam.promotionStartDate ?? '') as string
                      }
                      valueEnd={
                        (watchCreateParam.promotionEndDate ?? '') as string
                      }
                      max={
                        (watchCreateParam.promotionEndDate ?? undefined) as
                          | string
                          | undefined
                      }
                      minEnd={
                        (watchCreateParam.promotionStartDate ?? undefined) as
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
                      disabled={!watchCreateParam.promotion}
                      disabledEnd={!watchCreateParam.promotion}
                    />
                  </div>
                </td>
              </tr>
              <tr>
                <th>H 프로모션가</th>
                <td className="border-0 px-6px">
                  <div className="d-flex align-items-center">
                    <InputNumberUc
                      className={'w-300px me-5px'}
                      control={control}
                      name={'manufacturerPromotionPrice'}
                    />
                    원
                  </div>
                </td>
                <th>H 프로모션 여부</th>
                <td className="border-0 px-6px">
                  <div className="d-flex gap-18px">
                    <InputRadioUc
                      control={control}
                      name={'manufacturerPromotion'}
                      options={[
                        {
                          label: 'H 프로모션',
                          id: 'flexCheckManufacturer1',
                          value: true,
                          checked: !!watchCreateParam.manufacturerPromotion,
                        },
                        {
                          label: '종료',
                          id: 'flexCheckManufacturer2',
                          value: false,
                          checked: !watchCreateParam.manufacturerPromotion,
                        },
                      ]}
                    />
                  </div>
                </td>
              </tr>
              <tr>
                <th>H 프로모션 적용기간</th>
                <td className="border-0 px-6px" colSpan={3}>
                  <div className="frm_row mb-0">
                    <RangeDatepicker
                      rangeWrapperClassName={
                        'd-flex align-items-center range_5px w-fit'
                      }
                      className={'w-135px'}
                      classNameEnd={'w-135px'}
                      showButtons={false}
                      value={
                        (watchCreateParam.manufacturerPromotionStartDate ??
                          '') as string
                      }
                      valueEnd={
                        (watchCreateParam.manufacturerPromotionEndDate ??
                          '') as string
                      }
                      max={
                        (watchCreateParam.manufacturerPromotionEndDate ??
                          undefined) as string | undefined
                      }
                      minEnd={
                        (watchCreateParam.manufacturerPromotionStartDate ??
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
                      disabled={!watchCreateParam.manufacturerPromotion}
                      disabledEnd={!watchCreateParam.manufacturerPromotion}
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
                          checked: !!watchCreateParam.ownBrand,
                        },
                        {
                          label: '자사상품 아님',
                          id: 'flexCheckDefault4',
                          value: false,
                          checked: !watchCreateParam.ownBrand,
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
                          checked: !!watchCreateParam.available,
                        },
                        {
                          label: '단종',
                          id: 'flexCheckDefault6',
                          value: false,
                          checked: !watchCreateParam.available,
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
                          checked: !!watchCreateParam.canSubsidy,
                        },
                        {
                          label: '미지원',
                          id: 'flexCheckDefault10',
                          value: false,
                          checked: !watchCreateParam.canSubsidy,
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
                          checked: watchCreateParam.taxType === 'Z',
                        },
                        {
                          label: '과세',
                          id: 'flexCheckDefault8',
                          value: 'T',
                          checked: watchCreateParam.taxType === 'T',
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
                <th></th>
                <td></td>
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
                          id: 'orderRequiredYes',
                          value: true,
                          checked: watchCreateParam.orderRequired !== false,
                        },
                        {
                          label: '불필요',
                          id: 'orderRequiredNo',
                          value: false,
                          checked: watchCreateParam.orderRequired === false,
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
                        {aliasList.map((el, idx) => (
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
