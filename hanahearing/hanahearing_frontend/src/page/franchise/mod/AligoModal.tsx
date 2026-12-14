import { useEffect } from 'react';
import { Modal } from 'react-bootstrap';
import { useForm } from 'react-hook-form';
import { useModal } from '../../../common/hooks/useModal';
import {
  defaultPostFranchiseFranchiseIdAligoApiForm,
  PostFranchiseFranchiseIdAligoApiForm,
} from '../interface/main';
import { useGetFranchiseFranchiseIdAligo } from '../main/hooks/useGetFranchiseFranchiseIdAligo';
import { usePostFranchiseFranchiseIdAligo } from '../main/hooks/usePostFranchiseFranchiseIdAligo';

const AligoModal = ({ franchiseId }: { franchiseId: number | null }) => {
  const { handleModal, resetModal } = useModal();
  const { handleSubmit, register, reset } =
    useForm<PostFranchiseFranchiseIdAligoApiForm>({
      defaultValues: {
        ...defaultPostFranchiseFranchiseIdAligoApiForm,
        franchiseId: franchiseId,
      },
    });
  const { data: getFranchiseFranchiseIdAligo } =
    useGetFranchiseFranchiseIdAligo(franchiseId);
  const { mutate: postFranchiseFranchiseIdAligo } =
    usePostFranchiseFranchiseIdAligo();

  const onSubmit = (data: PostFranchiseFranchiseIdAligoApiForm) => {
    // 공백은 비움으로 취급. ID/Key 한쪽만 입력된 경우만 오류
    const aligoId = (data?.aligoId ?? '').trim();
    const aligoKey = (data?.aligoKey ?? '').trim();
    if (!!aligoId !== !!aligoKey) {
      handleModal({
        isOpen: true,
        title: '오류',
        contents: 'ID와 Key를 모두 입력하거나, 모두 비워주세요.',
        type: 'error',
        depth: 2,
      });
      return;
    }
    postFranchiseFranchiseIdAligo({ ...data, franchiseId: franchiseId });
  };
  const handleCancel = () => {
    resetModal(1);
  };

  // ✅  초기 값 설정 시 포맷 적용
  useEffect(() => {
    if (getFranchiseFranchiseIdAligo) {
      reset({
        franchiseAligoInfoId: getFranchiseFranchiseIdAligo.franchiseAligoInfoId,
        franchiseId: getFranchiseFranchiseIdAligo.franchiseId,
        aligoId: getFranchiseFranchiseIdAligo.aligoId,
        aligoKey: getFranchiseFranchiseIdAligo.aligoKey,
      });
    }
  }, [getFranchiseFranchiseIdAligo, reset]);

  return (
    <>
      <Modal.Body>
        <div className="table_heading mb-15px">알리고 정보</div>
        <div className="table_scroll">
          <table className="table table-bordered my_table table_detail mw-unset">
            <colgroup>
              <col style={{ width: '200px' }} />
              <col />
            </colgroup>
            <tbody>
              <tr>
                <th>알리고 계정 ID</th>
                <td className="p-5px">
                  <input
                    type="text"
                    className="form-control"
                    {...register('aligoId')}
                  />
                </td>
              </tr>
              <tr>
                <th>알리고 인증 key</th>
                <td className="p-5px">
                  <input
                    type="text"
                    className="form-control"
                    {...register('aligoKey')}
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

export default AligoModal;
