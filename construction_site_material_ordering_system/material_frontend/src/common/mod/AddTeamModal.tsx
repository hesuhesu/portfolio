import { useForm } from 'react-hook-form';
import { getTeamApi } from '../../api/team';
import { usePostTeam } from '../../hooks/team/usePostTeam';
import { defaultPostTeamApiForm, PostTeamApiForm } from '../../interface/team';
import TotalBtn from '../components/button/TotalBtn';
import { useModal } from '../hooks/useModal';

const isDuplicateTeamName = async (siteId: number, teamName: string) => {
  const res = await getTeamApi({
    siteId,
    keyword: teamName.trim(),
    limit: 100000,
    pageNo: 1,
    gubun: '1',
  });
  const list = res?.data?.result?.list ?? [];
  const target = teamName.trim().toLowerCase();
  return list.some(
    (item: { teamName?: string }) =>
      (item.teamName ?? '').trim().toLowerCase() === target,
  );
};

const AddTeamModal = ({ siteId }: { siteId: number }) => {
  const { handleModal, resetModal } = useModal();
  const { mutate: postTeam } = usePostTeam(3);

  const { register, handleSubmit, getValues } = useForm<PostTeamApiForm>({
    defaultValues: { ...defaultPostTeamApiForm, siteId: siteId },
  });

  const onSubmit = async (data: PostTeamApiForm) => {
    if (data?.teamName === '') {
      handleModal({
        isOpen: true,
        contents: '팀명을 입력해주세요.',
        type: 'alert',
        depth: 3,
      });
      return;
    }

    if (await isDuplicateTeamName(siteId, data.teamName)) {
      handleModal({
        isOpen: true,
        contents: '이미 등록된 팀명 입니다.',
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
        postTeam(getValues(), {
          onSuccess: (res) => {
            if (String(res?.data?.code) === '0000' && res?.status === 200) {
              resetModal(2);
            }
          },
        });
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

export default AddTeamModal;
