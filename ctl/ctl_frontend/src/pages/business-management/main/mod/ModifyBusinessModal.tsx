import { Controller, useForm } from 'react-hook-form';
import TotalBtn from '../../../../common/components/button/TotalBtn';
import PhoneNumberInput from '../../../../common/components/basic/PhoneNumberInput';
import { useModal } from '../../../../common/hooks/useModal';
import {
  MAX_BUSINESS_NUMBER_DIGIT_LENGTH,
  MAX_PHONE_DIGIT_LENGTH,
  sanitizeDigitsOnly,
} from '../../../../common/utils/format';
import { usePutCompany } from '../../../../hooks/업체관리/usePutCompany';
import {
  defaultPutCompanyApiForm,
  GetCompanyFormContents,
  PutCompanyApiForm,
} from '../../../../interfaces/업체관리';

const ModifyBusinessModal = ({
  depth,
  getCompanyId,
}: {
  depth: number;
  getCompanyId: GetCompanyFormContents | null;
}) => {
  const { closeModal } = useModal();

  const { control, register, handleSubmit } = useForm<PutCompanyApiForm>({
    defaultValues: {
      ...defaultPutCompanyApiForm,
      id: String(getCompanyId?.id),
      name: getCompanyId?.name ?? '',
      code: getCompanyId?.code ?? '',
      businessNumber: sanitizeDigitsOnly(
        getCompanyId?.businessNumber ?? '',
        MAX_BUSINESS_NUMBER_DIGIT_LENGTH,
      ),
      manager: getCompanyId?.manager ?? '',
      phone: sanitizeDigitsOnly(
        getCompanyId?.phone ?? '',
        MAX_PHONE_DIGIT_LENGTH,
      ),
      email: getCompanyId?.email ?? '',
    },
  });

  const { mutate: putCompany } = usePutCompany();

  // 전체 사용자 1회 조회 — 담당자 검색은 셀렉트 내 클라이언트 필터
  // const { data: getMember } = useGetMember({
  //   ...defaultGetMemberApiForm,
  //   page: '',
  //   size: '',
  // });

  // const memberOptions = useMemo(
  //   () =>
  //     getMember?.contents?.map((member: GetMemberFormContents) => ({
  //       value: String(member.id ?? ''),
  //       label: member.name ?? '',
  //       subLabel: member.position ?? '',
  //       description: [member.department].filter(Boolean).join(' · '),
  //     })) ?? [],
  //   [getMember?.contents],
  // );

  // 취소
  const handleClose = () => closeModal(depth);

  // 저장
  const onSubmit = (data: PutCompanyApiForm) => {
    putCompany(
      { ...data, id: String(data.id) },
      {
        onSuccess: (res) => {
          closeModal(depth);
        },
      },
    );
  };

  return (
    <>
      <section className='modal_body'>
        <div className='grid_2_wrap g-20px'>
          <label className='flex_col g-8px' htmlFor='companyName'>
            <span className='grid_label'>업체명</span>
            <input
              type='text'
              id='companyName'
              {...register('name')}
              className='my_input grid_input'
            />
          </label>
          <label className='flex_col g-8px' htmlFor='code'>
            <span className='grid_label'>코드</span>
            <input
              type='text'
              id='code'
              {...register('code')}
              className='my_input grid_input'
            />
          </label>
          <label className='flex_col g-8px' htmlFor='businessNumber'>
            <span className='grid_label'>사업자번호</span>
            <Controller
              control={control}
              name='businessNumber'
              render={({ field }) => (
                <input
                  type='text'
                  inputMode='numeric'
                  id='businessNumber'
                  className='my_input grid_input'
                  value={field.value ?? ''}
                  onChange={(e) =>
                    field.onChange(
                      sanitizeDigitsOnly(
                        e.target.value,
                        MAX_BUSINESS_NUMBER_DIGIT_LENGTH,
                      ),
                    )
                  }
                  onBlur={field.onBlur}
                  ref={field.ref}
                />
              )}
            />
          </label>
          <label className='flex_col g-8px' htmlFor='manager'>
            <span className='grid_label'>담당자</span>
            <input
              type='text'
              id='manager'
              {...register('manager')}
              className='my_input grid_input'
            />
            {/* <CustomInputSelectUc
              control={control}
              name='manager'
              className='h-36px'
              options={memberOptions}
              placeholder='담당자 선택'
              single
              searchOnSubmit
              multiClassName='h-36px'
              popupZIndex={1200}
            /> */}
          </label>
          <label className='flex_col g-8px' htmlFor='phone'>
            <span className='grid_label'>연락처</span>
            <PhoneNumberInput
              control={control}
              name='phone'
              id='phone'
              className='my_input grid_input'
            />
          </label>
          <label className='flex_col g-8px' htmlFor='email'>
            <span className='grid_label'>이메일</span>
            <input
              type='email'
              id='email'
              {...register('email')}
              className='my_input grid_input'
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
            onClick={handleSubmit(onSubmit)}
          />
        </div>
      </footer>
    </>
  );
};

export default ModifyBusinessModal;
