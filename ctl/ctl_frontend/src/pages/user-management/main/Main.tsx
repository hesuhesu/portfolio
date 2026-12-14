import { useEffect, useState } from 'react';
import Filter from './features/Filter';
import UserInfo from './features/UserInfo';
import UserList from './features/UserList';
import { MotionExclude, MotionPage } from '../../../common/animation-kit';
import { useGetMember } from '../../../hooks/사용자관리/useGetMember';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import { toSearchField } from '../../../common/utils/searchField';
import {
  defaultGetMemberApiForm,
  GetMemberApiForm,
  GetMemberFormContents,
} from '../../../interfaces/사용자관리';
import { FormProvider, useForm } from 'react-hook-form';

const Main = () => {
  const { searchParams, searchParamsNavigation } = useDynamicSearchParams(
    defaultGetMemberApiForm,
  );
  const [selectUser, setSelectUser] = useState<GetMemberFormContents | null>(
    null,
  );

  const form = useForm<GetMemberApiForm>({
    defaultValues: searchParams,
  });

  // URL query 변경 시 필터 폼 동기화
  useEffect(() => {
    form.reset(searchParams);
  }, [searchParams, form]);

  const { data: getMember } = useGetMember(searchParams);

  /** 필터 검색 — status 탭 등 기존 URL 파라미터 유지 */
  const onSubmit = (data: GetMemberApiForm) => {
    setSelectUser(null);
    searchParamsNavigation(
      'user-management',
      { ...searchParams, ...data, page: '1' },
      false,
    );
  };

  /** 필터 초기화 — 검색어·직책·정렬·상태 탭을 기본값으로 복원 */
  const onReset = () => {
    setSelectUser(null);
    searchParamsNavigation(
      'user-management',
      { ...defaultGetMemberApiForm },
      false,
    );
  };

  /** 상태 탭 — status 변경 후 useGetMember queryKey 갱신 */
  const onStatusTabChange = (status: string) => {
    setSelectUser(null);
    searchParamsNavigation(
      'user-management',
      { ...searchParams, status, page: '1' },
      false,
    );
  };

  /** 테이블 헤더 정렬 — sortBy/sortDirection URL 반영 */
  const onSortChange = (sortBy: string, sortDirection: string) => {
    setSelectUser(null);
    searchParamsNavigation(
      'user-management',
      { ...searchParams, sortBy, sortDirection, page: '1' },
      false,
    );
  };

  /** 헤더 컬럼 필터 → searchField([{key,value}]) AND 조회 */
  const onColumnFiltersChange = (filters: Record<string, string>) => {
    setSelectUser(null);
    const searchField = toSearchField(filters);
    searchParamsNavigation(
      'user-management',
      { ...searchParams, searchField, page: '1' },
      false,
    );
  };

  return (
    <FormProvider {...form}>
      <MotionPage>
        <MotionExclude>
          <h3 className='title mb-26px'>사용자 관리​</h3>
        </MotionExclude>

        <Filter onSubmit={onSubmit} onReset={onReset} />

        <div className='grid_2_wrap g-20px'>
          <UserList
            selectUser={selectUser}
            setSelectUser={setSelectUser}
            getMember={getMember}
            searchParams={searchParams}
            status={searchParams.status ?? ''}
            onStatusTabChange={onStatusTabChange}
            onSortChange={onSortChange}
            onColumnFiltersChange={onColumnFiltersChange}
          />

          {selectUser !== null && <UserInfo selectUser={selectUser} />}
        </div>
      </MotionPage>
    </FormProvider>
  );
};

export default Main;
