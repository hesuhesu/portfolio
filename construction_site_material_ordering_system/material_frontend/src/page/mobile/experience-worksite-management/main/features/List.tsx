import { useAtomValue } from 'jotai';
import { useEffect, useMemo, useRef } from 'react';
import TotalBtn from '../../../../../common/components/button/TotalBtn';
import useGoToNavigation from '../../../../../common/hooks/useGoToNavigation';
import { useModal } from '../../../../../common/hooks/useModal';
import { useRole } from '../../../../../common/hooks/useRole';
import ExperienceAddSiteModal from '../mod/ExperienceAddSiteModal';
import { jwtInfo } from '../../../../../common/state';
import { formatComma } from '../../../../../common/utils/formatComma';
import { formatPhoneNumber } from '../../../../../common/utils/formatPhoneNumber';
import { useExperienceGetSiteV2 } from '../../_local/worksiteLocalHooks';
import {
  GetSiteV2ApiForm,
  GetSiteV2FormList,
} from '../../../../../interface/site';
import { formatNumberComma } from '../../../../../common/utils/formatNumberComma';

const List = ({
  getSiteV2,
  searchParams,
}: {
  getSiteV2: ReturnType<typeof useExperienceGetSiteV2>;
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
    goToNavigation(`m/experience-worksite-management/detail/${siteId}`, {}, false);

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
        <ExperienceAddSiteModal companyId={Number(jwt?.companyInfo?.companyId)} />
      ),
      type: '',
      depth: 2,
    });
  };

  return (
    <>
      <p className='divider mb-14px' />
      <section className='main_contents_sec'>
        <div className='flex_row_between_center'>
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
            />
          )}
        </div>
        <ul className='my_list_wrap uld mb-16px'>
          {list?.length > 0 ? (
            list?.map((item, index) => (
              <li className='pointer' onClick={() => handleDetail(item.siteId)}>
                <div className='li_top_contents'>
                  <p className='long_text'>
                    {item.siteName ? item.siteName : '-'}
                  </p>
                  <p className='flex_row_center'>
                    <span className='team'>
                      {item.siteCode ? item.siteCode : '-'}
                    </span>
                    <span>
                      {item.managers
                        ? item.managers +
                          `${item.lv3UserCount > 1 ? ` 외 ${formatNumberComma(item.lv3UserCount - 1)}명` : ''}`
                        : '-'}
                    </span>
                    <span
                      className={`status m-0 ${item.status === '1' ? 'a' : item.status === '2' ? 'b' : ''}`}
                    >
                      {item.status === '1'
                        ? '활성'
                        : item.status === '2'
                          ? '비활성'
                          : '-'}
                    </span>
                  </p>
                  <p className='flex_row_center'>
                    <span className='f-16px'>
                      {item.uphone ? formatPhoneNumber(item.uphone) : '-'}
                    </span>
                    <span>
                      <b>관리자</b>{' '}
                      {isNaN(item.lv3UserCount) || isNaN(item.lv4UserCount)
                        ? '-'
                        : formatComma(
                            Number(item.lv3UserCount + item.lv4UserCount),
                          )}
                    </span>
                    <span>
                      <b>팀원</b>
                      {isNaN(item.lv5UserCount)
                        ? '-'
                        : formatComma(item.lv5UserCount)}
                    </span>
                  </p>
                </div>
              </li>
            ))
          ) : (
            <li className='flex_center_center'>
              <p>조회된 데이터가 없습니다.</p>
            </li>
          )}
        </ul>
        <div ref={bottomRef} style={{ height: 1 }} />
      </section>
    </>
  );
};

export default List;
