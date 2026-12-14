import { useQueryClient } from '@tanstack/react-query';
import { useAtom, useAtomValue } from 'jotai';
import { useMemo } from 'react';
import TotalBtn from '../../../../../common/components/button/TotalBtn';
import EmptyTr from '../../../../../common/components/EmptyTr';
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
          goToNavigation('dashboard', {}, true);
          return;
        }
        localStorage.setItem(
          'site',
          JSON.stringify(
            siteList?.find((site) => site.siteId === siteId) ?? null,
          ),
        );
        setSite(siteList?.find((site) => site.siteId === siteId) ?? null);
        if (role === 5) {
          goToNavigation('material-request', {}, true);
          return;
        }
        goToNavigation('dashboard', {}, true);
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
      <section className='main_contents'>
        <div className='flex_row_between_center mb-14px'>
          <h3 className='title'>
            {role === 2 ? '보유' : '소속'}현장
            {role === 2 ? (
              <span className='point'>{formatNumberComma(getSiteCompany?.list?.length ?? 0)}</span>
            ) : (
              <span className='point'>{formatNumberComma(siteList?.length ?? 0)}</span>
            )}
            건
          </h3>
          <div style={{ display: 'flex', gap: '8px' }}>
            {role !== 2 && (
              <TotalBtn
                btnText='현장 검색'
                className='color1'
                onClick={handleSearchSiteModal}
              />
            )}
            {site && (
              <TotalBtn
                btnText={`${site.siteName} 현장 나가기`}
                className='grey1'
                onClick={handleExitSite}
              />
            )}
          </div>
        </div>
        <div className='table_wrap mb-16px'>
          <table className='my_table web_table'>
            <colgroup>
              <col style={{ width: '60px' }} />
              <col style={{ width: '35%' }} />
              <col style={{ width: '200px' }} />
              <col style={{ width: '275px' }} />
              <col style={{ width: '250px' }} />
              <col style={{ width: '130px' }} />
              <col style={{ width: '130px' }} />
            </colgroup>
            <thead>
              <tr>
                <th>No.</th>
                <th>현장</th>
                <th>직무</th>
                <th>팀</th>
                <th>권한</th>
                <th>상태</th>
                <th>입장</th>
              </tr>
            </thead>
            <tbody>
              {role !== 2 ? (
                <>
                  {Number(filteredSiteList?.length) > 0 ? (
                    filteredSiteList?.map((item, index) => (
                      <tr>
                        <td>{index + 1}</td>
                        <td className='t-left'>
                          {item.siteName ? item.siteName : '-'}
                        </td>
                        <td>{item.job ? item.job : '-'}</td>
                        <td>{item.teamName ? item.teamName : '-'}</td>
                        <td>
                          {Number(item.role) === 3
                            ? '책임관리자'
                            : Number(item.role) === 4
                              ? '일반관리자'
                              : Number(item.role) === 5
                                ? '팀원'
                                : '-'}
                        </td>
                        <td>
                          {Number(item.siteStatus) === 2 ? (
                            <span className='status b'>비활성</span>
                          ) : Number(item.status) === 1 ? (
                            <span className='status b'>대기</span>
                          ) : Number(item.status) === 2 ? (
                            <span className='status a'>승인</span>
                          ) : Number(item.status) === 3 ? (
                            <span className='status d'>반려</span>
                          ) : (
                            '-'
                          )}
                          {/* <span className='status a'>승인</span> */}
                          {/* <span className='status d'>거절</span> */}
                          {/* <span className='status b'>대기</span> */}
                        </td>
                        <td>
                          <TotalBtn
                            btnText='입장'
                            className='color3 m-auto'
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
                          {/* <TotalBtn btnText='입장' className='color3 m-auto' disabled /> */}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <EmptyTr colSpan={7} />
                  )}
                </>
              ) : (
                <>
                  {Number(filteredCompanySiteList?.length) > 0 ? (
                    filteredCompanySiteList?.map(
                      (item: GetSiteFormList, index: number) => (
                        <tr>
                          <td>{index + 1}</td>
                          <td className='t-left'>{item.siteName}</td>
                          <td>회사대표</td>
                          <td>-</td>
                          <td>회사대표</td>
                          <td>
                            {Number(item.status) === 2 ? (
                              <span className='status b'>비활성</span>
                            ) : (
                              <span className='status a'>승인</span>
                            )}
                            {/* <span className='status a'>승인</span> */}
                            {/* <span className='status d'>거절</span> */}
                            {/* <span className='status b'>대기</span> */}
                          </td>
                          <td>
                            <TotalBtn
                              btnText={
                                Number(item.status) === 2 ? '활성화' : '입장'
                              }
                              className='color3 m-auto'
                              onClick={() => {
                                if (Number(item.status) === 2) {
                                  handleChangeSiteStatus(item);
                                  return;
                                }
                                handleGoToSite(item.siteId, item.siteName, 2);
                              }}
                              // disabled={Number(item.status) !== 2}
                            />
                            {/* <TotalBtn btnText='입장' className='color3 m-auto' disabled /> */}
                          </td>
                        </tr>
                      ),
                    )
                  ) : (
                    <EmptyTr colSpan={7} />
                  )}
                </>
              )}
            </tbody>
          </table>
        </div>
        {/* <PaginationMain totalCount={0} /> */}
      </section>
    </>
  );
};

export default List;
