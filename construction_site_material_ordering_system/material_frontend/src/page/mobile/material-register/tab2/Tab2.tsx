import { useDynamicSearchParams } from '../../../../common/hooks/useDynamicSearchParams';
import { useGetSearchFail } from '../../../../hooks/search-fail/useGetSearchFail';
import Filter from './features/Filter';
import List from './features/List';

const Tab2 = () => {
  const { searchParams, searchParamsNavigation } = useDynamicSearchParams({
    limit: 10,
    pageNo: 1,
  });
  const { data: getSearchFail } = useGetSearchFail(searchParams);

  return (
    <>
      <div className='main_contents_sec'>
        <Filter />
        <List searchParams={searchParams} getSearchFail={getSearchFail} />
      </div>
    </>
  );
};

export default Tab2;
