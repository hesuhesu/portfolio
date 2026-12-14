import Filter from './features/Filter';
import OrderList from './features/OrderList';
import { useGetFranchise } from '../../franchise/main/hooks/useGetFranchise';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import {
  defaultGetOrdersFranchiseIdListApiForm,
  GetOrdersFranchiseIdListApiForm,
} from '../interface/management';
import { useGetOrdersFranchiseIdList } from './hooks/useGetOrdersFranchiseIdList';
import { useGetManufacturerOrders } from './hooks/useGetManufacturerOrders';
import { FormProvider, useForm, useWatch } from 'react-hook-form';
import { franchiseIdAtom, jwtInfo } from '../../../common/state';
import { useAtomValue } from 'jotai';
import { useEffect, useRef } from 'react';
import { useFranchiseIdForFilter } from '../../../common/hooks/useFranchiseIdForFilter';

const Search = () => {
  const jwt = useAtomValue(jwtInfo);
  const headerFranchiseId = useAtomValue(franchiseIdAtom);
  const {
    searchParams,
    setSearchParams: setSearchParamsBase,
    searchParamsNavigation,
  } = useDynamicSearchParams(
    {
      ...defaultGetOrdersFranchiseIdListApiForm,
    },
    [],
    true,
  );

  const { data: postOrdersFranchiseIdList } =
    useGetOrdersFranchiseIdList(searchParams);
  const { data: postOrdersFranchiseIdListForRole4 } =
    useGetManufacturerOrders(searchParams);
  const { data: getFranchise } = useGetFranchise();

  const form = useForm<GetOrdersFranchiseIdListApiForm>({
    defaultValues: {
      ...searchParams,
    },
  });
  const formLimit = useWatch({ control: form.control, name: 'limit' });
  const formFranchiseId = useWatch({
    control: form.control,
    name: 'franchiseId',
  });

  const { setSearchParams } = useFranchiseIdForFilter({
    searchParams,
    setSearchParams: setSearchParamsBase,
    setFormFranchiseId: (v) => form.setValue('franchiseId', v ?? -1),
    formFranchiseId,
    getFranchise: getFranchise ?? undefined,
  });

  useEffect(() => {
    form.setValue('pageNo', searchParams.pageNo);
    form.setValue('limit', searchParams.limit);
  }, [searchParams.pageNo, searchParams.limit]);

  // URL 쿼리(searchParams)가 바뀌면 폼도 동기화하여 뒤로가기 시 검색 조건 복원
  useEffect(() => {
    form.reset(searchParams);
  }, [searchParams, form]);

  // form.reset(searchParams)로 값이 복원될 때는 pageNo를 초기화하지 않도록 변경 감지 후 동기화한다.
  const prevLimitRef = useRef<number | null>(null);
  useEffect(() => {
    if (formLimit == null) return;

    if (prevLimitRef.current === null) {
      prevLimitRef.current = Number(formLimit);
      return;
    }

    const nextLimit = Number(formLimit);
    if (prevLimitRef.current === nextLimit) return;
    prevLimitRef.current = nextLimit;
    if (Number(searchParams.limit) === nextLimit) return;

    setSearchParams((prev) => ({
      ...prev,
      limit: nextLimit,
      pageNo: 1,
    }));
  }, [formLimit, searchParams.limit, setSearchParams]);

  const prevFormFranchiseIdRef = useRef<number | null>(null);
  useEffect(() => {
    if (formFranchiseId == null) return;

    if (prevFormFranchiseIdRef.current === null) {
      prevFormFranchiseIdRef.current = Number(formFranchiseId);
      return;
    }

    const nextFranchiseId = Number(formFranchiseId);
    if (prevFormFranchiseIdRef.current === nextFranchiseId) return;
    prevFormFranchiseIdRef.current = nextFranchiseId;
    if (Number(searchParams.franchiseId) === nextFranchiseId) return;

    setSearchParams((prev) => ({
      ...prev,
      franchiseId: nextFranchiseId,
      pageNo: 1,
    }));
  }, [formFranchiseId, searchParams.franchiseId, setSearchParams]);

  // 헤더 센터 변경 시 주문조회 조건을 즉시 동기화해 자동 재조회한다.
  const prevHeaderFranchiseIdRef = useRef<number | null>(null);
  useEffect(() => {
    if (headerFranchiseId == null) return;
    if (prevHeaderFranchiseIdRef.current === null) {
      prevHeaderFranchiseIdRef.current = Number(headerFranchiseId);
      return;
    }
    if (prevHeaderFranchiseIdRef.current === Number(headerFranchiseId)) return;
    prevHeaderFranchiseIdRef.current = Number(headerFranchiseId);

    const currentSearchFranchiseId =
      searchParams.franchiseId == null ? -1 : Number(searchParams.franchiseId);
    if (currentSearchFranchiseId === Number(headerFranchiseId)) return;

    setSearchParams((prev) => ({
      ...prev,
      franchiseId: headerFranchiseId,
      pageNo: 1,
    }));
    form.setValue('franchiseId', headerFranchiseId);
  }, [headerFranchiseId, searchParams.franchiseId, setSearchParams, form]);

  const onSubmit = (data: GetOrdersFranchiseIdListApiForm) => {
    searchParamsNavigation(
      'order/search',
      {
        ...data,
        pageNo: 1,
      },
      false,
    );
  };

  return (
    <FormProvider {...form}>
      <h3 className="page_title mb-20px">
        {jwt?.role === '4' ? '주문조회/처리' : '주문 조회'}
      </h3>
      <Filter onSubmit={onSubmit} getFranchise={getFranchise} />
      <OrderList
        searchParams={searchParams}
        setSearchParams={setSearchParams}
        postOrdersFranchiseIdList={
          jwt?.role === '4'
            ? postOrdersFranchiseIdListForRole4
            : postOrdersFranchiseIdList
        }
      />
    </FormProvider>
  );
};

export default Search;
