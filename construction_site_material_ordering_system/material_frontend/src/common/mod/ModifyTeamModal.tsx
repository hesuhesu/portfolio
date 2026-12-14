import { useForm } from 'react-hook-form';
import { getTeamApi } from '../../api/team';
import { useDeleteTeamId } from '../../hooks/team/useDeleteTeamId';
import { usePutTeamId } from '../../hooks/team/usePutTeamId';
import {
  GetTeamFormList,
  PutTeamIdApiForm,
} from '../../interface/team';
import TotalBtn from '../components/button/TotalBtn';
import { useModal } from '../hooks/useModal';

const isDuplicateTeamName = async (
  siteId: number,
  teamName: string,
  excludeTeamId: number,
) => {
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
    (item: { teamId?: number; teamName?: string }) =>
      item.teamId !== excludeTeamId &&
      (item.teamName ?? '').trim().toLowerCase() === target,
  );
};

const ModifyTeamModal = ({ item }: { item: GetTeamFormList }) => {
  const { handleModal, resetModal } = useModal();

  const { mutate: putTeamId } = usePutTeamId(3);
  const { mutate: deleteTeamId } = useDeleteTeamId(3);

  const { register, handleSubmit, getValues } = useForm<PutTeamIdApiForm>({
    defaultValues: {
      id: item.teamId,
      teamName: item.teamName,
      description: item.description,
    },
  });

  const onSubmit = async (data: PutTeamIdApiForm) => {
    if (data?.teamName === '') {
      handleModal({
        isOpen: true,
        contents: '팀명을 입력해주세요.',
        type: 'alert',
        depth: 3,
      });
      return;
    }

    if (
      item.siteId &&
      (await isDuplicateTeamName(item.siteId, data.teamName, item.teamId))
    ) {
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
      contents: `${data.teamName} 팀을 수정하시겠습니까?`,
      type: 'select',
      depth: 3,
      callback: () => {
        putTeamId(getValues(), {
          onSuccess: (res) => {
            if (String(res?.data?.code) === '0000' && res?.status === 200) {
              resetModal(2);
            }
          },
        });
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
        deleteTeamId(item.teamId, {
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

export default ModifyTeamModal;
