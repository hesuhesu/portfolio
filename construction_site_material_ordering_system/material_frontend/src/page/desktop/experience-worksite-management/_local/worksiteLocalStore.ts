import type {
  GetMemberFormList,
  PutBulkMemberExposureApiForm,
  PutMemberRoleApiForm,
} from '../../../../interface/member';
import type {
  GetSiteIdForm,
  PostSiteApiForm,
  PutSiteIdApiForm,
} from '../../../../interface/site';
import type { GetTeamForm, GetTeamFormList } from '../../../../interface/team';
import type {
  GetVendorForm,
  GetVendorFormList,
  PostVendorApiForm,
  PutVendorIdApiForm,
} from '../../../../interface/vendor';
import { bumpExpDashboard } from '../../experience-dashboard/_local/expDashboardSync';

const KEY = 'cmos_exp_worksite_v1';

export type ExperienceSiteRecord = GetSiteIdForm & {
  uphone?: string;
};

type Bundle = {
  sites: ExperienceSiteRecord[];
  membersBySite: Record<
    string,
    { list: GetMemberFormList[]; totalCount: number }
  >;
  vendorsBySite: Record<string, GetVendorForm>;
  /** 현장별 팀 목록 (체험 모드 전용, API 미사용) */
  teamsBySite: Record<string, GetTeamFormList[]>;
};

const now = () => new Date().toISOString();

const emptyBundle = (): Bundle => ({
  sites: [],
  membersBySite: {},
  vendorsBySite: {},
  teamsBySite: {},
});

export const readBundle = (): Bundle => {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return emptyBundle();
    const parsed = JSON.parse(raw) as Bundle;
    return {
      ...emptyBundle(),
      ...parsed,
      sites: parsed.sites ?? [],
      membersBySite: parsed.membersBySite ?? {},
      vendorsBySite: parsed.vendorsBySite ?? {},
      teamsBySite: parsed.teamsBySite ?? {},
    };
  } catch {
    return emptyBundle();
  }
};

const writeBundle = (b: Bundle) => {
  localStorage.setItem(KEY, JSON.stringify(b));
  bumpExpDashboard();
};

const nextId = (
  items: { siteId?: number; vendorId?: number; memberId?: number }[],
  key: 'siteId' | 'vendorId' | 'memberId',
) => {
  const max = items.reduce((m, x) => Math.max(m, Number(x[key] ?? 0)), 0);
  return max > 0 ? max + 1 : 880001;
};

/** 랜딩「체험하기」 등에서 항상 동일한 더미로 다시 시작할 때 사용 */
export const forceReseedExperienceWorksiteDemo = (
  companyId: number | null = 1,
) => {
  localStorage.removeItem(KEY);
  return seedSiteIfEmpty(companyId);
};

export const EXPERIENCE_DEMO_SITE_ID = 880001;

/** 체험 현장 거래처 기본 1건 — 거래처 관리 목록 시드 */
const buildExperienceDemoVendor = (
  siteId: number,
  siteName: string,
): GetVendorFormList => ({
  vendorId: 770001,
  siteId,
  vendorName: '사과농장',
  vendorCode: 'V-EXP',
  ceoName: '김사과',
  managers: '박팀장',
  managerPhone: '01000000000',
  managerEmail: '',
  address: '',
  status: '1',
  description: '취급품목 : 사과류',
  createdAt: now(),
  updatedAt: now(),
  siteName,
});

export const seedSiteIfEmpty = (companyId: number | null) => {
  const b = readBundle();
  const cid = companyId ?? 1;
  if (b.sites.length > 0) return b;
  const siteId = 880001;
  const base = new Date();
  const minusDays = (days: number) => {
    const d = new Date(base);
    d.setDate(d.getDate() - days);
    return d;
  };
  const siteCreatedAt = minusDays(30).toISOString();
  const t = now();
  const site: ExperienceSiteRecord = {
    siteId,
    siteName: '자재 요청관리 체험하기 현장',
    siteCode: 'SITE_000000',
    status: '1',
    /** 대표 관리자(표시): 이대리 — List.tsx에서 lv3UserCount 기준 "외 N명" */
    managers: '이대리',
    zipcode: '',
    address: '',
    addressDetail: '현장 위치 확인을 위한 주소 정보입니다.',
    description: '현장의 기본 정보를 관리할 수 있습니다.',
    createdAt: siteCreatedAt,
    updatedAt: t,
    companyId: cid,
    companyName: '체험 건설사',
    companyCode: 'EXP',
    ceoName: '대표',
    phone: '01000000000',
    email: 'exp@example.com',
    bizNumber: '0000000000',
    lv3UserCount: 3,
    lv4UserCount: 1,
    lv5UserCount: 2,
    uphone: '01000000000',
  };
  b.sites = [site];

  const memberBase = {
    uphone: '01000000000',
    status: '2' as const,
    siteId,
    siteJoinedAt: siteCreatedAt,
    description: '',
    createdAt: siteCreatedAt,
    updatedAt: t,
    companyId: cid,
    companyName: site.companyName,
    teamJoinedAt: siteCreatedAt,
  };

  b.membersBySite[String(siteId)] = {
    totalCount: 6,
    list: [
      {
        ...memberBase,
        memberId: 990001,
        uname: '김자재',
        uemail: 'kim-jajae@example.com',
        siteRole: '3',
        uid: 999002,
        job: '자재총괄',
        teamId: 0,
        teamName: '관리자',
        acceptedUid: 0,
        acceptedName: '김사장',
        role: '3',
      },
      {
        ...memberBase,
        memberId: 990002,
        uname: '이대리',
        uemail: 'lee-daeri@example.com',
        siteRole: '3',
        uid: 999003,
        job: '자재팀장',
        teamId: 0,
        teamName: '관리자',
        acceptedUid: 999002,
        acceptedName: '김자재',
        role: '3',
      },
      {
        ...memberBase,
        memberId: 990004,
        uname: '사과장',
        uemail: 'sagwa@example.com',
        siteRole: '4',
        uid: 999004,
        job: '사과팀장',
        teamId: 1,
        teamName: '사과 1팀',
        acceptedUid: 999003,
        acceptedName: '이대리',
        role: '4',
      },
      {
        ...memberBase,
        memberId: 990005,
        uname: '홍반장',
        uemail: 'hong@example.com',
        siteRole: '5',
        uid: 999005,
        job: '배관',
        teamId: 2,
        teamName: '배관 1팀',
        acceptedUid: 999003,
        acceptedName: '이대리',
        role: '5',
      },
      {
        ...memberBase,
        memberId: 990006,
        uname: '김반장',
        uemail: 'kim-ban@example.com',
        siteRole: '5',
        uid: 999006,
        job: '배관',
        teamId: 2,
        teamName: '배관 1팀',
        acceptedUid: 999003,
        acceptedName: '이대리',
        role: '5',
      },
      {
        ...memberBase,
        memberId: 990003,
        uname: '체험 사용자',
        uemail: 'experience-demo@example.com',
        siteRole: '3',
        uid: 999001,
        job: '체험',
        teamId: 3,
        teamName: '체험 1팀',
        acceptedUid: 999003,
        acceptedName: '이대리',
        role: '3',
      },
    ],
  };
  b.teamsBySite[String(siteId)] = [
    {
      teamId: 1,
      teamName: '사과 1팀',
      status: '1',
      description: '',
      createdAt: siteCreatedAt,
      updatedAt: t,
      siteId,
      siteName: site.siteName,
    },
    {
      teamId: 2,
      teamName: '배관 1팀',
      status: '1',
      description: '',
      createdAt: siteCreatedAt,
      updatedAt: t,
      siteId,
      siteName: site.siteName,
    },
    {
      teamId: 3,
      teamName: '체험 1팀',
      status: '1',
      description: '',
      createdAt: siteCreatedAt,
      updatedAt: t,
      siteId,
      siteName: site.siteName,
    },
  ];
  b.vendorsBySite[String(siteId)] = {
    totalCount: 1,
    list: [buildExperienceDemoVendor(siteId, site.siteName)],
  };
  writeBundle(b);
  return b;
};

export const filterSites = (
  sites: ExperienceSiteRecord[],
  p: { gubun: string; keyword: string; companyId: number | null },
) => {
  let rows = [...sites];
  if (p.companyId != null && !Number.isNaN(Number(p.companyId))) {
    rows = rows.filter((s) => s.companyId === p.companyId);
  }
  if (p.gubun === '1') rows = rows.filter((s) => s.status === '1');
  if (p.gubun === '2') rows = rows.filter((s) => s.status === '2');
  const kw = (p.keyword ?? '').trim().toLowerCase();
  if (kw) {
    rows = rows.filter(
      (s) =>
        s.siteName.toLowerCase().includes(kw) ||
        s.siteCode.toLowerCase().includes(kw) ||
        (s.managers ?? '').toLowerCase().includes(kw),
    );
  }
  return rows;
};

export const listSiteRows = (sites: ExperienceSiteRecord[]) =>
  sites.map((s) => ({
    siteId: s.siteId,
    siteName: s.siteName,
    siteCode: s.siteCode,
    managers: s.managers,
    lv3UserCount: s.lv3UserCount,
    lv4UserCount: s.lv4UserCount,
    lv5UserCount: s.lv5UserCount,
    uphone: s.uphone ?? s.phone,
    status: s.status,
  }));

export const getSiteById = (id: number) =>
  readBundle().sites.find((s) => s.siteId === id);

export const upsertSite = (site: ExperienceSiteRecord) => {
  const b = readBundle();
  const i = b.sites.findIndex((s) => s.siteId === site.siteId);
  if (i >= 0) b.sites[i] = { ...b.sites[i], ...site, updatedAt: now() };
  else b.sites.push(site);
  writeBundle(b);
};

export const addSiteFromForm = (form: PostSiteApiForm, companyId: number) => {
  const b = readBundle();
  const siteId = nextId(b.sites, 'siteId');
  const site: ExperienceSiteRecord = {
    siteId,
    siteName: form.siteName,
    siteCode: `EXP-${siteId}`,
    status: '1',
    managers: '',
    zipcode: form.zipcode ?? '',
    address: form.address ?? '',
    addressDetail: form.addressDetail ?? '',
    description: form.description ?? '',
    createdAt: now(),
    updatedAt: now(),
    companyId,
    companyName: '체험 건설사',
    companyCode: 'EXP',
    ceoName: '',
    phone: '',
    email: '',
    bizNumber: '',
    lv3UserCount: 0,
    lv4UserCount: 0,
    lv5UserCount: 0,
    uphone: '',
  };
  b.sites.push(site);
  b.membersBySite[String(siteId)] = { list: [], totalCount: 0 };
  b.vendorsBySite[String(siteId)] = { list: [], totalCount: 0 };
  b.teamsBySite[String(siteId)] = [
    {
      teamId: 1,
      teamName: '기본팀',
      status: '1',
      description: '',
      createdAt: now(),
      updatedAt: now(),
      siteId,
      siteName: site.siteName,
    },
  ];
  writeBundle(b);
  return site;
};

export const applyPutSite = (form: PutSiteIdApiForm) => {
  const b = readBundle();
  const i = b.sites.findIndex((s) => s.siteId === Number(form.id));
  if (i < 0) return false;
  const cur = b.sites[i];
  b.sites[i] = {
    ...cur,
    siteName: form.siteName,
    managers: form.managers,
    zipcode: form.zipcode,
    address: form.address,
    addressDetail: form.addressDetail,
    description: form.description,
    updatedAt: now(),
  };
  writeBundle(b);
  return true;
};

export const setSiteStatus = (id: number, status: string) => {
  const b = readBundle();
  const i = b.sites.findIndex((s) => s.siteId === id);
  if (i < 0) return false;
  b.sites[i] = { ...b.sites[i], status, updatedAt: now() };
  writeBundle(b);
  return true;
};

export const getMemberForm = (
  siteId: number,
  teamId: string | null,
  gubun: string,
  keyword: string,
) => {
  const b = readBundle();
  const block = b.membersBySite[String(siteId)] ?? { list: [], totalCount: 0 };
  let list = [...block.list];
  if (teamId) list = list.filter((m) => String(m.teamId) === String(teamId));
  if (gubun) list = list.filter((m) => m.status === gubun);
  const kw = (keyword ?? '').trim().toLowerCase();
  if (kw) {
    list = list.filter(
      (m) =>
        m.uname.toLowerCase().includes(kw) ||
        m.uemail.toLowerCase().includes(kw) ||
        m.uphone.includes(kw),
    );
  }
  return { list, totalCount: list.length };
};

export const setMemberStatus = (payload: {
  id: number;
  siteId: number;
  teamId: number | null;
  status: string;
}) => {
  const b = readBundle();
  const block = b.membersBySite[String(payload.siteId)];
  if (!block) return false;
  const m = block.list.find((x) => x.memberId === payload.id);
  if (!m) return false;
  m.status = payload.status;
  m.updatedAt = now();
  block.totalCount = block.list.length;
  writeBundle(b);
  return true;
};

export const applyMemberRole = (form: PutMemberRoleApiForm) => {
  const b = readBundle();
  const siteId = Number(form.siteId);
  const block = b.membersBySite[String(siteId)];
  if (!block) return false;
  const m = block.list.find((x) => String(x.uid) === String(form.uid));
  if (!m) return false;
  m.role = form.role;
  m.job = form.job;
  m.siteRole = form.role;
  if (form.teamId !== null && form.teamId !== '') {
    const tid = Number(form.teamId);
    m.teamId = tid;
    const t = getTeamForm(siteId).list.find((x) => x.teamId === tid);
    if (t) m.teamName = t.teamName;
  }
  if (form.canViewPrice !== undefined) {
    m.canViewPrice = form.canViewPrice;
  }
  m.updatedAt = now();
  writeBundle(b);
  return true;
};

/** 체험 — Lv4/Lv5 승인 멤버 단가·금액 권한 일괄 적용 */
export const applyBulkMemberExposure = (
  form: PutBulkMemberExposureApiForm,
  excludeUid?: string | number | null,
): number => {
  const b = readBundle();
  const siteId = Number(form.siteId);
  const block = b.membersBySite[String(siteId)];
  if (!block) return 0;

  let updatedCount = 0;
  for (const m of block.list) {
    if (m.status !== '2') continue;
    if (m.role !== form.role) continue;
    if (String(m.uid) === String(excludeUid ?? '')) continue;
    m.canViewPrice = form.canViewPrice;
    m.updatedAt = now();
    updatedCount += 1;
  }

  if (updatedCount > 0) {
    writeBundle(b);
  }
  return updatedCount;
};

export const getVendorForm = (
  siteId: number,
  gubun: string,
  keyword: string,
): GetVendorForm => {
  const b = readBundle();
  const block = b.vendorsBySite[String(siteId)] ?? { list: [], totalCount: 0 };
  let list = [...block.list];
  if (gubun === '1') list = list.filter((v) => v.status === '1');
  if (gubun === '2') list = list.filter((v) => v.status === '2');
  const kw = (keyword ?? '').trim().toLowerCase();
  if (kw) {
    list = list.filter(
      (v) =>
        v.vendorName.toLowerCase().includes(kw) ||
        v.vendorCode.toLowerCase().includes(kw),
    );
  }
  return { list, totalCount: list.length };
};

export const addVendor = (form: PostVendorApiForm) => {
  const b = readBundle();
  const siteId = Number(form.siteId);
  if (!siteId) return null;
  if (!b.vendorsBySite[String(siteId)])
    b.vendorsBySite[String(siteId)] = { list: [], totalCount: 0 };
  const block = b.vendorsBySite[String(siteId)];
  const target = (form.vendorName ?? '').trim().toLowerCase();
  if (
    target &&
    block.list.some((v) => v.vendorName.trim().toLowerCase() === target)
  ) {
    return 'DUPLICATE' as const;
  }
  const vendorId = nextId(block.list, 'vendorId');
  const site = b.sites.find((s) => s.siteId === siteId);
  const row: GetVendorFormList = {
    vendorId,
    siteId,
    ceoName: form.ceoName,
    vendorName: form.vendorName,
    vendorCode: `V-${vendorId}`,
    managers: form.managers,
    managerPhone: form.managerPhone,
    managerEmail: form.managerEmail,
    address: form.address ?? '',
    status: '1',
    description: form.description ?? '',
    createdAt: now(),
    updatedAt: now(),
    siteName: site?.siteName ?? '',
  };
  block.list.push(row);
  block.totalCount = block.list.length;
  writeBundle(b);
  return row;
};

export const updateVendor = (
  item: GetVendorFormList,
  patch: Partial<GetVendorFormList>,
) => {
  const b = readBundle();
  const block = b.vendorsBySite[String(item.siteId)];
  if (!block) return false;
  const i = block.list.findIndex((v) => v.vendorId === item.vendorId);
  if (i < 0) return false;
  block.list[i] = { ...block.list[i], ...patch, updatedAt: now() };
  block.totalCount = block.list.length;
  writeBundle(b);
  return true;
};

export const setVendorStatus = (
  vendorId: number,
  siteId: number,
  status: string,
) => {
  const b = readBundle();
  const block = b.vendorsBySite[String(siteId)];
  if (!block) return false;
  const v = block.list.find((x) => x.vendorId === vendorId);
  if (!v) return false;
  v.status = status;
  v.updatedAt = now();
  writeBundle(b);
  return true;
};

export const applyPutVendor = (form: PutVendorIdApiForm) => {
  const b = readBundle();
  for (const key of Object.keys(b.vendorsBySite)) {
    const block = b.vendorsBySite[key];
    const i = block.list.findIndex((v) => v.vendorId === Number(form.id));
    if (i < 0) continue;
    block.list[i] = {
      ...block.list[i],
      vendorName: form.vendorName,
      ceoName: form.ceoName,
      managers: form.managers,
      managerPhone: form.managerPhone,
      managerEmail: form.managerEmail,
      address: form.address,
      description: form.description,
      updatedAt: now(),
    };
    writeBundle(b);
    return true;
  }
  return false;
};

export const removeVendor = (vendorId: number) => {
  const b = readBundle();
  for (const key of Object.keys(b.vendorsBySite)) {
    const block = b.vendorsBySite[key];
    const next = block.list.filter((v) => v.vendorId !== vendorId);
    if (next.length !== block.list.length) {
      block.list = next;
      block.totalCount = next.length;
      writeBundle(b);
      return true;
    }
  }
  return false;
};

/** 기존 LS에 teamsBySite 가 없을 때 현장별 기본 팀 1건 보장 */
const ensureTeamsForSite = (siteId: number) => {
  const b = readBundle();
  const key = String(siteId);
  if (b.teamsBySite[key]?.length) return;
  const siteName = b.sites.find((s) => s.siteId === siteId)?.siteName ?? '';
  b.teamsBySite[key] = [
    {
      teamId: 1,
      teamName: '체험팀',
      status: '1',
      description: '',
      createdAt: now(),
      updatedAt: now(),
      siteId,
      siteName,
    },
  ];
  writeBundle(b);
};

const filterTeamList = (
  list: GetTeamFormList[],
  gubun: string,
  keyword: string,
) => {
  let r = [...list];
  if (gubun === '1') r = r.filter((t) => t.status === '1');
  if (gubun === '2') r = r.filter((t) => t.status === '2');
  const kw = (keyword ?? '').trim().toLowerCase();
  if (kw) {
    r = r.filter(
      (t) =>
        t.teamName.toLowerCase().includes(kw) ||
        (t.description ?? '').toLowerCase().includes(kw) ||
        String(t.teamId).includes(kw),
    );
  }
  return r;
};

export const getTeamForm = (
  siteId: number,
  filter?: { gubun?: string; keyword?: string },
): GetTeamForm => {
  seedSiteIfEmpty(null);
  ensureTeamsForSite(siteId);
  const raw = readBundle().teamsBySite[String(siteId)] ?? [];
  const list = filterTeamList(raw, filter?.gubun ?? '', filter?.keyword ?? '');
  return { list, totalCount: list.length };
};

/** 팀 검색 무한스크롤용 페이지 슬라이스 (운영 getTeamApi 페이지네이션과 동일 개념) */
export const getTeamSlice = (
  siteId: number,
  params: { gubun: string; keyword: string; pageNo: number; limit: number },
) => {
  seedSiteIfEmpty(null);
  ensureTeamsForSite(siteId);
  const raw = readBundle().teamsBySite[String(siteId)] ?? [];
  const filtered = filterTeamList(raw, params.gubun, params.keyword);
  const totalCount = filtered.length;
  const start = (params.pageNo - 1) * params.limit;
  const list = filtered.slice(start, start + params.limit);
  return { list, totalCount };
};

const nextTeamIdForSite = (siteId: number) => {
  const list = readBundle().teamsBySite[String(siteId)] ?? [];
  const max = list.reduce((m, t) => Math.max(m, t.teamId), 0);
  return max > 0 ? max + 1 : 1;
};

export const addExperienceTeam = (
  siteId: number,
  teamName: string,
  description: string,
): GetTeamFormList | null | 'DUPLICATE' => {
  if (!teamName.trim()) return null;
  const b = readBundle();
  ensureTeamsForSite(siteId);
  const key = String(siteId);
  const target = teamName.trim().toLowerCase();
  const exists = (b.teamsBySite[key] ?? []).some(
    (t) => t.teamName.trim().toLowerCase() === target,
  );
  if (exists) return 'DUPLICATE';
  const siteName = b.sites.find((s) => s.siteId === siteId)?.siteName ?? '';
  const row: GetTeamFormList = {
    teamId: nextTeamIdForSite(siteId),
    teamName: teamName.trim(),
    status: '1',
    description: description ?? '',
    createdAt: now(),
    updatedAt: now(),
    siteId,
    siteName,
  };
  b.teamsBySite[key] = [...(b.teamsBySite[key] ?? []), row];
  writeBundle(b);
  return row;
};

export const putExperienceTeam = (
  siteId: number,
  teamId: number,
  teamName: string,
  description: string,
) => {
  const b = readBundle();
  const key = String(siteId);
  const list = b.teamsBySite[key];
  if (!list) return false;
  const i = list.findIndex((t) => t.teamId === teamId);
  if (i < 0) return false;
  list[i] = {
    ...list[i],
    teamName: teamName.trim(),
    description: description ?? '',
    updatedAt: now(),
  };
  writeBundle(b);
  return true;
};

export const deleteExperienceTeam = (siteId: number, teamId: number) => {
  const b = readBundle();
  const key = String(siteId);
  const list = b.teamsBySite[key];
  if (!list) return false;
  b.teamsBySite[key] = list.filter((t) => t.teamId !== teamId);
  writeBundle(b);
  return true;
};

export const apiOk = <T>(result: T) => ({
  data: { code: '0000', message: '', result },
  status: 200 as const,
});
