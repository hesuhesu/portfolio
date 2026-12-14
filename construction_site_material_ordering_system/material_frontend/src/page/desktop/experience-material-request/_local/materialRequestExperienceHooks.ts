import {
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import { useAtomValue } from 'jotai';
import { useModal } from '../../../../common/hooks/useModal';
import { jwtInfo } from '../../../../common/state';
import { EXPERIENCE_DEMO_USER_UID } from '../../../../common/experience/experienceRequestAlign';
import type { PatchMaterialRequestIdApiForm } from '../../../../interface/material';
import type { PostMaterialRequestPaymentIdApiForm } from '../../../../interface/material';
import type { PostMaterialRequestListApiForm } from '../../../../interface/material';
import { useExperiencePostPurchaseList } from '../../experience-purchase-request/_local/purchaseExperienceHooks';
import { bumpExpDashboard } from '../../experience-dashboard/_local/expDashboardSync';
import {
  areValidSiteIds,
  isValidApiId,
} from '../../../../common/utils/apiQueryGate';
import { addExperienceNotification } from '../../../../common/experience/experienceNotificationStore';
import {
  apiOk,
  appendMaterialRequestHistory,
  appendMaterialRequestRows,
  getMaterialRequestDetail,
  getMaterialRequestHistory,
  getMaterialRequestSlice,
  patchMaterialRequestDetail,
  seedMaterialRequestExperienceIfEmpty,
  setMaterialRequestProduct,
  updateMaterialRequestRow,
} from './materialRequestExperienceStore';

const Q = ['expMaterialRequest'] as const;

const now = () => new Date().toISOString();

const invalidate = (qc: ReturnType<typeof useQueryClient>) => {
  qc.invalidateQueries({ queryKey: Q });
  qc.invalidateQueries({ queryKey: ['expMatSearch'] });
  bumpExpDashboard();
  qc.invalidateQueries({ queryKey: ['expMaterialRegister'] });
};

export const useExperienceGetMaterialRequest = (params: {
  gubun: string;
  limit: number;
  siteIds: number[];
}) =>
  useInfiniteQuery({
    queryKey: [...Q, 'list', params],
    initialPageParam: 1,
    queryFn: async ({ pageParam }) => {
      seedMaterialRequestExperienceIfEmpty();
      const { res, totalCount } = getMaterialRequestSlice(
        params.siteIds,
        params.gubun,
        Number(pageParam),
        params.limit,
      );
      return { data: { code: '0000', result: { res, totalCount } }, status: 200 };
    },
    enabled: areValidSiteIds(params.siteIds) && isValidApiId(params.limit),
    getNextPageParam: (lastPage, allPages) => {
      const res = lastPage?.data?.result?.res ?? [];
      if (res.length < params.limit) return undefined;
      return allPages.length + 1;
    },
  });

export const useExperienceGetMaterialRequestDetailId = (id: number | null) =>
  useQuery({
    queryKey: [...Q, 'detail', id],
    queryFn: async () => apiOk(getMaterialRequestDetail(id)),
    enabled: !!id,
    select: (d: any) => d?.data?.result ?? null,
  });

export const useExperienceGetMaterialRequestHistoryId = (id: number | null) =>
  useQuery({
    queryKey: [...Q, 'history', id],
    queryFn: async () => apiOk(getMaterialRequestHistory(id)),
    enabled: !!id,
    select: (d: any) => d?.data?.result ?? [],
  });

export const useExperiencePatchMaterialRequestId = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: async (form: PatchMaterialRequestIdApiForm) => {
      if (!form.id) return { data: { code: '9999' }, status: 400 };
      patchMaterialRequestDetail(Number(form.id), {
        vendors: form.vendors,
        description: form.description,
      });
      return apiOk(true);
    },
    onSuccess: (res: any) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        invalidate(qc);
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '자재 요청 정보 변경에 실패하였습니다.',
        type: 'alert',
        depth,
      });
    },
    onError: () => {
      handleModal({ isOpen: true, contents: '자재 요청 정보 변경에 실패하였습니다.', type: 'alert', depth });
    },
  });
};

export const useExperiencePostMaterialRequestReturnedId = (depth: number = 9) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: async ({ id, comment }: { id: number | null; comment: string }) => {
      if (!id) return { data: { code: '9999' }, status: 400 };
      updateMaterialRequestRow(id, { status: '반려' });
      appendMaterialRequestHistory(id, {
        createdAt: now(),
        changer: '체험 사용자',
        status: '반려',
        comment,
      });
      addExperienceNotification({
        requestType: '1',
        requestId: id,
        status: '5',
      });
      return apiOk(true);
    },
    onSuccess: (res: any) => {
      if (String(res?.data?.code) === '0000') invalidate(qc);
      else handleModal({ isOpen: true, contents: res?.data?.message ?? '실패', type: 'alert', depth });
    },
    onError: () => handleModal({ isOpen: true, contents: '실패', type: 'alert', depth }),
  });
};

export const useExperiencePostMaterialRequestCancelId = (depth: number = 9) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: async ({ id, comment }: { id: number | null; comment: string }) => {
      if (!id) return { data: { code: '9999' }, status: 400 };
      updateMaterialRequestRow(id, { status: '요청취소' });
      appendMaterialRequestHistory(id, {
        createdAt: now(),
        changer: '체험 사용자',
        status: '요청취소',
        comment,
      });
      addExperienceNotification({
        requestType: '1',
        requestId: id,
        status: '4',
      });
      return apiOk(true);
    },
    onSuccess: (res: any) => {
      if (String(res?.data?.code) === '0000') invalidate(qc);
      else handleModal({ isOpen: true, contents: res?.data?.message ?? '실패', type: 'alert', depth });
    },
    onError: () => handleModal({ isOpen: true, contents: '실패', type: 'alert', depth }),
  });
};

export const useExperiencePostMaterialRequestPaymentId = (depth: number = 9) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: async (form: PostMaterialRequestPaymentIdApiForm) => {
      if (!form.id) return { data: { code: '9999' }, status: 400 };
      updateMaterialRequestRow(Number(form.id), { status: '지급완료', quantity: form.quantity });
      appendMaterialRequestHistory(Number(form.id), {
        createdAt: now(),
        changer: '체험 사용자',
        status: '지급완료',
        comment: form.comment,
      });
      return apiOk(true);
    },
    onSuccess: (res: any) => {
      if (String(res?.data?.code) === '0000') invalidate(qc);
      else handleModal({ isOpen: true, contents: res?.data?.message ?? '실패', type: 'alert', depth });
    },
    onError: () => handleModal({ isOpen: true, contents: '실패', type: 'alert', depth }),
  });
};

export const useExperiencePostMaterialRequestRetryId = (depth: number = 9) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: async ({
      id,
      comment,
      quantity,
    }: {
      id: number | null;
      comment: string;
      quantity: number;
    }) => {
      if (!id) return { data: { code: '9999' }, status: 400 };
      updateMaterialRequestRow(id, { status: '요청', quantity });
      appendMaterialRequestHistory(id, {
        createdAt: now(),
        changer: '체험 사용자',
        status: '요청',
        comment,
      });
      return apiOk(true);
    },
    onSuccess: (res: any) => {
      if (String(res?.data?.code) === '0000') invalidate(qc);
      else handleModal({ isOpen: true, contents: res?.data?.message ?? '실패', type: 'alert', depth });
    },
    onError: () => handleModal({ isOpen: true, contents: '실패', type: 'alert', depth }),
  });
};

type PostMaterialRequestListHookOpts =
  | number
  | { depth?: number; keepDepth1OnSuccess?: boolean };

const normalizeMaterialListOpts = (
  a?: PostMaterialRequestListHookOpts,
): { depth: number; keepDepth1OnSuccess: boolean } => {
  if (typeof a === 'number') return { depth: a, keepDepth1OnSuccess: false };
  return {
    depth: a?.depth ?? 9,
    keepDepth1OnSuccess: Boolean(a?.keepDepth1OnSuccess),
  };
};

/** 지급요청 등록·자동 구매요청 등 — `keepDepth1OnSuccess` 이면 depth 1(상세) 유지 */
export const useExperiencePostMaterialRequestList = (opts?: PostMaterialRequestListHookOpts) => {
  const { depth, keepDepth1OnSuccess } = normalizeMaterialListOpts(opts);
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();
  const jwt = useAtomValue(jwtInfo);
  return useMutation({
    mutationFn: async (data: PostMaterialRequestListApiForm[]) => {
      appendMaterialRequestRows(data, {
        requester: jwt?.uname?.trim() || '체험 사용자',
        requesterUid: jwt?.uid ? Number(jwt.uid) : EXPERIENCE_DEMO_USER_UID,
      });
      return apiOk(true);
    },
    onSuccess: (res: any) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        invalidate(qc);
        for (let d = 10; d >= 2; d -= 1) resetModal(d);
        handleModal({
          isOpen: true,
          title: '알림',
          contents: '요청이 완료되었습니다.',
          type: 'alert',
          depth: 2,
          closeAction: keepDepth1OnSuccess
            ? undefined
            : () => {
                resetModal(1);
              },
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '자재 지급 요청 처리에 실패하였습니다.',
        type: 'alert',
        depth,
      });
    },
    onError: () => {
      handleModal({ isOpen: true, contents: '자재 지급 요청 처리에 실패하였습니다.', type: 'alert', depth });
    },
  });
};

export const useExperiencePatchMaterialRequestProductId = (depth: number = 3) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();
  return useMutation({
    mutationFn: async ({ id, materialId }: { id: number | null; materialId: number | null }) => {
      if (!id) return { data: { code: '9999' }, status: 400 };
      setMaterialRequestProduct(id, materialId);
      return apiOk(true);
    },
    onSuccess: (res: any) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        invalidate(qc);
        handleModal({
          isOpen: true,
          title: '알림',
          contents: '품목 변경을 완료했습니다.',
          type: 'alert',
          depth,
          closeAction: () => {
            for (let d = 10; d >= 2; d -= 1) resetModal(d);
          },
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '품목 변경에 실패하였습니다.',
        type: 'alert',
        depth,
      });
    },
    onError: () => {
      handleModal({ isOpen: true, contents: '품목 변경에 실패하였습니다.', type: 'alert', depth });
    },
  });
};

export { useExperiencePostPurchaseList };

export const getExperienceMaterialRequestDetailIdApi = (id: number | null) =>
  Promise.resolve(apiOk(getMaterialRequestDetail(id)));
