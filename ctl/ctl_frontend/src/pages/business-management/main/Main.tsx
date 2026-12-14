import { useEffect, useState } from 'react';
import { MotionExclude, MotionPage } from '../../../common/animation-kit';
import { useGetCompany } from '../../../hooks/업체관리/useGetCompany';
import {
  defaultGetCompanyApiForm,
  GetCompanyFormContents,
} from '../../../interfaces/업체관리';
import BusinessInfo from './features/BusinessInfo';
import BusinessList from './features/BusinessList';
import Tab1 from './features/Tab1';
import Tab2 from './features/Tab2';
import Tab3 from './features/Tab3';
import Tab4 from './features/Tab4';
import Tab5 from './features/Tab5';
import TabSelect from './features/TabSelect';

const Main = () => {
  const [activeTab, setActiveTab] = useState<
    'tab1' | 'tab2' | 'tab3' | 'tab4' | 'tab5'
  >('tab1');

  const [selectCompany, setSelectCompany] =
    useState<GetCompanyFormContents | null>(null);

  // BusinessList와 동일 queryKey — React Query 캐시 공유, 등록 업체 0건 여부 판별
  const { data: getCompany, isFetched: isCompanyListFetched } = useGetCompany({
    ...defaultGetCompanyApiForm,
    page: '1',
    size: '10000',
    searchKeyword: '',
  });

  const isCompanyListEmpty =
    isCompanyListFetched && (getCompany?.contents?.length ?? 0) === 0;

  useEffect(() => {
    setActiveTab('tab1');
  }, [selectCompany]);

  return (
    <MotionPage>
      <MotionExclude>
        <h3 className='title mb-26px'>업체관리</h3>
      </MotionExclude>

      <div
        className='g-20px'
        style={{
          display: 'grid',
          gridTemplateColumns:
            'minmax(250px, min(340px, 21.5%)) minmax(0, 1fr)',
        }}
      >
        <BusinessList
          selectCompany={selectCompany}
          setSelectCompany={setSelectCompany}
        />

        {selectCompany ? (
          <section className='contents_sec'>
            <BusinessInfo
              selectCompany={selectCompany}
              setSelectCompany={setSelectCompany}
            />
            <div className='contents_sec_main plr-0px pt-15px'>
              <TabSelect activeTab={activeTab} setActiveTab={setActiveTab} />
              <div className='plr-20px'>
                {/* 템플릿 관리 Tab */}
                {activeTab === 'tab1' && (
                  <Tab1 key={selectCompany.id} companyId={selectCompany.id!} />
                )}

                {/* 파트마스터 관리 Tab */}
                {activeTab === 'tab2' && (
                  <Tab2 key={selectCompany.id} companyId={selectCompany.id!} />
                )}

                {/* 특이사항 관리 Tab */}
                {activeTab === 'tab3' && (
                  <Tab3 key={selectCompany.id} companyId={selectCompany.id!} />
                )}

                {/* 요청사항 관리 Tab */}
                {activeTab === 'tab4' && (
                  <Tab4 key={selectCompany.id} companyId={selectCompany.id!} />
                )}

                {/* 룰 관리 Tab */}
                {activeTab === 'tab5' && (
                  <Tab5 key={selectCompany.id} companyId={selectCompany.id!} />
                )}
              </div>
            </div>
          </section>
        ) : isCompanyListEmpty ? (
          <section className='contents_sec h-stretch'>
            <div className='contents_sec_main flex_center_center flex_col_center g-12px minh-400px'>
              <img
                alt='회사 icon'
                src={`${import.meta.env.VITE_BASE_URL}/assets/icons/ico_build.svg`}
                width={48}
                height={48}
              />
              <b className='f-16px f-700'>등록된 업체가 없습니다</b>
              <p className='f-14px lh-140 t-grey t-center'>
                왼쪽 목록의 + 등록 버튼을 눌러
                <br />
                업체를 추가해 주세요.
              </p>
            </div>
          </section>
        ) : null}
      </div>
    </MotionPage>
  );
};

export default Main;
