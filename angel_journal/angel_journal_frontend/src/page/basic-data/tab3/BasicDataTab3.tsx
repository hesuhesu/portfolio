import { useAtomValue } from 'jotai';
import { useEffect, useMemo } from 'react';
import { Tab, Tabs } from 'react-bootstrap';
import { FormProvider, useForm } from 'react-hook-form';
import PageLocalNav from '../../../common/components/basic/PageLocalNav';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import { schoolInfo } from '../../../common/state';
import { schoolTypeMap } from '../../../common/types';
import { useGetExternalPerson } from '../../../hooks/external-person/useGetExternalPerson';
import {
  defaultGetExternalPersonListApiForm,
  GetExternalPersonListApiForm,
} from '../../../interface/external-person';
import Filter from './features/Filter';
import List from './features/List';
import { debounce } from 'lodash';

const BasicDataTab3 = () => {
  const school = useAtomValue(schoolInfo);

  const { searchParams, setSearchParams, searchParamsNavigation } =
    useDynamicSearchParams(
      {
        ...defaultGetExternalPersonListApiForm,
      },
      ['pageNo'],
    );
  const form = useForm<GetExternalPersonListApiForm>({
    defaultValues: searchParams,
  });

  const { data: externalPersonList = [], refetch } = useGetExternalPerson(
    searchParams,
  );

  const debouncedNavigate = useMemo(
    () =>
      debounce(
        (params: GetExternalPersonListApiForm) =>
          searchParamsNavigation('basic-data/tab-3', params, false),
        50,
      ),
    [searchParamsNavigation],
  );

  useEffect(() => {
    if (school) {
      const validSchoolSub = school?.mySchoolSubList?.includes(
        searchParams?.schoolSub,
      )
        ? searchParams?.schoolSub
        : school?.mySchoolSubList?.[0];

      if (
        searchParams.schoolOid === school.oid &&
        searchParams.schoolSub === validSchoolSub
      )
        return;

      const newParams = {
        ...searchParams,
        schoolOid: school?.oid,
        schoolSub: validSchoolSub,
      };

      searchParamsNavigation('basic-data/tab-3', newParams, false);
      form.reset(newParams);
    }
  }, [school, searchParams]);

  const onSubmit = (data: GetExternalPersonListApiForm) => {
    debouncedNavigate({ ...data, pageNo: 1 });
    refetch();
  };

  return (
    <FormProvider {...form}>
      <div className='common_page_wrap2'>
        <PageLocalNav menu1='기본자료' menu2='기타 인원 등록 및 현황' />
        <Filter onSubmit={onSubmit} />
        {externalPersonList && (
          <section className='tab_contents_wrap'>
            <Tabs
              activeKey={searchParams.schoolSub || school?.mySchoolSubList[0]}
              className='my_main_tabs'
              onSelect={(e) =>
                setSearchParams((prev) => ({ ...prev, schoolSub: e ?? '' }))
              }
            >
              {school?.mySchoolSubList?.map((subSchool: string) => (
                <Tab
                  key={subSchool}
                  eventKey={subSchool}
                  title={`${school?.schoolName}(${schoolTypeMap[subSchool]})`}
                >
                  <List
                    externalPersonList={externalPersonList}
                    searchParams={searchParams}
                  />
                </Tab>
              ))}
            </Tabs>
          </section>
        )}
      </div>
    </FormProvider>
  );
};

export default BasicDataTab3;
