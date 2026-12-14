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
    goToNavigation(`m/contact/detail/${data.inquiryId}`, { data: data }, false);

  return (
    <>
      <p className='divider mb-14px' />
      <section className='main_contents_sec'>
        <h3 className='title'>
          문의 목록
          <span className='point'>{formatNumberComma(list?.[0]?.totalCount ?? 0)}</span>건
        </h3>

        <ul className='my_list_wrap uld mb-10px'>
          {list?.length > 0 ? (
            list?.map((item, index) => (
              <li
                className='pointer'
                onClick={() => handleDetail(item)}
                key={index}
              >
                <div className='li_top_contents mb-8px'>
                  <p className='flex_row_center'>
                    <span>
                      {index +
                        1 +
                        (searchParams?.pageNo - 1) * searchParams?.limit}
                    </span>
                    <span>{item.writerName ? item.writerName : '-'}</span>
                    <span>
                      {item.writerPhoneNumber
                        ? formatPhoneNumber(item.writerPhoneNumber)
                        : '-'}
                    </span>
                    <span
                      className={`status m-0 ${
                        item.status === '1'
                          ? 'b'
                          : item.status === '2'
                            ? 'c'
                            : ''
                      }`}
                    >
                      {item.status === '1'
                        ? '대기'
                        : item.status === '2'
                          ? '완료'
                          : '-'}
                    </span>
                  </p>
                  <p className='flex_row_center'>
                    <span className='f-16px'>
                      {item.writerEmail ? item.writerEmail : '-'}
                    </span>
                  </p>
                </div>
                <div className='li_bottom_contents'>
                  <p className='mb-8px'>
                    <span className='t-75'>
                      {item.createdAt
                        ? dayjs(item.createdAt).format('YYYY.MM.DD')
                        : '-'}
                    </span>
                  </p>
                  <p className='long_text'>
                    {item.content ? item.content : '-'}
                  </p>
                </div>
              </li>
            ))
          ) : (
            <EmptyTr colSpan={3} />
          )}
        </ul>
        <div ref={bottomRef} style={{ height: 1 }} />
      </section>
    </>
  );
};

export default List;
