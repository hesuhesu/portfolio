import { useAtomValue } from 'jotai';
import { useEffect, useMemo, useRef } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useSearchParams } from 'react-router-dom';
import { franchiseIdAtom } from '../../../common/state';
import Filter from './features/Filter';
import Filter2 from './features/Filter2';
import List from './features/List';
import { useGetCustomerUploadUnmappedList } from './hooks/useGetCustomerUploadUnmappedList';
import {
  applyListSortToSearchParams,
  parseListSortFromSearchParams,
} from '../../../common/utils/listSort';
import {
  defaultGetCustomerUploadUnmappedListApiForm,
  GetCustomerUploadUnmappedListApiForm,
} from './interfaces';

/** URL querystring → 업로드 미매핑 목록 API 요청 객체 */
function parseUploadApiFromSearchParams(
  sp: URLSearchParams,
): GetCustomerUploadUnmappedListApiForm {
  const d = defaultGetCustomerUploadUnmappedListApiForm;
  const rawFid = sp.get('franchiseId');
  const pageNo =
    Number(sp.get('pageNo') ?? sp.get('page') ?? String(d.pageNo)) || d.pageNo;
  const limit = Number(sp.get('limit') ?? String(d.limit)) || d.limit;

  const sort = parseListSortFromSearchParams(sp);
  return {
    franchiseId:
      rawFid !== null && rawFid !== '' && !Number.isNaN(Number(rawFid))
        ? Number(rawFid)
        : null,
    fromDate: sp.get('fromDate') ?? d.fromDate,
    toDate: sp.get('toDate') ?? d.toDate,
    pageNo,
    limit,
    sortBy: sort.sortBy,
    sortDir: sort.sortDir,
  };
}

const Upload = () => {
  const franchiseId = useAtomValue(franchiseIdAtom);
  const [urlSearchParams, setUrlSearchParams] = useSearchParams();
  const searchParams = useMemo(
    () => parseUploadApiFromSearchParams(urlSearchParams),
    [urlSearchParams],
  );
  const form = useForm<GetCustomerUploadUnmappedListApiForm>({
    defaultValues: defaultGetCustomerUploadUnmappedListApiForm,
  });
  const { data: getCustomerUploadUnmappedList } =
    useGetCustomerUploadUnmappedList(searchParams);
  const lastAtomFranchiseRef = useRef<number | null>(null);

  useEffect(() => {
    form.reset(searchParams);
  }, [
    searchParams.franchiseId,
    searchParams.fromDate,
    searchParams.toDate,
    searchParams.pageNo,
    searchParams.limit,
    form,
  ]);

  // URL에 franchiseId가 없으면 헤더 atom으로 시드
  useEffect(() => {
    if (franchiseId == null) return;
    setUrlSearchParams(
      (prev) => {
        if (prev.get('franchiseId')) return prev;
        const p = new URLSearchParams(prev);
        p.set('franchiseId', String(franchiseId));
        p.set('pageNo', '1');
        p.set('page', '1');
        if (!p.get('fromDate')) p.set('fromDate', searchParams.fromDate);
        if (!p.get('toDate')) p.set('toDate', searchParams.toDate);
        if (!p.get('limit')) p.set('limit', String(searchParams.limit));
        return p;
      },
      { replace: true },
    );
  }, [
    franchiseId,
    setUrlSearchParams,
    searchParams.fromDate,
    searchParams.toDate,
    searchParams.limit,
  ]);

  // 헤더 매장 변경 시에만 URL의 franchiseId/page 갱신
  useEffect(() => {
    if (franchiseId == null) return;
    if (lastAtomFranchiseRef.current === null) {
      lastAtomFranchiseRef.current = franchiseId;
      return;
    }
    if (lastAtomFranchiseRef.current === franchiseId) return;
    lastAtomFranchiseRef.current = franchiseId;
    setUrlSearchParams(
      (prev) => {
        const p = new URLSearchParams(prev);
        p.set('franchiseId', String(franchiseId));
        p.set('pageNo', '1');
        p.set('page', '1');
        return p;
      },
      { replace: true },
    );
  }, [franchiseId, setUrlSearchParams]);

  const onSubmit = (data: GetCustomerUploadUnmappedListApiForm) => {
    setUrlSearchParams((prev) => {
      const p = new URLSearchParams(prev);
      const nextFranchiseId =
        data.franchiseId ?? searchParams.franchiseId ?? franchiseId ?? null;
      if (nextFranchiseId == null) p.delete('franchiseId');
      else p.set('franchiseId', String(nextFranchiseId));
      p.set('fromDate', data.fromDate ?? searchParams.fromDate);
      p.set('toDate', data.toDate ?? searchParams.toDate);
      p.set(
        'limit',
        String(
          data.limit ??
            searchParams.limit ??
            defaultGetCustomerUploadUnmappedListApiForm.limit,
        ),
      );
      p.set('pageNo', '1');
      p.set('page', '1');
      return p;
    });
  };

  return (
    <FormProvider {...form}>
      <h3 className="page_title mb-20px">고객자료 업로드</h3>
      <Filter />
      <Filter2 onSubmit={onSubmit} />
      <List
        data={getCustomerUploadUnmappedList}
        searchParams={searchParams}
        setUrlSearchParams={setUrlSearchParams}
      />
    </FormProvider>
  );
};

export default Upload;
