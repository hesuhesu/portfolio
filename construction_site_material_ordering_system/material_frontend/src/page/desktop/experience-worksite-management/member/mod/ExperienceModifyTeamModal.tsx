import { useForm } from 'react-hook-form';
import TotalBtn from '../../../../../common/components/button/TotalBtn';
import { useModal } from '../../../../../common/hooks/useModal';
import type { GetTeamFormList, PutTeamIdApiForm } from '../../../../../interface/team';
import {
  useExperienceDeleteTeamId,
  useExperiencePutTeamId,
} from '../../_local/worksiteLocalHooks';

const ExperienceModifyTeamModal = ({ item }: { item: GetTeamFormList }) => {
  const { handleModal } = useModal();
  const { mutate: putTeamId } = useExperiencePutTeamId(3);
  const { mutate: deleteTeamId } = useExperienceDeleteTeamId(3);

  const { register, handleSubmit, getValues } = useForm<PutTeamIdApiForm>({
    defaultValues: {
      id: item.teamId,
      teamName: item.teamName,
      description: item.description,
    },
  });

  const onSubmit = (data: PutTeamIdApiForm) => {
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
      contents: `${data.teamName} 팀을 수정하시겠습니까?`,
      type: 'select',
      depth: 3,
      callback: () => {
        putTeamId({ ...getValues(), siteId: item.siteId });
      },
    });
  };

  const handleDeleteTeam = () => {
    handleModal({
      isOpen: true,
      contents: `팀을 삭제하시겠습니까?`,
      type: 'select',
      depth: 3,
      callback: () => {
        deleteTeamId({ siteId: item.siteId, teamId: item.teamId });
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
        <div className='flex_end g-8px'>
          <TotalBtn btnText='삭제' className='red' onClick={handleDeleteTeam} />
          <TotalBtn
            btnText='수정하기'
            className='grey1'
            type='submit'
            onClick={handleSubmit(onSubmit)}
          />
        </div>
      </footer>
    </form>
  );
};

export default ExperienceModifyTeamModal;
