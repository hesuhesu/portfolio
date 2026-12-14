import dayjs from 'dayjs';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Tab from 'react-bootstrap/Tab';
import TabContent from 'react-bootstrap/TabContent';
import Tabs from 'react-bootstrap/Tabs';
import { FormProvider, useForm } from 'react-hook-form';
import { Tooltip } from 'react-tooltip';
import { useDeleteNewStatisticsNewStatisticsId } from '../../../../auto_hooks/신규통계컨트롤러/useDeleteNewStatisticsNewStatisticsId';
import { useGetNewStatistics } from '../../../../auto_hooks/신규통계컨트롤러/useGetNewStatistics';
import { useGetNewStatisticsExcelDownload } from '../../../../auto_hooks/신규통계컨트롤러/useGetNewStatisticsExcelDownload';
import { useGetNewStatisticsExcelTemplate } from '../../../../auto_hooks/신규통계컨트롤러/useGetNewStatisticsExcelTemplate';
import { useGetNewStatisticsNewStatisticsIdSummary } from '../../../../auto_hooks/신규통계컨트롤러/useGetNewStatisticsNewStatisticsIdSummary';
import { usePostNewStatisticsExcel } from '../../../../auto_hooks/신규통계컨트롤러/usePostNewStatisticsExcel';
import {
  defaultGetNewStatisticsApiForm,
  GetNewStatisticsApiForm,
  GetNewStatisticsFormList,
  GetNewStatisticsNewStatisticsIdSummaryFormAdChannelList,
} from '../../../../auto_interfaces/신규통계컨트롤러';
import EmptyTr from '../../../../common/component/EmptyTr';
import { PaginationMain } from '../../../../common/component/pagination/PaginationMain';
import { useDynamicSearchParams } from '../../../../common/hooks/useDynamicSearchParams';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';
import { useModal } from '../../../../common/hooks/useModal';
import {
  formatMillionsKo,
  formatThousandsKo,
} from '../../../../common/utils/formater';
import Filter from './features/Filter';
import ModifyInputInfo from './features/ModifyInputInfo';
import RegisterInputInfo from './features/RegisterInputInfo';
import SortableTh from '../../../../common/component/table/SortableTh';
import { cycleListSortDir } from '../../../../common/utils/listSort';

type CostRow = { label: string; value: string };
type InputRow = {
  newStatisticsId: number;
  storeName: string;
  centerName: string;
  yearMonth: string;
  sales: string;
  totalPurchase: string;
  profit: string;
  isProfitPositive: boolean;
  costRows: CostRow[];
  adTotal: string;
  adRows: CostRow[];
};
type InputInfoForm = {
  storeName: string;
  centerName: string;
  yearMonth: string;
  sales: string;
  totalPurchase: string;
  laborCost1: string;
  laborCost2: string;
  laborCost3: string;
  laborCost4: string;
  laborCost5: string;
  incentive1: string;
  incentive2: string;
  incentive3: string;
  incentive4: string;
  incentive5: string;
  rentCost: string;
  operatingCost: string;
  vehicleCost: string;
  welfareCost: string;
  depreciationCost: string;
  royalty: string;
  etcCost: string;
};

const Tab1: React.FC = () => {
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  const navigate = useNavigate();
  const { search } = useLocation();

  const { searchParams, searchParamsNavigation } = useDynamicSearchParams(
    defaultGetNewStatisticsApiForm,
    [],
    false,
    true,
  );

  // 부드러운 스크롤
  const detailSectionRef = useRef<HTMLDivElement | null>(null);
  const [selectedRowIndex, setSelectedRowIndex] = useState<number | null>(null);
  const [mode, setMode] = useState<'modify' | 'register' | ''>('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // 통계 테이블 조회 (sortBy/sortDir → 서버 전체 정렬)
  const { data: getNewStatistics } = useGetNewStatistics(searchParams);
  const handleColumnSort = (sortKey: string) => {
    const next = cycleListSortDir(
      searchParams.sortBy,
      searchParams.sortDir,
      sortKey,
    );
    searchParamsNavigation(
      'statistics/new-statistics/tab1',
      {
        ...searchParams,
        sortBy: next.sortBy,
        sortDir: next.sortDir,
        pageNo: 1,
      },
      false,
    );
  };
  const sortedStatisticsList = getNewStatistics?.list ?? [];
  // 신규 통계 상세 조회
  // const { data: getNewStatisticsNewStatisticsId } =
  //   useGetNewStatisticsNewStatisticsId({
  //     newStatisticsId: selectedRowIndex ?? null,
  //   });
  // 신규 통계 비용 요약 조회
  const { data: getNewStatisticsNewStatisticsIdSummary } =
    useGetNewStatisticsNewStatisticsIdSummary({
      newStatisticsId: selectedRowIndex ?? null,
    });
  // 신규 통계 삭제
  const { mutate: deleteNewStatisticsNewStatisticsId } =
    useDeleteNewStatisticsNewStatisticsId();
  // 샘플 엑셀 다운로드
  const { mutate: getNewStatisticsExcelTemplate } =
    useGetNewStatisticsExcelTemplate();
  // 신규 통계 엑셀 다운로드
  const { mutate: getNewStatisticsExcelDownload } =
    useGetNewStatisticsExcelDownload();
  // 신규 통계 엑셀 업로드
  const { mutate: postNewStatisticsExcel } = usePostNewStatisticsExcel();

  const form = useForm<GetNewStatisticsApiForm>({
    defaultValues: searchParams,
  });

  useEffect(() => {
    if (mode === 'register' || mode === 'modify') {
      requestAnimationFrame(() => {
        window.scrollTo({
          top: document.body.scrollHeight,
          behavior: 'smooth',
        });
      });
    }
  }, [mode, selectedRowIndex]);

  useEffect(() => {
    if (!searchParams) return;
    form.reset(searchParams);
  }, [searchParams]);

  // 새로운 데이터 입력 모드로 열기
  const handleRegisterInputInfo = () => {
    setSelectedRowIndex(null);
    setMode('register');
  };
  // 수정 입력 모드로 열기
  const handleModifyInputInfo = (newStatisticsId: number) => {
    setSelectedRowIndex(newStatisticsId);
    setMode('modify');
  };

  // 통계 삭제
  const handleDeleteStatistics = (id: number) => {
    handleModal({
      isOpen: true,
      contents: '선택한 통계를 삭제하시겠습니까?',
      type: 'warning',
      depth: 1,
      callback: () => {
        deleteNewStatisticsNewStatisticsId({ newStatisticsId: id }, {});
      },
    });
  };

  // 신규 통계 엑셀 다운로드
  const handleExcelDownload = () => {
    getNewStatisticsExcelDownload({
      startAt: String(searchParams.startAt),
      endAt: String(searchParams.endAt),
      franchiseId: searchParams.franchiseId ?? -1,
    });
  };

  // 신규 통계 엑셀 템플릿 다운로드
  const handleExcelTemplateDownload = () => {
    getNewStatisticsExcelTemplate({});
  };

  // 신규 통계 엑셀 업로드
  const handleNewStatisticsExcelUpload = (file: File) => {
    postNewStatisticsExcel({ file: file });
  };
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    handleNewStatisticsExcelUpload(file);

    e.target.value = '';
  };
  const handleClickExcelUpload = () => {
    handleModal({
      isOpen: true,
      contents:
        '기존에 등록된 연월에 업로드할 경우 정보가 덮어씌워집니다.덮어 씌워 질 경우 취소할 수 없습니다.',
      type: 'confirm',
      depth: 1,
      closeAction: () => {
        fileInputRef.current?.click();
      },
    });
  };

  // // 수정 중 삭제 유무 확인
  // const handleWarningMessage = () => {
  //   handleModal({
  //     isOpen: true,
  //     className: 'my_modal modal_560',
  //     title: '입력 중인 내용이 있습니다.',
  //     contents: '수정 중인 내용이 사라질 수 있습니다. 그래도 이동하시겠습니까?',
  //     type: 'warning',
  //     callback: () => {},
  //     closeAction: () => {},
  //     depth: 1,
  //   });
  // };

  const onSubmit = (data: GetNewStatisticsApiForm) => {
    searchParamsNavigation(
      'statistics/new-statistics/tab1',
      { ...data, pageNo: 1 },
      false,
    );
    setMode('');
  };

  const totalCost = useMemo(() => {
    const d = getNewStatisticsNewStatisticsIdSummary;

    if (!d) return 0;

    return (
      (Number(d.totalLabor) || 0) +
      (Number(d.rentExpense) || 0) +
      (Number(d.operatingExpense) || 0) +
      (Number(d.vehicleExpense) || 0) +
      (Number(d.employeeBenefitsExpense) || 0) +
      (Number(d.depreciationExpense) || 0) +
      (Number(d.totalIncentive) || 0) +
      (Number(d.etc) || 0)
    );
  }, [getNewStatisticsNewStatisticsIdSummary]);

  const allAdFee = useMemo(() => {
    if (!getNewStatisticsNewStatisticsIdSummary?.adChannelList) return '0';
    return getNewStatisticsNewStatisticsIdSummary.adChannelList
      .reduce((acc: number, channel: { totalPrice: string }) => {
        const channelTotal = Number(channel.totalPrice) || 0;
        return acc + channelTotal;
      }, 0)
      .toString();
  }, [getNewStatisticsNewStatisticsIdSummary]);

  return (
    <>
      <Tooltip id="table-tooltip" place="top-start" className="" />

      <h3 className="page_title mb-20px">매출입 통계</h3>

      <div className="flex-start-between flex-wrap">
        <Tabs
          className="my_tabs mb-20px"
          activeKey={'tab1'}
          onSelect={(nextKey) => {
            if (!nextKey) return;
            navigate(
              `${process.env.PUBLIC_URL}/statistics/new-statistics/${nextKey}${search}`,
            );
          }}
        >
          <Tab eventKey="tab1" title="직영데이터입력"></Tab>
          <Tab eventKey="tab2" title="직영 비용구조분석"></Tab>
          <Tab eventKey="tab3" title="직영광고분석"></Tab>
          <Tab eventKey="tab4" title="가맹점 모니터링"></Tab>
          <Tab eventKey="tab5" title="직영점비교"></Tab>
          <Tab eventKey="tab6" title="손익분석"></Tab>
        </Tabs>
      </div>

      <FormProvider {...form}>
        <Filter onSubmit={onSubmit} />
        <div className="frm_row mb-20px">
          <button
            className="btn btn-primary color-3 w-106px btn_md ms-5px"
            type="button"
            onClick={handleClickExcelUpload}
            disabled={mode === 'modify' || mode === 'register'}
          >
            데이터 업로드
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".xlsx,.xls"
            style={{ display: 'none' }}
            onChange={handleFileChange}
          />
          {/* <button className="btn btn-light color-3 w-100px btn_md ms-5px">
              + 데이터 추가
            </button> */}
          <button
            className="btn btn-light color-3 w-130px btn_md ms-5px"
            type="button"
            onClick={handleExcelDownload}
          >
            <img
              src={process.env.PUBLIC_URL + '/assets/icons/ico_download.svg'}
              alt=""
              className="me-5px"
            />
            데이터 다운로드
          </button>
          <button
            className="btn btn-light color-3 w-120px btn_md ms-5px"
            type="button"
            onClick={handleExcelTemplateDownload}
          >
            <img
              src={process.env.PUBLIC_URL + '/assets/icons/ico_download.svg'}
              alt=""
              className="me-5px"
            />
            샘플 다운로드
          </button>
        </div>

        <TabContent>
          <div className="myaccordion active">
            <div className="myaccordion_header">
              <h3 className="card_heading">입력 데이터 목록</h3>
            </div>
            <div className="myaccordion_content light">
              <div className="d-flex flex-row gap-20px">
                <div className="left">
                  <div className="table_scroll mb-20px">
                    <table className="table table-bordered my_table">
                      <colgroup>
                        <col style={{ width: '230px' }} />
                        <col style={{ width: '140px' }} />
                        <col style={{ width: '170px' }} />
                        <col style={{ width: '170px' }} />
                        <col style={{ width: '170px' }} />
                        <col style={{ width: '90px' }} />
                        <col style={{ width: '90px' }} />
                      </colgroup>
                      <thead>
                        <tr>
                          <SortableTh
                            label="점포명"
                            sortKey="franchiseName"
                            activeSortBy={searchParams.sortBy}
                            activeSortDir={searchParams.sortDir}
                            onSort={handleColumnSort}
                          />
                          <SortableTh
                            label="년월"
                            sortKey="baseAt"
                            activeSortBy={searchParams.sortBy}
                            activeSortDir={searchParams.sortDir}
                            onSort={handleColumnSort}
                          />
                          <SortableTh
                            label="매출액"
                            sortKey="saleAmount"
                            activeSortBy={searchParams.sortBy}
                            activeSortDir={searchParams.sortDir}
                            onSort={handleColumnSort}
                          />
                          <SortableTh
                            label="총매입"
                            sortKey="purchaseAmount"
                            activeSortBy={searchParams.sortBy}
                            activeSortDir={searchParams.sortDir}
                            onSort={handleColumnSort}
                          />
                          <SortableTh
                            label="순이익"
                            sortKey="profitAmount"
                            activeSortBy={searchParams.sortBy}
                            activeSortDir={searchParams.sortDir}
                            onSort={handleColumnSort}
                          />
                          <th>상세보기</th>
                          <th>삭제</th>
                        </tr>
                      </thead>
                      <tbody>
                        {sortedStatisticsList?.length > 0 ? (
                          sortedStatisticsList?.map(
                            (row: GetNewStatisticsFormList, index: number) => (
                              <tr
                                key={`${row.franchiseId}-${index}`}
                                className={`pointer ${
                                  selectedRowIndex === row.newStatisticsId
                                    ? 'grey'
                                    : ''
                                }`}
                                onClick={() => {
                                  if (
                                    mode === 'modify' ||
                                    mode === 'register'
                                  ) {
                                    handleModal({
                                      isOpen: true,
                                      contents: `${mode === 'modify' ? '수정' : '등록'} 중엔 다른 데이터를 선택할 수 없습니다.`,
                                      type: 'error',
                                      depth: 1,
                                    });
                                    return;
                                  }
                                  setSelectedRowIndex(row.newStatisticsId);
                                }}
                              >
                                <td>
                                  {row.franchiseName ? row.franchiseName : '-'}
                                </td>
                                <td className="text-center">
                                  {row.baseAt
                                    ? dayjs(row.baseAt).format('YYYY-MM')
                                    : '-'}
                                </td>
                                <td className="text-end">
                                  {row.saleAmount
                                    ? formatThousandsKo(row.saleAmount)
                                    : '-'}
                                </td>
                                <td className="text-end">
                                  {row.purchaseAmount
                                    ? formatThousandsKo(row.purchaseAmount)
                                    : '-'}
                                </td>
                                <td
                                  className={`text-end ${
                                    Number(row.profitAmount) > 0
                                      ? 't-green'
                                      : 't-red'
                                  }`}
                                >
                                  {row.profitAmount
                                    ? formatThousandsKo(row.profitAmount)
                                    : '-'}
                                </td>
                                <td>
                                  <button
                                    className="btn btn-light color-2 w-54px btn_xs h-30px m-auto"
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      if (
                                        mode === 'modify' ||
                                        mode === 'register'
                                      ) {
                                        handleModal({
                                          isOpen: true,
                                          contents: `${mode === 'modify' ? '수정' : '등록'} 중엔 다른 데이터를 선택할 수 없습니다.`,
                                          type: 'error',
                                          depth: 1,
                                        });
                                        return;
                                      }
                                      handleModifyInputInfo(
                                        row.newStatisticsId,
                                      );
                                    }}
                                  >
                                    수정
                                  </button>
                                </td>
                                <td>
                                  <button
                                    className="btn btn-danger btn_sm w-54px h-30px m-auto"
                                    type="button"
                                    onClick={() =>
                                      handleDeleteStatistics(
                                        row.newStatisticsId,
                                      )
                                    }
                                  >
                                    삭제
                                  </button>
                                </td>
                              </tr>
                            ),
                          )
                        ) : (
                          <EmptyTr colSpan={7} />
                        )}
                      </tbody>
                    </table>
                  </div>
                  <div className="d-flex align-items-center justify-content-between gap-5px flex-wrap">
                    <div className="p-left w-100px h-40px"></div>
                    <PaginationMain totalCount={getNewStatistics?.total ?? 0} />
                    <button
                      className="btn btn-primary color-2 w-100px btn_md"
                      type="button"
                      onClick={handleRegisterInputInfo}
                      disabled={mode === 'modify' || mode === 'register'}
                    >
                      데이터 입력
                    </button>
                  </div>
                </div>
                <div className="detail_table" style={{ position: 'relative' }}>
                  {getNewStatisticsNewStatisticsIdSummary && (
                    <span
                      className="f-12 color-70 f-regular"
                      style={{
                        position: 'absolute',
                        top: '10px',
                        right: '3px',
                        margin: '10px',
                      }}
                    >
                      단위 만원
                    </span>
                  )}
                  {getNewStatisticsNewStatisticsIdSummary ? (
                    <div className="d-flex flex-row gap-20px">
                      <div className="left">
                        <div className="table_stats f-15">
                          비용 항목<span className="col_line">|</span>
                          {formatMillionsKo(totalCost)}
                        </div>
                        <div className="table_scroll">
                          <table className="table table-bordered my_table mw-unset">
                            <colgroup>
                              <col style={{ width: '120px' }} />
                              <col style={{ width: '120px' }} />
                            </colgroup>
                            <tbody>
                              <tr>
                                <th>인건비</th>
                                <td className="text-end">
                                  {formatMillionsKo(
                                    getNewStatisticsNewStatisticsIdSummary?.totalLabor,
                                  )}
                                </td>
                              </tr>
                              <tr>
                                <th>임차료</th>
                                <td className="text-end">
                                  {formatMillionsKo(
                                    getNewStatisticsNewStatisticsIdSummary?.rentExpense,
                                  )}
                                </td>
                              </tr>
                              <tr>
                                <th>운영비</th>
                                <td className="text-end">
                                  {formatMillionsKo(
                                    getNewStatisticsNewStatisticsIdSummary?.operatingExpense,
                                  )}
                                </td>
                              </tr>
                              <tr>
                                <th>차량/운반비</th>
                                <td className="text-end">
                                  {formatMillionsKo(
                                    getNewStatisticsNewStatisticsIdSummary?.vehicleExpense,
                                  )}
                                </td>
                              </tr>
                              <tr>
                                <th>복리후생비</th>
                                <td className="text-end">
                                  {formatMillionsKo(
                                    getNewStatisticsNewStatisticsIdSummary?.employeeBenefitsExpense,
                                  )}
                                </td>
                              </tr>
                              <tr>
                                <th>감가상각비</th>
                                <td className="text-end">
                                  {formatMillionsKo(
                                    getNewStatisticsNewStatisticsIdSummary?.depreciationExpense,
                                  )}
                                </td>
                              </tr>
                              <tr>
                                <th>인센티브</th>
                                <td className="text-end">
                                  {formatMillionsKo(
                                    getNewStatisticsNewStatisticsIdSummary?.totalIncentive,
                                  )}
                                </td>
                              </tr>
                              <tr>
                                <th>기타</th>
                                <td className="text-end">
                                  {formatMillionsKo(
                                    getNewStatisticsNewStatisticsIdSummary?.etc,
                                  )}
                                </td>
                              </tr>
                              <tr>
                                <th>가맹관리 인력</th>
                                <td className="text-end">
                                  {formatMillionsKo(
                                    getNewStatisticsNewStatisticsIdSummary?.franchiseManagementStaffCms,
                                  )}
                                </td>
                              </tr>
                              <tr>
                                <th>슈퍼바이저 </th>
                                <td className="text-end">
                                  {formatMillionsKo(
                                    getNewStatisticsNewStatisticsIdSummary?.supervisorCms,
                                  )}
                                </td>
                              </tr>
                              <tr>
                                <th>기타</th>
                                <td className="text-end">
                                  {formatMillionsKo(
                                    getNewStatisticsNewStatisticsIdSummary?.anosOperatingCostCms,
                                  )}
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>

                      <div className="right">
                        <div className="table_stats f-15">
                          광고비 <span className="col_line">|</span>
                          {formatMillionsKo(allAdFee)}
                        </div>
                        <div className="myaccordion_toolbar"></div>
                        <div className="table_scroll">
                          <table className="table table-bordered my_table mw-unset">
                            <colgroup>
                              <col style={{ width: '120px' }} />
                              <col style={{ width: '120px' }} />
                            </colgroup>
                            <tbody>
                              {getNewStatisticsNewStatisticsIdSummary?.adChannelList?.map(
                                (
                                  data: GetNewStatisticsNewStatisticsIdSummaryFormAdChannelList,
                                  index: number,
                                ) => (
                                  <tr
                                    key={`${data.channelName}-${index}`}
                                    className={
                                      index === 0 ? 'borderline-top' : ''
                                    }
                                  >
                                    <th>{data.channelName}</th>
                                    <td className="text-end">
                                      {formatMillionsKo(data.totalPrice)}
                                    </td>
                                  </tr>
                                ),
                              )}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="detail_empty_box">
                      매출입 통계를 클릭해주세요.
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
          {!selectedRowIndex && mode === 'register' && (
            <RegisterInputInfo
              setMode={setMode}
              setSelectedRowIndex={setSelectedRowIndex}
            />
          )}
          {selectedRowIndex && mode === 'modify' && (
            <ModifyInputInfo id={selectedRowIndex} setMode={setMode} />
          )}
        </TabContent>
      </FormProvider>
    </>
  );
};

export default Tab1;
