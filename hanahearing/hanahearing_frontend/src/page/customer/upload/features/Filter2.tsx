import dayjs from 'dayjs';
import { useFormContext } from 'react-hook-form';
import RangeDatepicker from '../../../../common/component/datepicker/RangeDatepicker';
import { GetCustomerUploadUnmappedListApiForm } from '../interfaces';

const Filter2 = ({
  onSubmit,
}: {
  onSubmit: (data: GetCustomerUploadUnmappedListApiForm) => void;
}) => {
  const { handleSubmit, watch, setValue } =
    useFormContext<GetCustomerUploadUnmappedListApiForm>();

  return (
    <>
      <form className="filter_wrap lbl_120" onSubmit={handleSubmit(onSubmit)}>
        <div className="d-flex align-items-center justify-content-between">
          <div className="row w-100">
            <div className="col-md-5 col-12">
              <div className="frm_row">
                <label htmlFor="" className="form-label frm_label">
                  기간
                </label>
                <RangeDatepicker
                  format={'date'}
                  className={'w-135px'}
                  classNameEnd={'w-135px'}
                  showButtons={true}
                  value={watch('fromDate')}
                  valueEnd={watch('toDate')}
                  onChange={(date) =>
                    setValue('fromDate', dayjs(date).format('YYYY-MM-DD'))
                  }
                  onChangeEnd={(date) =>
                    setValue('toDate', dayjs(date).format('YYYY-MM-DD'))
                  }
                />
              </div>
            </div>
          </div>

          <div className="d-flex align-items-center justify-content-between">
            <button
              className="btn btn-success color-2 w-80px btn_sm ms-20px px-0"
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
    </>
  );
};

export default Filter2;
