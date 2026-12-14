import type { GetMemberFormList } from '../../interface/member';

/** 일괄 노출 권한 적용 대상 인원 (승인·본인 제외) */
export const countBulkExposureTargets = (
  members: GetMemberFormList[] | undefined,
  role: '4' | '5',
  excludeUid?: string | number | null,
): number =>
  (members ?? []).filter(
    (member) =>
      member.status === '2' &&
      member.role === role &&
      String(member.uid) !== String(excludeUid ?? ''),
  ).length;
