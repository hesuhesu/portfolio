import { Modal } from 'react-bootstrap';
import { useForm } from 'react-hook-form';
import { useModal } from '../hooks/useModal';
import { usePostUserMyPassword } from '../hooks/usePostUserMyPassword';
import { PostChangeMyPasswordApiForm } from '../types/user';

type FormValues = PostChangeMyPasswordApiForm & { confirmPassword: string };

type UserPasswordChangeModalProps = {
  /** 회원정보 수정(4) 위 중첩 시 5 */
  modalDepth?: number;
};

// 로그인 계정 비밀번호 변경 (UserInfoModifyModal과 동일 테이블·버튼 스타일)
const UserPasswordChangeModal = ({
  modalDepth = 5,
}: UserPasswordChangeModalProps) => {
  const { handleModal, resetModal } = useModal();
  const { register, handleSubmit } = useForm<FormValues>({
    defaultValues: {
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    },
  });

  const { mutate: postPassword } = usePostUserMyPassword({
    depth: modalDepth,
  });
  const handleClose = () => resetModal(modalDepth);

  const onSubmit = (data: FormValues) => {
    if (!data.currentPassword) {
      handleModal({
        isOpen: true,
        title: '유효성 검사',
        contents: '현재 비밀번호를 입력해주세요.',
        type: 'error',
        depth: modalDepth,
      });
      return;
    }
    if (!data.newPassword) {
      handleModal({
        isOpen: true,
        title: '유효성 검사',
        contents: '새 비밀번호를 입력해주세요.',
        type: 'error',
        depth: modalDepth,
      });
      return;
    }
    if (data.newPassword !== data.confirmPassword) {
      handleModal({
        isOpen: true,
        title: '유효성 검사',
        contents: '새 비밀번호 확인이 일치하지 않습니다.',
        type: 'error',
        depth: modalDepth,
      });
      return;
    }
    postPassword({
      currentPassword: data.currentPassword,
      newPassword: data.newPassword,
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Modal.Body>
        <div className="d-flex gap-15px">
          <div className="table_scroll">
            <table className="table table-bordered my_table mw-unset">
              <colgroup></colgroup>
              <tbody>
                <tr>
                  <th>현재 비밀번호</th>
                  <td className="px-5px">
                    <input
                      type="password"
                      className="form-control"
                      autoComplete="current-password"
                      {...register('currentPassword')}
                    />
                  </td>
                </tr>
                <tr>
                  <th>새 비밀번호</th>
                  <td className="px-5px">
                    <input
                      type="password"
                      className="form-control"
                      autoComplete="new-password"
                      {...register('newPassword')}
                    />
                  </td>
                </tr>
                <tr>
                  <th>새 비밀번호 확인</th>
                  <td className="px-5px">
                    <input
                      type="password"
                      className="form-control"
                      autoComplete="new-password"
                      {...register('confirmPassword')}
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </Modal.Body>
      <Modal.Footer>
        <div className="d-flex align-items-center m-0">
          <button
            className="btn btn-primary color-3 btn_sm w-60px"
            type="submit"
          >
            저장
          </button>
          <button
            className="btn btn-light color-4 btn_sm w-60px ms-5px"
            type="button"
            onClick={handleClose}
          >
            취소
          </button>
        </div>
      </Modal.Footer>
    </form>
  );
};

export default UserPasswordChangeModal;
