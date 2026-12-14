import React from 'react';
import SearchTotalPublish2 from '../SearchTotalPublish2';
import BasicModalPublish from '../../../common/components/modal/BasicModalPublish';

const SearchTotalModalPublish = () => {
  return (
    <>
      {/* 검색/집계 - 집계과니리 - 수기입력 - 모달 */}
      {/* 저장 클릭시 */}
      <BasicModalPublish
        modalText={
          '저장 하시겠습니까?\n\n수기 입력된 통계 데이터는\n전체 통계와 합산됩니다.'
        }
        showOneBtn={false}
        showTwoBtns
      />
      {/* 전체 지우기 클릭시 */}
      <BasicModalPublish
        modalText={'수기 입력한 인원을\n전체 지우기 하시겠습니까?'}
        showOneBtn={false}
        showTwoBtns
      />

      <SearchTotalPublish2 />
    </>
  );
};

export default SearchTotalModalPublish;
