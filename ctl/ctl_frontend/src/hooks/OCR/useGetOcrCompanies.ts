import { useQuery } from '@tanstack/react-query';
import { GetOcrCompaniesApiForm } from '../../interfaces/OCR';
import { getOcrCompaniesApi } from '../../apis/OCR';

/**
 * 선적서류 OCR — 업체 목록 조회
 * GET /api/ocr/companies
 * Hook: useGetOcrCompanies
 */
// @preserve-start
export const useGetOcrCompanies = (data?: GetOcrCompaniesApiForm) => {
  return useQuery({
    queryKey: ['getOcrCompanies', data],
    queryFn: () => getOcrCompaniesApi(data),
    enabled: !!data,
    select: (res) => res?.data?.result ?? emptyCompanyList,
  });
};
// @preserve-end;;
