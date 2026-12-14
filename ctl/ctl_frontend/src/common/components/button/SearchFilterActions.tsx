/**
 * @file 검색 필터 — 검색·초기화 버튼
 * @description filter_sec 검색 버튼 옆에 초기화(필터 기본값 복원) 배치
 */
import TotalBtn from './TotalBtn';

type SearchFilterActionsProps = {
  /** 필터·조회 조건을 기본값으로 되돌린 뒤 재조회 */
  onReset: () => void;
  /** form submit 대신 클릭으로 검색할 때 */
  onSearch?: () => void;
  searchType?: 'submit' | 'button';
};

/** 검색 + 초기화 — 높이·간격은 color2.search / line.reset 공통 스타일 */
const SearchFilterActions = ({
  onReset,
  onSearch,
  searchType = 'submit',
}: SearchFilterActionsProps) => {
  return (
    <>
      <TotalBtn
        btnText='검색'
        className='color2 search'
        type={searchType}
        onClick={onSearch}
      />
      <TotalBtn
        btnText='초기화'
        className='line reset'
        type='button'
        onClick={onReset}
      />
    </>
  );
};

export default SearchFilterActions;
