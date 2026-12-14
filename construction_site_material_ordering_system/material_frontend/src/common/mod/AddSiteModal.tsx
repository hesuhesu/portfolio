import { useForm } from 'react-hook-form';
import { usePostSite } from '../../hooks/site/usePostSite';
import { defaultPostSiteApiForm, PostSiteApiForm } from '../../interface/site';
import TotalBtn from '../components/button/TotalBtn';
import { useDaumPostcode } from '../hooks/useDaumPostCode';
import { useModal } from '../hooks/useModal';

const AddSiteModal = ({ companyId }: { companyId: number }) => {
  const { handleModal, resetModal } = useModal();
  const { mutate: postSite } = usePostSite(3);

  const { register, handleSubmit, getValues, watch, control } =
    useForm<PostSiteApiForm>({
      defaultValues: { ...defaultPostSiteApiForm, companyId: companyId },
    });

  const openPostcode = useDaumPostcode({
    control,
    fieldMap: {
      postCode: 'zipcode', // 원하는 폼 이름
      address: 'address', // 원하는 폼 이름
    },
  });

  const onSubmit = (data: PostSiteApiForm) => {
    if (data?.siteName === '') {
      handleModal({
        isOpen: true,
        contents: '현장명을 입력해주세요.',
        type: 'alert',
        depth: 3,
      });
      return;
    }
    handleModal({
      isOpen: true,
      contents: `${data.siteName} 현장을 추가하시겠습니까?`,
      type: 'select',
      depth: 3,
      callback: () => {
        postSite(getValues(), {
          onSuccess: (res) => {
            if (String(res?.data?.code) === '0000' && res?.status === 200) {
              resetModal(2);
              resetModal(1);
            }
          },
        });
      },
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <section className='modal_body'>
        <label>현장명</label>
        <input
          type='text'
          className='my_input mb-12px mt-5px'
          placeholder='현장명을 입력해주세요.'
          {...register('siteName')}
        />
        {/* <input
          type='text'
          className='my_input mb-12px'
          placeholder='담당자를 입력해주세요.'
          {...register('managers')}
        /> */}
        <label>주소 검색</label>
        <div className='mt-5px' style={{ display: 'flex', gap: '8px' }}>
          <input
            type='text'
            className='my_input mb-12px'
            value={watch('zipcode')}
            disabled
          />
          <TotalBtn
            btnText='주소 찾기'
            className='color1 h-42px'
            onClick={openPostcode}
          />
        </div>
        <label className='mb-5px'>주소</label>
        <input
          type='text'
          className='my_input mb-12px mt-5px'
          value={watch('address')}
          disabled
        />
        <label>상세 주소</label>
        <input
          type='text'
          className='my_input mb-12px mt-5px'
          {...register('addressDetail')}
        />
        <div className='my_textarea_wrap'>
          <label>비고</label>
          <textarea
            className='my_textarea mod mt-5px'
            placeholder='비고'
            style={{ minHeight: '100px' }}
            {...register('description')}
          ></textarea>
        </div>
      </section>
      <footer className='modal_footer'>
        <div className='flex_end'>
          <TotalBtn
            btnText='추가하기'
            className='color3'
            onClick={handleSubmit(onSubmit)}
          />
        </div>
      </footer>
    </form>
  );
};

export default AddSiteModal;
