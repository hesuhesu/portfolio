import { useEffect, useState } from 'react';
import useGoToNavigation from '../../../../common/hooks/useGoToNavigation';
import { useModal } from '../../../../common/hooks/useModal';
import { useRole } from '../../../../common/hooks/useRole';
import Filter from './features/Filter';
import List from './features/List';

const Main = () => {
  const { role } = useRole();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  const [keyword, setKeyword] = useState<string>('');

  useEffect(() => {
    if (role === 1) {
      handleModal({
        isOpen: true,
        title: '권한 없음',
        contents: '관리자 계정은 랜딩페이지를 이용할 수 없습니다.',
        type: 'alert',
        closeAction: () => {
          goToNavigation('m/contact', {}, true);
        },
      });
    }
  }, [role]);

  return (
    <>
      <Filter setKeyword={setKeyword} />
      <List keyword={keyword} />
    </>
  );
};

export default Main;
