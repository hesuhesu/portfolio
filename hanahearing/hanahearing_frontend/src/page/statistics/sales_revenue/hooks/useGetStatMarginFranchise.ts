import { useQuery } from '@tanstack/react-query';
import { getStatMarginFranchiseApi } from '../../../../api/statistics';
import { GetStatMarginFranchiseApiForm } from '../../interface/sales_revenue';

function normalizePayload(
  data: GetStatMarginFranchiseApiForm,
): GetStatMarginFranchiseApiForm {
  const raw = data?.franchiseId;
  const franchiseId =
    raw != null ? (typeof raw === 'number' ? raw : Number(raw)) : null;
  const resolved =
    franchiseId !== null && !Number.isNaN(franchiseId) ? franchiseId : null;
  return { ...data, franchiseId: resolved };
}

export const useGetStatMarginFranchise = (
  data: GetStatMarginFranchiseApiForm,
) => {
  const normalized = normalizePayload(data);
  return useQuery({
    queryKey: ['getStatMarginFranchise', normalized],
    queryFn: () => getStatMarginFranchiseApi(normalized),
    enabled: !!normalized?.franchiseId,
    select: (data) => data?.data?.result ?? [],
  });
};
