import { FormProvider, useForm } from 'react-hook-form';
import PageLocalNav from '../../../common/components/basic/PageLocalNav';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import { useGetCommunityNoticeList } from '../../../hooks/community/useGetCommunityNoticeList';
import {
  defaultGetCommunityNoticeListApiForm,
  GetCommunityNoticeListApiForm,
} from '../../../interface/community';
import Filter from './features/Filter';
import List from './features/List';

const NoticeListTab1 = () => {
  const { searchParams, searchParamsNavigation } = useDynamicSearchParams(
    defaultGetCommunityNoticeListApiForm,
  );
  const form = useForm<GetCommunityNoticeListApiForm>({
    defaultValues: searchParams,
  });
  const { data: getCommunityNoticeListForm, refetch } =
    useGetCommunityNoticeList(searchParams);

  const onSubmit = (data: GetCommunityNoticeListApiForm) => {
    // 검색 시 첫 페이지부터 조회
    searchParamsNavigation('community/tab-1', { ...data, pageNo: 1 }, true);
    refetch();
  };

  return (
    <FormProvider {...form}>
      <div className='common_page_wrap2'>
        <PageLocalNav
          menu1='커뮤니티'
          menu2='공지사항'
          showMenu3
          menu3='목록'
        />
        <Filter onSubmit={onSubmit} />
        <List
          getCommunityNoticeListForm={getCommunityNoticeListForm}
          searchParamsNavigation={searchParamsNavigation}
          searchParams={searchParams}
        />
      </div>
    </FormProvider>
  );
};

export default NoticeListTab1;
