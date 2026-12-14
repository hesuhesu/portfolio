import { useEffect } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useDynamicSearchParams } from '../../../../common/hooks/useDynamicSearchParams';
import { useGetInquiryList } from '../../../../hooks/inquiry/useGetInquiryList';
import {
  defaultGetInquiryListApiForm,
  GetInquiryListApiForm,
} from '../../../../interface/inquiry';
import Filter from './features/Filter';
import List from './features/List';

const Main = () => {
  const { searchParams, searchParamsNavigation } = useDynamicSearchParams(
    defaultGetInquiryListApiForm,
    ['pageNo'],
  );
  const form = useForm<GetInquiryListApiForm>({ defaultValues: searchParams });
  const getInquiryList = useGetInquiryList(searchParams);

  const gubun = form.watch('gubun');

  useEffect(() => {
    searchParamsNavigation('contact', { ...searchParams, gubun: gubun }, true);
  }, [gubun]);

  return (
    <FormProvider {...form}>
      <div className='main_contents_sec'>
        <Filter />
        <List getInquiryList={getInquiryList} searchParams={searchParams} />
      </div>
    </FormProvider>
  );
};

export default Main;
