import {
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import { useModal } from '../../../../common/hooks/useModal';
import type {
  GetMemberApiForm,
  PutBulkMemberExposureApiForm,
  PutMemberRoleApiForm,
} from '../../../../interface/member';
import type {
  PostSiteApiForm,
  PutSiteIdApiForm,
} from '../../../../interface/site';
import type { GetSiteV2ApiForm } from '../../../../interface/site';
import type { GetVendorApiForm } from '../../../../interface/vendor';
import type {
  GetTeamApiForm,
  PostTeamApiForm,
  PutTeamIdApiForm,
} from '../../../../interface/team';
import type { PutVendorIdApiForm } from '../../../../interface/vendor';
import {
  addExperienceTeam,
  addSiteFromForm,
  addVendor,
  apiOk,
  applyBulkMemberExposure,
  applyMemberRole,
  applyPutSite,
  applyPutVendor,
  deleteExperienceTeam,
  filterSites,
  getMemberForm,
  getSiteById,
  getTeamForm,
  getTeamSlice,
  getVendorForm,
  putExperienceTeam,
  listSiteRows,
  readBundle,
  removeVendor,
  seedSiteIfEmpty,
  setMemberStatus,
  setSiteStatus,
} from './worksiteLocalStore';

const Q = {
  siteV2: ['expWorksite', 'siteV2'] as const,
  siteId: ['expWorksite', 'siteId'] as const,
  member: ['expWorksite', 'member'] as const,
  vendor: ['expWorksite', 'vendor'] as const,
  team: ['expWorksite', 'team'] as const,
};

export const useExperienceGetSiteV2 = (data: GetSiteV2ApiForm) => {
  return useInfiniteQuery({
    queryKey: [...Q.siteV2, data],
    initialPageParam: 1,
    queryFn: async ({ pageParam }) => {
      seedSiteIfEmpty(data.companyId);
      const all = filterSites(readBundle().sites, {
        gubun: data.gubun,
        keyword: data.keyword,
        companyId: data.companyId,
      });
      const list = listSiteRows(all);
      const limit = data.limit || 10;
      const page = Number(pageParam) || 1;
      const start = (page - 1) * limit;
      const slice = list.slice(start, start + limit);
      return {
        data: {
          code: '0000',
          result: { list: slice, totalCount: list.length },
        },
        status: 200,
      };
    },
    enabled: !!data.limit && !!data.pageNo,
    getNextPageParam: (lastPage, allPages) => {
      const result = lastPage?.data?.result?.list ?? [];
      if (result.length < (data.limit || 10)) return undefined;
      return allPages.length + 1;
    },
  });
};

export const useExperienceGetSiteId = (id: number) => {
  return useQuery({
    queryKey: [...Q.siteId, id],
    queryFn: async () => {
      seedSiteIfEmpty(null);
      const row = getSiteById(id);
      return apiOk(row ?? null);
    },
    enabled: !!id,
    select: (res) =>
      (res?.data?.result ?? null) as
        | import('../../../../interface/site').GetSiteIdForm
        | null,
  });
};

export const useExperiencePutSiteId = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: async (form: PutSiteIdApiForm) => {
      const ok = applyPutSite(form);
      return ok
        ? apiOk(true)
        : { data: { code: '9999', message: '찾을 수 없습니다.' }, status: 400 };
    },
    onSuccess: (res: any) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: Q.siteId });
        qc.invalidateQueries({ queryKey: Q.siteV2 });
        handleModal({
          isOpen: true,
          contents: '수정이 완료되었습니다.',
          type: 'alert',
          depth,
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '수정에 실패하였습니다.',
        type: 'alert',
        depth,
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        contents: '수정에 실패하였습니다.',
        type: 'alert',
        depth,
      });
    },
  });
};

export const useExperienceDeleteSiteId = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: async ({ id, status }: { id: number; status: string }) => {
      const ok = setSiteStatus(id, status);
      return ok
        ? apiOk(true)
        : { data: { code: '9999', message: '실패' }, status: 400 };
    },
    onSuccess: (res: any) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: Q.siteId });
        qc.invalidateQueries({ queryKey: Q.siteV2 });
        handleModal({
          isOpen: true,
          contents: '상태 변경이 완료되었습니다.',
          type: 'alert',
          depth,
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '상태 변경에 실패하였습니다.',
        type: 'alert',
        depth,
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        contents: '상태 변경에 실패하였습니다.',
        type: 'alert',
        depth,
      });
    },
  });
};

export const useExperiencePostSite = (depth: number = 3) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: async ({
      form,
      companyId,
    }: {
      form: PostSiteApiForm;
      companyId: number;
    }) => {
      addSiteFromForm(form, companyId);
      return apiOk(true);
    },
    onSuccess: (res: any) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: Q.siteV2 });
        handleModal({
          isOpen: true,
          contents: '현장 등록이 완료되었습니다.',
          type: 'alert',
          depth,
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '현장 등록에 실패하였습니다.',
        type: 'alert',
        depth,
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        contents: '현장 등록에 실패하였습니다.',
        type: 'alert',
        depth,
      });
    },
  });
};

export const useExperienceGetMember = (data: GetMemberApiForm) => {
  return useQuery({
    queryKey: [...Q.member, data],
    queryFn: async () => {
      if (!data.siteId) return apiOk({ list: [], totalCount: 0 });
      seedSiteIfEmpty(null);
      const r = getMemberForm(
        Number(data.siteId),
        data.teamId,
        data.gubun,
        data.keyword,
      );
      return apiOk(r);
    },
    enabled: !!data.siteId,
    select: (res: any) => res?.data?.result ?? { list: [], totalCount: 0 },
  });
};

export const useExperienceDeleteMemberId = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: async (payload: {
      id: number;
      siteId: number;
      teamId: number | null;
      status: string;
    }) => {
      const ok = setMemberStatus(payload);
      return ok
        ? apiOk(true)
        : { data: { code: '9999', message: '실패' }, status: 400 };
    },
    onSuccess: (res: any) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: Q.member });
        handleModal({
          isOpen: true,
          contents: '상태 변경이 완료되었습니다.',
          type: 'alert',
          depth,
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '상태 변경에 실패하였습니다.',
        type: 'alert',
        depth,
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        contents: '상태 변경에 실패하였습니다.',
        type: 'alert',
        depth,
      });
    },
  });
};

export const useExperiencePutMemberRole = (depth: number = 3) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: async (form: PutMemberRoleApiForm) => {
      const ok = applyMemberRole(form);
      return ok
        ? apiOk(true)
        : { data: { code: '9999', message: '실패' }, status: 400 };
    },
    onSuccess: (res: any) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: Q.member });
        handleModal({
          isOpen: true,
          contents: '수정이 완료되었습니다.',
          type: 'alert',
          depth,
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '수정에 실패하였습니다.',
        type: 'alert',
        depth,
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        contents: '수정에 실패하였습니다.',
        type: 'alert',
        depth,
      });
    },
  });
};

/** 체험 — 단가·금액 권한 일괄 적용 (로컬 스토어) */
export const useExperiencePutBulkMemberExposure = (
  depth: number = 2,
  excludeUid?: string | number | null,
) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();

  return useMutation({
    mutationFn: async (form: PutBulkMemberExposureApiForm) => {
      const updatedCount = applyBulkMemberExposure(form, excludeUid);
      return apiOk({ updatedCount });
    },
    onSuccess: (res: any) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: Q.member });
        const count = res?.data?.result?.updatedCount ?? 0;
        handleModal({
          isOpen: true,
          contents: `${count}명의 노출 권한이 변경되었습니다.`,
          type: 'alert',
          depth,
        });
        resetModal(1);
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '일괄 수정에 실패하였습니다.',
        type: 'alert',
        depth,
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        contents: '일괄 수정에 실패하였습니다.',
        type: 'alert',
        depth,
      });
    },
  });
};

export const useExperienceGetVendor = (data: GetVendorApiForm) => {
  return useQuery({
    queryKey: [...Q.vendor, data],
    queryFn: async () => {
      if (!data.siteId) return apiOk({ list: [], totalCount: 0 });
      seedSiteIfEmpty(null);
      return apiOk(
        getVendorForm(Number(data.siteId), data.gubun, data.keyword),
      );
    },
    enabled: !!data.siteId,
    select: (res: any) => res?.data?.result ?? { list: [], totalCount: 0 },
  });
};

export const useExperienceGetTeam = (data: GetTeamApiForm) => {
  return useQuery({
    queryKey: [...Q.team, data],
    queryFn: async () => {
      if (!data.siteId) return apiOk({ list: [], totalCount: 0 });
      seedSiteIfEmpty(null);
      return apiOk(
        getTeamForm(Number(data.siteId), {
          gubun: data.gubun ?? '',
          keyword: data.keyword ?? '',
        }),
      );
    },
    enabled: !!data?.siteId,
    select: (res: any) => res?.data?.result ?? { list: [], totalCount: 0 },
  });
};

/** 팀 검색 모달용 — useGetTeamInfinite 와 동일한 select(totalList) 형태, API 미호출 */
export const useExperienceGetTeamInfinite = (data: GetTeamApiForm) => {
  const limit = data.limit ?? 10;
  return useInfiniteQuery({
    queryKey: [...Q.team, 'inf', data],
    initialPageParam: 1,
    queryFn: async ({ pageParam }) => {
      if (!data.siteId) {
        return {
          data: { code: '0000', result: { list: [], totalCount: 0 } },
          status: 200,
        };
      }
      seedSiteIfEmpty(null);
      const { list, totalCount } = getTeamSlice(Number(data.siteId), {
        gubun: data.gubun ?? '',
        keyword: data.keyword ?? '',
        pageNo: Number(pageParam) || 1,
        limit,
      });
      return {
        data: { code: '0000', result: { list, totalCount } },
        status: 200,
      };
    },
    enabled: !!data.siteId,
    getNextPageParam: (lastPage, allPages) => {
      const items = lastPage?.data?.result?.list ?? [];
      if (!items.length || items.length < limit) return undefined;
      const total = lastPage?.data?.result?.totalCount ?? 0;
      const loaded = allPages.reduce(
        (acc, p) => acc + (p?.data?.result?.list?.length ?? 0),
        0,
      );
      if (loaded >= total) return undefined;
      return allPages.length + 1;
    },
    select: (infData) => {
      const flat = infData.pages.flatMap(
        (page) => page?.data?.result?.list ?? [],
      );
      const unique = flat.filter(
        (item, i, self) =>
          i === self.findIndex((t) => t.teamId === item.teamId),
      );
      return { pages: infData.pages, totalList: unique };
    },
  });
};

const invalidateTeam = (qc: ReturnType<typeof useQueryClient>) => {
  qc.invalidateQueries({ queryKey: Q.team });
};

export const useExperiencePostTeam = (depth: number = 3) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();
  return useMutation({
    mutationFn: async (form: PostTeamApiForm) => {
      if (!form.siteId) return { data: { code: '9999' }, status: 400 };
      const row = addExperienceTeam(
        Number(form.siteId),
        form.teamName,
        form.description ?? '',
      );
      if (row === 'DUPLICATE') {
        return {
          data: { code: '9999', message: '이미 등록된 팀명 입니다.' },
          status: 400,
        };
      }
      return row
        ? apiOk(row)
        : {
            data: { code: '9999', message: '팀명을 입력해주세요.' },
            status: 400,
          };
    },
    onSuccess: (res: any) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        invalidateTeam(qc);
        resetModal(2);
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '팀 추가에 실패하였습니다.',
        type: 'alert',
        depth,
      });
    },
    onError: () =>
      handleModal({
        isOpen: true,
        contents: '팀 추가에 실패하였습니다.',
        type: 'alert',
        depth,
      }),
  });
};

export const useExperiencePutTeamId = (depth: number = 3) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();
  return useMutation({
    mutationFn: async (payload: PutTeamIdApiForm & { siteId: number }) => {
      if (!payload.id) return { data: { code: '9999' }, status: 400 };
      const ok = putExperienceTeam(
        payload.siteId,
        Number(payload.id),
        payload.teamName,
        payload.description ?? '',
      );
      return ok
        ? apiOk(true)
        : { data: { code: '9999', message: '수정 실패' }, status: 400 };
    },
    onSuccess: (res: any) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        invalidateTeam(qc);
        resetModal(2);
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '팀 수정에 실패하였습니다.',
        type: 'alert',
        depth,
      });
    },
    onError: () =>
      handleModal({
        isOpen: true,
        contents: '팀 수정에 실패하였습니다.',
        type: 'alert',
        depth,
      }),
  });
};

export const useExperienceDeleteTeamId = (depth: number = 3) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();
  return useMutation({
    mutationFn: async (payload: { siteId: number; teamId: number }) => {
      const ok = deleteExperienceTeam(payload.siteId, payload.teamId);
      return ok
        ? apiOk(true)
        : { data: { code: '9999', message: '삭제 실패' }, status: 400 };
    },
    onSuccess: (res: any) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        invalidateTeam(qc);
        resetModal(2);
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '팀 삭제에 실패하였습니다.',
        type: 'alert',
        depth,
      });
    },
    onError: () =>
      handleModal({
        isOpen: true,
        contents: '팀 삭제에 실패하였습니다.',
        type: 'alert',
        depth,
      }),
  });
};

export const useExperiencePostVendor = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: async (
      form: import('../../../../interface/vendor').PostVendorApiForm,
    ) => {
      const row = addVendor(form);
      if (row === 'DUPLICATE') {
        return {
          data: { code: '9999', message: '이미 등록된 거래처 입니다.' },
          status: 400,
        };
      }
      return row
        ? apiOk(row)
        : { data: { code: '9999', message: '실패' }, status: 400 };
    },
    onSuccess: (res: any) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: Q.vendor });
        handleModal({
          isOpen: true,
          contents: '신규 거래처가 등록되었습니다.',
          type: 'alert',
          depth,
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '등록 신청에 실패하였습니다.',
        type: 'alert',
        depth,
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        contents: '등록 신청에 실패하였습니다.',
        type: 'alert',
        depth,
      });
    },
  });
};

export const useExperiencePutVendorId = (depth: number = 3) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: async (form: PutVendorIdApiForm) => {
      const ok = applyPutVendor(form);
      return ok
        ? apiOk(true)
        : { data: { code: '9999', message: '실패' }, status: 400 };
    },
    onSuccess: (res: any) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: Q.vendor });
        handleModal({
          isOpen: true,
          contents: '수정이 완료되었습니다.',
          type: 'alert',
          depth,
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '수정에 실패하였습니다.',
        type: 'alert',
        depth,
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        contents: '수정에 실패하였습니다.',
        type: 'alert',
        depth,
      });
    },
  });
};

export const useExperienceDeleteVendorId = (depth: number = 3) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: async (id: number) => {
      const ok = removeVendor(id);
      return ok
        ? apiOk(true)
        : { data: { code: '9999', message: '실패' }, status: 400 };
    },
    onSuccess: (res: any) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: Q.vendor });
        handleModal({
          isOpen: true,
          contents: '삭제가 완료되었습니다.',
          type: 'alert',
          depth,
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '삭제에 실패하였습니다.',
        type: 'alert',
        depth,
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        contents: '삭제에 실패하였습니다.',
        type: 'alert',
        depth,
      });
    },
  });
};
