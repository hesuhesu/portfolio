import {
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import { useAtomValue } from 'jotai';
import { EXPERIENCE_DEMO_USER_UID } from '../../../../common/experience/experienceRequestAlign';
import { useModal } from '../../../../common/hooks/useModal';
import { jwtInfo } from '../../../../common/state';
import type { PatchPurchaseIdApiForm } from '../../../../interface/purchase';
import type { PostPurchaseListApiForm } from '../../../../interface/purchase';
import type { PostPurchasePaymentIdApiForm } from '../../../../interface/purchase';
import type { PostPurchaseRetryIdApiForm } from '../../../../interface/purchase';
import { bumpExpDashboard } from '../../experience-dashboard/_local/expDashboardSync';
import {
  areValidSiteIds,
  isValidApiId,
} from '../../../../common/utils/apiQueryGate';
import { addExperienceNotification } from '../../../../common/experience/experienceNotificationStore';
import {
  apiOk,
  appendPurchaseHistory,
  appendPurchaseRows,
  getPurchaseDetail,
  getPurchaseHistory,
  getPurchaseSlice,
  patchPurchaseDetail,
  seedPurchaseExperienceIfEmpty,
  setPurchaseProduct,
  updatePurchaseRow,
} from './purchaseExperienceStore';

const Q = ['expPurchase'] as const;

const now = () => new Date().toISOString();

export const useExperienceGetPurchase = (params: {
  gubun: string;
  limit: number;
  siteIds: number[];
}) =>
  useInfiniteQuery({
    queryKey: [...Q, 'list', params],
    initialPageParam: 1,
    queryFn: async ({ pageParam }) => {
      seedPurchaseExperienceIfEmpty();
      const { res, totalCount } = getPurchaseSlice(
        params.siteIds,
        params.gubun,
        Number(pageParam),
        params.limit,
      );
      return {
        data: { code: '0000', result: { res, totalCount } },
        status: 200,
      };
    },
    enabled: areValidSiteIds(params.siteIds) && isValidApiId(params.limit),
    getNextPageParam: (lastPage, allPages) => {
      const res = lastPage?.data?.result?.res ?? [];
      if (res.length < params.limit) return undefined;
      return allPages.length + 1;
    },
  });

export const useExperienceGetPurchaseDetailId = (id: number | null) =>
  useQuery({
    queryKey: [...Q, 'detail', id],
    queryFn: async () => apiOk(getPurchaseDetail(id)),
    enabled: !!id,
    select: (d: any) => d?.data?.result ?? null,
  });

export const useExperienceGetPurchaseHistoryId = (id: number | null) =>
  useQuery({
    queryKey: [...Q, 'history', id],
    queryFn: async () => apiOk(getPurchaseHistory(id)),
    enabled: !!id,
    select: (d: any) => d?.data?.result ?? [],
  });

export const useExperiencePatchPurchaseId = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: async (form: PatchPurchaseIdApiForm) => {
      patchPurchaseDetail(Number(form.id), {
        vendors: form.vendors,
        description: form.description,
      });
      return apiOk(true);
    },
    onSuccess: (res: any) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: Q });
        qc.invalidateQueries({ queryKey: ['expMatSearch'] });
        bumpExpDashboard();
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '구매 요청 정보 변경에 실패하였습니다.',
        type: 'alert',
        depth,
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        contents: '구매 요청 정보 변경에 실패하였습니다.',
        type: 'alert',
        depth,
      });
    },
  });
};

const invalidate = (qc: ReturnType<typeof useQueryClient>) => {
  qc.invalidateQueries({ queryKey: Q });
  qc.invalidateQueries({ queryKey: ['expMatSearch'] });
  bumpExpDashboard();
  qc.invalidateQueries({ queryKey: ['expMaterialRegister'] });
};

export const useExperiencePostPurchaseReturnedId = (depth: number = 9) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: async ({
      id,
      comment,
    }: {
      id: number | null;
      comment: string;
    }) => {
      if (!id) return { data: { code: '9999' }, status: 400 };
      updatePurchaseRow(id, { status: '반려' });
      appendPurchaseHistory(id, {
        createdAt: now(),
        changer: '체험 사용자',
        status: '반려',
        comment,
      });
      addExperienceNotification({
        requestType: '2',
        requestId: id,
        status: '5',
      });
      return apiOk(true);
    },
    onSuccess: (res: any) => {
      if (String(res?.data?.code) === '0000') invalidate(qc);
      else
        handleModal({
          isOpen: true,
          contents: res?.data?.message ?? '실패',
          type: 'alert',
          depth,
        });
    },
    onError: () =>
      handleModal({ isOpen: true, contents: '실패', type: 'alert', depth }),
  });
};

export const useExperiencePostPurchaseCancelId = (depth: number = 9) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: async ({
      id,
      comment,
    }: {
      id: number | null;
      comment: string;
    }) => {
      if (!id) return { data: { code: '9999' }, status: 400 };
      updatePurchaseRow(id, { status: '요청취소' });
      appendPurchaseHistory(id, {
        createdAt: now(),
        changer: '체험 사용자',
        status: '요청취소',
        comment,
      });
      addExperienceNotification({
        requestType: '2',
        requestId: id,
        status: '4',
      });
      return apiOk(true);
    },
    onSuccess: (res: any) => {
      if (String(res?.data?.code) === '0000') invalidate(qc);
      else
        handleModal({
          isOpen: true,
          contents: res?.data?.message ?? '실패',
          type: 'alert',
          depth,
        });
    },
    onError: () =>
      handleModal({ isOpen: true, contents: '실패', type: 'alert', depth }),
  });
};

export const useExperiencePostPurchasePaymentId = (depth: number = 9) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: async (form: PostPurchasePaymentIdApiForm) => {
      if (!form.id) return { data: { code: '9999' }, status: 400 };
      updatePurchaseRow(Number(form.id), {
        status: '지급완료',
        quantity: form.quantity,
      });
      appendPurchaseHistory(Number(form.id), {
        createdAt: now(),
        changer: '체험 사용자',
        status: '지급완료',
        comment: form.comment,
      });
      return apiOk(true);
    },
    onSuccess: (res: any) => {
      if (String(res?.data?.code) === '0000') invalidate(qc);
      else
        handleModal({
          isOpen: true,
          contents: res?.data?.message ?? '실패',
          type: 'alert',
          depth,
        });
    },
    onError: () =>
      handleModal({ isOpen: true, contents: '실패', type: 'alert', depth }),
  });
};

export const useExperiencePostPurchaseRetryId = (depth: number = 9) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: async (form: PostPurchaseRetryIdApiForm) => {
      if (!form.id) return { data: { code: '9999' }, status: 400 };
      updatePurchaseRow(Number(form.id), { status: '요청' });
      appendPurchaseHistory(Number(form.id), {
        createdAt: now(),
        changer: '체험 사용자',
        status: '요청',
        comment: form.comment,
      });
      return apiOk(true);
    },
    onSuccess: (res: any) => {
      if (String(res?.data?.code) === '0000') invalidate(qc);
      else
        handleModal({
          isOpen: true,
          contents: res?.data?.message ?? '실패',
          type: 'alert',
          depth,
        });
    },
    onError: () =>
      handleModal({ isOpen: true, contents: '실패', type: 'alert', depth }),
  });
};

export const useExperiencePostPurchaseOrderedId = (depth: number = 9) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: async (payload: {
      id: number | null;
      comment: string;
      quantity: number;
      dueDate: string;
    }) => {
      if (!payload.id) return { data: { code: '9999' }, status: 400 };
      updatePurchaseRow(payload.id, {
        status: '발주완료',
        dueDate: payload.dueDate,
      });
      appendPurchaseHistory(payload.id, {
        createdAt: now(),
        changer: '체험 사용자',
        status: '발주완료',
        comment: payload.comment,
      });
      return apiOk(true);
    },
    onSuccess: (res: any) => {
      if (String(res?.data?.code) === '0000') invalidate(qc);
      else
        handleModal({
          isOpen: true,
          contents: res?.data?.message ?? '실패',
          type: 'alert',
          depth,
        });
    },
    onError: () =>
      handleModal({ isOpen: true, contents: '실패', type: 'alert', depth }),
  });
};

type PostPurchaseListHookOpts =
  | number
  | { depth?: number; keepDepth1OnSuccess?: boolean };

const normalizePurchaseListOpts = (
  a?: PostPurchaseListHookOpts,
  legacyKeep?: boolean,
): { depth: number; keepDepth1OnSuccess: boolean } => {
  if (typeof a === 'number') {
    return { depth: a, keepDepth1OnSuccess: Boolean(legacyKeep) };
  }
  if (a && typeof a === 'object') {
    return {
      depth: a.depth ?? 10,
      keepDepth1OnSuccess: Boolean(a.keepDepth1OnSuccess ?? legacyKeep),
    };
  }
  return { depth: 10, keepDepth1OnSuccess: Boolean(legacyKeep) };
};

/** 구매요청 등록·지급 후 자동 구매 등 — `keepDepth1OnSuccess` 이면 depth 1(상세) 유지 */
export const useExperiencePostPurchaseList = (
  depthOrOpts?: PostPurchaseListHookOpts,
  legacyKeepDepth1?: boolean,
) => {
  const { depth, keepDepth1OnSuccess } = normalizePurchaseListOpts(
    depthOrOpts,
    legacyKeepDepth1,
  );
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();
  const jwt = useAtomValue(jwtInfo);
  return useMutation({
    mutationFn: async (data: PostPurchaseListApiForm[]) => {
      appendPurchaseRows(data, {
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
          contents: '구매 요청 처리되었습니다.',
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
        contents: res?.data?.message ?? '구매 요청에 실패하였습니다.',
        type: 'alert',
        depth,
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        contents: '구매 요청에 실패하였습니다.',
        type: 'alert',
        depth,
      });
    },
  });
};

export const useExperiencePostPurchaseProductId = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();
  return useMutation({
    mutationFn: async ({
      id,
      materialId,
    }: {
      id: number | null;
      materialId: number | null;
    }) => {
      if (!id) return { data: { code: '9999' }, status: 400 };
      setPurchaseProduct(id, materialId);
      return apiOk(true);
    },
    onSuccess: (res: any) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        invalidate(qc);
        handleModal({
          isOpen: true,
          title: '알림',
          contents: '품목 변경이 완료되었습니다.',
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
      handleModal({
        isOpen: true,
        contents: '품목 변경에 실패하였습니다.',
        type: 'alert',
        depth,
      });
    },
  });
};

export const getExperiencePurchaseDetailIdApi = (purchaseId: number | null) =>
  Promise.resolve(apiOk(getPurchaseDetail(purchaseId)));

export {
  useExperienceGetMaterialSearchCategory,
  useExperienceGetMaterialSearchMaterial,
} from '../../../../common/experience/materialSearchExperienceHooks';
