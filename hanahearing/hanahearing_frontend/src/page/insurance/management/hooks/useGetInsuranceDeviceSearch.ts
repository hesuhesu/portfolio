import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'react-router-dom';
import { useAtom } from 'jotai';
import { franchiseIdAtom } from '../../../../common/state';
import { useEffect, useState } from 'react';
import { DefaultResType } from '../../../../common/types/response';
import { getInsuranceDeviceSearchApi } from '../../../../api/insurance/device';
import { parseListSortFromSearchParams } from '../../../../common/utils/listSort';

interface Data {
  insuranceDocumentId: number;
  deviceModel: string;
  productId: number;
  productName: string;
  //   categoryId: number;
  //   productCode: string;
  saleDate: string;
  manufacturerId: number;
  manufacturerName: string;
  customerId: number;
  customerName: string;
  customerPhoneNumber: string;
  //   buyContractDt: string;
  //   payContractDt: string;
  claimDate: string;
  franchiseName: string;
  txt1: string;
  txt2: string;
  txt3: string;
  txt4: string;
}

export interface GetInsuranceDeviceSearchApiForm {
  franchiseId: number | null;
  manufacturerId: number | null;
  productId: number | null;
  page: number | 1;
  size: number | 10;
}
export const defaultGetInsuranceDeviceSearchApiForm: GetInsuranceDeviceSearchApiForm =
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

export const useGetInsuranceDeviceSearch = () => {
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
    queryKey: ['getInsuranceDeviceSearch', param],
    queryFn: () => getInsuranceDeviceSearchApi(param),
    select: (data) => data?.data?.result ?? { total: 0, list: [] },
  });
};
