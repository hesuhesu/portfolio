import dayjs from 'dayjs';
import { useEffect, useMemo, useRef } from 'react';
import EmptyTr from '../../../../../common/components/EmptyTr';
import useGoToNavigation from '../../../../../common/hooks/useGoToNavigation';
import { formatPhoneNumber } from '../../../../../common/utils/formatPhoneNumber';
import { useGetInquiryList } from '../../../../../hooks/inquiry/useGetInquiryList';
import { GetInquiryListForm } from '../../../../../interface/inquiry';
import { formatNumberComma } from '../../../../../common/utils/formatNumberComma';

interface SearchParams {
  pageNo: number;
  limit: number;
}

const List = ({
  getInquiryList,
  searchParams,
}: {
  getInquiryList: ReturnType<typeof useGetInquiryList>;
  searchParams: SearchParams;
}) => {
  const { goToNavigation } = useGoToNavigation();

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } =
    getInquiryList;

  const list = useMemo(() => {
    const raw =
      (data?.pages.flatMap(
        (page) => page?.data?.result ?? [],
      ) as GetInquiryListForm[]) ?? [];

    return raw.sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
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

  const handleDetail = (data: GetInquiryListForm) =>
    goToNavigation(`contact/detail/${data.inquiryId}`, { data: data }, false);

  return (
    <>
      <section className='main_contents'>
        <h3 className='title mb-20px mt-5px'>
          문의 목록
          <span className='point'>{formatNumberComma(list?.[0]?.totalCount ?? 0)}</span>건
        </h3>
        <div className='table_wrap mb-16px mh100-265px'>
          <table className='my_table web_table' style={{ minWidth: '100%' }}>
            <colgroup>
              <col style={{ width: '4.10%' }} />
              <col style={{ width: '5.85%' }} />
              <col style={{ width: '9.37%' }} />
              <col style={{ width: '17.56%' }} />
              <col />
              <col style={{ width: '120px' }} />
              <col style={{ width: '80px' }} />
            </colgroup>
            <thead>
              <tr>
                <th>No.</th>
                <th>이름</th>
                <th>연락처</th>
                <th>이메일</th>
                <th>내용</th>
                <th>등록일자</th>
                <th>상태</th>
              </tr>
            </thead>
            <tbody style={{ wordBreak: 'keep-all' }}>
              {list?.length > 0 ? (
                list?.map((item, index) => (
                  <tr
                    className='pointer'
                    onClick={() => handleDetail(item)}
                    key={index}
                  >
                    <td>
                      {index +
                        1 +
                        (searchParams?.pageNo - 1) * searchParams?.limit}
                    </td>
                    <td>{item.writerName ? item.writerName : '-'}</td>
                    <td>
                      {item.writerPhoneNumber
                        ? formatPhoneNumber(item.writerPhoneNumber)
                        : '-'}
                    </td>
                    <td>{item.writerEmail ? item.writerEmail : '-'}</td>
                    <td className='t-left'>
                      {item.content ? item.content : '-'}
                    </td>
                    <td>
                      {item.createdAt
                        ? dayjs(item.createdAt).format('YYYY.MM.DD')
                        : '-'}
                    </td>
                    <td>
                      {item.status === '1' ? (
                        <span className='status b'>대기</span>
                      ) : item.status === '2' ? (
                        <span className='status c'>완료</span>
                      ) : (
                        '-'
                      )}
                      {/* <span className='status b'>대기</span> */}
                      {/* <span className='status c'>완료</span> */}
                    </td>
                  </tr>
                ))
              ) : (
                <EmptyTr colSpan={7} />
              )}
            </tbody>
          </table>
          <div ref={bottomRef} style={{ height: 1 }} />
        </div>
      </section>
    </>
  );
};

export default List;
