import { useAtomValue } from 'jotai';
import { useEffect } from 'react';
import { useDynamicSearchParams } from '../../../../common/hooks/useDynamicSearchParams';
import { siteInfo } from '../../../../common/state';
import { useExperienceGetSearchFailSite } from '../../../desktop/experience-material-register/_local/materialRegisterExperienceHooks';
import Filter from './features/Filter';
import List from '../../../desktop/experience-material-register/tab2/features/List';

const Tab2 = () => {
  const site = useAtomValue(siteInfo);
  const { searchParams, searchParamsNavigation } = useDynamicSearchParams(
    {
      limit: 1000,
      pageNo: 1,
      siteIds: [Number(site?.siteId)],
    },
    ['pageNo'],
  );
  const getSearchFailSite = useExperienceGetSearchFailSite(searchParams);

  useEffect(() => {
    if (site?.siteId) {
      searchParamsNavigation(
        'm/experience-material-register/tab-2',
        {
          limit: 1000,
          pageNo: 1,
          siteIds: [Number(site.siteId)],
        },
        false,
      );
    }
  }, [site]);

  return (
    <>
      <div className='main_contents_sec'>
        <Filter />
        <List
          searchParams={searchParams}
          getSearchFailSite={getSearchFailSite}
        />
      </div>
    </>
  );
};

export default Tab2;
