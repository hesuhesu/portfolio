import dayjs from 'dayjs';
import { FormProvider, useForm } from 'react-hook-form';
import PageLocalNav from '../../../common/components/basic/PageLocalNav';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import { useGetOwnerRoomSearch } from '../../../hooks/owner-room/useGetOwnerRoomSearch';
import {
  GetOwnerRoomSearchApiForm,
  defaultGetOwnerRoomSearchApiForm,
} from '../../../interface/owner-room';
import Filter from './features/Filter';
import List from './features/List';

const AdminPageTab1 = () => {
  // 기본값: 현재일 기준
  const currentDate = dayjs().format('YYYYMMDD');

  const { searchParams, searchParamsNavigation } = useDynamicSearchParams({
    ...defaultGetOwnerRoomSearchApiForm,
    startDate: currentDate,
    endDate: currentDate,
  });

  const form = useForm<GetOwnerRoomSearchApiForm>({
    defaultValues: searchParams,
  });

  const { data: ownerRoomSearch, refetch } =
    useGetOwnerRoomSearch(searchParams);

  const onSubmit = (data: GetOwnerRoomSearchApiForm) => {
    // 날짜 형식 변환: YYYY-MM-DD → YYYYMMDD
    const formattedData = {
      ...data,
      startDate: data.startDate ? dayjs(data.startDate).format('YYYYMMDD') : '',
      endDate: data.endDate ? dayjs(data.endDate).format('YYYYMMDD') : '',
    };
    searchParamsNavigation('admin-page/tab-1', formattedData, true);
    refetch();
  };

  return (
    <div className='common_page_wrap2'>
      <PageLocalNav menu1='관리자페이지' menu2='지역별 보건실 이용현황' />
      <FormProvider {...form}>
        <Filter onSubmit={onSubmit} />
        <List data={ownerRoomSearch} searchParams={searchParams} />
      </FormProvider>
    </div>
  );
};

export default AdminPageTab1;
