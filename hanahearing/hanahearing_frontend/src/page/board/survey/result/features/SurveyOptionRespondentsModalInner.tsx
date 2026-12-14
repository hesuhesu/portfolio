import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getSurveySurveyIdOptionRespondentsApi } from '../../../../../api/board/survey';
import { SurveyOptionRespondentData } from '../../interface';
import SortableTh from '../../../../../common/component/table/SortableTh';
import {
  clientSortRows,
  cycleListSortDir,
  ListSortDir,
} from '../../../../../common/utils/listSort';

type Props = {
  surveyId: number;
  surveyQuestionId: number;
  surveyOptionId: number;
};

/** 참여자 목록 모달(FranchiseConfirmersModal)과 동일한 역할 뱃지 */
const getRoleBadgeClass = (role: string) =>
  role === '2'
    ? 'pill_status m-auto h-30px color-4'
    : 'pill_status m-auto h-30px color-5';

/** 설문 막대 클릭 시 선택지 응답자(센터·역할·이름) */
export default function SurveyOptionRespondentsModalInner({
  surveyId,
  surveyQuestionId,
  surveyOptionId,
}: Props) {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: [
      'surveyOptionRespondents',
      surveyId,
      surveyQuestionId,
      surveyOptionId,
    ],
    queryFn: async () => {
      const res = await getSurveySurveyIdOptionRespondentsApi(
        surveyId,
        surveyQuestionId,
        surveyOptionId,
      );
      if (String(res?.data?.code) === '0000') {
        return (res?.data?.result ?? []) as SurveyOptionRespondentData[];
      }
      throw new Error(res?.data?.message ?? '조회에 실패했습니다.');
    },
    enabled: surveyId > 0 && surveyQuestionId > 0 && surveyOptionId > 0,
  });

  const rows = data ?? [];

  /** 동일 사용자가 여러 센터(user_franchise)에 묶이면 행이 중복되므로 userId 기준으로 센터명만 합침 */
  const groupedRows = useMemo(() => {
    const byUser = new Map<
      number,
      {
        userId: number;
        userName: string;
        role: string;
        roleLabel: string;
        centers: Set<string>;
      }
    >();

    for (const row of rows) {
      const uid = row.userId;
      if (uid == null || Number.isNaN(Number(uid))) continue;

      let g = byUser.get(uid);
      if (!g) {
        g = {
          userId: uid,
          userName: row.userName ?? '',
          role: String(row.role ?? ''),
          roleLabel: row.roleLabel ?? String(row.role ?? ''),
          centers: new Set<string>(),
        };
        byUser.set(uid, g);
      }
      const cn = (row.centerName ?? '').trim();
      if (cn) {
        g.centers.add(cn);
      }
    }

    return Array.from(byUser.values())
      .map((g) => ({
        userId: g.userId,
        userName: g.userName,
        role: g.role,
        roleLabel: g.roleLabel,
        centersDisplay: [...g.centers]
          .sort((a, b) => a.localeCompare(b, 'ko'))
          .join(', '),
      }))
      .sort((a, b) => a.userName.localeCompare(b.userName, 'ko'));
  }, [rows]);

  // 전량 조회된 모달 테이블 — 클라이언트 정렬(기본값은 이름 오름차순 유지)
  const [sortBy, setSortBy] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<ListSortDir | null>(null);
  const handleColumnSort = (sortKey: string) => {
    const next = cycleListSortDir(sortBy, sortDir, sortKey);
    setSortBy(next.sortBy);
    setSortDir(next.sortDir);
  };
  const sortedRows = clientSortRows(groupedRows, sortBy, sortDir);

  return (
    <div className="p-3">
      {isLoading ? (
        <p className="color-555 mb-0">불러오는 중…</p>
      ) : isError ? (
        <p className="text-danger mb-0">
          {(error as Error)?.message ?? '조회에 실패했습니다.'}
        </p>
      ) : (
        <div className="table_scroll" style={{ maxHeight: 420 }}>
          <table
            className="table table-sm table-bordered my_table mb-0 mw-unset"
            style={{ tableLayout: 'fixed', width: '100%' }}
          >
            <colgroup>
              <col style={{ width: '62%' }} />
              <col style={{ width: '18%' }} />
              <col style={{ width: '20%' }} />
            </colgroup>
            <thead>
              <tr>
                <SortableTh
                  label="센터"
                  sortKey="centersDisplay"
                  activeSortBy={sortBy}
                  activeSortDir={sortDir}
                  onSort={handleColumnSort}
                  className="align-middle"
                />
                <SortableTh
                  label="역할"
                  sortKey="roleLabel"
                  activeSortBy={sortBy}
                  activeSortDir={sortDir}
                  onSort={handleColumnSort}
                  className="align-middle text-center"
                />
                <SortableTh
                  label="이름"
                  sortKey="userName"
                  activeSortBy={sortBy}
                  activeSortDir={sortDir}
                  onSort={handleColumnSort}
                  className="align-middle text-center"
                />
              </tr>
            </thead>
            <tbody>
              {sortedRows.length === 0 ? (
                <tr>
                  <td colSpan={3} className="text-center text-muted">
                    응답자가 없습니다.
                  </td>
                </tr>
              ) : (
                sortedRows.map((row) => (
                  <tr key={row.userId}>
                    <td
                      className="align-middle"
                      style={{ wordBreak: 'break-word' }}
                    >
                      {row.centersDisplay || '-'}
                    </td>
                    <td className="align-middle text-center">
                      <span
                        className={getRoleBadgeClass(String(row.role ?? ''))}
                      >
                        {row.roleLabel || row.role || '-'}
                      </span>
                    </td>
                    <td className="align-middle text-center text-nowrap">
                      {row.userName ?? '-'}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
