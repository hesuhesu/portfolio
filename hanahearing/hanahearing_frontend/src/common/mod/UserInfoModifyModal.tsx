import { useAtomValue } from 'jotai';
import { Modal } from 'react-bootstrap';
import { jwtInfo } from '../state';
import { PostUserMyInfoApiForm } from '../types/user';
import { useForm } from 'react-hook-form';
import { usePostUserMyInfo } from '../hooks/usePostUserMyInfo';
import { useModal } from '../hooks/useModal';
import { useAuthReissue } from '../hooks/useAuthReissue';
import UserPasswordChangeModal from './UserPasswordChangeModal';

const UserInfoModifyModal = () => {
  const jwt = useAtomValue(jwtInfo);
  const { handleModal, resetModal } = useModal();
  const { register, handleSubmit } = useForm<PostUserMyInfoApiForm>({
    defaultValues: {
      userId: Number(jwt?.userId),
      name: jwt?.name,
      mobilePhone: jwt?.mobilePhone,
      email: jwt?.email,
    },
  });

  const { mutate: postUserMyInfo } = usePostUserMyInfo({ depth: 4 });
  const { mutate: authReissue } = useAuthReissue(); // 토큰 갱신

  const handleClose = () => resetModal(4);

  // 회원정보 수정 위에 비밀번호 변경 모달 (depth 5)
  const handleOpenPasswordChange = () => {
    handleModal({
      isOpen: true,
      type: '',
      className: 'my_modal',
      title: '비밀번호 변경',
      modalSize: 'md',
      depth: 5,
      contents: <UserPasswordChangeModal modalDepth={5} />,
    });
  };

  const onSubmit = (data: PostUserMyInfoApiForm) => {
    if (!data?.email) {
      handleModal({
        isOpen: true,
        title: '유효성 검사',
        contents: '이메일을 입력해주세요.',
        type: 'error',
      });
      return;
    } else if (!data?.mobilePhone) {
      handleModal({
        isOpen: true,
        title: '유효성 검사',
        contents: '전화번호를 입력해주세요.',
        type: 'error',
      });
      return;
    } else if (!data?.name) {
      handleModal({
        isOpen: true,
        title: '유효성 검사',
        contents: '이름을 입력해주세요.',
        type: 'error',
      });
      return;
    }
    postUserMyInfo(data, {
      onSuccess: (res) => {
        if (String(res?.data?.code) === '0000') {
          authReissue(undefined); // 토큰 재갱신
        }
      },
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
                  <th>이 름</th>
                  <td className="px-5px">
                    <input
                      type="text"
                      className="form-control"
                      {...register('name')}
                    />
                  </td>
                </tr>
                <tr>
                  <th>휴대폰 번호</th>
                  <td className="px-5px">
                    <input
                      type="text"
                      className="form-control"
                      {...register('mobilePhone')}
                    />
                  </td>
                </tr>
                <tr>
                  <th>이메일</th>
                  <td className="px-5px">
                    <input
                      type="text"
                      className="form-control"
                      {...register('email')}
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
            type="button"
            className="btn btn-light color-2 btn_sm w-110px"
            onClick={handleOpenPasswordChange}
          >
            비밀번호 변경
          </button>
          <button
            type="submit"
            className="btn btn-primary color-3 btn_sm w-60px ms-5px"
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

export default UserInfoModifyModal;
