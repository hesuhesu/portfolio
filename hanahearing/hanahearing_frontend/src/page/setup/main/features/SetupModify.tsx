import { useForm } from 'react-hook-form';
import {
  GetSystemSettingApiForm,
  PostSystemSettingApiForm,
} from '../../interface/main';
import { usePostSystemSetting } from '../hooks/usePostSystemSetting';
import { useModal } from '../../../../common/hooks/useModal';

const SetupModify = ({
  setSelectTab1Mode,
  getSystemSetting,
}: {
  setSelectTab1Mode: (mode: number) => void;
  getSystemSetting: GetSystemSettingApiForm;
}) => {
  const { handleModal } = useModal();
  const { register, handleSubmit } = useForm<PostSystemSettingApiForm>({
    defaultValues: getSystemSetting,
  });
  const { mutate: postSystemSetting } = usePostSystemSetting();

  const onSubmit = (data: PostSystemSettingApiForm) => {
    postSystemSetting(data, {
      onSuccess: (res) => {
        if (res?.data?.code === '0000') {
          setSelectTab1Mode(1);
          handleModal({
            isOpen: true,
            title: '수정',
            contents: '설정 수정이 완료되었습니다.',
            type: 'confirm',
          });
          return;
        }
        handleModal({
          isOpen: true,
          title: '에러',
          contents: '설정 수정에 실패했습니다.',
          type: 'error',
        });
      },
      onError: (error: any) => {
        handleModal({
          isOpen: true,
          title: '에러',
          contents: '설정 수정에 실패했습니다.',
          type: 'error',
        });
      },
    });
  };
  const handleCancel = () => setSelectTab1Mode(1);

  const renderDayOptions = () =>
    Array.from({ length: 31 }, (_, i) => (
      <option key={i + 1} value={i + 1}>
        {i + 1}
      </option>
    ));
  return (
    <div className="tab-content">
      <div className="card mycard">
        <div className="card-body">
          <div className="table_scroll mb-20px">
            <table className="table table-bordered my_table table_detail">
              <colgroup>
                <col style={{ width: '305px' }} />
                <col />
              </colgroup>
              <tbody>
                <tr>
                  <th>세금계산서 발행일자(예치금)</th>
                  <td>
                    <div className="d-flex align-items-center">
                      매월
                      <select
                        className="form-select w-100px mx-5px"
                        {...register('taxInvoiceIssueDay')}
                      >
                        <option value="">선택</option>
                        {renderDayOptions()}
                      </select>
                      일
                    </div>
                  </td>
                </tr>
                {/* <tr>
                  <th>건강보험공단 팩스 번호</th>
                  <td className="px-5px">
                    <input
                      type="text"
                      className="form-control"
                      {...register('healthInsuranceFax')}
                    />
                  </td>
                </tr> */}
                <tr>
                  <th>카드 수수료</th>
                  <td className="px-5px">
                    <div className="d-flex align-items-center">
                      <input
                        type="text"
                        className="form-control me-5px"
                        {...register('cardFeeRate')}
                      />
                      %
                    </div>
                  </td>
                </tr>
                <tr>
                  <th>청구서 발행일자(세금계산서 발행일자-후입금)</th>
                  <td>
                    <div className="d-flex align-items-center">
                      매월
                      <select
                        className="form-select w-100px mx-5px"
                        {...register('billIssueDay')}
                      >
                        <option value="">선택</option>
                        {renderDayOptions()}
                      </select>
                      일
                    </div>
                  </td>
                </tr>
                <tr>
                  <th>월간 거래명세서 발행일자</th>
                  <td>
                    <div className="d-flex align-items-center">
                      매월
                      <select
                        className="form-select w-100px mx-5px"
                        {...register('monthlyTransactionIssueDay')}
                      >
                        <option value="">선택</option>
                        {renderDayOptions()}
                      </select>
                      일
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="flex-center-end">
            <button
              className="btn btn-primary color-3 w-90px btn_md"
              onClick={handleSubmit(onSubmit)}
            >
              저장
            </button>
            <button
              className="btn btn-light color-4 w-90px btn_md ms-5px"
              onClick={handleCancel}
            >
              취소
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default SetupModify;
