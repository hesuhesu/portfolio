/**
 * @file URL 기반 메인 목록 Pagination
 * @description 페이지 이동은 searchParams의 page/pageNo.
 */
import { useNavigate, useSearchParams } from 'react-router-dom';

interface PaginationProps {
  totalCount: number;
  limit: number;
  disabled?: boolean;
  onClickCallback?: () => void;
  onDisabledCallback?: () => void;
  showPageCount?: boolean;
}

/**
 * URL query string 사용하는 Pagination
 * 메인 페이지 리스트의 Pagination에만 사용
 */
export function PaginationMain({
  totalCount,
  limit,
  disabled,
  onClickCallback,
  onDisabledCallback,
}: PaginationProps) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const pageParamKey = searchParams.get('pageNo') ? 'pageNo' : 'page';

  const page =
    Number(searchParams.get('pageNo') ?? searchParams.get('page')) ?? 1;
  const totalPage = totalCount !== 0 ? Math.ceil(totalCount / limit) : 1;

  const buildQuery = (pageNo: number) => {
    const params = new URLSearchParams(searchParams);
    const validPage = Math.max(1, Math.min(totalPage, pageNo));
    params.set(pageParamKey, validPage.toString());
    return `?${params.toString()}`;
  };

  const navigateToPage = (pageNo: number) => {
    navigate(buildQuery(pageNo));
  };

  const buildPage = (pageNo: number) => {
    const pageElement = [];

    const pageDisplayCount = 9;
    const half = Math.floor(pageDisplayCount / 2);

    let startPage = pageNo - half;
    let endPage = pageNo + half;

    if (startPage < 1) {
      endPage += 1 - startPage;
      startPage = 1;
    }

    if (endPage > totalPage) {
      startPage -= endPage - totalPage;
      endPage = totalPage;
    }

    if (startPage < 1) startPage = 1;

    for (let i = startPage; i <= endPage; i++) {
      if (i === pageNo) {
        pageElement.push(
          <li key={i} className='active'>
            {i}
          </li>,
        );
      } else {
        pageElement.push(
          <li key={i} className='' onClick={() => navigateToPage(i)}>
            {i}
          </li>,
        );
      }
    }

    return pageElement;
  };

  const btnCallback = (number: number) => {
    if (!disabled) {
      onClickCallback && onClickCallback();
      navigateToPage(number);
    } else {
      onDisabledCallback && onDisabledCallback();
    }
  };

  return (
    <div className='pagination-container'>
      <ul>
        <li
          className={`pg_nav first ${page === 1 ? 'disabled' : ''}`}
          onClick={page > 1 ? () => btnCallback(1) : undefined}
        />
        <li
          className={`pg_nav prev ${page === 1 ? 'disabled' : ''}`}
          onClick={page > 1 ? () => btnCallback(page - 1) : undefined}
        />
        {buildPage(page)}
        <li
          className={`pg_nav next ${page === totalPage ? 'disabled' : ''}`}
          onClick={page < totalPage ? () => btnCallback(page + 1) : undefined}
        />
        <li
          className={`pg_nav last ${page === totalPage ? 'disabled' : ''}`}
          onClick={
            page < totalPage ? () => btnCallback(totalPage) : undefined
          }
        />
      </ul>
    </div>
  );
}
