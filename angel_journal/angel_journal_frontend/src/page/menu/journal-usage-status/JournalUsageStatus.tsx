import { Tab, Tabs } from 'react-bootstrap';
import { useEffect, useState } from 'react';
import JournalWaitingList from './features/JournalWaitingList';
import JournalUserList from './features/JournalUserList';
import { useAtomValue } from 'jotai';
import { jwtInfo, SchoolListInfo } from '../../../common/state';
import { useGetAdminMemberUsingList } from '../../../hooks/admin-member-using-list/useGetAdminMemberUsingList';
import { useModal } from '../../../common/hooks/useModal';
import useGoToNavigation from '../../../common/hooks/useGoToNavigation';

const Main = () => {
  const jwt = useAtomValue(jwtInfo);

  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  const [activeTab, setActiveTab] = useState<string>('');

  const { data: getAdminMemberUsingList } =
    useGetAdminMemberUsingList(activeTab);

  useEffect(() => {
    if (jwt?.schoolList && jwt?.schoolList.length > 0) {
      setActiveTab(jwt.schoolList[0].oid?.toString() ?? '');
    }
  }, [jwt]);

  useEffect(() => {
    localStorage.removeItem('schoolSub');
  }, []);

  // useEffect(() => {
  //   if (!school) return;
  //   if (school?.adminYn !== 'Y') {
  //     handleModal({
  //       isOpen: true,
  //       title: '확인',
  //       contents: '관리자 권한이 없습니다.\n 메인 페이지로 넘어갑니다.',
  //       type: 'alert',
  //       closeAction: () => {
  //         goToNavigation('home', {}, true);
  //       },
  //     });
  //     return;
  //   }
  // }, [school]);

  return (
    <>
      <main className='myinfo_wrap journal_usage_wrap'>
        <div className='myinfo_contents_wrap'>
          <div className='myinfo_contents'>
            <h2>일지 사용자 현황</h2>
            <Tabs
              className='my_info_tabs'
              activeKey={activeTab}
              onSelect={(key) => {
                {
                  setActiveTab(key ?? '');
                }
              }}
            >
              {jwt?.schoolList?.map((school: SchoolListInfo) => (
                <Tab
                  eventKey={school.oid?.toString()}
                  title={school.schoolName}
                  key={school.oid}
                />
              ))}
            </Tabs>
            <JournalUserList
              activeTab={activeTab}
              getAdminMemberUsingList={getAdminMemberUsingList}
            />
            {jwt?.schoolList?.find(
              (s) => s.oid === getAdminMemberUsingList?.schoolOid,
            )?.adminYn === 'Y' && (
              <JournalWaitingList
                getAdminMemberUsingList={getAdminMemberUsingList}
              />
            )}
          </div>
        </div>
      </main>
    </>
  );
};

export default Main;
