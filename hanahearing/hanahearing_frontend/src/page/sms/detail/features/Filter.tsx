import { useFormContext } from 'react-hook-form';
import { PostSmsTemplatesListFranchiseIdApiForm } from '../../interface/index';

const Filter = ({
  onSubmit,
}: {
  onSubmit: (data: PostSmsTemplatesListFranchiseIdApiForm) => void;
}) => {
  const { register, handleSubmit } =
    useFormContext<PostSmsTemplatesListFranchiseIdApiForm>();

  return (
    <div className="filter_wrap lbl_120">
      <div className="d-flex align-items-center justify-content-between">
        <div className="row w-100">
          {/* <div className="col-md-4 col-12">
            <div className="frm_row">
              <label htmlFor="" className="form-label frm_label">
                센터명
              </label>
              <select
                className="form-select w-200px"
                {...register('franchiseId')}
              >
                {getFranchise?.map((item) => (
                  <option key={item.franchiseId} value={item.franchiseId}>
                    {item.centerName}
                  </option>
                ))}
              </select>
            </div>
          </div> */}
          <div className="col-md-4 col-12">
            <div className="frm_row">
              <label htmlFor="" className="form-label frm_label">
                유형
              </label>
              <select className="form-select w-200px" {...register('smsType')}>
                <option value={'R'}>예약 확인</option>
                <option value={'D'}>하루 사용 확인</option>
                <option value={'C'}>기기 점검 안내</option>
                <option value={'W'}>보증 만료 안내</option>
                <option value={'N'}>신규 상담 예약</option>
                <option value={'B'}>생일 문자</option>
                <option value={'S'}>만족도 조사</option>
                <option value={'E'}>T 기간 만료 안내</option>
              </select>
            </div>
          </div>
          <div className="col-md-4 col-12">
            <div className="frm_row">
              <label htmlFor="" className="form-label frm_label">
                검색어
              </label>
              <input
                type="text"
                className="form-control w-200px"
                placeholder="문구 제목"
                {...register('keyword')}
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
    </div>
  );
};

export default Filter;
