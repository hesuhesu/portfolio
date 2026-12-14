/**
 * @file 데일리 리포트 메인
 * @description 파일 업로드 시 즉시 저장(전송) + 목록 필터/조회
 * @see FileUpload.tsx — 업로드 = POST /api/daily/upload
 * @see common/hooks/useMenuPermission.ts — menuPermissions role 기반 UI 제어
 */
import { useCallback, useEffect, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { MotionExclude, MotionPage } from '../../../common/animation-kit';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import { useMenuPermission } from '../../../common/hooks/useMenuPermission';
import { useGetDaily } from '../../../hooks/데일리리포트/useGetDaily';
import { usePostDailyUpload } from '../../../hooks/데일리리포트/usePostDailyUpload';
import {
  defaultGetDailyApiForm,
  GetDailyApiForm,
} from '../../../interfaces/데일리리포트';
import DailyReportList from './features/DailyReportList';
import FileUpload from './features/FileUpload';
import FileUploadResult from './features/FileUploadResult';
import Filter from './features/Filter';

const UPLOAD_MODAL_DEPTH = 1;

const Main = () => {
  const { canView, canEdit } = useMenuPermission(2); // MENU_ID.dailyReport

  /* ——— 기존 3단계(mode 1 안내 → 2 preview → 3 전송완료) state — 보관
  const [file, setFile] = useState<File | null>(null);
  const [mode, setMode] = useState<1 | 2 | 3>(1);
  const [previewSession, setPreviewSession] = useState(0);
  const handleFileUpload = (picked: File) => {
    setFile(picked);
    setPreviewSession((prev) => prev + 1);
    setMode(2);
  };
  ——— */

  // FileUpload 내부 선택 파일 초기화를 위한 리마운트 키
  const [uploadResetKey, setUploadResetKey] = useState(0);

  const { searchParams, searchParamsNavigation } = useDynamicSearchParams(
    defaultGetDailyApiForm,
  );

  const form = useForm<GetDailyApiForm>({
    defaultValues: searchParams,
  });

  // URL query 변경 시 필터 폼 동기화
  useEffect(() => {
    form.reset(searchParams);
  }, [searchParams, form]);

  // 열람 권한 없으면 목록 API 미호출
  const { data: getDaily, isFetched: isDailyListFetched } = useGetDaily(
    canView ? searchParams : undefined,
  );

  const handleUploaded = useCallback(() => {
    setUploadResetKey((prev) => prev + 1);
  }, []);

  const { mutate: postDailyUpload, isPending: isUploading } =
    usePostDailyUpload(UPLOAD_MODAL_DEPTH, {
      onUploaded: handleUploaded,
    });

  /** 업로드 클릭 — preview 없이 즉시 저장(전송) */
  const handleFileUpload = (picked: File) => {
    if (!canEdit || isUploading) return;
    postDailyUpload({ file: picked });
  };

  const onFilterSubmit = (data: GetDailyApiForm) => {
    if (!canView) return;
    searchParamsNavigation(
      'daily-report',
      { ...searchParams, ...data, page: '1' },
      false,
    );
  };

  /** 필터 초기화 — defaultGetDailyApiForm 기준으로 URL·폼 복원 */
  const onFilterReset = () => {
    if (!canView) return;
    searchParamsNavigation('daily-report', { ...defaultGetDailyApiForm }, false);
  };

  const onSortChange = (sortBy: string, sortDirection: string) => {
    if (!canView) return;
    searchParamsNavigation(
      'daily-report',
      { ...searchParams, sortBy, sortDirection, page: '1' },
      false,
    );
  };

  /** 페이지 크기 변경 — size를 URL·searchParams에 반영해 즉시 재조회 */
  const onSizeChange = (size: number) => {
    if (!canView) return;
    searchParamsNavigation(
      'daily-report',
      { ...searchParams, size: String(size), page: '1' },
      true,
    );
  };

  /** 헤더 컬럼 필터 → searchField([{key,value}]) AND 조회 */
  const onColumnFiltersChange = (filters: Record<string, string>) => {
    if (!canView) return;
    const searchField = Object.entries(filters)
      .map(([key, value]) => ({ key, value: value.trim() }))
      .filter((item) => item.value !== '');

    searchParamsNavigation(
      'daily-report',
      { ...searchParams, searchField, page: '1' },
      false,
    );
  };

  if (!canView) {
    return (
      <MotionPage>
        <MotionExclude>
          <h3 className='title mb-26px'>데일리 리포트</h3>
        </MotionExclude>
        <section className='contents_sec'>
          <div className='contents_sec_main'>
            <p className='f-14px t-777'>데일리 리포트 열람 권한이 없습니다.</p>
          </div>
        </section>
      </MotionPage>
    );
  }

  return (
    <FormProvider {...form}>
      <MotionPage>
        <MotionExclude>
          <h3 className='title mb-26px'>데일리 리포트</h3>
        </MotionExclude>

        {canEdit && (
          <div className='flex_row g-20px mb-20px'>
            <FileUpload
              key={uploadResetKey}
              onUpload={handleFileUpload}
              isUploading={isUploading}
            />
            <FileUploadResult />
          </div>
        )}

        <Filter onSubmit={onFilterSubmit} onReset={onFilterReset} />
        <DailyReportList
          getDaily={getDaily}
          searchParams={searchParams}
          isDailyListFetched={isDailyListFetched}
          onSortChange={onSortChange}
          onSizeChange={onSizeChange}
          onColumnFiltersChange={onColumnFiltersChange}
        />
      </MotionPage>
    </FormProvider>
  );
};

export default Main;
