import {
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import { useAtomValue } from 'jotai';
import {
  areValidSiteIds,
  isValidApiId,
  isValidApiPagination,
} from '../../../../common/utils/apiQueryGate';
import { jwtInfo } from '../../../../common/state';
import { bumpExpDashboard } from '../../experience-dashboard/_local/expDashboardSync';
import type { PatchMaterialApiForm } from '../../../../interface/material';
import type { GetSearchFailSiteForm } from '../../../../interface/search-fail';
import { syncMaterialRequestsForCatalogMaterial } from '../../experience-material-request/_local/materialRequestExperienceStore';
import { syncPurchaseRequestsForCatalogMaterial } from '../../experience-purchase-request/_local/purchaseExperienceStore';
import {
  apiOk,
  getMaterialById,
  getMaterialRegisterLatestUpdates,
  getMaterialRegisterPage,
  patchMaterialRow,
  seedMaterialRegisterExperienceIfEmpty,
} from './materialRegisterExperienceStore';

const Q = ['expMaterialRegister'] as const;

export const getExperienceMaterialQueryKey = (params: {
  siteIds: number[];
  limit: number;
}) => [...Q, 'list', params] as const;

export const useExperienceGetMaterial = (params: { siteIds: number[]; limit: number }) =>
  useInfiniteQuery({
    queryKey: getExperienceMaterialQueryKey(params),
    initialPageParam: 1,
    queryFn: async ({ pageParam }) => {
      seedMaterialRegisterExperienceIfEmpty();
      const rows = getMaterialRegisterPage(params.siteIds, Number(pageParam), params.limit);
      return { data: { code: '0000', result: rows }, status: 200 };
    },
    enabled: areValidSiteIds(params.siteIds) && isValidApiId(params.limit),
    getNextPageParam: (lastPage, allPages) => {
      const result = lastPage?.data?.result ?? [];
      if (result.length === 0) return undefined;

      const total = result[0]?.totalCount ?? 0;
      const loaded = allPages.reduce((acc, p) => acc + (p?.data?.result?.length ?? 0), 0);
      if (loaded >= total) return undefined;
      return allPages.length + 1;
    },
  });

export const useExperienceGetMaterialLatestUpdateList = (siteId: number | null) =>
  useQuery({
    queryKey: [...Q, 'updates', siteId],
    queryFn: async () => apiOk(getMaterialRegisterLatestUpdates()),
    enabled: isValidApiId(siteId),
    select: (d: any) => d?.data?.result ?? [],
  });

export const useExperienceGetMaterialMaterialId = ({
  materialId,
  siteId,
}: {
  materialId: number | null;
  siteId: number | null;
}) =>
  useQuery({
    queryKey: [...Q, 'one', materialId, siteId],
    queryFn: async () => apiOk(getMaterialById(materialId)),
    enabled: isValidApiId(siteId) && isValidApiId(materialId),
    select: (d: any) => d?.data?.result ?? null,
  });

const SQ = ['expSearchFailSite'] as const;

export const useExperienceGetSearchFailSite = (params: {
  limit: number;
  pageNo: number;
  siteIds: number[];
}) =>
  useInfiniteQuery({
    queryKey: [...SQ, params],
    initialPageParam: 1,
    queryFn: async () => ({
      data: { code: '0000', result: [] as GetSearchFailSiteForm[] },
      status: 200,
    }),
    enabled:
      isValidApiPagination(params.limit, params.pageNo) &&
      areValidSiteIds(params.siteIds),
    getNextPageParam: () => undefined,
  });

export const useExperiencePatchMaterial = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  const jwt = useAtomValue(jwtInfo);
  return useMutation({
    mutationFn: async (form: PatchMaterialApiForm) => {
      if (!form.materialId) return { data: { code: '9999' }, status: 400 };
      const prev = getMaterialById(Number(form.materialId));
      const typeName =
        form.materialTypeId === '1'
          ? '주자재'
          : form.materialTypeId === '2'
            ? '소모자재 및 기타'
            : (prev?.typeName ?? '신규');
      const supplyName =
        form.supplyTypeId === '1'
          ? '지급'
          : form.supplyTypeId === '2'
            ? '미지급'
            : (prev?.supplyName ?? '미지정');
      patchMaterialRow(Number(form.materialId), {
        typeName,
        supplyName,
        category1: form.category1,
        category2: form.category2,
        category3: form.category3,
        productName: form.productName,
        spec: form.spec,
        specDetail1: form.spec1,
        specDetail2: form.spec2,
        specDetail3: form.spec3,
        size: form.size,
        unit: form.unit,
        unitPrice: form.unitPrice,
        initialQty: form.initialQty,
        totalQty: form.totalQty,
        vendors: form.vendors,
      });
      return apiOk(true);
    },
    onSuccess: (res: any, variables: PatchMaterialApiForm) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        const mid = Number(variables.materialId);
        const changer = jwt?.uname?.trim() || '체험 사용자';
        if (mid) {
          syncMaterialRequestsForCatalogMaterial(mid, { changer });
          syncPurchaseRequestsForCatalogMaterial(mid, { changer });
        }
        qc.invalidateQueries({ queryKey: Q });
        qc.invalidateQueries({ queryKey: ['expMatSearch'] });
        bumpExpDashboard();
        qc.invalidateQueries({ queryKey: ['expMaterialRequest'] });
        qc.invalidateQueries({ queryKey: ['expPurchase'] });
        handleModal({ isOpen: true, contents: '저장되었습니다.', type: 'alert', depth });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '저장에 실패하였습니다.',
        type: 'alert',
        depth,
      });
    },
    onError: () => handleModal({ isOpen: true, contents: '저장에 실패하였습니다.', type: 'alert', depth }),
  });
};
