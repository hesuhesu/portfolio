import { useFormContext } from 'react-hook-form';
import { PostCustomerCustomerIdApiForm } from '../interface';

const Management = () => {
  const { register, setValue, watch } =
    useFormContext<PostCustomerCustomerIdApiForm>();
  const referralSourceDetail = watch('referralSourceDetail');

  return (
    <>
      <div className="myaccordion active">
        <div className="myaccordion_header">
          <div className="card_heading">관리</div>
          <div className="myaccordion_toolbar">
            {/* <button className="btn btn-default p-0 ms-10px">
              <img
                className="m-0"
                src={
                  process.env.PUBLIC_URL +
                  '/assets/icons/myaccordion_btn_up.png'
                }
                alt=""
              />
            </button> */}
          </div>
        </div>
        <div className="myaccordion_content light">
          <table className="table table-bordered my_table mw-unset mb-0">
            <colgroup>
              <col style={{ width: '140px' }} />
              <col />
            </colgroup>
            <tbody>
              <tr>
                <th>이메일</th>
                <td className="p-4px">
                  <input
                    type="text"
                    className="form-control"
                    {...register('email')}
                  />
                </td>
              </tr>
              <tr>
                <th>참고사항</th>
                <td className="p-4px">
                  <input
                    type="text"
                    className="form-control"
                    {...register('remarks')}
                  />
                </td>
              </tr>
              <tr>
                <th>가입경로</th>
                <td className="p-4px">
                  <div className="d-flex">
                    <select
                      className="form-select w-90px"
                      {...register('referralSource')}
                      onChange={(e) =>
                        setValue('referralSourceDetail', e.target.value)
                      }
                      value={referralSourceDetail ?? ''}
                    >
                      <option value="">선택</option>
                      <option value="온라인">온라인</option>
                      <option value="매장">매장</option>
                      <option value="전화상담">전화상담</option>
                      <option value="기타">기타</option>
                    </select>
                    <input
                      type="text"
                      className="form-control ms-5px"
                      {...register('referralSourceDetail')}
                    />
                  </div>
                </td>
              </tr>
              <tr>
                <th>담당매장</th>
                <td className="p-4px">
                  <input
                    type="text"
                    className="form-control"
                    {...register('franchiseName')}
                    disabled
                  />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default Management;
