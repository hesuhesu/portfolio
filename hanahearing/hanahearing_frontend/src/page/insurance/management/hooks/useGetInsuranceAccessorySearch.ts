import { useQuery } from '@tanstack/react-query';
import { getInsuranceAccessorySearchApi } from '../../../../api/insurance/accessory';
import { useSearchParams } from 'react-router-dom';
import { useAtom } from 'jotai';
import { franchiseIdAtom } from '../../../../common/state';
import { useEffect, useState } from 'react';
import { DefaultResType } from '../../../../common/types/response';
import { parseListSortFromSearchParams } from '../../../../common/utils/listSort';

export interface Data {
  insuranceDocumentId: number;
  productId: number;
  productName: string;
  categoryId: number;
  productCode: string;
  saleDate: string;
  manufacturerId: number;
  manufacturerName: string;
  customerId: number;
  customerName: string;
  buyContractDt: string;
  payContractDt: string;
  /** 표준계약서 계약일(contract_dt) — 내구연한 계산 기준 */
  standardContractDt?: string;
}

export interface GetInsuranceAccessorySearchApiForm {
  franchiseId: number | null;
  manufacturerId: number | null;
  productId: number | null;
  page: number;
  size: number;
}
export const defaultGetInsuranceAccessorySearchApiForm: GetInsuranceAccessorySearchApiForm =
  {
    franchiseId: null,
    manufacturerId: null,
    productId: null,
    page: 1,
    size: 10,
  };

interface QueryResult {
  total: number;
  list: Data[];
}

export const useGetInsuranceAccessorySearch = () => {
  const [searchParams] = useSearchParams();
  const [selectedFranchiseId] = useAtom(franchiseIdAtom);
  const [param, setParam] = useState({
    franchiseId: selectedFranchiseId,
    manufacturerId: Number(searchParams.get('manufacturerId')) || null,
    productId: Number(searchParams.get('productId')) || null,
    page: Number(searchParams.get('page')) || 1,
    size: Number(searchParams.get('size')) || 10,
    ...parseListSortFromSearchParams(searchParams),
  });

  useEffect(() => {
    setParam({
      franchiseId: selectedFranchiseId,
      manufacturerId: Number(searchParams.get('manufacturerId')) || null,
      productId: Number(searchParams.get('productId')) || null,
      page: Number(searchParams.get('page')) || 1,
      size: Number(searchParams.get('size')) || 10,
      ...parseListSortFromSearchParams(searchParams),
    });
  }, [searchParams, selectedFranchiseId]);

  return useQuery<DefaultResType, Error, { total: number; list: Data[] }>({
    queryKey: ['getInsuranceAccessorySearch', param],
    queryFn: () => getInsuranceAccessorySearchApi(param),
    select: (data) => data?.data?.result ?? { total: 0, list: [] },
  });
};
