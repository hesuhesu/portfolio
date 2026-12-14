import { useEffect } from 'react';
import { Modal } from 'react-bootstrap';
import { useForm } from 'react-hook-form';
import { useModal } from '../../../common/hooks/useModal';
import {
  defaultPostFranchiseFranchiseIdSttKeyApiForm,
  PostFranchiseFranchiseIdSttKeyApiForm,
} from '../interface/main';
import { useGetFranchiseFranchiseIdSttKey } from '../main/hooks/useGetFranchiseFranchiseIdSttKey';
import { usePostFranchiseFranchiseIdSttKey } from '../main/hooks/usePostFranchiseFranchiseIdSttKey';

/** 가맹점 STT/LLM API 키(ChatGPT·Gemini·Claude) 관리 모달 */
const SttKeyModal = ({ franchiseId }: { franchiseId: number | null }) => {
  const { handleModal, resetModal } = useModal();
  const { handleSubmit, register, reset } =
    useForm<PostFranchiseFranchiseIdSttKeyApiForm>({
      defaultValues: {
        ...defaultPostFranchiseFranchiseIdSttKeyApiForm,
        franchiseId: franchiseId,
      },
    });
  const { data: getFranchiseFranchiseIdSttKey } =
    useGetFranchiseFranchiseIdSttKey(franchiseId);
  const { mutate: postFranchiseFranchiseIdSttKey } =
    usePostFranchiseFranchiseIdSttKey();

  const onSubmit = (data: PostFranchiseFranchiseIdSttKeyApiForm) => {
    if (
      data?.chatgptKey === '' &&
      data?.geminiKey === '' &&
      data?.claudeKey === ''
    ) {
      handleModal({
        isOpen: true,
        title: '오류',
        contents: '키를 하나 이상 입력해주세요.',
        type: 'error',
        depth: 2,
      });
      return;
    }
    postFranchiseFranchiseIdSttKey({ ...data, franchiseId: franchiseId });
  };
  const handleCancel = () => {
    resetModal(1);
  };

  useEffect(() => {
    if (getFranchiseFranchiseIdSttKey) {
      reset({
        franchiseSttKeyId: getFranchiseFranchiseIdSttKey.franchiseSttKeyId,
        franchiseId: getFranchiseFranchiseIdSttKey.franchiseId,
        chatgptKey: getFranchiseFranchiseIdSttKey.chatgptKey ?? '',
        geminiKey: getFranchiseFranchiseIdSttKey.geminiKey ?? '',
        claudeKey: getFranchiseFranchiseIdSttKey.claudeKey ?? '',
      });
    }
  }, [getFranchiseFranchiseIdSttKey, reset]);

  return (
    <>
      <Modal.Body>
        <div className="table_heading mb-15px">STT 키 정보</div>
        <div className="mb-15px">
          <label className="form-label fw-semibold mb-5px">CHAT-GPT 키</label>
          <textarea
            className="form-control"
            rows={3}
            spellCheck={false}
            {...register('chatgptKey')}
          />
        </div>
        <div className="mb-15px">
          <label className="form-label fw-semibold mb-5px">Gemini 키</label>
          <textarea
            className="form-control"
            rows={3}
            spellCheck={false}
            {...register('geminiKey')}
          />
        </div>
        <div>
          <label className="form-label fw-semibold mb-5px">Claude 키</label>
          <textarea
            className="form-control"
            rows={3}
            spellCheck={false}
            {...register('claudeKey')}
          />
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

export default SttKeyModal;
