import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'react-router-dom';
import { PostBoardNoticeListApiForm } from '../interface';
import { postBoardNoticeListApi } from '../../../../api/board/announcement';

type NoticeListQueryOptions = {
  /** 본부(role=1) — 전체 탭은 targetBrand=ALL(브랜드 필터 없음) */
  isHq: boolean;
  /** 선택 가맹 브랜드 — 전체 탭에서 ALL + 해당 브랜드만 */
  franchiseBrand?: string | null;
};

export const usePostBoardNoticeList = (
  data: PostBoardNoticeListApiForm,
  options: NoticeListQueryOptions,
) => {
  const [urlSearchParams] = useSearchParams();
  const { isHq, franchiseBrand } = options;

  // URL에서 page 읽음 (PaginationMain이 ?page=X 형식으로 설정)
  const page = Number(urlSearchParams.get('page')) || data.pageNo || 1;

  // API 요청 시 page를 pageNo로 맵핑
  const apiData: PostBoardNoticeListApiForm & {
    startAt: string;
    endAt: string;
    viewerFranchiseBrand?: string;
  } = {
    ...data,
    pageNo: page,
    startAt: data?.startAt + 'T00:00:00Z',
    endAt: data?.endAt + 'T23:59:59.999Z',
  };
  if (!data.category?.trim()) {
    delete (apiData as { category?: string }).category;
  }

  const tabBrand = data.targetBrand?.trim() || '';
  if (tabBrand) {
    // 하나/케어 탭: exact match
    apiData.targetBrand = tabBrand;
  } else if (isHq) {
    // 본부 전체 탭: ALL → 백엔드에서 브랜드 필터 생략(HANA/CARE/ALL 전부)
    apiData.targetBrand = 'ALL';
  } else {
    // 가맹 전체 탭: targetBrand 미전달 + 선택 브랜드로 ALL|본인브랜드
    delete (apiData as { targetBrand?: string }).targetBrand;
    const brand = franchiseBrand === 'CARE' ? 'CARE' : 'HANA';
    apiData.viewerFranchiseBrand = brand;
  }

  return useQuery({
    queryKey: ['postBoardNoticeList', apiData],
    queryFn: async () => {
      const res = await postBoardNoticeListApi(apiData);
      if (res?.data?.code === '0000') {
        return res.data.result;
      }
      throw new Error(res?.data?.message || '조회 실패');
    },
    enabled: !!data?.pageNo,
  });
};
