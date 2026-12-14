import { useForm } from 'react-hook-form';
import RangeDatepicker from '../../../../common/component/datepicker/RangeDatepicker';
import React, { useEffect } from 'react';
import { GetOrdersFranchiseIdListApiForm } from '../../interface/management';
import InputCheckC from '../../../../common/component/fields/check/InputCheckC';

const Filter = ({
  searchParams,
  setSearchParams,
  selectfranchiseId,
  searchParamsNavigation,
}: {
  searchParams: GetOrdersFranchiseIdListApiForm;
  setSearchParams: React.Dispatch<
    React.SetStateAction<GetOrdersFranchiseIdListApiForm>
  >;
  selectfranchiseId: number | null;
  searchParamsNavigation: (
    path: string,
    queryObj: Partial<Record<string, any>>,
    replace?: boolean,
  ) => any;
}) => {
  const { register, handleSubmit, setValue, watch } =
    useForm<GetOrdersFranchiseIdListApiForm>({
      defaultValues: searchParams,
    });

  useEffect(() => {
    if (selectfranchiseId !== null) {
      setValue('franchiseId', selectfranchiseId);
    }
  }, [selectfranchiseId]);

  // URL 쿼리(searchParams)가 바뀌면 폼 입력값도 맞춰 뒤로가기 시 조건을 그대로 복원
  useEffect(() => {
    setValue('franchiseId', searchParams.franchiseId);
    setValue('orderCode', searchParams.orderCode);
    setValue('fromDate', searchParams.fromDate);
    setValue('toDate', searchParams.toDate);
    setValue('keyword', searchParams.keyword);
    setValue('hearingAidInclude', !!searchParams.hearingAidInclude);
    setValue('hearingAidExclude', !!searchParams.hearingAidExclude);
  }, [searchParams, setValue]);

  const onSubmit = (data: GetOrdersFranchiseIdListApiForm) => {
    searchParamsNavigation(
      'order/management',
      {
        ...data,
        pageNo: 1,
      },
      false,
    );
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="filter_wrap lbl_120">
        <div className="row">
          <div className="col-md-5 col-12">
            <div className="frm_row">
              <label htmlFor="" className="form-label frm_label">
                주문번호
              </label>
              <input
                type="text"
                className="form-control w-200px"
                {...register('orderCode')}
              />
            </div>
          </div>
          <div className="col-md-7 col-12">
            <div className="frm_row">
              <label htmlFor="" className="form-label frm_label">
                주문 기간
              </label>
              <RangeDatepicker
                className={'w-135px'}
                classNameEnd={'w-135px'}
                showButtons={true}
                value={searchParams?.fromDate}
                valueEnd={searchParams?.toDate}
                onChange={(date) => setValue('fromDate', date)}
                onChangeEnd={(date) => setValue('toDate', date)}
              />
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-md-6 col-12">
            <div className="frm_row">
              <label htmlFor="" className="form-label frm_label">
                검색어
              </label>
              <input
                type="text"
                className="form-control w-200px"
                placeholder="상품명/제조사"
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
              className="btn btn-success color-2 w-80px btn_sm"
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
