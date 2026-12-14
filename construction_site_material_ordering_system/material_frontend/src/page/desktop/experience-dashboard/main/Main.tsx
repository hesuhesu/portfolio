import { useAtomValue } from 'jotai';
import TotalBtn from '../../../../common/components/button/TotalBtn';
import useGoToNavigation from '../../../../common/hooks/useGoToNavigation';
import { useRole } from '../../../../common/hooks/useRole';
import { siteInfo } from '../../../../common/state';
import DashboardLv1 from './features/DashboardLv1';
import DashboardLv2Lv3 from './features/DashboardLv2Lv3';

const Main = () => {
  const site = useAtomValue(siteInfo);
  const { role } = useRole();
  const { goToNavigation } = useGoToNavigation();

  return (
    <>
      {/** 통합 관리자일 경우 */}
      {role === 1 && <DashboardLv1 />}
      {/** 회사 대표이면서 현장이 선택 된 경우 */}
      {(role === 2 || role === 3 || role === 4) && site && <DashboardLv2Lv3 />}
      {role !== 1 && !site && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '100vh',
            padding: '40px 20px',
            textAlign: 'center',
          }}
        >
          <h2 className='mb-24px ft-30px bold fadeInUp-3 font-pretendard'>
            현장을 선택 후 열람할 수 있습니다.
          </h2>

          {/* <p className='mb-24px ft-30px bold fadeInUp-5 font-pretendard'>
              상단의 선택지에서 현장을 선택해 주세요!
            </p> */}
          <p className='mb-24px ft-30px bold fadeInUp-5 font-pretendard'>
            체험 현장 관리에서 현장을 선택한 뒤 다시 확인해주세요!
          </p>
          <TotalBtn
            className='color1 ft-20px p-15px h-50px bold fadeInUp-7 font-pretendard'
            btnText='체험 현장 관리로 이동'
            onClick={() => goToNavigation('experience-worksite-management', {}, true)}
          />
        </div>
      )}
      {role === 5 && site && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '100vh',
            padding: '40px 20px',
            textAlign: 'center',
          }}
        >
          <h2 className='mb-24px ft-30px bold fadeInUp-3 font-pretendard'>
            '팀원' 권한으로는 대시보드 열람이 불가능합니다.
          </h2>

          <p className='mb-24px ft-30px bold fadeInUp-5 font-pretendard'>
            체험 현장 관리에서 관리자 권한이 있는 현장으로 입장 후 다시 확인해주세요!
          </p>

          <div className='flex-center mt-30px'>
            <TotalBtn
              className='color1 ft-20px p-15px h-50px bold fadeInUp-7 font-pretendard'
              btnText='체험 현장 관리로 이동'
              onClick={() => goToNavigation('experience-worksite-management', {}, true)}
            />
            <TotalBtn
              className='color3 ft-20px p-15px h-50px bold fadeInUp-7 font-pretendard ml-10px'
              btnText='자재 요청으로 이동'
              onClick={() => goToNavigation('experience-material-request', {}, true)}
            />
            <TotalBtn
              className='grey1 ft-20px p-15px h-50px bold fadeInUp-7 font-pretendard ml-10px'
              btnText='구매 요청으로 이동'
              onClick={() => goToNavigation('experience-purchase-request', {}, true)}
            />
          </div>
        </div>
      )}
    </>
  );
};
export default Main;
