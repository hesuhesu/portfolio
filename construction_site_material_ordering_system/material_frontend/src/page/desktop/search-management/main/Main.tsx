import dayjs from 'dayjs';
import { useEffect, useMemo, useRef } from 'react';
import TotalBtn from '../../../../common/components/button/TotalBtn';
import EmptyTr from '../../../../common/components/EmptyTr';
import { useDynamicSearchParams } from '../../../../common/hooks/useDynamicSearchParams';
import { useFileDownload } from '../../../../common/hooks/useFileDownload';
import { useGetSearchFail } from '../../../../hooks/search-fail/useGetSearchFail';
import { GetSearchFailForm } from '../../../../interface/search-fail';
import { formatNumberComma } from '../../../../common/utils/formatNumberComma';

const Main = () => {
  const { searchParams, searchParamsNavigation } = useDynamicSearchParams(
    {
      limit: 1000,
      pageNo: 1,
    },
    ['pageNo'],
  );
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useGetSearchFail(searchParams);

  const { mutate: excelDownload } = useFileDownload({
    api: 'getSearchFailExcelDownloadApi',
    name: '검색 실패 목록 엑셀',
    format: 'xlsx',
  });

  const list = useMemo(() => {
    const raw =
      (data?.pages.flatMap(
        (page) => page?.data?.result ?? [],
      ) as GetSearchFailForm[]) ?? [];

    return raw.sort(
      (a, b) =>
        new Date(b.searchDateTime).getTime() -
        new Date(a.searchDateTime).getTime(),
    );
  }, [data]);

  const observerRef = useRef<IntersectionObserver | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!bottomRef.current) return;

    if (observerRef.current) {
      observerRef.current.disconnect();
    }

    observerRef.current = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      {
        root: null, // viewport 기준
        threshold: 0, // 조금만 보여도
        rootMargin: '100px 0px', // 거의 바닥일 때
      },
    );

    observerRef.current.observe(bottomRef.current);

    return () => observerRef.current?.disconnect();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  const handleExcelDownload = () => excelDownload(null);

  const formatPhoneNumber = (value?: string) => {
    if (!value) return '-';

    // 숫자만 추출 (하이픈 포함/미포함 모두 대응)
    const digits = value.replace(/\D/g, '');

    // 휴대폰 번호 (3-4-4)
    if (digits.length === 11) {
      return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`;
    }

    // 그 외는 그대로 반환
    return value;
  };

  return (
    <div className='main_contents_sec'>
      <section className='main_contents'>
        <div className='flex_row_between_center mb-14px'>
          <h3 className='title'>
            검색 실패 목록
            <span className='point'>{formatNumberComma(list?.[0]?.totalCount ?? 0)}</span>
            건
            <TotalBtn
              btnText='엑셀 다운로드'
              className='grey2 excel me-20px'
              onClick={handleExcelDownload}
            />
          </h3>
          <span className='t-primary'>
            현장용어 차이로 인한 검색 실패를 줄여, 요청 시간을 절약하세요!
          </span>
        </div>
        <div className='table_wrap mb-16px mh100-265px'>
          <table className='my_table web_table'>
            <colgroup>
              <col style={{ width: '60px' }} />
              <col />
              <col style={{ width: '200px' }} />
              <col style={{ width: '250px' }} />
              <col style={{ width: '200px' }} />
              <col style={{ width: '200px' }} />
            </colgroup>
            <thead>
              <tr>
                <th>No.</th>
                <th>검색 실패 문자</th>
                <th>검색자</th>
                <th>연락처</th>
                <th>현장코드</th>
                <th>검색일</th>
              </tr>
            </thead>
            <tbody>
              {list?.length > 0 ? (
                list?.map((item: GetSearchFailForm, index: number) => (
                  <tr key={index}>
                    <td>
                      {formatNumberComma(list?.[0]?.totalCount - index - 10 * (searchParams.pageNo - 1))}
                    </td>
                    <td className='t-left'>
                      {item.failKeyword ? item.failKeyword : '-'}
                    </td>
                    <td>{item.searcherName ? item.searcherName : '-'}</td>
                    <td>
                      {item.searcherPhoneNumber
                        ? formatPhoneNumber(item.searcherPhoneNumber)
                        : '-'}
                    </td>
                    <td>{item.siteCode ? item.siteCode : '-'}</td>
                    <td>
                      {item.searchDateTime
                        ? dayjs(item.searchDateTime).format('YYYY.MM.DD')
                        : ''}
                    </td>
                  </tr>
                ))
              ) : (
                <EmptyTr colSpan={6} />
              )}
            </tbody>
          </table>
          <div ref={bottomRef} style={{ height: 1 }} />
        </div>
      </section>
    </div>
  );
};

export default Main;
