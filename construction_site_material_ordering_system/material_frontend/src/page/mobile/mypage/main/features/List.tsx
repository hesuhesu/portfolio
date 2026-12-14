import { useQueryClient } from '@tanstack/react-query';
import { useAtom, useAtomValue } from 'jotai';
import { useMemo } from 'react';
import TotalBtn from '../../../../../common/components/button/TotalBtn';
import useGoToNavigation from '../../../../../common/hooks/useGoToNavigation';
import { useModal } from '../../../../../common/hooks/useModal';
import { useRole } from '../../../../../common/hooks/useRole';
import SearchSiteModal from '../../../../../common/mod/SearchSiteModal';
import { jwtInfo, siteInfo, siteListInfo } from '../../../../../common/state';
import { useDeleteSiteId } from '../../../../../hooks/site/useDeleteSiteId';
import { useGetSiteCompany } from '../../../../../hooks/site/useGetSiteCompany';
import {
  defaultGetSiteCompanyApiForm,
  GetSiteFormList,
} from '../../../../../interface/site';
import { formatNumberComma } from '../../../../../common/utils/formatNumberComma';

const List = ({ keyword }: { keyword: string }) => {
  const qc = useQueryClient();
  const jwt = useAtomValue(jwtInfo);
  const [site, setSite] = useAtom(siteInfo);
  const siteList = useAtomValue(siteListInfo);

  const { role } = useRole();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  const { data: getSiteCompany } = useGetSiteCompany(
    {
      ...defaultGetSiteCompanyApiForm,
      companyId: jwt?.companyInfo?.companyId ?? null,
    },
    role === 2 ? 1 : 2,
  );
  const { mutate: deleteSiteId } = useDeleteSiteId();

  const normalize = (value: string) => value.replace(/\s+/g, '').toLowerCase();

  const filteredSiteList = useMemo(() => {
    if (!siteList) return [];

    const normalizedKeyword = normalize(keyword);

    return [...siteList]
      .filter((item) =>
        !keyword ? true : normalize(item.siteName).includes(normalizedKeyword),
      )
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      );
  }, [siteList, keyword]);

  const filteredCompanySiteList = useMemo(() => {
    const list = getSiteCompany?.list ?? [];

    const normalizedKeyword = normalize(keyword);

    return [...list]
      .filter((item: GetSiteFormList) =>
        !keyword ? true : normalize(item.siteName).includes(normalizedKeyword),
      )
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      );
  }, [getSiteCompany?.list, keyword]);

  const handleSearchSiteModal = () => {
    handleModal({
      isOpen: true,
      title: '현장 검색',
      className: 'm_sm',
      contents: <SearchSiteModal myPageMode={true} />,
      type: '',
      depth: 1,
    });
  };

  const handleGoToSite = (siteId: number, siteName: string, role: number) => {
    handleModal({
      isOpen: true,
      contents: `${siteName} 현장으로 이동하시겠습니까?`,
      type: 'select',
      depth: 1,
      callback: () => {
        if (role === 2) {
          localStorage.setItem(
            'site',
            JSON.stringify(
              getSiteCompany?.list?.find(
                (site: GetSiteFormList) => site.siteId === siteId,
              ) ?? null,
            ),
          );
          setSite(
            getSiteCompany?.list?.find(
              (site: GetSiteFormList) => site.siteId === siteId,
            ) ?? null,
          );
          goToNavigation('m/material-request', {}, true);
          return;
        }
        localStorage.setItem(
          'site',
          JSON.stringify(
            siteList?.find((site) => site.siteId === siteId) ?? null,
          ),
        );
        setSite(siteList?.find((site) => site.siteId === siteId) ?? null);
        goToNavigation('m/material-request', {}, true);
      },
    });
  };

  const handleChangeSiteStatus = (site: GetSiteFormList) => {
    handleModal({
      isOpen: true,
      contents: `정말로 ${site?.siteName}\n현장을 활성화하시겠습니까?`,
      type: 'select',
      depth: 1,
      callback: () => {
        deleteSiteId(
          { id: Number(site.siteId), status: '1' },
          {
            onSuccess: (res) => {
              if (String(res?.data?.code) === '0000' && res?.status === 200) {
                qc.invalidateQueries({ queryKey: ['getMyPage'] });
                qc.invalidateQueries({ queryKey: ['getSiteCompany'] });
              }
            },
          },
        );
      },
    });
  };

  const handleExitSite = () => {
    handleModal({
      isOpen: true,
      contents: `정말로 ${site?.siteName}\n현장에서 나가시겠습니까?`,
      type: 'select',
      depth: 1,
      callback: () => {
        localStorage.removeItem('site');
        setSite(null);
      },
    });
  };

  return (
    <>
      <section className='main_contents_sec'>
        <div className='flex_row_between_center flex_wrap g-6px'>
          <h3 className='title'>
            {role === 2 ? '보유' : '소속'}현장
            <span className='point'>
              {role === 2 ? (
                <span className='point'>
                  {formatNumberComma(getSiteCompany?.list?.length ?? 0)}
                </span>
              ) : (
                <span className='point'>{formatNumberComma(siteList?.length ?? 0)}</span>
              )}
            </span>
            건
          </h3>
          <TotalBtn
            btnText='현장 검색'
            className='color1'
            onClick={handleSearchSiteModal}
          />
          {site && (
            <TotalBtn
              btnText={`${site.siteName} 현장 나가기`}
              className='grey1 w-100'
              onClick={handleExitSite}
            />
          )}
        </div>

        <ul className='my_list_wrap uld'>
          {role !== 2 ? (
            <>
              {Number(filteredSiteList?.length) > 0 ? (
                filteredSiteList?.map((item, index) => (
                  <li key={`mobile-${item.siteId || index}`}>
                    <div className='li_top_contents mb-12px'>
                      <p className='flex_row_center_wrap'>
                        {/* <span>{index + 1}</span> */}
                        <span>{item.siteName ? item.siteName : '-'}</span>
                        <span>{item.job ? item.job : '-'}</span>
                      </p>
                      <p className='flex_row_center_wrap'>
                        <span>{item.teamName ? item.teamName : '-'}</span>
                        <span>
                          {Number(item.role) === 3
                            ? '책임관리자'
                            : Number(item.role) === 4
                              ? '일반관리자'
                              : Number(item.role) === 5
                                ? '팀원'
                                : '-'}
                        </span>
                        <span
                          className={`m-0 status ${
                            Number(item.siteStatus) === 2
                              ? 'b'
                              : Number(item.status) === 1
                                ? 'b'
                                : Number(item.status) === 2
                                  ? 'a'
                                  : Number(item.status) === 3
                                    ? 'd'
                                    : ''
                          }`}
                        >
                          {Number(item.siteStatus) === 2
                            ? '비활성'
                            : Number(item.status) === 1
                              ? '대기'
                              : Number(item.status) === 2
                                ? '승인'
                                : Number(item.status) === 3
                                  ? '반려'
                                  : '-'}
                        </span>
                      </p>
                    </div>
                    <TotalBtn
                      btnText='입장'
                      className='color3 w-100'
                      onClick={() =>
                        handleGoToSite(
                          item.siteId,
                          item.siteName,
                          Number(item.role),
                        )
                      }
                      disabled={
                        Number(item.siteStatus) !== 1 ||
                        Number(item.status) !== 2
                      }
                    />
                  </li>
                ))
              ) : (
                <li className='flex_center_center'>
                  <p>조회된 데이터가 없습니다.</p>
                </li>
              )}
            </>
          ) : (
            <>
              {Number(filteredCompanySiteList?.length) > 0 ? (
                filteredCompanySiteList?.map(
                  (item: GetSiteFormList, index: number) => (
                    <li key={`mobile-company-${item.siteId || index}`}>
                      <div className='li_top_contents mb-12px'>
                        <p className='flex_row_center_wrap'>
                          <span>{item.siteName}</span>
                          <span>회사대표</span>
                        </p>
                        <p className='flex_row_center_wrap'>
                          <span>-</span>
                          <span>회사대표</span>
                          {Number(item.status) === 2 ? (
                            <span className='m-0 status b'>비활성</span>
                          ) : (
                            <span className='m-0 status a'>승인</span>
                          )}
                        </p>
                      </div>
                      <TotalBtn
                        btnText={Number(item.status) === 2 ? '활성화' : '입장'}
                        className='color3 w-100'
                        onClick={() => {
                          if (Number(item.status) === 2) {
                            handleChangeSiteStatus(item);
                            return;
                          }
                          handleGoToSite(item.siteId, item.siteName, 2);
                        }}
                        // disabled={Number(item.status) !== 2}
                      />
                    </li>
                  ),
                )
              ) : (
                <li className='flex_center_center'>
                  <p>조회된 데이터가 없습니다.</p>
                </li>
              )}
            </>
          )}
        </ul>
      </section>
    </>
  );
};

export default List;
