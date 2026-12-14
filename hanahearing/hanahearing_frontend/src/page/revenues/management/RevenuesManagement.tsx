import React, { useEffect, useState } from 'react';
import Filter from './features/Filter';
import List from './features/List';
import Detail from './features/Detail';
import DetailModify from './features/DetailModify';
import DetailCreate from './features/DetailCreate';
import {
  defaultRevenuesManagementDetail,
  defaultRevenuesManagementDetailMap,
  defaultRevenuesManagementListSearchParam,
  RevenuesManagementDetailSchema,
  RevenuesManagementDetailType,
  RevenuesManagementListSearchParamSchema,
  RevenuesManagementListSearchParamType,
} from '../interface/management';
import { useAtomValue } from 'jotai/index';
import { franchiseIdAtom, jwtInfo } from '../../../common/state';
import { FormProvider, SubmitHandler, useForm } from 'react-hook-form';
import useGetRevenuesManagementListFiltered from './hooks/useGetRevenuesManagementListFiltered';
import { usePostRevenuesManagement } from './hooks/usePostRevenuesManagement';
import { useModal } from '../../../common/hooks/useModal';
import useGetRevenuesManagementDetail from './hooks/useGetRevenuesManagementDetail';
import { useDeleteRevenuesManagement } from './hooks/useDeleteRevenuesManagement';
import { usePutRevenuesManagement } from './hooks/usePutRevenuesManagement';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';

export default function RevenuesManagement() {
  const jwt = useAtomValue(jwtInfo);
  const userId = Number(jwt?.userId);
  const franchiseId = useAtomValue(franchiseIdAtom) ?? 0;

  const { handleModal } = useModal();

  // 등록, 수정 모드 플래그
  const [isModify, setIsModify] = useState<boolean>(false);
  const [isCreate, setIsCreate] = useState<boolean>(false);

  // 등록, 수정 모드 toggle
  const toggleCreate = () => {
    setClickedId(0);
    setIsModify(false);
    setIsCreate(!isCreate);
  };
  const toggleModify = () => {
    setIsCreate(false);
    setIsModify(!isModify);
  };

  // 검색 필터 파라미터
  const {
    searchParams: searchParam,
    setSearchParams: setSearchParam,
    searchParamsNavigation,
  } = useDynamicSearchParams<RevenuesManagementListSearchParamType>(
    defaultRevenuesManagementListSearchParam,
  );
  const form = useForm<RevenuesManagementListSearchParamType>({
    defaultValues: searchParam,
  });

  useEffect(() => {
    form.reset({
      ...searchParam,
      purchaseType:
        searchParam.purchaseType === null ||
        searchParam.purchaseType === undefined ||
        searchParam.purchaseType === ''
          ? null
          : Number(searchParam.purchaseType),
    });
  }, [searchParam, form]);

  // 헤더 센터 변경 시 매입관리 필터와 URL을 즉시 동기화해 자동 재조회한다.
  useEffect(() => {
    if (franchiseId === 0) return;
    if (searchParam.franchiseId === franchiseId) return;
    setSearchParam((prev) => ({ ...prev, franchiseId, page: 1 }));
  }, [franchiseId, searchParam.franchiseId, setSearchParam]);

  // 검색 버튼 callback
  const onSubmit: SubmitHandler<RevenuesManagementListSearchParamType> = (
    submitData,
  ) => {
    const parse = RevenuesManagementListSearchParamSchema.safeParse(submitData);

    if (parse.success) {
      searchParamsNavigation('revenues/management', { ...parse.data, page: 1 });
    }
  };

  // 목록 데이터
  const { data: revenuesManagementMapApiData, pageNo } =
    useGetRevenuesManagementListFiltered(searchParam);
  const revenuesManagementMap =
    revenuesManagementMapApiData ?? defaultRevenuesManagementDetailMap;

  // 클릭한 목록 purchase id
  const [clickedId, setClickedId] = useState<number>(0);

  // 상세 정보 데이터
  const { data: revenuesManagementDetailApiData } =
    useGetRevenuesManagementDetail(clickedId);
  const revenuesManagementDetail =
    revenuesManagementDetailApiData ?? defaultRevenuesManagementDetail;

  // 목록 행 클릭 callback
  const clickRow = (data: number) => {
    setIsModify(false);
    setIsCreate(false);
    setClickedId(data);
  };

  // 등록 저장
  const { mutate: mutatePostRevenuesManagement } = usePostRevenuesManagement(
    (id, purchaseType) => {
      form.setValue('purchaseType', purchaseType);
      setSearchParam({ ...searchParam, purchaseType: purchaseType });
      setClickedId(id);
      setIsCreate(false);
    },
  );

  // 등록 저장 버튼 callback
  const btnCreate = (data: RevenuesManagementDetailType) => {
    const d = { ...data, franchiseId: franchiseId, registeredBy: userId };
    const parse = RevenuesManagementDetailSchema.safeParse(d);

    if (parse.success) {
      const parseData = parse.data;

      mutatePostRevenuesManagement(parseData);
    } else {
      const err = parse.error?.errors?.at(0);
      if (err) {
        handleModal({
          isOpen: true,
          contents: err.message,
          type: 'alert',
        });
      }
    }
  };

  // 수정 저장
  const { mutate: mutatePutRevenuesManagement } = usePutRevenuesManagement(
    (purchaseType) => {
      form.setValue('purchaseType', purchaseType);
      setSearchParam({ ...searchParam, purchaseType: purchaseType });
      setIsModify(false);
    },
  );

  // 수정 저장 버튼 callback
  const btnModify = (data: RevenuesManagementDetailType) => {
    const d = { ...data, franchiseId: franchiseId, registeredBy: userId };
    const parse = RevenuesManagementDetailSchema.safeParse(d);

    if (parse.success) {
      const parseData = parse.data;

      mutatePutRevenuesManagement(parseData);
    } else {
      const err = parse.error?.errors?.at(0);
      if (err) {
        handleModal({
          isOpen: true,
          contents: err.message,
          type: 'alert',
        });
      }
    }
  };

  // 삭제 후 reset
  const resetAfterDelete = () => {
    setClickedId(0);
  };

  // 삭제
  const { mutate: mutateDeleteRevenuesManagement } =
    useDeleteRevenuesManagement(resetAfterDelete);

  // 삭제 버튼 callback
  const btnDelete = () => {
    handleModal({
      isOpen: true,
      contents: '삭제하시겠습니까?',
      type: 'warning',
      callback: () => mutateDeleteRevenuesManagement(clickedId),
    });
  };

  // 가맹점 변경 시 보고 있던 매입 상세 정보 제거
  useEffect(() => {
    resetAfterDelete();
  }, [franchiseId]);

  return (
    <>
      <h3 className="page_title mb-20px">매입관리</h3>

      <FormProvider {...form}>
        <Filter onSubmit={onSubmit} />
      </FormProvider>

      <List
        revenuesManagementMap={revenuesManagementMap}
        pageNo={pageNo}
        revenuesManagementDetail={revenuesManagementDetail}
        clickRow={clickRow}
        isCreate={isCreate}
        toggleCreate={toggleCreate}
        searchParams={searchParam}
        setSearchParams={setSearchParam}
      />

      {isCreate ? (
        <DetailCreate toggleCreate={toggleCreate} btnCreate={btnCreate} />
      ) : (
        clickedId !== 0 &&
        (!isModify ? (
          <Detail
            revenuesManagementDetail={revenuesManagementDetail}
            toggleModify={toggleModify}
            btnDelete={btnDelete}
          />
        ) : (
          <DetailModify
            revenuesManagementDetail={revenuesManagementDetail}
            toggleModify={toggleModify}
            btnModify={btnModify}
          />
        ))
      )}
    </>
  );
}
