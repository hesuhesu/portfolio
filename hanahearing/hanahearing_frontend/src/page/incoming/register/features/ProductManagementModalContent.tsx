import Modal from 'react-bootstrap/Modal';
import Filter from '../../../product/management/list/features/Filter';
import List from '../../../product/management/list/features/List';
import { useGetProductList } from '../../../product/management/list/hooks/useGetProductList';
import {
  defaultProductManagementListMap,
  defaultProductManagementListSearchParam,
  ProductManagementListSearchParamSchema,
  ProductManagementListSearchParamType,
  ProductManagementListElementType,
} from '../../../product/management/interface/list';
import { FormProvider, SubmitHandler, useForm } from 'react-hook-form';
import { useEffect, useState } from 'react';
import { useFormSyncSearchParams } from '../../../../common/hooks/useFormSyncSearchParams';

function buildInitialSearchParam(
  franchiseIdFromForm: number,
): ProductManagementListSearchParamType {
  const fid = franchiseIdFromForm > 0 ? franchiseIdFromForm : 9999;
  return {
    ...defaultProductManagementListSearchParam,
    franchiseId: String(fid),
    page: 1,
    size: 10,
    searchType: 1,
  };
}

type CatalogProductRow = NonNullable<
  ProductManagementListElementType['productData']
>;

interface Props {
  initialFranchiseId: number;
  onRegisterSelection: (products: CatalogProductRow[]) => void;
  /** 모달 목록에 H본부가·S지점가 컬럼 표시 (일괄적용 등록·수정) */
  showModalPriceColumns?: boolean;
}

export default function ProductManagementModalContent({
  initialFranchiseId,
  onRegisterSelection,
  showModalPriceColumns = false,
}: Props) {
  const [searchParam, setSearchParam] =
    useState<ProductManagementListSearchParamType>(() =>
      buildInitialSearchParam(initialFranchiseId),
    );

  const form = useForm<ProductManagementListSearchParamType>({
    defaultValues: buildInitialSearchParam(initialFranchiseId),
  });

  useEffect(() => {
    const next = buildInitialSearchParam(initialFranchiseId);
    setSearchParam(next);
    form.reset(next);
  }, [initialFranchiseId, form]);

  useEffect(() => {
    form.setValue('page', searchParam.page);
  }, [searchParam.page, form]);

  const { data: getProductListApiData } = useGetProductList(searchParam, true);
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

      setSearchParam(data);
      form.reset(data);
    }
  };

  useFormSyncSearchParams('size', form.watch, setSearchParam, true);

  const onPageChange = (page: number) => {
    setSearchParam((prev) => ({ ...prev, page }));
    form.setValue('page', page);
  };

  return (
    <FormProvider {...form}>
      <Modal.Body className="p-0">
        <Filter onSubmit={onSubmit} variant="modal" />
        <div className="divider_modal" />
        <List
          productListMap={productListMap}
          searchParam={searchParam}
          listMode="modal"
          onPageChange={onPageChange}
          onModalRegisterProducts={onRegisterSelection}
          showModalPriceColumns={showModalPriceColumns}
        />
      </Modal.Body>
    </FormProvider>
  );
}
