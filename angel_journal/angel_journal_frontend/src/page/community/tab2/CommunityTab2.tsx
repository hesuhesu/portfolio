import { FormProvider, useForm } from 'react-hook-form';
import PageLocalNav from '../../../common/components/basic/PageLocalNav';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import { useGetCommunityQnaList } from '../../../hooks/community/useGetCommunityQnaList';
import {
  defaultGetCommunityQnaListApiForm,
  GetCommunityQnaListApiForm,
} from '../../../interface/community';
import Filter from './features/Filter';
import List from './features/List';

const CommunityTab2 = () => {
  const { searchParams, searchParamsNavigation } = useDynamicSearchParams(
    defaultGetCommunityQnaListApiForm,
  );
  const form = useForm<GetCommunityQnaListApiForm>({
    defaultValues: searchParams,
  });

  const { data: getCommunityQnaListForm, refetch } =
    useGetCommunityQnaList(searchParams);

  const onSubmit = (data: GetCommunityQnaListApiForm) => {
    // 검색 시 첫 페이지부터 조회
    searchParamsNavigation('community/tab-2', { ...data, pageNo: 1 }, true);
    refetch();
  };

  return (
    <FormProvider {...form}>
      <div className='common_page_wrap2'>
        <PageLocalNav menu1='커뮤니티' menu2='Q&A' showMenu3 menu3='목록' />
        <Filter onSubmit={onSubmit} />
        <List
          getCommunityQnaListForm={getCommunityQnaListForm}
          searchParamsNavigation={searchParamsNavigation}
          searchParams={searchParams}
        />
      </div>
    </FormProvider>
  );
};

export default CommunityTab2;
