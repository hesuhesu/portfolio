/**
 * @file 승인 처리 메인
 * @description URL 쿼리 기반 필터·목록 조회, 행 선택 시 상세 패널 표시
 */
import { useEffect, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useLocation } from 'react-router-dom';
import { MotionExclude, MotionPage } from '../../../../common/animation-kit';
import { useDynamicSearchParams } from '../../../../common/hooks/useDynamicSearchParams';
import { useMenuPermission } from '../../../../common/hooks/useMenuPermission';
import { MENU_ID } from '../../../../common/utils/menuPermissionUtils';
import { toSearchField } from '../../../../common/utils/searchField';
import { useGetApprovalDocuments } from '../../../../hooks/승인처리/useGetApprovalDocuments';
import {
  defaultGetApprovalDocumentsApiForm,
  GetApprovalDocumentsApiForm,
  GetApprovalDocumentsForm,
} from '../../../../interfaces/승인처리';
import ApprovalDocumentDetail from './features/ApprovalDocumentDetail';
import ApprovalDocumentList from './features/ApprovalDocumentList';
import Filter from './features/Filter';

const emptyApprovalDocumentsList: GetApprovalDocumentsForm = {
  contents: [],
  totalCount: 0,
  page: 1,
  size: 10,
  totalPage: 0,
  last: true,
};

const Main = () => {
  const location = useLocation();
  const { canView, canEdit } = useMenuPermission(MENU_ID.approval);
  const [selectApprovalDocument, setSelectApprovalDocument] = useState<
    number | null
  >(null);

  // 헤더 알림 「확인하기」 → 승인 처리 상세 패널 자동 선택
  useEffect(() => {
    const approvalDocumentId = (
      location.state as { approvalDocumentId?: number } | null
    )?.approvalDocumentId;
    if (typeof approvalDocumentId === 'number') {
      setSelectApprovalDocument(approvalDocumentId);
    }
  }, [location.state]);

  const { searchParams, searchParamsNavigation } = useDynamicSearchParams(
    defaultGetApprovalDocumentsApiForm,
  );

  const form = useForm<GetApprovalDocumentsApiForm>({
    defaultValues: searchParams,
  });

  // URL query 변경 시 필터 폼 동기화
  useEffect(() => {
    form.reset(searchParams);
  }, [searchParams, form]);

  const { data: approvalDocuments } = useGetApprovalDocuments(
    canView ? searchParams : undefined,
  );

  const onFilterSubmit = (data: GetApprovalDocumentsApiForm) => {
    if (!canView) return;
    setSelectApprovalDocument(null);
    searchParamsNavigation(
      'approval-management/approval-processing',
      { ...searchParams, ...data, page: '1' },
      false,
    );
  };

  /** 필터 초기화 — 기간·등급·상태·검색어를 기본값으로 복원 */
  const onFilterReset = () => {
    if (!canView) return;
    setSelectApprovalDocument(null);
    searchParamsNavigation(
      'approval-management/approval-processing',
      { ...defaultGetApprovalDocumentsApiForm },
      false,
    );
  };

  const onSortChange = (sortBy: string, sortDirection: string) => {
    if (!canView) return;
    searchParamsNavigation(
      'approval-management/approval-processing',
      { ...searchParams, sortBy, sortDirection, page: '1' },
      false,
    );
  };

  /** 헤더 컬럼 필터 → searchField([{key,value}]) AND 조회 */
  const onColumnFiltersChange = (filters: Record<string, string>) => {
    if (!canView) return;
    setSelectApprovalDocument(null);
    const searchField = toSearchField(filters);
    searchParamsNavigation(
      'approval-management/approval-processing',
      { ...searchParams, searchField, page: '1' },
      false,
    );
  };

  if (!canView) {
    return (
      <MotionPage>
        <MotionExclude>
          <h3 className='title mb-26px'>승인 처리​</h3>
        </MotionExclude>
        <section className='contents_sec'>
          <div className='contents_sec_main'>
            <p className='f-14px t-777'>승인 처리 열람 권한이 없습니다.</p>
          </div>
        </section>
      </MotionPage>
    );
  }

  const listData = approvalDocuments ?? emptyApprovalDocumentsList;

  return (
    <FormProvider {...form}>
      <MotionPage>
        <MotionExclude>
          <h3 className='title mb-26px'>승인 처리​</h3>
        </MotionExclude>
        <Filter onSubmit={onFilterSubmit} onReset={onFilterReset} />

        <div className='flex_row g-20px'>
          <ApprovalDocumentList
            approvalDocuments={listData}
            searchParams={searchParams}
            selectApprovalDocument={selectApprovalDocument}
            setSelectApprovalDocument={setSelectApprovalDocument}
            onSortChange={onSortChange}
            onColumnFiltersChange={onColumnFiltersChange}
          />
          {selectApprovalDocument !== null && (
            <ApprovalDocumentDetail
              documentId={selectApprovalDocument}
              canEdit={canEdit}
            />
          )}
        </div>
      </MotionPage>
    </FormProvider>
  );
};

export default Main;
