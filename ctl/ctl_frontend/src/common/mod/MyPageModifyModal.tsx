import { useEffect, useMemo, useRef, useState } from 'react';
import CustomSelectUc from '../components/selectbox/CustomSelectUc';
import TotalBtn from '../components/button/TotalBtn';
import DateSinglePicker from '../components/datepicker/DateSinglePicker';
import { useModal } from '../hooks/useModal';
import { useForm } from 'react-hook-form';
import {
  getMemberDepartmentsOption,
  getMemberPositionsOption,
} from '../utils/selectOptionUtils';
import { useGetMemberPositions } from '../../hooks/사용자관리/useGetMemberPositions';
import { useGetMemberDepartments } from '../../hooks/사용자관리/useGetMemberDepartments';
import { jwtInfo } from '../state';
import { useAtomValue } from 'jotai';
import { defaultPutMyApiForm, PutMyApiForm } from '../../interfaces/내정보';
import { buildPutMyFormFromJwt } from '../hooks/buildMyPageForm';
import { formatDisplayDateTime } from '../utils/format';
import { usePutMy } from '../../hooks/내정보/usePutMy';
import PhoneNumberInput from '../components/basic/PhoneNumberInput';
import { formatMemberPhoneForApi } from '../utils/checkValidation';

const MyPageModifyModal = ({ depth }: { depth: number }) => {
  const jwt = useAtomValue(jwtInfo);
  const { closeModal } = useModal();

  const [showPassword, setShowPassword] = useState(false);

  // 직책 조회
  const { data: getMemberPositions } = useGetMemberPositions();
  // 부서 조회
  const { data: getMemberDepartments } = useGetMemberDepartments();

  // 내 정보 수정
  const { mutate: putMy } = usePutMy();

  const positionOptions = useMemo(
    () => getMemberPositionsOption(getMemberPositions),
    [getMemberPositions],
  );
  const departmentOptions = useMemo(
    () => getMemberDepartmentsOption(getMemberDepartments),
    [getMemberDepartments],
  );

  const { control, register, handleSubmit, reset } = useForm<PutMyApiForm>({
    defaultValues: defaultPutMyApiForm,
  });

  // JWT는 부서·직책을 한글명으로 내려주므로, 옵션 로드 후 id로 1회 매칭
  const initialFormSyncedRef = useRef(false);
  useEffect(() => {
    if (!jwt || !getMemberPositions || !getMemberDepartments) return;
    if (initialFormSyncedRef.current) return;

    initialFormSyncedRef.current = true;
    reset(buildPutMyFormFromJwt(jwt, positionOptions, departmentOptions));
  }, [
    jwt,
    getMemberPositions,
    getMemberDepartments,
    positionOptions,
    departmentOptions,
    reset,
  ]);

  const handleClose = () => closeModal(depth);

  const onSubmit = (data: PutMyApiForm) => {
    putMy(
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
          <label className='flex_col g-8px' htmlFor='name'>
            <span className='grid_label'>이름</span>
            <input
              type='text'
              id='name'
              className='my_input grid_input'
              {...register('name')}
            />
          </label>
          <label className='flex_col g-8px' htmlFor='userId'>
            <span className='grid_label'>아이디</span>
            <input
              type='text'
              id='userId'
              className='my_input grid_input'
              value={jwt?.loginId ?? ''}
              readOnly
            />
          </label>
          <div className='flex_col g-8px'>
            <span className='grid_label'>직책</span>
            <CustomSelectUc
              name='positionId'
              control={control}
              options={positionOptions ?? []}
              className='h-36px br-dc'
            />
          </div>
          <div className='flex_col g-8px'>
            <span className='grid_label'>부서</span>
            <CustomSelectUc
              name='departmentId'
              control={control}
              options={departmentOptions ?? []}
              className='h-36px br-dc'
            />
          </div>
          <label className='flex_col g-8px' htmlFor='email'>
            <span className='grid_label'>이메일</span>
            <input
              type='email'
              id='email'
              {...register('email')}
              className='my_input grid_input'
            />
          </label>
          <label className='flex_col g-8px' htmlFor='phone'>
            <span className='grid_label'>전화번호</span>
            <PhoneNumberInput
              control={control}
              name='phone'
              id='phone'
              className='my_input grid_input'
            />
          </label>
          <label className='flex_col g-8px' htmlFor='password'>
            <span className='grid_label'>비밀번호</span>
            <div className='input-group'>
              <input
                id='password'
                {...register('password')}
                className='my_input grid_input pw'
                type={showPassword ? 'text' : 'password'}
                autoComplete='current-password'
              />
              <span
                className='pw_icon'
                role='button'
                tabIndex={0}
                aria-label={showPassword ? '비밀번호 숨기기' : '비밀번호 표시'}
                aria-pressed={showPassword}
                onClick={() => setShowPassword(!showPassword)}
              >
                <img
                  src={
                    showPassword
                      ? `${import.meta.env.VITE_BASE_URL}/assets/icons/pw-closed-icon.svg`
                      : `${import.meta.env.VITE_BASE_URL}/assets/icons/pw-open-icon.svg`
                  }
                  alt={showPassword ? 'Hide password' : 'Show password'}
                />
              </span>
            </div>
          </label>
          <div className='flex_col g-8px'>
            <p className='grid_label'>입사일</p>
            <DateSinglePicker
              inputClassName='single_date'
              disabled
              date={jwt?.joinDate ?? ''}
            />
          </div>
          <label className='flex_col g-8px col_span_2' htmlFor='lastLoginTime'>
            <span className='grid_label'>최근 접속</span>
            <input
              type='text'
              id='lastLoginTime'
              className='my_input grid_input nowrap'
              readOnly
              disabled
              value={formatDisplayDateTime(jwt?.lastLoginTime, '')}
            />
          </label>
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

export default MyPageModifyModal;
