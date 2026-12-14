import { useAtomValue } from 'jotai';
import { useState } from 'react';
import { useDynamicSearchParams } from '../../../../common/hooks/useDynamicSearchParams';
import { siteInfo } from '../../../../common/state';
import { useExperienceGetMaterialRequest } from '../_local/materialRequestExperienceHooks';
import { defaultGetMaterialRequestApiForm } from '../../../../interface/material';
import Filter from './features/Filter';
import List from './features/List';

const Main = () => {
  const site = useAtomValue(siteInfo);

  const [totalAmount, setTotalAmount] = useState<number>(0);

  const { searchParams, searchParamsNavigation } = useDynamicSearchParams(
    defaultGetMaterialRequestApiForm,
    ['pageNo'],
  );
  const effectiveSearchParams = {
    ...searchParams,
    siteIds: [Number(site?.siteId)],
  };

  const getMaterialRequest = useExperienceGetMaterialRequest(effectiveSearchParams);

  return (
    <div className='main_contents_sec user-select-none'>
      <Filter
        totalAmount={totalAmount}
        searchParams={searchParams}
        searchParamsNavigation={searchParamsNavigation}
      />
      <List
        setTotalAmount={setTotalAmount}
        searchParams={searchParams}
        getMaterialRequest={getMaterialRequest}
      />
    </div>
  );
};

export default Main;
