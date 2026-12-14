import { useAtomValue } from 'jotai';
import PageLocalNav from '../../../common/components/basic/PageLocalNav';
import { schoolInfo } from '../../../common/state';
import Filter from './features/Filter';
import List from './features/List';
import { useGetSymptomAll } from '../../../hooks/symptom/useGetSymptomAll';
import { useEffect, useState } from 'react';
import { GetSymptomAllForm } from '../../../interface/symptom-log';

const BasicDataTab5 = () => {
  const school = useAtomValue(schoolInfo);

  const [keyword, setKeyword] = useState<string>('');
  const { data: getSymptomAll } = useGetSymptomAll(school?.oid ?? null, true);

  const [data, setData] = useState<GetSymptomAllForm[]>([]);

  useEffect(() => {
    if (!getSymptomAll) return;

    const sortedData = getSymptomAll.map((category: GetSymptomAllForm) => ({
      ...category,
      list: [...category.list].sort((a, b) => a.orderNum - b.orderNum),
    }));

    setData(sortedData);
  }, [getSymptomAll]);

  return (
    <>
      <div className='common_page_wrap2'>
        <PageLocalNav menu1='기본자료' menu2='병명등록' />
        <Filter keyword={keyword} setKeyword={setKeyword} data={data} />
        <List data={data} setData={setData} keyword={keyword} />
      </div>
    </>
  );
};

export default BasicDataTab5;
