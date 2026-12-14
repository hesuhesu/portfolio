import { useEffect } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { Tab, Tabs } from 'react-bootstrap';
import { useAtomValue } from 'jotai';
import { useDynamicSearchParams } from '../../../../common/hooks/useDynamicSearchParams';
import { franchiseIdAtom, jwtInfo } from '../../../../common/state';
import { useGetFranchiseUserIdFranchise } from '../../../franchise/main/hooks/useGetFranchiseUserIdFranchise';
import { usePostBoardNoticeList } from '../hooks/usePostBoardNoticeList';
import {
  defaultPostBoardNoticeListApiForm,
  PostBoardNoticeListApiForm,
} from '../interface';
import { getNoticeTargetBrandTabOptions } from '../constants/noticeTargetBrandOptions';
import Filter from './features/Filter';
import List from './features/List';

const Main = () => {
  const { searchParams, setSearchParams, searchParamsNavigation } =
    useDynamicSearchParams(defaultPostBoardNoticeListApiForm);
  const form = useForm<PostBoardNoticeListApiForm>({
    defaultValues: searchParams,
  });

  const jwt = useAtomValue(jwtInfo);
  const franchiseId = useAtomValue(franchiseIdAtom);
  const { data: userFranchises } = useGetFranchiseUserIdFranchise(
    Number(jwt?.userId),
  );

  // 본부(role=1)는 3탭, 가맹은 선택 가맹 브랜드에 맞는 2탭
  const isHq = jwt?.role === '1';
  const franchiseBrand = (
    userFranchises as
      | { franchiseId: number; franchiseBrand?: string }[]
      | undefined
  )?.find((item) => item.franchiseId === franchiseId)?.franchiseBrand;
  const tabOptions = getNoticeTargetBrandTabOptions({
    isHq,
    franchiseBrand,
  });

  const { data: postBoardNoticeList } = usePostBoardNoticeList(searchParams, {
    isHq,
    franchiseBrand,
  });

  const limit = form.watch('limit');
  const activeTargetBrand = searchParams.targetBrand?.trim() || '';

  // 뒤로가기/앞으로가기 등 URL 쿼리 변경 시 작성일시/작성자/제목+내용/페이지를 폼과 동기화
  useEffect(() => {
    form.reset(searchParams);
  }, [searchParams, form]);

  useEffect(() => {
    if (limit && limit !== searchParams.limit) {
      setSearchParams((prev) => ({
        ...prev,
        limit,
        pageNo: 1,
      }));
    }
  }, [limit, searchParams.limit, setSearchParams]);

  // 가맹 전환 등으로 현재 탭이 허용 목록에 없으면 전체로 리셋
  useEffect(() => {
    if (!activeTargetBrand) return;
    const allowedTabs = getNoticeTargetBrandTabOptions({
      isHq,
      franchiseBrand,
    });
    const isAllowed = allowedTabs.some((o) => o.value === activeTargetBrand);
    if (!isAllowed) {
      setSearchParams((prev) => ({
        ...prev,
        targetBrand: '',
        pageNo: 1,
      }));
    }
  }, [activeTargetBrand, isHq, franchiseBrand, setSearchParams]);

  const onSubmit = (data: PostBoardNoticeListApiForm) => {
    searchParamsNavigation(
      'board/announcement/main',
      {
        ...data,
        // 탭 선택은 URL searchParams 기준 유지 (검색 시 덮어쓰지 않음)
        targetBrand: searchParams.targetBrand ?? '',
        pageNo: 1,
      },
      false,
    );
  };

  const onTargetBrandTabChange = (key: string | null) => {
    if (key == null) return;
    const nextTargetBrand = key === 'ALL_TAB' ? '' : key;
    searchParamsNavigation(
      'board/announcement/main',
      {
        ...searchParams,
        ...form.getValues(),
        targetBrand: nextTargetBrand,
        pageNo: 1,
      },
      false,
    );
  };

  return (
    <FormProvider {...form}>
      <h3 className="page_title mb-20px">공지사항</h3>
      <Filter onSubmit={onSubmit} />
      <Tabs
        activeKey={activeTargetBrand || 'ALL_TAB'}
        className="my_tabs mb-20px"
        onSelect={onTargetBrandTabChange}
      >
        {tabOptions.map((o) => (
          <Tab
            key={o.value || 'ALL_TAB'}
            eventKey={o.value || 'ALL_TAB'}
            title={o.label}
          />
        ))}
      </Tabs>
      <List
        postBoardNoticeList={postBoardNoticeList}
        searchParams={searchParams}
        setSearchParams={setSearchParams}
      />
    </FormProvider>
  );
};

export default Main;
