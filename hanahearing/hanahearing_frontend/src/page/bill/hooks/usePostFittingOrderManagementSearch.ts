import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { useParams, useSearchParams } from 'react-router-dom';
import { postFittingOrderManagementSearchApi } from '../../../api/bill/management';
import { useAtom } from 'jotai';
import { franchiseIdAtom } from '../../../common/state';
import { useEffect, useState } from 'react';
import { DefaultResType } from '../../../common/types/response';
import {
  FittingOrderManagementList,
  FittingOrderManagementSearchFilterForm,
} from '../interface/management';

export const usePostFittingOrderManagementSearch = (
  data: FittingOrderManagementSearchFilterForm,
) => {
  return useQuery<DefaultResType, Error, FittingOrderManagementList>({
    queryKey: ['getFittingOrderManagementSearch', data],
    queryFn: () => postFittingOrderManagementSearchApi(data),
    select: (data) => data?.data?.result ?? { total: 0, list: [] },
    enabled: !!data.franchiseId,
  });
};
