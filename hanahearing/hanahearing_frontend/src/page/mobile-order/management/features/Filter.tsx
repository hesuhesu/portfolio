import { useForm } from 'react-hook-form';
import RangeDatepicker from '../../../../common/component/datepicker/RangeDatepicker';
import { useEffect } from 'react';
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

  const onSubmit = (data: GetOrdersFranchiseIdListApiForm) => {
    searchParamsNavigation(
      'mobile/order/management',
      {
        ...data,
        pageNo: 1,
      },
      false,
    );
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="filter_wrap mobile_f_wrapper">
        <div className="row">
          <div className="mobile_filter_wrap f-medium">
            <label htmlFor="" className="form-label frm_label">
              주문번호
            </label>
            <input
              type="text"
              className="form-control w-200px"
              {...register('orderCode')}
            />
          </div>

          <div className="mobile_filter_wrap f-medium">
            <label htmlFor="" className="form-label frm_label">
              주문 기간
            </label>
            <RangeDatepicker
              rangeWrapperClassName="mobile-date"
              className={'w-135px'}
              classNameEnd={'w-135px'}
              showButtons={true}
              value={searchParams?.fromDate}
              valueEnd={searchParams?.toDate}
              onChange={(date) => setValue('fromDate', date)}
              onChangeEnd={(date) => setValue('toDate', date)}
            />
          </div>

          <div className="mobile_filter_wrap f-medium">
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
          <div className="mobile_filter_wrap f-medium frm_row d-flex justify-content-end">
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
        </div>

        <div className="frm_row d-flex justify-content-end mt-15px">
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
    </form>
  );
};

export default Filter;
