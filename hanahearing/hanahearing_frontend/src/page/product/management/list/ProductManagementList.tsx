import Filter from './features/Filter';
import List from './features/List';
import { useGetProductList } from './hooks/useGetProductList';
import {
  defaultProductManagementListMap,
  defaultProductManagementListSearchParam,
  ProductManagementListSearchParamSchema,
  ProductManagementListSearchParamType,
} from '../interface/list';
import { FormProvider, SubmitHandler, useForm } from 'react-hook-form';
import { useAtomValue } from 'jotai/index';
import { franchiseIdAtom, jwtInfo } from '../../../../common/state';
import { useDynamicSearchParams } from '../../../../common/hooks/useDynamicSearchParams';
import { useEffect, useRef } from 'react';

export default function ProductManagementList() {
  const jwt = useAtomValue(jwtInfo);
  const role = jwt?.role;
  const franchiseId = useAtomValue(franchiseIdAtom) ?? 0;

  const {
    searchParams: searchParam,
    setSearchParams: setSearchParam,
    searchParamsNavigation,
  } = useDynamicSearchParams<ProductManagementListSearchParamType>(
    defaultProductManagementListSearchParam,
    [],
    true,
  );
  const form = useForm<ProductManagementListSearchParamType>({
    defaultValues: searchParam,
  });

  const { data: getProductListApiData } = useGetProductList(searchParam);
  const productListMap =
    getProductListApiData || defaultProductManagementListMap;

  const onSubmit: SubmitHandler<ProductManagementListSearchParamType> = (
    submitData,
  ) => {
    const parse = ProductManagementListSearchParamSchema.safeParse({
      ...submitData,
      size: Number(form.getValues('size')),
    });

    if (parse.success) {
      const d = { ...parse.data, page: 1 };
      const data =
        d.searchType == 1
          ? { ...d, serialNumber: null }
          : { ...d, productName: null };

      searchParamsNavigation('product/management', data);
    }
  };

  // 검색 필터 파라미터에 franchiseId 세팅
  useEffect(() => {
    const shouldSyncFranchiseId =
      franchiseId !== 0 && searchParam.franchiseId !== String(franchiseId);

    if (shouldSyncFranchiseId) {
      const nextValue = { ...searchParam, franchiseId: String(franchiseId) };
      form.reset(nextValue);
      setSearchParam(nextValue);
    }
  }, [franchiseId, searchParam, form, setSearchParam]);

  useEffect(() => {
    form.setValue('page', searchParam.page);
  }, [searchParam.page]);

  // URL 쿼리(searchParam)가 바뀌면 폼도 동기화하여 뒤로가기 시 검색 조건 복원
  useEffect(() => {
    form.reset({
      ...searchParam,
      manufacturerId: searchParam.manufacturerId ?? '',
      categoryId: searchParam.categoryId ?? '',
      platformId: searchParam.platformId ?? '',
      typeValue: searchParam.typeValue ?? '',
      outputValue: searchParam.outputValue ?? '',
      chargingType: searchParam.chargingType ?? '',
    });
  }, [searchParam, form]);

  // size 필드 변경 시에만 page/pageNo 초기화 (최초 마운트에서는 유지)
  const prevSizeRef = useRef<number | null>(null);
  useEffect(() => {
    const currentSize = Number(form.watch('size'));
    if (!Number.isFinite(currentSize)) return;

    if (prevSizeRef.current === null) {
      prevSizeRef.current = currentSize;
      return;
    }

    if (prevSizeRef.current !== currentSize) {
      prevSizeRef.current = currentSize;
      setSearchParam((prev) => ({
        ...prev,
        size: currentSize,
        page: 1,
      }));
    }
  }, [form, setSearchParam, form.watch('size')]);

  return (
    <>
      <h3 className="page_title mb-20px">
        {role === '1' ? '상품관리' : '상품조회'}
      </h3>

      <FormProvider {...form}>
        <Filter onSubmit={onSubmit} />
        <List
          productListMap={productListMap}
          searchParam={searchParam}
          setSearchParam={setSearchParam}
        />
      </FormProvider>
    </>
  );
}
