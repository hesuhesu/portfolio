import { useAtomValue } from 'jotai';
import { useForm } from 'react-hook-form';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import { useModal } from '../../../../common/hooks/useModal';
import { jwtInfo, schoolInfo } from '../../../../common/state';
import { usePostAdminHealthMethod } from '../../../../hooks/admin-health-method/usePostAdminHealthMethod';
import {
  PostAdminHealthMethodApiForm,
  PutAdminHealthMethodOidApiForm,
} from '../../../../interface/admin-health-method';

const HealthManagementModal = () => {
  const jwt = useAtomValue(jwtInfo);
  const school = useAtomValue(schoolInfo);

  const { handleModal } = useModal();
  const form = useForm<PutAdminHealthMethodOidApiForm>();

  const { mutate: postAdminHealthMethod } = usePostAdminHealthMethod();

  const onSubmit = (form: PostAdminHealthMethodApiForm) => {
    if (!form?.mainSymptom || !form?.title || !form?.content) {
      if (!form?.mainSymptom || !form?.title || !form?.content) {
        handleModal({
          isOpen: true,
          title: '입력 오류',
          contents: '모든 항목을 입력해주세요.',
          type: 'alert',
          depth: 2,
        });
        return;
      }
    }
    postAdminHealthMethod({
      ...form,
      schoolOid: Number(school?.oid),
      memberOid: Number(jwt?.['1004IlgUserOid']),
    });
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <div className='modal_body'>
        <p className='mini_title mb-10px'>주증상</p>
        <input
          type='text'
          className='my_input mb-20px'
          {...form.register('mainSymptom')}
        />
        <p className='mini_title mb-10px'>건강 관리 법</p>
        <input
          type='text'
          className='my_input mb-10px bold_input'
          {...form.register('title')}
        />
        <div className='textarea_wrap mb-20px'>
          <textarea
            className='my_textarea setting_textarea'
            {...form.register('content')}
          ></textarea>
        </div>
        <div className='flex_end'>
          <TotalBtn
            btnText='저장'
            className='color1 w-92px h-44px'
            onClick={form.handleSubmit(onSubmit)}
          />
        </div>
      </div>
    </form>
  );
};

export default HealthManagementModal;
