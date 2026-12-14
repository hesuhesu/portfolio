import useGoToNavigation from '../../../../../common/hooks/useGoToNavigation';

const Filter = () => {
  const { goToNavigation } = useGoToNavigation();

  return (
    <>
      <section className='flex_row_between_center mb-16px'>
        <div className='tab_wrap'>
          <button
            className={`tab-btn`}
            onClick={() => goToNavigation('material-register/tab-1', {}, false)}
          >
            자재 data
          </button>
          <button
            className={`tab-btn active`}
            onClick={() => goToNavigation('material-register/tab-2', {}, false)}
          >
            검색실패
          </button>
        </div>

        {/* <ul className='material_data_alarm'>
          <li>
            <p>자재 DATA가 업로드 되었습니다.</p>
            <span>홍길동</span>
            <span>2025-10-23 15:00:00</span>
          </li>
          <li>
            <p>자재 DATA가 수정 되었습니다.</p>
            <span>홍길동</span>
            <span>2025-10-23 15:00:00</span>
          </li>
        </ul> */}
      </section>
    </>
  );
};

export default Filter;
