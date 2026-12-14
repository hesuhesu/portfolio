import { useForm } from 'react-hook-form';
import TotalBtn from '../../../../../common/components/button/TotalBtn';
import { useModal } from '../../../../../common/hooks/useModal';
import { defaultPostTeamApiForm, PostTeamApiForm } from '../../../../../interface/team';
import { useExperiencePostTeam } from '../../_local/worksiteLocalHooks';

const ExperienceAddTeamModal = ({ siteId }: { siteId: number }) => {
  const { handleModal } = useModal();
  const { mutate: postTeam } = useExperiencePostTeam(3);

  const { register, handleSubmit, getValues } = useForm<PostTeamApiForm>({
    defaultValues: { ...defaultPostTeamApiForm, siteId },
  });

  const onSubmit = (data: PostTeamApiForm) => {
    if (data?.teamName === '') {
      handleModal({
        isOpen: true,
        contents: '팀명을 입력해주세요.',
        type: 'alert',
        depth: 3,
      });
      return;
    }
    handleModal({
      isOpen: true,
      contents: `${data.teamName} 팀을 추가하시겠습니까?`,
      type: 'select',
      depth: 3,
      callback: () => {
        postTeam(getValues());
      },
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <section className='modal_body'>
        <input
          type='text'
          className='my_input mb-12px'
          placeholder='팀명을 입력해주세요.'
          {...register('teamName')}
        />
        <div className='my_textarea_wrap'>
          <textarea
            className='my_textarea mod'
            placeholder='비고'
            style={{ minHeight: '100px' }}
            {...register('description')}
          />
        </div>
      </section>
      <footer className='modal_footer'>
        <div className='flex_end'>
          <TotalBtn btnText='추가하기' className='color3' onClick={handleSubmit(onSubmit)} />
        </div>
      </footer>
    </form>
  );
};

export default ExperienceAddTeamModal;
