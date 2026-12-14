import useGoToNavigation from '../../../../../common/hooks/useGoToNavigation';

const TabSelect = () => {
  const { goToNavigation } = useGoToNavigation();

  return (
    <>
      <div className='menu_tab_btn_wrap mb-20px'>
        <button
          className={`tab-btn`}
          onClick={() => goToNavigation('significant/judgment-log', {}, false)}
        >
          판단로그
        </button>
        <button className={`tab-btn active`}>업체 지시사항</button>
      </div>
    </>
  );
};

export default TabSelect;
