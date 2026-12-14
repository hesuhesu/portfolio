import { useForm } from 'react-hook-form';
import TotalBtn from '../../../../common/components/button/TotalBtn';
import CustomSelectUc from '../../../../common/components/selectbox/CustomSelectUc';
import { useModal } from '../../../../common/hooks/useModal';
import {
  getMemberDepartmentsOption,
  getMemberPositionsOption,
} from '../../../../common/utils/selectOptionUtils';
import { useGetMemberDepartments } from '../../../../hooks/사용자관리/useGetMemberDepartments';
import { useGetMemberPositions } from '../../../../hooks/사용자관리/useGetMemberPositions';
import { usePostMember } from '../../../../hooks/사용자관리/usePostMember';
import { PostMemberApiForm } from '../../../../interfaces/사용자관리';
import PhoneNumberInput from '../../../../common/components/basic/PhoneNumberInput';
import { formatMemberPhoneForApi } from '../../../../common/utils/checkValidation';

const AddUserModal = ({ depth }: { depth: number }) => {
  const { closeModal } = useModal();

  const { register, handleSubmit, control, watch, setValue } =
    useForm<PostMemberApiForm>();

  // 직책
  const { data: getMemberPositions } = useGetMemberPositions();
  const positionOptions = getMemberPositionsOption(getMemberPositions);
  // 부서
  const { data: getMemberDepartments } = useGetMemberDepartments();
  const departmentOptions = getMemberDepartmentsOption(getMemberDepartments);
  // 사용자 추가
  const { mutate: postMember } = usePostMember();

  const handleClose = () => closeModal(depth);

  const onSubmit = (data: PostMemberApiForm) => {
    postMember(
      {
        ...data,
        phone: formatMemberPhoneForApi(data.phone ?? ''),
      },
      {
        onSuccess: (res) => {
          closeModal(depth);
        },
      },
    );
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <section className='modal_body'>
        <div className='grid_2_wrap g-20px'>
          <label className='flex_col g-8px' htmlFor='userId'>
            <span className='grid_label'>이메일</span>
            <input
              type='text'
              id='email'
              className='my_input grid_input'
              {...register('email')}
            />
          </label>
          <label className='flex_col g-8px' htmlFor='loginId'>
            <span className='grid_label'>아이디</span>
            <input
              type='text'
              id='loginId'
              className='my_input grid_input'
              {...register('loginId')}
            />
          </label>
          <label className='flex_col g-8px' htmlFor='name'>
            <span className='grid_label'>이름</span>
            <input
              type='text'
              id='name'
              {...register('name')}
              className='my_input grid_input'
            />
          </label>
          <label className='flex_col g-8px' htmlFor='department'>
            <span className='grid_label'>부서</span>
            <CustomSelectUc
              control={control}
              name='departmentId'
              options={departmentOptions ?? []}
              className='h-36px br-dc'
            />
          </label>
          <label className='flex_col g-8px' htmlFor='position'>
            <span className='grid_label'>직책</span>
            <CustomSelectUc
              control={control}
              name='positionId'
              options={positionOptions ?? []}
              className='h-36px br-dc'
            />
          </label>
          <label className='flex_col g-8px' htmlFor='phone'>
            <span className='grid_label'>핸드폰 번호</span>
            <PhoneNumberInput
              control={control}
              name='phone'
              id='phone'
              className='my_input grid_input'
              placeholder='핸드폰 번호를 입력해 주세요.'
            />
          </label>
          {/* <div className='flex_col g-8px'>
            <span className='grid_label'>상태</span>
            <CustomSelectUc
              control={control}
              name='status'
              options={[
                { value: '1', label: '' },
                { value: '2', label: '대기' },
                { value: '3', label: '비활성' },
              ]}
              defaultValue='1'
              className='h-36px br-dc'
            />
          </div> */}
        </div>
      </section>
      <footer className='modal_footer'>
        <div className='flex_row_center flex_end g-10px'>
          <TotalBtn
            btnText='취소'
            className='lightgrey'
            onClick={handleClose}
          />
          <TotalBtn
            btnText='저장'
            className='color1'
            type='submit'
            onClick={handleSubmit(onSubmit)}
          />
        </div>
      </footer>
    </form>
  );
};

export default AddUserModal;
