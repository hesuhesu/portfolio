import { FormProvider, useForm } from 'react-hook-form';
import { useSearchParams } from 'react-router-dom';
import Filter from './features/Filter';
import List from './features/List';
import {
  defaultGetCustomerMergeFranchiseIdApiForm,
  GetCustomerMergeFranchiseIdApiForm,
} from './interface';
import { useAtomValue } from 'jotai';
import { franchiseIdAtom } from '../../../common/state';
import { useGetCustomerMergeFranchiseId } from './hooks/useGetCustomerMergeFranchiseId';
import { useEffect, useMemo, useRef } from 'react';
import ScrollButton from '../../../common/component/scrollButton/ScrollButton';

/** URL querystring → 목록 API 요청 객체 */
function parseMergeApiFromSearchParams(
  sp: URLSearchParams,
): GetCustomerMergeFranchiseIdApiForm {
  const fid = sp.get('franchiseId');
  const pageNo = Number(sp.get('pageNo') ?? sp.get('page') ?? '1') || 1;
  const limit = Number(sp.get('limit') ?? '5') || 5;
  const keyword = sp.get('keyword') ?? '';
  return {
    franchiseId:
      fid !== null && fid !== '' && !Number.isNaN(Number(fid))
        ? Number(fid)
        : null,
    keyword,
    limit,
    pageNo,
  };
}

const Merge = () => {
  const franchiseId = useAtomValue(franchiseIdAtom);
  const [urlSearchParams, setUrlSearchParams] = useSearchParams();

  const mergeApiParams = useMemo(
    () => parseMergeApiFromSearchParams(urlSearchParams),
    [urlSearchParams],
  );

  const form = useForm<GetCustomerMergeFranchiseIdApiForm>({
    defaultValues: defaultGetCustomerMergeFranchiseIdApiForm,
  });

  const { data: getCustomerMergeFranchiseId } =
    useGetCustomerMergeFranchiseId(mergeApiParams);

  useEffect(() => {
    form.reset(mergeApiParams);
  }, [
    mergeApiParams.franchiseId,
    mergeApiParams.keyword,
    mergeApiParams.limit,
    mergeApiParams.pageNo,
    form,
  ]);

  const lastAtomFranchiseRef = useRef<number | null>(null);

  // URL에 franchiseId 없으면 헤더 atom으로 시드
  useEffect(() => {
    if (!franchiseId) return;
    setUrlSearchParams(
      (prev) => {
        if (prev.get('franchiseId')) return prev;
        const p = new URLSearchParams(prev);
        p.set('franchiseId', String(franchiseId));
        p.set('pageNo', '1');
        p.set('page', '1');
        p.set('limit', p.get('limit') ?? '5');
        return p;
      },
      { replace: true },
    );
  }, [franchiseId, setUrlSearchParams]);

  // 헤더 매장 변경 시에만 검색어·페이지 초기화
  useEffect(() => {
    if (!franchiseId) return;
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
        p.set('keyword', '');
        if (!p.get('limit')) p.set('limit', '5');
        return p;
      },
      { replace: true },
    );
    form.setValue('keyword', '');
    form.setValue('franchiseId', Number(franchiseId));
  }, [franchiseId, setUrlSearchParams, form]);

  const onSubmit = (data: GetCustomerMergeFranchiseIdApiForm) => {
    setUrlSearchParams((prev) => {
      const p = new URLSearchParams(prev);
      const nextFranchiseId =
        data.franchiseId ?? mergeApiParams.franchiseId ?? franchiseId ?? null;
      if (nextFranchiseId === null) p.delete('franchiseId');
      else p.set('franchiseId', String(nextFranchiseId));
      p.set('keyword', data.keyword ?? '');
      p.set('limit', String(data.limit ?? 5));
      p.set('pageNo', '1');
      p.set('page', '1');
      return p;
    });
  };

  return (
    <FormProvider {...form}>
      <ScrollButton />
      <h3 className="page_title mb-20px">중복고객 병합</h3>
      <Filter onSubmit={onSubmit} />
      <List getCustomerMergeFranchiseId={getCustomerMergeFranchiseId} />
    </FormProvider>
  );
};

export default Merge;
