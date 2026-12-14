import { useEffect, useState } from 'react';
import { Tab, Tabs } from 'react-bootstrap';
import { useGet1004bangBoardDrugQnaSummary } from '../../../../hooks/1004-bang/useGet1004bangBoardDrugQnaSummary';
import { useGet1004bangBoardPlanFormSummary } from '../../../../hooks/1004-bang/useGet1004bangBoardPlanFormSummary';
import {
  Get1004bangBoardDrugQnaSummaryForm,
  Get1004bangBoardPlanFormSummaryForm,
} from '../../../../interface/1004-bang';
import dayjs from 'dayjs';
import { useGetCommunityQna } from '../../../../hooks/community/useGetCommunityQna';
import { GetCommunityQnaForm } from '../../../../interface/community';
import { jwtInfo, schoolInfo } from '../../../../common/state';
import { useAtomValue } from 'jotai';
import EmptyTr from '../../../../common/components/EmptyTr';
import {
  defaultGetMedicineRequestApiForm,
  GetMedicineRequestForm,
} from '../../../../interface/medicine';
import { useGetMedicineRequest } from '../../../../hooks/medicine/useGetMedicineRequest';
import { navigateAsSSO } from '../../../../utils/pageSSO';
import { usePostAuthDecode } from '../../../../hooks/auth/usePostAuthDecode';
import useGoToNavigation from '../../../../common/hooks/useGoToNavigation';

const Top3 = () => {
  const jwt = useAtomValue(jwtInfo);
  const school = useAtomValue(schoolInfo);

  const { goToNavigation } = useGoToNavigation();

  const getDefaultTab = () => {
    const level = Number(jwt?.level) || 0;
    if (level < 37) return 'QNA';
    if (level >= 37 && level < 48) return '의약품 Q&A';
    return '계획서식';
  };

  const [key, setKey] = useState<string>(getDefaultTab());

  useEffect(() => {
    if (jwt) {
      setKey(getDefaultTab());
    }
  }, [jwt]);

  const { data: get1004bangBoardPlanFormSummary } =
    useGet1004bangBoardPlanFormSummary(key);
  const { data: get1004bangBoardDrugQnaSummary } =
    useGet1004bangBoardDrugQnaSummary(key);
  const { data: getCommunityQna } = useGetCommunityQna({ key: key, page: 3 });
  const { data: getMedicineRequest } = useGetMedicineRequest(
    {
      ...defaultGetMedicineRequestApiForm,
      schoolOid: school?.oid ?? null,
    },
    key,
  );
  const { mutate: postAuthDecode } = usePostAuthDecode();

  const handleDetail = (url: string) => {
    const id = localStorage.getItem('authId');
    const pw = localStorage.getItem('authPw');

    let decryptedId = '';
    let decryptedPw = '';

    postAuthDecode(String(id), {
      onSuccess: (res) => {
        if (String(res?.data?.code) === '0000') {
          decryptedId = res?.data?.result;
          postAuthDecode(String(pw), {
            onSuccess: (res) => {
              if (String(res?.data?.code) === '0000') {
                decryptedPw = res?.data?.result;
                navigateAsSSO(decryptedId, decryptedPw, url, true);
                return;
              }
            },
          });
        }
      },
    });
    // window.open(item.url, '_blank');
  };

  return (
    <>
      <article className='main_top2'>
        <Tabs
          activeKey={key}
          onSelect={(k) => {
            if (k !== null) setKey(k);
          }}
          className='my_table_tabs'
        >
          {Number(jwt?.level) >= 48 && (
            <Tab
              eventKey='계획서식'
              title={
                <span>
                  계획서식
                  {key === '계획서식' && (
                    <span
                      className='tab_add_btn'
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDetail(
                          'https://www.1004bang.net/bbs/board.php?bo_table=1004_doc',
                        );
                      }}
                    />
                  )}
                </span>
              }
            >
              <div className='table_wrap'>
                <table className='my_table tab_table'>
                  <colgroup>
                    <col style={{ width: '100px' }} />
                    <col style={{ width: 'auto' }} />
                    <col style={{ width: '105px' }} />
                  </colgroup>
                  <tbody>
                    {get1004bangBoardPlanFormSummary?.length > 0 ? (
                      get1004bangBoardPlanFormSummary?.map(
                        (item: Get1004bangBoardPlanFormSummaryForm) => (
                          <tr
                            key={item.oid}
                            onClick={() => handleDetail(item.url)}
                          >
                            <td>계획서식</td>
                            <td className='td_no_wrap'>
                              {item.title ? item.title : '-'}
                            </td>
                            <td>
                              {item.createDt
                                ? dayjs(item.createDt).format('YYYY.MM.DD')
                                : '-'}
                            </td>
                          </tr>
                        ),
                      )
                    ) : (
                      <EmptyTr colSpan={3} />
                    )}
                  </tbody>
                </table>
              </div>
            </Tab>
          )}

          {Number(jwt?.level) >= 37 && (
            <Tab
              eventKey='의약품 Q&A'
              title={
                <span>
                  의약품 Q&A
                  {key === '의약품 Q&A' && (
                    <span
                      className='tab_add_btn'
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDetail(
                          'https://www.1004bang.net/bbs/board.php?bo_table=1004_drug',
                        );
                      }}
                    />
                  )}
                </span>
              }
            >
              <div className='table_wrap'>
                <table className='my_table tab_table'>
                  <colgroup>
                    <col style={{ width: 'auto' }} />
                    <col style={{ width: '105px' }} />
                  </colgroup>
                  <tbody>
                    {get1004bangBoardDrugQnaSummary?.length > 0 ? (
                      get1004bangBoardDrugQnaSummary?.map(
                        (item: Get1004bangBoardDrugQnaSummaryForm) => {
                          return (
                            <tr
                              key={item.oid}
                              onClick={() => handleDetail(item.url)}
                            >
                              <td className='td_no_wrap'>
                                {item.title ? item.title : '-'}
                              </td>
                              <td>
                                {item.createDt
                                  ? dayjs(item.createDt).format('YYYY.MM.DD')
                                  : '-'}
                              </td>
                            </tr>
                          );
                        },
                      )
                    ) : (
                      <EmptyTr colSpan={2} />
                    )}
                  </tbody>
                </table>
              </div>
            </Tab>
          )}
          <Tab
            eventKey='QNA'
            title={
              <span>
                보건일지 Q&A
                {key === 'QNA' && (
                  <span
                    className='tab_add_btn'
                    onClick={(e) => {
                      e.stopPropagation();
                    }}
                  />
                )}
              </span>
            }
          >
            <div className='table_wrap'>
              <table className='my_table tab_table'>
                <colgroup>
                  <col style={{ width: 'auto' }} />
                  <col style={{ width: '105px' }} />
                </colgroup>
                <tbody>
                  {getCommunityQna?.length > 0 ? (
                    getCommunityQna?.map((item: GetCommunityQnaForm) => (
                      <tr
                        key={item.oid}
                        onClick={() =>
                          goToNavigation(
                            `community/tab-2/detail/${item.oid}`,
                            { modalOpen: true },
                            false,
                          )
                        }
                      >
                        <td className='td_no_wrap'>
                          {item.title ? item.title : '-'}
                        </td>
                        <td>
                          {item.registDt
                            ? dayjs(item.registDt).format('YYYY.MM.DD')
                            : '-'}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <EmptyTr colSpan={1} />
                  )}
                </tbody>
              </table>
            </div>
          </Tab>
          <Tab
            eventKey='의약품 등록 요청'
            title={
              <span>
                의약품 등록 요청
                {key === '의약품 등록 요청' && (
                  <span
                    className='tab_add_btn'
                    onClick={(e) => {
                      e.stopPropagation();
                    }}
                  />
                )}
              </span>
            }
          >
            <div className='table_wrap'>
              <table className='my_table tab_table'>
                <colgroup>
                  <col />
                  <col style={{ width: '180px' }} />
                  <col style={{ width: '80px' }} />
                  <col style={{ width: '120px' }} />
                </colgroup>
                <tbody>
                  {getMedicineRequest?.length > 0 ? (
                    getMedicineRequest?.map((item: GetMedicineRequestForm) => (
                      <tr
                        key={item.oid}
                        onClick={() =>
                          goToNavigation(
                            `medicine-management/tab-1`,
                            { modalOpen: true },
                            false,
                          )
                        }
                      >
                        <td className='td_no_wrap text-center'>{item.name}</td>
                        <td className='td_no_wrap text-center'>
                          {item.company}
                        </td>
                        <td>
                          {item.state === 0
                            ? '접수'
                            : item.state === 1
                              ? '확인 중'
                              : item.state === 2
                                ? '등록 완료'
                                : item.state === 3
                                  ? '반려'
                                  : '-'}
                        </td>
                        <td>{dayjs(item.registDt).format('YYYY.MM.DD')}</td>
                      </tr>
                    ))
                  ) : (
                    <EmptyTr colSpan={4} />
                  )}
                </tbody>
              </table>
            </div>
          </Tab>
        </Tabs>
      </article>
    </>
  );
};

export default Top3;
