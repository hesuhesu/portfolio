import React, { useEffect, useMemo, useRef } from 'react';
import List from './features/List';
import Filter from './features/Filter';
import { defaultGetCustomerApiForm, GetCustomerApiForm } from './interface';
import { FormProvider, useForm, useWatch } from 'react-hook-form';
import { franchiseIdAtom, jwtInfo } from '../../../common/state';
import { useAtom, useAtomValue } from 'jotai';
import { useGetCustomer } from './hooks/useGetCustomer';
import { useSearchParams } from 'react-router-dom';
import { getValidStoredFranchiseId } from '../../../common/utils/franchiseAuth';
import { parseListSortFromSearchParams } from '../../../common/utils/listSort';

/** URL querystring → 고객 목록 API 요청 객체 (필드명·타입은 API와 동일) */
function parseCustomerApiFromSearchParams(
  sp: URLSearchParams,
): GetCustomerApiForm {
  const d = defaultGetCustomerApiForm;
  const rawFid = sp.get('franchiseId');
  let franchiseId: number | null = null;
  if (rawFid !== null && rawFid !== '') {
    if (rawFid === '-1' || rawFid === 'null') franchiseId = null;
    else {
      const n = Number(rawFid);
      franchiseId = isNaN(n) ? null : n;
    }
  }
  const pageNo =
    Number(sp.get('pageNo') ?? sp.get('page') ?? String(d.pageNo)) || d.pageNo;
  const limit = Number(sp.get('limit') ?? String(d.limit)) || d.limit;
  const { sortBy, sortDir } = parseListSortFromSearchParams(sp);

  return {
    ...d,
    franchiseId,
    term: sp.get('term') === 'true',
    nameKeyword: sp.get('nameKeyword') ?? '',
    typeList: sp.get('typeList') ?? '',
    isActive: sp.get('isActive') ?? d.isActive,
    limit,
    pageNo,
    sortBy,
    sortDir,
    ...(sp.get('all') === 'true' ? { all: true } : {}),
    ...(sp.get('right') === 'true' ? { right: true } : {}),
  };
}

const Management: React.FC = () => {
  const jwt = useAtomValue(jwtInfo);
  const [franchiseId, setFranchiseId] = useAtom(franchiseIdAtom);
  const [urlSearchParams, setUrlSearchParams] = useSearchParams();

  const searchParams = useMemo(
    () => parseCustomerApiFromSearchParams(urlSearchParams),
    [urlSearchParams],
  );

  const form = useForm<GetCustomerApiForm>({
    defaultValues: defaultGetCustomerApiForm,
  });

  const { data: getCustomer } = useGetCustomer(searchParams);

  const limitWatch = useWatch({ control: form.control, name: 'limit' });

  useEffect(() => {
    form.reset(searchParams);
  }, [
    searchParams.franchiseId,
    searchParams.nameKeyword,
    searchParams.typeList,
    searchParams.isActive,
    searchParams.limit,
    searchParams.pageNo,
    searchParams.sortBy,
    searchParams.sortDir,
    searchParams.term,
    searchParams.all,
    searchParams.right,
    form,
  ]);

  // URL에 franchiseId 없으면 헤더 atom(없으면 localStorage)으로 시드
  useEffect(() => {
    let seedFid = franchiseId;
    if (seedFid == null) {
      const stored = getValidStoredFranchiseId({
        jwt,
        storageKey: 'franchiseId',
      });
      if (stored != null) {
        setFranchiseId(stored);
        seedFid = stored;
      }
    }
    if (seedFid == null) return;
    setUrlSearchParams(
      (prev) => {
        if (prev.get('franchiseId')) return prev;
        const p = new URLSearchParams(prev);
        p.set('franchiseId', String(seedFid));
        p.set('pageNo', '1');
        p.set('page', '1');
        if (!p.get('limit'))
          p.set('limit', String(defaultGetCustomerApiForm.limit));
        return p;
      },
      { replace: true },
    );
  }, [franchiseId, jwt, setFranchiseId, setUrlSearchParams]);

  const lastAtomFranchiseRef = useRef<number | null>(null);

  // 헤더 매장 변경 시에만 URL 반영 (전체 가맹점 조회 9999일 때는 유지)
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
        const urlFid = p.get('franchiseId');
        if (urlFid === '9999' || Number(urlFid) === 9999) return prev;
        p.set('franchiseId', String(franchiseId));
        p.set('pageNo', '1');
        p.set('page', '1');
        return p;
      },
      { replace: true },
    );
    form.setValue('franchiseId', franchiseId);
  }, [franchiseId, setUrlSearchParams, form]);

  // limit 변경 시 URL 동기화 (검색 버튼 없이)
  useEffect(() => {
    if (limitWatch == null || limitWatch === searchParams.limit) return;
    setUrlSearchParams((prev) => {
      const p = new URLSearchParams(prev);
      p.set('limit', String(limitWatch));
      p.set('pageNo', '1');
      p.set('page', '1');
      return p;
    });
  }, [limitWatch, searchParams.limit, setUrlSearchParams]);

  const onSubmit = (data: GetCustomerApiForm) => {
    setUrlSearchParams((prev) => {
      const p = new URLSearchParams(prev);
      const nextFranchiseId =
        data.franchiseId ?? searchParams.franchiseId ?? franchiseId ?? null;
      if (nextFranchiseId === null || nextFranchiseId === undefined) {
        p.delete('franchiseId');
      } else {
        p.set('franchiseId', String(nextFranchiseId));
      }
      p.set('nameKeyword', data.nameKeyword ?? '');
      p.set('typeList', data.typeList ?? '');
      p.set('isActive', data.isActive ?? '');
      p.set('limit', String(data.limit ?? defaultGetCustomerApiForm.limit));
      p.set('pageNo', '1');
      p.set('page', '1');
      p.set('term', data.term ? 'true' : 'false');
      if (data.all) p.set('all', 'true');
      else p.delete('all');
      if (data.right) p.set('right', 'true');
      else p.delete('right');
      return p;
    });
  };

  return (
    <FormProvider {...form}>
      <h3 className="page_title mb-20px">고객조회</h3>
      <Filter onSubmit={onSubmit} />
      <List getCustomer={getCustomer} searchParams={searchParams} />
    </FormProvider>
  );
};

export default Management;
