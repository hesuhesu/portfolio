import { useEffect } from 'react';
import { Modal } from 'react-bootstrap';
import { useForm } from 'react-hook-form';
import { useModal } from '../../../common/hooks/useModal';
import {
  defaultPostFranchiseStatementApiForm,
  PostFranchiseStatementApiForm,
} from '../interface/main';
import { useGetFranchiseStatement } from '../main/hooks/useGetFranchiseStatement';
import { usePostFranchiseStatement } from '../main/hooks/usePostFranchiseStatement';
import DaumPostUc from '../../../common/component/daumpost/DaumPostUc';

const TaxModal = () => {
  const { handleModal, resetModal } = useModal();
  const { handleSubmit, register, reset, control, watch } =
    useForm<PostFranchiseStatementApiForm>({
      defaultValues: {
        ...defaultPostFranchiseStatementApiForm,
      },
    });
  const { data: getFranchiseStatement } = useGetFranchiseStatement();
  const { mutate: postFranchiseStatement } = usePostFranchiseStatement();

  const onSubmit = (data: PostFranchiseStatementApiForm) => {
    if (
      data?.transactionStatementBasicId === 0 ||
      data?.businessNumber === '' ||
      data?.companyName === '' ||
      data?.representativeName === '' ||
      data?.companyAddress === '' ||
      data?.businessType === '' ||
      data?.businessItem === '' ||
      data?.managerName === '' ||
      data?.connectNo === ''
    ) {
      handleModal({
        isOpen: true,
        title: '오류',
        contents: '모든 정보를 기입해주세요.',
        type: 'error',
        depth: 2,
      });
      return;
    }
    postFranchiseStatement(data);
  };
  const handleCancel = () => {
    resetModal(1);
  };

  // 숫자를 3-2-5 형식으로 자동 포맷팅
  const formatBusinessNumber = (value: string) => {
    const numbers = value.replace(/\D/g, '').slice(0, 10); // 숫자만 추출 + 10자리 제한

    if (numbers.length <= 3) {
      return numbers;
    } else if (numbers.length <= 5) {
      return `${numbers.slice(0, 3)}-${numbers.slice(3)}`;
    } else {
      return `${numbers.slice(0, 3)}-${numbers.slice(3, 5)}-${numbers.slice(5)}`;
    }
  };

  useEffect(() => {
    if (getFranchiseStatement) {
      reset({
        ...getFranchiseStatement,
        businessNumber: formatBusinessNumber(
          getFranchiseStatement.businessNumber,
        ),
      });
    }
  }, [getFranchiseStatement, reset]);

  return (
    <>
      <Modal.Body>
        <div className="table_heading mb-15px">바로빌 정보</div>
        <div className="table_scroll">
          <table className="table table-bordered my_table table_detail mw-unset">
            <colgroup>
              <col style={{ width: '120px' }} />
              <col />
            </colgroup>
            <tbody>
              <tr>
                <th>사업자 번호</th>
                <td className="p-5px">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="123-45-67890 형식"
                    {...register('businessNumber', {
                      onChange: (e) => {
                        e.target.value = formatBusinessNumber(e.target.value);
                      },
                    })}
                  />
                </td>
              </tr>
              <tr>
                <th>회사명</th>
                <td className="p-5px">
                  <input
                    type="text"
                    className="form-control"
                    {...register('companyName')}
                  />
                </td>
              </tr>
              <tr>
                <th>대표자명</th>
                <td className="p-5px">
                  <input
                    type="text"
                    className="form-control"
                    {...register('representativeName')}
                  />
                </td>
              </tr>
              <tr>
                <th>주소</th>
                <td className="p-5px">
                  <div className="d-flex ">
                    <input
                      type="text"
                      className="form-control"
                      {...register('companyAddress')}
                      value={watch('companyAddress')}
                    />
                    <DaumPostUc
                      control={control}
                      zipcodeKeyName={'zipcode'}
                      addressKeyName={'companyAddress'}
                    />
                  </div>
                </td>
              </tr>
              <tr>
                <th>업태</th>
                <td className="p-5px">
                  <input
                    type="text"
                    className="form-control"
                    {...register('businessType')}
                  />
                </td>
              </tr>
              <tr>
                <th>종목</th>
                <td className="p-5px">
                  <input
                    type="text"
                    className="form-control"
                    {...register('businessItem')}
                  />
                </td>
              </tr>
              <tr>
                <th>담당자명</th>
                <td className="p-5px">
                  <input
                    type="text"
                    className="form-control"
                    {...register('managerName')}
                  />
                </td>
              </tr>
              <tr>
                <th>연락처</th>
                <td className="p-5px">
                  <input
                    type="text"
                    className="form-control"
                    {...register('connectNo')}
                  />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Modal.Body>
      <Modal.Footer>
        <button
          className="btn btn-primary color-3 btn_sm w-60px"
          onClick={handleSubmit(onSubmit)}
        >
          저장
        </button>
        <button
          className="btn btn-light color-4 btn_sm w-60px ms-5px"
          onClick={handleCancel}
        >
          취소
        </button>
      </Modal.Footer>
    </>
  );
};

export default TaxModal;
