import { useAtomValue } from 'jotai';
import { useEffect, useMemo, useRef } from 'react';
import TotalBtn from '../../../../../common/components/button/TotalBtn';
import EmptyTr from '../../../../../common/components/EmptyTr';
import useGoToNavigation from '../../../../../common/hooks/useGoToNavigation';
import { useModal } from '../../../../../common/hooks/useModal';
import { useRole } from '../../../../../common/hooks/useRole';
import AddSiteModal from '../../../../../common/mod/AddSiteModal';
import { jwtInfo } from '../../../../../common/state';
import { formatComma } from '../../../../../common/utils/formatComma';
import { formatPhoneNumber } from '../../../../../common/utils/formatPhoneNumber';
import { useGetSiteV2 } from '../../../../../hooks/site/useGetSiteV2';
import {
  GetSiteV2ApiForm,
  GetSiteV2FormList,
} from '../../../../../interface/site';
import { formatNumberComma } from '../../../../../common/utils/formatNumberComma';

const List = ({
  getSiteV2,
  searchParams,
}: {
  getSiteV2: ReturnType<typeof useGetSiteV2>;
  searchParams: GetSiteV2ApiForm;
}) => {
  const jwt = useAtomValue(jwtInfo);
  const { role } = useRole();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } = getSiteV2;

  const list = useMemo(() => {
    const raw =
      (data?.pages.flatMap(
        (page) => page?.data?.result?.list ?? [],
      ) as GetSiteV2FormList[]) ?? [];

    return raw;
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

  const handleDetail = (siteId: number) =>
    goToNavigation(`worksite-management/detail/${siteId}`, {}, false);

  // const handleAddSite = () => {
  //   handleModal({
  //     isOpen: true,
  //     title: '회사 찾기',
  //     className: 'm_sm',
  //     contents: <SearchCompanyModal />,
  //     type: '',
  //   });
  // };

  const handleAddSite = () => {
    handleModal({
      isOpen: true,
      title: '현장 추가',
      className: 'm_sm',
      contents: (
        <AddSiteModal companyId={Number(jwt?.companyInfo?.companyId)} />
      ),
      type: '',
      depth: 2,
    });
  };

  return (
    <>
      <section
        className={`main_contents ${jwt?.hasCompany === false ? 'disable-layer' : ''}`}
      >
        <div className='flex_row_between_center mb-14px'>
          <h3 className='title'>
            현장 목록
            <span className='point'>
              {formatNumberComma(data?.pages?.[0]?.data?.result?.totalCount ?? 0)}
            </span>
            건
          </h3>
          {role === 2 && (
            <TotalBtn
              btnText='현장 추가'
              className='color3'
              onClick={handleAddSite}
              disabled={jwt?.hasCompany === false}
            />
          )}
        </div>
        <div className='table_wrap mb-16px mh100-265px'>
          <table className='my_table web_table'>
            <colgroup>
              <col style={{ width: '70px' }} />
              <col />
              <col style={{ width: '200px' }} />
              <col style={{ width: '200px' }} />
              <col style={{ width: '200px' }} />
              <col style={{ width: '150px' }} />
              <col style={{ width: '150px' }} />
              <col style={{ width: '130px' }} />
            </colgroup>
            <thead>
              <tr>
                <th>No.</th>
                <th>현장명</th>
                <th>현장코드</th>
                <th>대표 관리자</th>
                <th>연락처</th>
                <th>관리자</th>
                <th>팀원</th>
                <th>상태</th>
              </tr>
            </thead>
            <tbody>
              {list?.length > 0 ? (
                list?.map((item, index) => (
                  <tr
                    className='pointer'
                    onClick={() => handleDetail(item.siteId)}
                  >
                    <td>
                      {(Number(searchParams?.pageNo) - 1) *
                        Number(searchParams?.limit) +
                        index +
                        1}
                    </td>
                    <td className='t-left'>
                      {item.siteName ? item.siteName : '-'}
                    </td>
                    <td>{item.siteCode ? item.siteCode : '-'}</td>
                    <td>
                      {item.managers
                        ? item.managers +
                          `${item.lv3UserCount > 1 ? ` 외 ${formatNumberComma(item.lv3UserCount - 1)}명` : ''}`
                        : '-'}
                    </td>
                    <td>
                      {item.uphone ? formatPhoneNumber(item.uphone) : '-'}
                    </td>
                    <td>
                      {isNaN(item.lv3UserCount) || isNaN(item.lv4UserCount)
                        ? '-'
                        : formatComma(
                            Number(item.lv3UserCount + item.lv4UserCount),
                          )}
                    </td>
                    <td>
                      {isNaN(item.lv5UserCount)
                        ? '-'
                        : formatComma(item.lv5UserCount)}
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
