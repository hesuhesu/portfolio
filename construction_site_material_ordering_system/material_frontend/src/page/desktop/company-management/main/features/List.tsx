import { useEffect, useMemo, useRef } from 'react';
import EmptyTr from '../../../../../common/components/EmptyTr';
import useGoToNavigation from '../../../../../common/hooks/useGoToNavigation';
import { formatPhoneNumber } from '../../../../../common/utils/formatPhoneNumber';
import { useGetAdmCompany } from '../../../../../hooks/adm/useGetAdmCompany';
import {
  GetAdmCompanyApiForm,
  GetAdmCompanyFormList,
} from '../../../../../interface/adm';
import { formatNumberComma } from '../../../../../common/utils/formatNumberComma';

const List = ({
  getAdmCompany,
  searchParams,
}: {
  getAdmCompany: ReturnType<typeof useGetAdmCompany>;
  searchParams: GetAdmCompanyApiForm;
}) => {
  const { goToNavigation } = useGoToNavigation();

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } =
    getAdmCompany;

  const list = useMemo(() => {
    const raw =
      (data?.pages.flatMap(
        (page) => page?.data?.result?.list ?? [],
      ) as GetAdmCompanyFormList[]) ?? [];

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

  const handleDetail = (id: number) =>
    goToNavigation(`company-management/detail/${id}`, {}, false);

  const handleAddCompany = () => {};

  return (
    <>
      <section className='main_contents'>
        <div className='flex_row_between_center mb-14px'>
          <h3 className='title'>
            회사 목록
            <span className='point'>
              {formatNumberComma(data?.pages?.[0]?.data?.result?.totalCount ?? 0)}
            </span>
            건
          </h3>
          {/* <TotalBtn
            btnText='회사 추가'
            className='color3'
            onClick={handleAddCompany}
          /> */}
        </div>
        <div className='table_wrap mb-16px mh100-265px'>
          <table className='my_table web_table'>
            <colgroup>
              <col style={{ width: '70px' }} />
              <col style={{ width: '200px' }} />
              <col style={{ width: '240px' }} />
              <col style={{ width: '200px' }} />
              <col style={{ width: '240px' }} />
              <col style={{ width: '140px' }} />
              <col />
              <col style={{ width: '200px' }} />
            </colgroup>
            <thead>
              <tr>
                <th>No.</th>
                <th>회사명</th>
                <th>회사코드</th>
                <th>대표자</th>
                <th>연락처</th>
                <th>현장 수</th>
                <th>비고</th>
                <th>상태</th>
              </tr>
            </thead>
            <tbody>
              {list?.length > 0 ? (
                list?.map((item, index) => (
                  <tr
                    className='pointer'
                    onClick={() => handleDetail(item.companyId)}
                  >
                    <td>
                      {(Number(searchParams?.pageNo) - 1) *
                        Number(searchParams?.limit) +
                        index +
                        1}
                    </td>
                    <td>{item.companyName ? item.companyName : '-'}</td>
                    <td>{item.companyCode ? item.companyCode : '-'}</td>
                    <td>{item.ceoName ? item.ceoName : '-'}</td>
                    <td>{item.phone ? formatPhoneNumber(item.phone) : '-'}</td>
                    <td>{item.siteCount ? formatNumberComma(item.siteCount) : '-'}</td>
                    <td className='t-left'>
                      {item.description ? item.description : '-'}
                    </td>
                    <td>
                      {item.status === '1' ? (
                        <span className='status a'>활성</span>
                      ) : item.status === '2' ? (
                        <span className='status b'>비활성</span>
                      ) : (
                        '-'
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <EmptyTr colSpan={8} />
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
