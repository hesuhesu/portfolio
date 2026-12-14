import { Modal } from 'react-bootstrap';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useModal } from '../../../common/hooks/useModal';
import {
  defaultPostFranchiseUserApiForm,
  PostFranchiseUserApiForm,
} from '../interface/main';
import { usePostFranchiseUser } from '../main/hooks/usePostFranchiseUser';
import ManufacturerSelector from '../../../common/component/manufacturer/ManufacturerSelector';

const UserAddModal = () => {
  const { handleModal, resetModal } = useModal();
  const { register, handleSubmit, watch, setValue } =
    useForm<PostFranchiseUserApiForm>({
      defaultValues: defaultPostFranchiseUserApiForm,
    });
  const { mutate: postFranchiseUser } = usePostFranchiseUser();
  const [manufacturerIds, setManufacturerIds] = useState<(number | null)[]>([
    null,
  ]);
  const selectedRole = watch('role');

  // 역할이 변경될 때 제조사 선택 초기화
  useEffect(() => {
    if (selectedRole !== '4') {
      setManufacturerIds([null]);
      setValue('manufacturerIds', []);
    }
  }, [selectedRole, setValue]);

  function validatePassword(pw: string) {
    const regex =
      /^(?![A-Za-z]+$)(?!\d+$)(?![^A-Za-z0-9]+$)[A-Za-z\d!@#$%^&*(),.?":{}|<>]{8,16}$/;
    return regex.test(pw);
  }

  const handleClose = () => resetModal(1);

  const onSubmit = (data: PostFranchiseUserApiForm) => {
    if (!data?.loginId) {
      handleModal({
        isOpen: true,
        title: '유효성 확인',
        contents: '아이디를 입력해주세요.',
        type: 'error',
        depth: 2,
      });
      return;
    } else if (!data?.name) {
      handleModal({
        isOpen: true,
        title: '유효성 확인',
        contents: '이름을 입력해주세요.',
        type: 'error',
        depth: 2,
      });
      return;
    } else if (!data?.password) {
      handleModal({
        isOpen: true,
        title: '유효성 확인',
        contents: '비밀번호를 입력해주세요.',
        type: 'error',
        depth: 2,
      });
      return;
    }

    if (!validatePassword(data?.password)) {
      handleModal({
        isOpen: true,
        title: '유효성 확인',
        contents:
          '비밀번호는 8~16자 영문, 숫자, 특수문자를 2가지 이상 조합하여 사용해야 합니다.',
        type: 'error',
        depth: 2,
      });
      return;
    }

    // 제조사용 역할일 때 제조사 필수 검증
    if (
      data?.role === '4' &&
      (!data?.manufacturerIds || data.manufacturerIds.length === 0)
    ) {
      handleModal({
        isOpen: true,
        title: '유효성 확인',
        contents: '제조사를 선택해주세요.',
        type: 'error',
        depth: 2,
      });
      return;
    }

    postFranchiseUser(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Modal.Body className="">
        <div className="d-flex gap-15px">
          <div className="table_scroll">
            <table className="table table-bordered my_table mw-unset">
              <colgroup></colgroup>
              <tbody>
                <tr>
                  <th>
                    이름<span className="required">*</span>
                  </th>
                  <td className="p-4px">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="이름을 입력해주세요."
                      {...register('name')}
                    />
                  </td>
                </tr>
                <tr>
                  <th>
                    아이디<span className="required">*</span>
                  </th>
                  <td className="p-4px">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="아이디를 입력해주세요."
                      {...register('loginId')}
                    />
                  </td>
                </tr>
                <tr>
                  <th>
                    비밀번호<span className="required">*</span>
                  </th>
                  <td className="p-4px">
                    <input
                      type="password"
                      className="form-control"
                      placeholder="8~16자의 영문, 숫자, 특수문자를 2가지 이상 조합하여 사용하세요."
                      {...register('password')}
                    />
                  </td>
                </tr>
                <tr>
                  <th>센터</th>
                  <td className="p-4px ps-10px">본부</td>
                </tr>
                <tr>
                  <th>휴대전화</th>
                  <td className="p-4px">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="ex) 010-1234-5678"
                      {...register('mobilePhone')}
                    />
                  </td>
                </tr>
                <tr>
                  <th>
                    직급<span className="required">*</span>
                  </th>
                  <td className="p-4px">
                    <select className="form-select" {...register('role')}>
                      <option value="1">본부용</option>
                      <option value="2">가맹점용</option>
                      <option value="4">제조사용</option>
                    </select>
                  </td>
                </tr>
                {selectedRole === '4' && (
                  <tr>
                    <th>
                      제조사<span className="required">*</span>
                    </th>
                    <ManufacturerSelector
                      value={manufacturerIds}
                      onChange={(newValue) => {
                        setManufacturerIds(newValue);
                        const validIds = newValue.filter(
                          (id): id is number => id !== null,
                        );
                        setValue('manufacturerIds', validIds);
                      }}
                      required
                    />
                  </tr>
                )}
                <tr>
                  <th>이메일</th>
                  <td className="p-4px">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="ex) test@naver.com"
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
          <button className="btn btn-primary color-3 btn_sm w-60px">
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

export default UserAddModal;
