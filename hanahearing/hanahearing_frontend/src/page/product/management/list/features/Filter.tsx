import { useGetProductListCategory } from '../hooks/useGetProductListCategory';
import { useGetProductListManufacturer } from '../hooks/useGetProductListManufacturer';
import { useGetProductListPlatform } from '../hooks/useGetProductListPlatform';
import { useGetProductListType } from '../hooks/useGetProductListType';
import { useGetProductListOutput } from '../hooks/useGetProductListOutput';
import { ProductManagementListSearchParamType } from '../../interface/list';
import { SubmitHandler, useFormContext } from 'react-hook-form';
import React from 'react';
import InputSelectUc from '../../../../../common/component/fields/select/InputSelectUc';
import InputTextUc from '../../../../../common/component/fields/text/InputTextUc';
import InputCheckUc from '../../../../../common/component/fields/check/InputCheckUc';

interface Props {
  onSubmit: SubmitHandler<ProductManagementListSearchParamType>;
  /** 입고 본부 상품조회 모달: 테두리 없는 filter_modal 스타일만 적용 */
  variant?: 'default' | 'modal';
}

export default function Filter({ onSubmit, variant = 'default' }: Props) {
  const { setValue, control, handleSubmit, watch } =
    useFormContext<ProductManagementListSearchParamType>();
  const watchSearchParam = watch();
  const isPromotionChecked =
    watchSearchParam.isPromotion === true ||
    watchSearchParam.isPromotion === 'true';
  const isSubsidyChecked =
    watchSearchParam.isSubsidy === true ||
    watchSearchParam.isSubsidy === 'true';

  const { manufacturerOptionList } = useGetProductListManufacturer(
    true,
    '전체',
  );

  const { categoryOptionList } = useGetProductListCategory(
    String(watch('manufacturerId') ?? ''),
    true,
    '전체',
  );

  const { platformOptionList } = useGetProductListPlatform(
    String(watch('manufacturerId') ?? ''),
    String(watch('categoryId') ?? ''),
    true,
    '전체',
  );

  const { typeOptionList } = useGetProductListType(
    String(watch('manufacturerId') ?? ''),
    String(watch('categoryId') ?? ''),
    true,
    '전체',
  );

  const { outputOptionList } = useGetProductListOutput(
    String(watch('manufacturerId') ?? ''),
    String(watch('categoryId') ?? ''),
    true,
    '전체',
  );

  return (
    <form
      className={
        variant === 'modal' ? 'filter_wrap filter_modal' : 'filter_wrap'
      }
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className="row">
        <div className="col-12">
          <div className="frm_row">
            <label htmlFor="" className="form-label frm_label">
              분류
            </label>
            <InputSelectUc
              className={'w-135px'}
              control={control}
              name={'manufacturerId'}
              onChange={(e) => {
                const value = e.target.value === '' ? null : e.target.value;
                setValue('manufacturerId', value, { shouldDirty: true });
                setValue('categoryId', null, { shouldDirty: true });
                setValue('platformId', null, { shouldDirty: true });
                setValue('typeValue', null, { shouldDirty: true });
                setValue('outputValue', null, { shouldDirty: true });
              }}
            >
              {manufacturerOptionList.map((item) => item)}
            </InputSelectUc>
            <InputSelectUc
              className={'w-135px ms-5px'}
              control={control}
              name={'categoryId'}
              onChange={(e) => {
                const value = e.target.value === '' ? null : e.target.value;
                setValue('categoryId', value, { shouldDirty: true });
                setValue('platformId', null, { shouldDirty: true });
                setValue('typeValue', null, { shouldDirty: true });
                setValue('outputValue', null, { shouldDirty: true });
              }}
            >
              {categoryOptionList.map((item) => item)}
            </InputSelectUc>
            <InputSelectUc
              className={'w-135px ms-5px'}
              control={control}
              name={'platformId'}
              disabled={
                !watch('manufacturerId') || watch('manufacturerId') == ''
              }
            >
              {platformOptionList.map((item) => item)}
            </InputSelectUc>
            <InputSelectUc
              className={'w-135px ms-5px'}
              control={control}
              name={'typeValue'}
              disabled={
                !watch('manufacturerId') || watch('manufacturerId') == ''
              }
            >
              {typeOptionList.map((item) => item)}
            </InputSelectUc>
            <InputSelectUc
              className={'w-135px ms-5px'}
              control={control}
              name={'outputValue'}
              disabled={
                !watch('manufacturerId') || watch('manufacturerId') == ''
              }
            >
              {outputOptionList.map((item) => item)}
            </InputSelectUc>
            <span className="form-label frm_label ms-20px mb-0 align-self-center">
              보청기 구분
            </span>
            <InputSelectUc
              className={'w-135px ms-5px'}
              control={control}
              name={'chargingType'}
            >
              <option value="">전체</option>
              <option value="CH">충전형</option>
              <option value="BA">배터리형</option>
            </InputSelectUc>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-md-10 col-12">
          <div className="frm_row">
            <label htmlFor="" className="form-label frm_label">
              구분
            </label>
            <InputSelectUc
              className={'w-135px'}
              control={control}
              name={'searchType'}
            >
              <option value={1}>상품명</option>
              <option value={2}>시리얼번호</option>
            </InputSelectUc>
            {watchSearchParam.searchType == 1 && (
              <InputTextUc
                className={'ms-5px w-200px'}
                control={control}
                name={'productName'}
              />
            )}
            {watchSearchParam.searchType == 2 && (
              <InputTextUc
                className={'ms-5px w-200px'}
                control={control}
                name={'serialNumber'}
              />
            )}
            <InputCheckUc
              wrapperClassName={'ms-0'}
              control={control}
              name={'isPromotion'}
              options={[
                {
                  label: 'S 프로모션 조회',
                  id: 'isPromotionCheck1',
                  checked: isPromotionChecked,
                  clickHandler: (flag) => setValue('isPromotion', flag),
                },
              ]}
            />
            <InputCheckUc
              wrapperClassName={'ms-0'}
              control={control}
              name={'isSubsidy'}
              options={[
                {
                  label: '보조금 지원 대상 조회',
                  id: 'isSubsidyCheck1',
                  checked: isSubsidyChecked,
                  clickHandler: (flag) => setValue('isSubsidy', flag),
                },
              ]}
            />
          </div>
        </div>
        <div className="col-md-2 col-12">
          <div className="frm_row d-flex justify-content-end">
            <button className="btn btn-success color-2 w-80px btn_sm ms-20px">
              <img
                src={process.env.PUBLIC_URL + '/assets/icons/icon_search.svg'}
                alt=""
              />
              검색
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}
