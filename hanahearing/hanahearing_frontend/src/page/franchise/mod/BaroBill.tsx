import { Modal } from 'react-bootstrap';
import { useModal } from '../../../common/hooks/useModal';
import { useForm } from 'react-hook-form';
import {
  defaultPutFranchiseFranchiseIdBarobill,
  PutFranchiseFranchiseIdBarobill,
} from '../interface/main';
import { usePutFranchiseFranchiseIdBarobill } from '../main/hooks/usePutFranchiseFranchiseIdBarobill';
import { useEffect } from 'react';
import { useGetFranchiseFranchiseIdBarobill } from '../main/hooks/useGetFranchiseFranchiseIdBarobill';

const BaroBill = ({ franchiseId }: { franchiseId: number | null }) => {
  const { handleModal, resetModal } = useModal();
  const { handleSubmit, register, reset } =
    useForm<PutFranchiseFranchiseIdBarobill>({
      defaultValues: {
        ...defaultPutFranchiseFranchiseIdBarobill,
        franchiseId: franchiseId,
      },
    });
  const { data: getFranchiseFranchiseIdBarobill } =
    useGetFranchiseFranchiseIdBarobill(franchiseId);
  const { mutate: putFranchiseFranchiseIdBarobill } =
    usePutFranchiseFranchiseIdBarobill();

  const onSubmit = (data: PutFranchiseFranchiseIdBarobill) => {
    if (
      data?.barobillCertKey === '' ||
      data?.barobillCorpNum === '' ||
      data?.barobillContactId === '' ||
      data?.barobillContactName === ''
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
    putFranchiseFranchiseIdBarobill({ ...data, franchiseId });
  };
  const handleCancel = () => {
    resetModal(1);
  };

  // ✅ 1. 포맷 함수
  const formatCorpNum = (value: string) => {
    if (!value) return ''; // ✅ undefined, null, '' 모두 대응

    // 숫자만 남기고 10자 초과 제거
    const numbers = value.replace(/\D/g, '').slice(0, 10);

    if (numbers.length <= 3) {
      return numbers;
    } else if (numbers.length <= 5) {
      return `${numbers.slice(0, 3)}-${numbers.slice(3)}`;
    } else {
      return `${numbers.slice(0, 3)}-${numbers.slice(3, 5)}-${numbers.slice(5)}`;
    }
  };

  // ✅ 2. 초기 값 설정 시 포맷 적용
  useEffect(() => {
    if (getFranchiseFranchiseIdBarobill) {
      reset({
        franchiseId: getFranchiseFranchiseIdBarobill.franchiseId,
        barobillContactId: getFranchiseFranchiseIdBarobill.barobillContactId,
        barobillCorpNum: formatCorpNum(
          getFranchiseFranchiseIdBarobill.barobillCorpNum,
        ),
        barobillCertKey: getFranchiseFranchiseIdBarobill.barobillCertKey,
        barobillContactName:
          getFranchiseFranchiseIdBarobill.barobillContactName,
      });
    }
  }, [getFranchiseFranchiseIdBarobill, reset]);

  return (
    <>
      <Modal.Body>
        <div className="table_heading mb-15px">바로빌 정보</div>
        <div className="table_scroll">
          <table className="table table-bordered my_table table_detail mw-unset">
            <colgroup>
              <col style={{ width: '200px' }} />
              <col />
            </colgroup>
            <tbody>
              <tr>
                <th>바로빌 계정 ID</th>
                <td className="p-5px">
                  <input
                    type="text"
                    className="form-control"
                    {...register('barobillContactId')}
                  />
                </td>
              </tr>
              <tr>
                <th>바로빌 담당자명</th>
                <td className="p-5px">
                  <input
                    type="text"
                    className="form-control"
                    {...register('barobillContactName')}
                  />
                </td>
              </tr>
              <tr>
                <th>사업자 번호</th>
                <td className="p-5px">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="123-45-67890 형식"
                    {...register('barobillCorpNum', {
                      onChange: (e) => {
                        const formatted = formatCorpNum(e.target.value);
                        e.target.value = formatted;
                      },
                    })}
                  />
                </td>
              </tr>
              <tr>
                <th>바로빌 운영서버 인증 키</th>
                <td className="p-5px">
                  <input
                    type="text"
                    className="form-control"
                    {...register('barobillCertKey')}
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

export default BaroBill;
