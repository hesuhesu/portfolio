import { useAtomValue } from 'jotai';
import { useEffect, useMemo } from 'react';
import { Tab, Tabs } from 'react-bootstrap';
import { FormProvider, useForm } from 'react-hook-form';
import PageLocalNav from '../../../common/components/basic/PageLocalNav';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import { schoolInfo } from '../../../common/state';
import { schoolTypeMap } from '../../../common/types';
import { useGetStudent } from '../../../hooks/student/useGetStudent';
import {
  defaultGetStudentApiForm,
  GetStudentApiForm,
} from '../../../interface/student';
import Filter from './features/Filter';
import List from './features/List';
import { debounce } from 'lodash';

const BasicDataTab1 = () => {
  const school = useAtomValue(schoolInfo);

  const { searchParams, setSearchParams, searchParamsNavigation } =
    useDynamicSearchParams(
      {
        ...defaultGetStudentApiForm,
      },
      ['pageNo'],
    );
  const form = useForm<GetStudentApiForm>({
    defaultValues: searchParams,
  });

  const { data: getStudent = [], refetch } = useGetStudent(searchParams);

  const debouncedNavigate = useMemo(
    () =>
      debounce(
        (params) => searchParamsNavigation('basic-data/tab-1', params, false),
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

      // searchParams가 이미 일치하면 navigation/ reset 건너뛰기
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

      searchParamsNavigation('basic-data/tab-1', newParams, false);
      form.reset(newParams);
    }
  }, [school, searchParams]);

  const onSubmit = (data: GetStudentApiForm) => {
    // Use a string key and pass the form data as the options object
    // searchParamsNavigation('basic-data/tab-1', { ...data, pageNo: 1 }, false);
    debouncedNavigate({ ...data, pageNo: 1 });
  };

  return (
    <FormProvider {...form}>
      <div className='common_page_wrap2'>
        <PageLocalNav menu1='기본자료' menu2='학생/요보호자 등록' />
        <Filter onSubmit={onSubmit} />
        {/* 로딩 표시 */}
        {/* {isFetching ? (
          <div
            className='loading-message'
            style={{
              width: '100%',
              minHeight: '500px',
              display: 'flex',
              justifyContent: 'center', // 수평 중앙
              alignItems: 'center', // 수직 중앙
              textAlign: 'center',
              fontSize: '20px',
              fontWeight: '800',
            }}
          >
            로딩 중입니다. 잠시만 기다려주세요.
          </div>
        ) : ( */}
        {getStudent && (
          <section className='tab_contents_wrap'>
            <Tabs
              activeKey={searchParams.schoolSub || school?.mySchoolSubList[0]}
              className='my_main_tabs'
              onSelect={(e) =>
                setSearchParams((prev) => ({ ...prev, schoolSub: e ?? '' }))
              }
            >
              {school?.mySchoolSubList?.map(
                (subSchool: string, index: number) => (
                  <Tab
                    key={subSchool}
                    eventKey={subSchool}
                    title={`${school?.schoolName}(${schoolTypeMap[subSchool]})`}
                  >
                    <List getStudent={getStudent} searchParams={searchParams} />
                  </Tab>
                ),
              )}
            </Tabs>
          </section>
        )}

        {/* )} */}
      </div>
    </FormProvider>
  );
};

export default BasicDataTab1;
