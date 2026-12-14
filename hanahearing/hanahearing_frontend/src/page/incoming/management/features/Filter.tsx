import { useForm } from 'react-hook-form';
import RangeDatepicker from '../../../../common/component/datepicker/RangeDatepicker';
import { GetIncomingApiForm } from '../../interface/management';
import { useEffect } from 'react';

const Filter = ({
  searchParams,
  setSearchParams,
  franchiseId,
  searchParamsNavigation,
}: {
  searchParams: GetIncomingApiForm;
  setSearchParams: React.Dispatch<React.SetStateAction<GetIncomingApiForm>>;
  franchiseId: number | null;
  searchParamsNavigation: (
    path: string,
    queryObj: Partial<Record<string, any>>,
    replace?: boolean,
  ) => any;
}) => {
  const { register, handleSubmit, setValue } = useForm({
    defaultValues: searchParams,
  });

  useEffect(() => {
    if (franchiseId !== null) {
      setValue('franchiseId', franchiseId);
    }
  }, [franchiseId]);

  // URL 쿼리(searchParams)가 바뀌면 폼 입력값도 맞춰 뒤로가기 시 조건을 그대로 복원
  useEffect(() => {
    setValue('franchiseId', searchParams.franchiseId);
    setValue('orderCode', searchParams.orderCode);
    setValue('fromDate', searchParams.fromDate);
    setValue('toDate', searchParams.toDate);
    setValue('keyword', searchParams.keyword);
    setValue('limit', searchParams.limit);
    setValue('pageNo', searchParams.pageNo);
  }, [searchParams, setValue]);

  const onSubmit = (data: GetIncomingApiForm) => {
    searchParamsNavigation(
      'incoming/management',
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
        <div className="d-flex align-items-center justify-content-between">
          <div className="row w-100">
            <div className="col-md-3 col-12">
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
            <div className="col-md-5 col-12">
              <div className="frm_row">
                <label htmlFor="" className="form-label frm_label">
                  입고 기간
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
            <div className="col-md-3 col-12">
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
          </div>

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
