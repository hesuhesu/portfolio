import { useEffect, useState } from 'react';
import Tab1 from './features/Tab1';
import Tab2 from './features/Tab2';
import Tab3 from './features/Tab3';
import Tab4 from './features/Tab4';
import { useUpdateQueryParam } from '../../../common/hooks/useUpdateQueryParams';
import { useQueryParam } from '../../../common/hooks/useQueryParam';
import SubTitle from '../../../common/components/sub-title/SubTitle';
import { schoolInfo } from '../../../common/state';
import { useAtomValue } from 'jotai';
import { useModal } from '../../../common/hooks/useModal';
import useGoToNavigation from '../../../common/hooks/useGoToNavigation';

const Setting = () => {
  const school = useAtomValue(schoolInfo);
  const updateQueryParam = useUpdateQueryParam();

  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  const queryTab = useQueryParam('tab');
  const defaultTab = 'program';

  const [activeTab, setActiveTab] = useState<string>(queryTab || defaultTab);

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

  const handleSetAciveTab = (tab: string) => {
    setActiveTab(tab);
    updateQueryParam('tab', tab);
  };

  const getMenu3Text = () => {
    switch (activeTab) {
      case 'program':
        return '프로그램 관리';
      case 'note':
        return '건강관리 쪽지 관리';
      case 'survey':
        return '설문서식 관리';
      case 'questionnaire':
        return '대기자 문진표 질문관리';
      default:
        return '프로그램 관리';
    }
  };

  return (
    <div className='common_page_wrap'>
      <SubTitle
        menu1='메뉴'
        menu2='환경설정'
        showMenu3
        menu3={getMenu3Text()}
      />
      <div className='setting_wrap'>
        <section className='setting_left_menu_wrap'>
          <button
            className={`setting_menu ${activeTab === 'program' ? 'active' : ''}`}
            onClick={() => handleSetAciveTab('program')}
          >
            <div className='icon_sec s-m1'></div>
            <div className='right_text_sec'>
              <h6>프로그램 관리</h6>
              <span>천사일지 프로그램 설정</span>
            </div>
          </button>
          <button
            className={`setting_menu ${activeTab === 'note' ? 'active' : ''}`}
            onClick={() => handleSetAciveTab('note')}
          >
            <div className='icon_sec s-m2'></div>
            <div className='right_text_sec'>
              <h6>건강관리 쪽지 관리</h6>
              <span>건강관리 쪽지 내용 설정</span>
            </div>
          </button>
          <button
            className={`setting_menu ${activeTab === 'survey' ? 'active' : ''}`}
            onClick={() => handleSetAciveTab('survey')}
          >
            <div className='icon_sec s-m3'></div>
            <div className='right_text_sec'>
              <h6>설문서식 관리</h6>
              <span>설문조사 양식 설정</span>
            </div>
          </button>
          <button
            className={`setting_menu ${activeTab === 'questionnaire' ? 'active' : ''}`}
            onClick={() => handleSetAciveTab('questionnaire')}
          >
            <div className='icon_sec s-m4'></div>
            <div className='right_text_sec'>
              <h6>대기자 문진표 질문관리</h6>
              <span>대기자 문진표 양식 관리</span>
            </div>
          </button>
        </section>

        <section className='setting_right_sec'>
          {/* 프로그램 관리 */}
          {activeTab === 'program' && <Tab1 />}

          {/* 건강관리 쪽지 관리 */}
          {activeTab === 'note' && <Tab2 />}

          {/* 설문서식 관리 */}
          {activeTab === 'survey' && <Tab3 />}

          {/* 대기자 문진표 질문관리 */}
          {activeTab === 'questionnaire' && <Tab4 />}
        </section>
      </div>
    </div>
  );
};

export default Setting;
