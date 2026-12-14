import { useForm } from 'react-hook-form';
import { usePostSiteEnterSite } from '../../hooks/site/usePostSiteEnterSite';
import { GetSiteFormList } from '../../interface/site';
import TeamSearchModal from '../../page/desktop/login/selected-worksite/mod/TeamSearchModal';
import { useModal } from '../hooks/useModal';

const SelectAuthModal = ({
  item,
  myPageMode,
}: {
  item: GetSiteFormList;
  myPageMode?: boolean;
}) => {
  const { handleModal, resetModal } = useModal();

  const { register, getValues } = useForm<{
    job: string;
    siteId: number | null;
  }>({
    defaultValues: { job: '', siteId: item.siteId ? item.siteId : null },
  });

  const { mutate: postSiteEnterSite } = usePostSiteEnterSite();

  const handleAuth = (authType: 'admin' | 'member') => {
    if (authType === 'member') {
      handleModal({
        isOpen: true,
        className: 'm_sm',
        title: '팀 검색',
        contents: <TeamSearchModal siteId={item.siteId} depth={5} />,
        type: '',
        depth: 4,
      });
      return;
    }
    // 관리자 입장
    handleModal({
      isOpen: true,
      title: '직무입력',
      className: 'p_mb_20',
      contents: (
        <input
          type='text'
          className='my_input'
          placeholder='직무를 입력해주세요.(최대 8글자)'
          {...register('job')}
        />
      ),
      type: 'select',
      callback: () => {
        if (getValues('job').trim() === '') {
          handleModal({
            isOpen: true,
            contents: '직무를 입력해주세요.',
            type: 'alert',
            depth: 4,
          });
          return;
        }
        if (getValues('job').trim().length > 8) {
          handleModal({
            isOpen: true,
            contents: '직무는 최대 8글자까지 입력 가능합니다.',
            type: 'alert',
            depth: 4,
          });
          return;
        }
        postSiteEnterSite({
          siteId: getValues('siteId'),
          job: getValues('job'),
        });
        return;
      },
      depth: 3,
    });
  };

  return (
    <>
      <p className='t-center mod_p mt-24px'>
        팀원은 자재요청만 가능해요!
        <br />
        지급이나 구매, 다양한 데이터를
        <br />
        취급한다면 관리자로 입장하세요!
      </p>
      <div className='login_btns_wrap'>
        <button
          className='login_btn color2 c'
          onClick={() => handleAuth('admin')}
        >
          <span>관리자로 입장</span>
        </button>
        <button
          className='login_btn color1 b'
          onClick={() => handleAuth('member')}
        >
          <span>팀원으로 입장</span>
        </button>
      </div>
    </>
  );
};

export default SelectAuthModal;
