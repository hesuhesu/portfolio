import useGoToNavigation from '../../../../../common/hooks/useGoToNavigation';

const TabSelect = () => {
  const { goToNavigation } = useGoToNavigation();

  return (
    <>
      <div className='menu_tab_btn_wrap mb-20px'>
        <button
          className={`tab-btn active`}
          // onClick={() =>
          //   goToNavigation('common-role-management/role-management', {}, false)
          // }
        >
          룰 관리
        </button>
        <button
          className={`tab-btn`}
          onClick={() =>
            goToNavigation(
              'common-role-management/role-score-weight-setting',
              {},
              false,
            )
          }
        >
          룰별 스코어/가중치 설정
        </button>
        <button
          className={`tab-btn`}
          onClick={() =>
            goToNavigation(
              'common-role-management/risk-level-setting',
              {},
              false,
            )
          }
        >
          위험도 등급 설정
        </button>
      </div>
    </>
  );
};

export default TabSelect;
