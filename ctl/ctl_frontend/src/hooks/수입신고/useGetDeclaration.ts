import { useQuery } from '@tanstack/react-query';
import { GetDeclarationApiForm, GetDeclarationForm } from '../../interfaces/수입신고';
import { getDeclarationApi } from '../../apis/수입신고';

/** 수입신고 목록 queryKey — 업로드·삭제 후 invalidate */
export const GET_DECLARATION_QUERY_KEY = ['getDeclaration'] as const;

const emptyDeclarationList: GetDeclarationForm = {
  contents: [],
  totalCount: 0,
  page: 1,
  size: 20,
  totalPage: 0,
  last: true,
};

/**
 * 수입신고 목록 조회
 * GET /api/declaration
 * Hook: useGetDeclaration
 */
// @preserve-start
export const useGetDeclaration = (data?: GetDeclarationApiForm) => {
  return useQuery({
    queryKey: [...GET_DECLARATION_QUERY_KEY, data],
    queryFn: () => getDeclarationApi(data),
    enabled: !!data,
    select: (res) =>
      (res?.data?.result as GetDeclarationForm | undefined) ??
      emptyDeclarationList,
  });
};
// @preserve-end
;