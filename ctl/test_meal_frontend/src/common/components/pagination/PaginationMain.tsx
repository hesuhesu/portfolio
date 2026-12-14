import { useNavigate, useSearchParams } from 'react-router-dom';

interface PaginationProps {
  totalCount: number;
  limit: number;
  setLimit?: (limit: number) => void;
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
  setLimit,
  disabled,
  onClickCallback,
  onDisabledCallback,
  showPageCount = true,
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

  /** URL과 react-hook-form의 page를 함께 맞춤 (목록이 watch('page')를 쓰는 화면 대응) */
  const navigateToPage = (pageNo: number) => {
    const validPage = Math.max(1, Math.min(totalPage, pageNo));
    navigate(buildQuery(pageNo));
  };

  const resetToFirstPage = () => {
    navigate(buildQuery(1));
  };

  const buildPage = (pageNo: number) => {
    const pageElement = [];

    const pageDisplayCount = 9;
    const half = Math.floor(pageDisplayCount / 2);

    let startPage = pageNo - half;
    let endPage = pageNo + half;

    // 1보다 작으면 앞쪽 보정
    if (startPage < 1) {
      endPage += 1 - startPage;
      startPage = 1;
    }

    // 마지막 페이지보다 크면 뒤쪽 보정
    if (endPage > totalPage) {
      startPage -= endPage - totalPage;
      endPage = totalPage;
    }

    // 다시 1보다 작을 수 있으므로 보정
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
    <>
      <div className='pagination-container'>
        <ul>
          <li
            className={`pg_nav first ${page === 1 ? 'disabled' : ''}`}
            onClick={page > 1 ? () => btnCallback(1) : undefined}
          >
            {/* <img
            src={
              process.env.PUBLIC_URL +
              `/assets/icons/pg_first${page === 1 ? '_disabled' : ''}.png`
            }
            alt='First Page'
          /> */}
          </li>
          <li
            className={`pg_nav prev ${page === 1 ? 'disabled' : ''}`}
            onClick={page > 1 ? () => btnCallback(page - 1) : undefined}
          >
            {/* <img
            src={
              process.env.PUBLIC_URL +
              `/assets/icons/pg_prev${page === 1 ? '_disabled' : ''}.png`
            }
            alt='Previous Page'
          /> */}
          </li>
          {buildPage(page)}
          <li
            className={`pg_nav next ${page === totalPage ? 'disabled' : ''}`}
            onClick={page < totalPage ? () => btnCallback(page + 1) : undefined}
          >
            {/* <img
            src={
              process.env.PUBLIC_URL +
              `/assets/icons/pg_next${page === totalPage ? '_disabled' : ''}.png`
            }
            alt='Next Page'
          /> */}
          </li>
          <li
            className={`pg_nav last ${page === totalPage ? 'disabled' : ''}`}
            onClick={
              page < totalPage ? () => btnCallback(totalPage) : undefined
            }
          >
            {/* <img
            src={
              process.env.PUBLIC_URL +
              `/assets/icons/pg_last${page === totalPage ? '_disabled' : ''}.png`
            }
            alt='Last Page'
          /> */}
          </li>
        </ul>
      </div>
    </>
  );
}
