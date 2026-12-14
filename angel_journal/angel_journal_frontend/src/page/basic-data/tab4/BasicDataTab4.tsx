import { useAtomValue } from 'jotai';
import { useEffect } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import PageLocalNav from '../../../common/components/basic/PageLocalNav';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import { schoolInfo } from '../../../common/state';
import { useGetMyTreatment } from '../../../hooks/my-treatment/useGetMyTreatment';
import {
  defaultGetMyTreatmentApiForm,
  GetMyTreatmentApiForm,
} from '../../../interface/my-treatment';
import Filter from './features/Filter';
import List from './features/List';

const BasicDataTab4 = () => {
  const school = useAtomValue(schoolInfo);

  const { searchParams, searchParamsNavigation } =
    useDynamicSearchParams<GetMyTreatmentApiForm>({
      ...defaultGetMyTreatmentApiForm,
      schoolOid: school?.oid ?? null,
    });
  const form = useForm<GetMyTreatmentApiForm>({ defaultValues: searchParams });
  const { data: getMyTreatment, refetch } = useGetMyTreatment(searchParams);

  useEffect(() => {
    if (school) {
      form.reset({
        ...searchParams,
        schoolOid: school.oid,
      });
      searchParamsNavigation(
        'basic-data/tab-4',
        { ...searchParams, schoolOid: school.oid },
        true, // replace로 교체
      );
    }
  }, [school]);

  const onSubmit = (data: GetMyTreatmentApiForm) => {
    searchParamsNavigation(
      'basic-data/tab-4',
      {
        ...data,
        symptomCategoryCodeList: data.symptomCategoryCodeList || '',
      },
      false,
    );
    refetch();
  };

  return (
    <FormProvider {...form}>
      <div className='common_page_wrap2'>
        <PageLocalNav menu1='기본자료' menu2='맞춤처방관리' />
        <Filter onSubmit={onSubmit} />
        <List getMyTreatment={getMyTreatment} />
      </div>
    </FormProvider>
  );
};

export default BasicDataTab4;
