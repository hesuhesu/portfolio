import { useFormContext } from 'react-hook-form';
import RangeDatepicker from '../../../common/component/datepicker/RangeDatepicker';
import { GetRepairFranchiseIdListApiForm } from '../interface/management';
import React, { useEffect } from 'react';
import { useAtomValue } from 'jotai';
import { jwtInfo } from '../../../common/state';
import InputCheckC from '../../../common/component/fields/check/InputCheckC';
import type { FranchiseSelectOption } from '../../../common/component/franchiseSelect/FranchiseSelectForFilter';
import FranchiseSelectForFilter from '../../../common/component/franchiseSelect/FranchiseSelectForFilter';

const Filter = ({
  searchParams,
  setSearchParams,
  searchParamsNavigation,
  getFranchise,
}: {
  searchParams: GetRepairFranchiseIdListApiForm;
  setSearchParams: React.Dispatch<
    React.SetStateAction<GetRepairFranchiseIdListApiForm>
  >;
  searchParamsNavigation: (
    path: string,
    queryObj: Partial<Record<string, unknown>>,
    replace?: boolean,
  ) => void;
  getFranchise?: FranchiseSelectOption[];
}) => {
  const jwt = useAtomValue(jwtInfo);
  const { register, watch, handleSubmit, setValue } =
    useFormContext<GetRepairFranchiseIdListApiForm>();

  const onSubmit = (data: GetRepairFranchiseIdListApiForm) => {
    searchParamsNavigation(
      'repair/management',
      {
        ...data,
        pageNo: 1,
      },
      false,
    );
  };

  useEffect(() => {
    setValue('pageNo', searchParams.pageNo);
  }, [searchParams.pageNo, setValue]);

  // URL 쿼리(searchParams)가 바뀌면 폼 입력값도 맞춰 뒤로가기 시 조건을 그대로 복원
  useEffect(() => {
    setValue('franchiseId', searchParams.franchiseId);
    setValue('repairType', searchParams.repairType);
    setValue('startDate', searchParams.startDate);
    setValue('endDate', searchParams.endDate);
    setValue('keyword', searchParams.keyword);
    setValue('hearingAidInclude', !!searchParams.hearingAidInclude);
    setValue('hearingAidExclude', !!searchParams.hearingAidExclude);
    setValue('limit', searchParams.limit);
    setValue('pageNo', searchParams.pageNo);
  }, [searchParams, setValue]);

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="filter_wrap lbl_120">
        <div className="row gap-1">
          {jwt?.role == '1' && (
            <div className="col-md-3 col-12">
              <FranchiseSelectForFilter
                value={watch('franchiseId') ?? -1}
                onChange={(v) => {
                  setValue('franchiseId', v === -1 ? null : v);
                  void handleSubmit(onSubmit)();
                }}
                franchiseList={getFranchise ?? []}
                label="센터명"
                showAllOption={true}
              />
            </div>
          )}
          <div className="col-md-3 col-12">
            <div className="frm_row">
              <label htmlFor="" className="form-label frm_label w-70px">
                구분
              </label>
              <select
                className="form-select w-200px"
                {...register('repairType')}
                defaultValue={searchParams.repairType || ''}
              >
                <option value="">전체</option>
                <option value="INHOUSE">자사수리</option>
                <option value="FACTORY">제조사수리</option>
              </select>
            </div>
          </div>
          <div className="col-md-5 col-12">
            <div className="frm_row">
              <label htmlFor="" className="form-label frm_label w-70px">
                수리 기간
              </label>
              <RangeDatepicker
                className={'w-135px'}
                classNameEnd={'w-135px'}
                showButtons={true}
                value={searchParams?.startDate}
                valueEnd={searchParams?.endDate}
                onChange={(date) => setValue('startDate', date)}
                onChangeEnd={(date) => setValue('endDate', date)}
              />
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-md-6 col-12">
            <div className="frm_row">
              <label htmlFor="" className="form-label frm_label w-70px">
                검색어
              </label>
              <input
                type="text"
                className="form-control w-200px"
                placeholder="상품명/제조사/고객명"
                {...register('keyword')}
              />
            </div>
          </div>
          <div className="col-md-4 col-12 d-flex justify-content-start align-items-center">
            <InputCheckC
              wrapperClassName={'p-0'}
              options={[
                {
                  label: '보청기',
                  id: 'isPromotionCheck1',
                  checked: !!watch('hearingAidInclude'),
                  clickHandler: (flag) => setValue('hearingAidInclude', flag),
                },
              ]}
            />
            <InputCheckC
              options={[
                {
                  label: '보청기 외',
                  id: 'isPromotionCheck2',
                  checked: !!watch('hearingAidExclude'),
                  clickHandler: (flag) => setValue('hearingAidExclude', flag),
                },
              ]}
            />
          </div>
          <div className="col-md-2 col-12">
            <button
              className="btn btn-success color-2 w-80px btn_sm ms-20px"
              onClick={handleSubmit(onSubmit)}
            >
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
};

export default Filter;
