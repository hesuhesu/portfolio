import { useAtomValue } from 'jotai';
import { useEffect, useState } from 'react';
import { Tab, Tabs } from 'react-bootstrap';
import { schoolInfo } from '../../../../common/state';
import { GetDiaryApiForm, GetDiaryForm } from '../../../../interface/diary';
import { schoolTypeMap } from '../../../../common/types';
import { GetAdminProgramManagementForm } from '../../../../interface/admin-program-management';
import TabContainer from './Right/TabContainer';

const Right = ({
  isLeftVisible,
  setIsLeftVisible,
  getDiary,
  setSearchParams,
  getAdminProgramManagement,
  activeTab,
  setActiveTab,
}: {
  isLeftVisible: boolean;
  setIsLeftVisible: React.Dispatch<React.SetStateAction<boolean>>;
  getDiary: GetDiaryForm;
  setSearchParams: React.Dispatch<React.SetStateAction<GetDiaryApiForm>>;
  getAdminProgramManagement: GetAdminProgramManagementForm;
  activeTab: string;
  setActiveTab: React.Dispatch<React.SetStateAction<string>>;
}) => {
  const school = useAtomValue(schoolInfo);

  useEffect(() => {
    if (school) {
      const localstorageSchoolSub = localStorage.getItem('schoolSub');
      // 1. 저장되있는 학교 구분이 있을 때
      if (localstorageSchoolSub) setActiveTab(localstorageSchoolSub);
      else {
        // 2. 저장되있는 학교 구분이 없으면서 병설일 때
        if (school.type === 'A') {
          setActiveTab(school.mySchoolSubList[0] || '');
          setSearchParams((prev) => ({
            ...prev,
            schoolSub: school.mySchoolSubList[0] || '',
          }));
          localStorage.setItem('schoolSub', school.mySchoolSubList[0] || '');
        } else {
          setActiveTab(school.type);
          setSearchParams((prev) => ({
            ...prev,
            schoolSub: school.type,
          }));
          localStorage.setItem('schoolSub', school.type);
        }
      }
    }
  }, [school]);

  return (
    <>
      <div className='main_bottom3'>
        {/* <button
          className={`bottom3_collapse ${isLeftVisible ? '' : 'collapse-close'}`}
          onClick={() => setIsLeftVisible(!isLeftVisible)}
        /> */}

        {/* 로딩 표시 */}
        {!school || !getDiary ? (
          <div
            className='loading-message'
            style={{
              width: '100%',
              minHeight: '500px',
              display: 'flex',
              justifyContent: 'center', // 수평 중앙
              alignItems: 'center', // 수직 중앙
              textAlign: 'center',
              fontSize: '20px',
              fontWeight: '800',
            }}
          >
            로딩 중입니다. 잠시만 기다려주세요.
          </div>
        ) : school?.type === 'A' && school?.mySchoolSubList?.length > 1 ? (
          <Tabs
            activeKey={activeTab}
            className='my_main_tabs'
            onSelect={(e) => {
              setActiveTab(e ?? '');
              localStorage.setItem('schoolSub', e ?? '');
              setSearchParams((prev) => ({
                ...prev,
                schoolSub: String(e),
              }));
            }}
          >
            {school.mySchoolSubList.map((schoolType) => {
              if (!schoolTypeMap[schoolType]) return null;
              return (
                <Tab
                  key={schoolType}
                  eventKey={schoolType}
                  title={schoolTypeMap[schoolType]}
                >
                  <TabContainer
                    getDiary={getDiary}
                    diaryOid={getDiary?.diaryOid}
                    schoolSub={activeTab}
                    getAdminProgramManagement={getAdminProgramManagement}
                  />
                </Tab>
              );
            })}
          </Tabs>
        ) : (
          <div className='tab-content'>
            <TabContainer
              getDiary={getDiary}
              diaryOid={getDiary?.diaryOid}
              schoolSub={activeTab}
              getAdminProgramManagement={getAdminProgramManagement}
            />
          </div>
        )}
      </div>
    </>
  );
};

export default Right;
