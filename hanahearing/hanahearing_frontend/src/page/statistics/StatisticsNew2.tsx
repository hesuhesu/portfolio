import React, { useMemo, useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import TabContent from 'react-bootstrap/TabContent';
import { Tooltip } from 'react-tooltip';
import RangeDatepicker from '../../common/component/datepicker/RangeDatepicker';
import StatsChartPublish1 from '../../publishing/common/stats_charts/StatsChartPublish1';
import StatsChartPublish2 from '../../publishing/common/stats_charts/StatsChartPublish2';
import StatsChartPublish3 from '../../publishing/common/stats_charts/StatsChartPublish3';
import StatsChartPublish4 from '../../publishing/common/stats_charts/StatsChartPublish4';
import StatsChartPublish5 from '../../publishing/common/stats_charts/StatsChartPublish5';
import StatsChartTab3Publish1 from '../../publishing/common/stats_charts/StatsChartTab3Publish1';
import StatsChartTab3Publish2 from '../../publishing/common/stats_charts/StatsChartTab3Publish2';
import StatsChartTab4Publish1 from '../../publishing/common/stats_charts/StatsChartTab4Publish1';
import StatsChartTab5Publish1 from '../../publishing/common/stats_charts/StatsChartTab5Publish1';
import StatsChartTab5Publish2 from '../../publishing/common/stats_charts/StatsChartTab5Publish2';
import StatsChartTab6Publish1 from '../../publishing/common/stats_charts/StatsChartTab6Publish1';
import StatsChartTab6Publish2 from '../../publishing/common/stats_charts/StatsChartTab6Publish2';
import StatsChartTab6Publish3 from '../../publishing/common/stats_charts/StatsChartTab6Publish3';
import { useGetFranchise } from '../franchise/main/hooks/useGetFranchise';
import { FranchiseForm } from '../franchise/interface/main';

type CostRow = { label: string; value: string };
type Platform = { id: number; name: string; amount: string };
type ChannelSection = { id: number; name: string; platforms: Platform[] };
type InputRow = {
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

const createDefaultPlatforms = (): Platform[] => [
  { id: 1, name: '플랫폼명1', amount: '' },
  { id: 2, name: '플랫폼명2', amount: '' },
];

const EMPTY_INPUT_INFO_FORM: InputInfoForm = {
  storeName: '',
  centerName: '',
  yearMonth: '',
  sales: '',
  totalPurchase: '',
  laborCost1: '',
  laborCost2: '',
  laborCost3: '',
  laborCost4: '',
  laborCost5: '',
  incentive1: '',
  incentive2: '',
  incentive3: '',
  incentive4: '',
  incentive5: '',
  rentCost: '',
  operatingCost: '',
  vehicleCost: '',
  welfareCost: '',
  depreciationCost: '',
  royalty: '',
  etcCost: '',
};

const DIRECT_INPUT_ROWS: InputRow[] = [
  {
    storeName: '강남점',
    centerName: '강남센터',
    yearMonth: '2026-08',
    sales: '135.73M',
    totalPurchase: '139.21M',
    profit: '5.28M',
    isProfitPositive: true,
    costRows: [
      { label: '상품매출원가', value: '88.23M' },
      { label: '인건비', value: '23.81M' },
      { label: '임차료', value: '6.00M' },
      { label: '운영비', value: '3.16M' },
      { label: '차량/운반비', value: '1.61M' },
      { label: '복리후생비', value: '0.77M' },
      { label: '지급수수료', value: '1.58M' },
      { label: '감가상각비', value: '0.75M' },
      { label: '기타', value: '1.47M' },
      { label: '', value: '' },
      { label: '', value: '' },
    ],
    adTotal: '11.83M',
    adRows: [
      { label: '구글SA', value: '3.20M' },
      { label: '구글SA운영비', value: '1.25M' },
      { label: '파워링크', value: '1.35M' },
      { label: '브랜드컨텐츠', value: '0.90M' },
      { label: '메타DA', value: '1.40M' },
      { label: '메타DA운영비', value: '0.72M' },
      { label: '유튜브DA', value: '0.95M' },
      { label: '유튜브DA운영비', value: '0.64M' },
      { label: '자사블관리', value: '0.61M' },
      { label: '영상/디자인', value: '0.48M' },
      { label: '기타', value: '0.33M' },
    ],
  },
  {
    storeName: '분당점',
    centerName: '분당센터',
    yearMonth: '2026-08',
    sales: '122.10M',
    totalPurchase: '125.58M',
    profit: '-3.48M',
    isProfitPositive: false,
    costRows: [
      { label: '상품매출원가', value: '79.12M' },
      { label: '인건비', value: '22.10M' },
      { label: '임차료', value: '7.30M' },
      { label: '운영비', value: '4.14M' },
      { label: '차량/운반비', value: '1.20M' },
      { label: '복리후생비', value: '0.65M' },
      { label: '지급수수료', value: '1.22M' },
      { label: '감가상각비', value: '0.69M' },
      { label: '기타', value: '1.24M' },
      { label: '', value: '' },
      { label: '', value: '' },
    ],
    adTotal: '7.92M',
    adRows: [
      { label: '구글SA', value: '2.42M' },
      { label: '구글SA운영비', value: '0.80M' },
      { label: '파워링크', value: '1.10M' },
      { label: '브랜드컨텐츠', value: '0.45M' },
      { label: '메타DA', value: '0.92M' },
      { label: '메타DA운영비', value: '0.51M' },
      { label: '유튜브DA', value: '0.71M' },
      { label: '유튜브DA운영비', value: '0.36M' },
      { label: '자사블관리', value: '0.33M' },
      { label: '영상/디자인', value: '0.21M' },
      { label: '기타', value: '0.11M' },
    ],
  },
];

const buildInputInfoFormFromRow = (row: InputRow): InputInfoForm => {
  const getCost = (label: string) =>
    row.costRows.find((costRow) => costRow.label === label)?.value ?? '';
  return {
    storeName: row.storeName,
    centerName: row.centerName,
    yearMonth: row.yearMonth,
    sales: row.sales,
    totalPurchase: row.totalPurchase,
    laborCost1: getCost('인건비'),
    laborCost2: '',
    laborCost3: '',
    laborCost4: '',
    laborCost5: '',
    incentive1: '',
    incentive2: '',
    incentive3: '',
    incentive4: '',
    incentive5: '',
    rentCost: getCost('임차료'),
    operatingCost: getCost('운영비'),
    vehicleCost: getCost('차량/운반비'),
    welfareCost: getCost('복리후생비'),
    depreciationCost: getCost('감가상각비'),
    royalty: '',
    etcCost: getCost('기타'),
  };
};

const StatisticsNew2: React.FC = () => {
  const [key, setKey] = useState('tab1');
  const [selectedStoreName, setSelectedStoreName] = useState('');
  const [showModal1, setShowModal1] = useState(false);
  const handleCloseModal1 = () => setShowModal1(false);
  const handleShowModal1 = () => setShowModal1(true);
  const [showInputInfo, setShowInputInfo] = useState(false);
  const [isStoreCenterLocked, setIsStoreCenterLocked] = useState(true);
  const [isInputInfoDirty, setIsInputInfoDirty] = useState(false);
  const [showUnsavedConfirmModal, setShowUnsavedConfirmModal] = useState(false);
  const [selectedRowIndex, setSelectedRowIndex] = useState(0);
  const [pendingRowIndex, setPendingRowIndex] = useState<number | null>(null);
  const [pendingAction, setPendingAction] = useState<'select' | 'edit' | null>(
    null,
  );
  const [inputInfoForm, setInputInfoForm] = useState<InputInfoForm>(
    EMPTY_INPUT_INFO_FORM,
  );
  const [channelSections, setChannelSections] = useState<ChannelSection[]>([
    { id: 1, name: '채널1', platforms: createDefaultPlatforms() },
    { id: 2, name: '채널2', platforms: createDefaultPlatforms() },
    { id: 3, name: '채널3', platforms: createDefaultPlatforms() },
    { id: 4, name: '채널4', platforms: createDefaultPlatforms() },
  ]);
  const [checkedChannelIds, setCheckedChannelIds] = useState<number[]>([]);
  const { data: getFranchise = [] } = useGetFranchise();
  const franchiseList = getFranchise as FranchiseForm[];

  const selectedInputRow =
    DIRECT_INPUT_ROWS[selectedRowIndex] ?? DIRECT_INPUT_ROWS[0];
  const storeOptions = useMemo<string[]>(() => {
    const apiOptions: string[] = Array.from(
      new Set(
        franchiseList
          .map(
            (franchise: FranchiseForm) =>
              franchise.centerName || franchise.name,
          )
          .filter((name: string) => Boolean(name)),
      ),
    );
    if (apiOptions.length > 0) {
      return apiOptions;
    }
    return Array.from(new Set(DIRECT_INPUT_ROWS.map((row) => row.storeName)));
  }, [franchiseList]);

  const markInputInfoDirty = () => setIsInputInfoDirty(true);
  const handleInputInfoFieldChange = (
    field: keyof InputInfoForm,
    value: string,
  ) => {
    setInputInfoForm((prev) => ({ ...prev, [field]: value }));
  };
  const handleOpenInputInfo = (rowIndex: number) => {
    const row = DIRECT_INPUT_ROWS[rowIndex] ?? DIRECT_INPUT_ROWS[0];
    setSelectedRowIndex(rowIndex);
    setInputInfoForm(buildInputInfoFormFromRow(row));
    setIsStoreCenterLocked(true);
    setShowInputInfo(true);
    setIsInputInfoDirty(false);
    setPendingRowIndex(null);
    setPendingAction(null);
  };
  const handleOpenCreateInputInfo = () => {
    setInputInfoForm({ ...EMPTY_INPUT_INFO_FORM });
    setIsStoreCenterLocked(false);
    setShowInputInfo(true);
    setIsInputInfoDirty(false);
    setPendingRowIndex(null);
    setPendingAction(null);
  };
  const handleSelectInputRow = (rowIndex: number) => {
    if (showInputInfo && isInputInfoDirty) {
      setPendingRowIndex(rowIndex);
      setPendingAction('select');
      setShowUnsavedConfirmModal(true);
      return;
    }
    setSelectedRowIndex(rowIndex);
    setShowInputInfo(false);
    setIsInputInfoDirty(false);
  };
  const handleRequestEditRow = (rowIndex: number) => {
    if (showInputInfo && isInputInfoDirty && rowIndex !== selectedRowIndex) {
      setPendingRowIndex(rowIndex);
      setPendingAction('edit');
      setShowUnsavedConfirmModal(true);
      return;
    }
    handleOpenInputInfo(rowIndex);
  };
  const handleCancelUnsavedConfirm = () => {
    setShowUnsavedConfirmModal(false);
    setPendingRowIndex(null);
    setPendingAction(null);
  };
  const handleConfirmUnsavedAndClose = () => {
    if (pendingAction === 'edit' && pendingRowIndex !== null) {
      setShowUnsavedConfirmModal(false);
      handleOpenInputInfo(pendingRowIndex);
      return;
    }
    if (pendingAction === 'select' && pendingRowIndex !== null) {
      setSelectedRowIndex(pendingRowIndex);
    }
    setShowUnsavedConfirmModal(false);
    setPendingRowIndex(null);
    setPendingAction(null);
    setShowInputInfo(false);
    setIsInputInfoDirty(false);
  };

  const handleToggleChannel = (channelId: number) => {
    setCheckedChannelIds((prev) =>
      prev.includes(channelId)
        ? prev.filter((id) => id !== channelId)
        : [...prev, channelId],
    );
  };
  const handleAddChannelSection = () => {
    const nextId =
      channelSections.length > 0
        ? Math.max(...channelSections.map((channel) => channel.id)) + 1
        : 1;
    setChannelSections((prev) => [
      ...prev,
      {
        id: nextId,
        name: `채널${nextId}`,
        platforms: createDefaultPlatforms(),
      },
    ]);
    setIsInputInfoDirty(true);
  };
  const handleDeleteChannels = () => {
    if (checkedChannelIds.length === 0) return;
    setChannelSections((prev) =>
      prev.filter((channel) => !checkedChannelIds.includes(channel.id)),
    );
    setCheckedChannelIds([]);
    setIsInputInfoDirty(true);
  };
  const handleAddPlatform = (channelId: number) => {
    setChannelSections((prev) =>
      prev.map((channel) => {
        if (channel.id !== channelId) return channel;
        const nextPlatformId =
          channel.platforms.length > 0
            ? Math.max(...channel.platforms.map((platform) => platform.id)) + 1
            : 1;
        return {
          ...channel,
          platforms: [
            ...channel.platforms,
            {
              id: nextPlatformId,
              name: `플랫폼명${nextPlatformId}`,
              amount: '',
            },
          ],
        };
      }),
    );
    setIsInputInfoDirty(true);
  };
  const handleDeletePlatform = (channelId: number, platformId: number) => {
    setChannelSections((prev) =>
      prev.map((channel) => {
        if (channel.id !== channelId) return channel;
        return {
          ...channel,
          platforms: channel.platforms.filter(
            (platform) => platform.id !== platformId,
          ),
        };
      }),
    );
    setIsInputInfoDirty(true);
  };

  return (
    <>
      <Tooltip id="table-tooltip" place="top-start" className="" />

      <Modal
        className="my_modal modal_560"
        show={showModal1}
        onHide={handleCloseModal1}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>청구 상세</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="table_heading mb-15px color-000 f-15">채널 목록</div>
          <div className="channel_list_wrap">
            <ul className="channel_list_ul">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <li className="channel_item" key={`source-channel-${i}`}>
                  채널 {i + 1}
                </li>
              ))}
            </ul>
            <button className="btn btn-light color-3 btn_md channel_list_btn">
              <img
                src={process.env.PUBLIC_URL + '/assets/icons/channel_mov.svg'}
                className=""
                alt=""
              />
            </button>
            <ul className="channel_list_ul">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => (
                <li className="channel_item" key={`target-platform-${i}`}>
                  플랫폼 {i + 1}
                </li>
              ))}
            </ul>
          </div>

          <div className="table_heading mt-20px mb-15px color-000 f-15">
            이름변경/삭제
          </div>
          <div className="table_scroll">
            <table className="table table-bordered my_table mw-unset">
              <colgroup>
                <col style={{ width: '100px' }} />
                <col style={{ width: '31.25%' }} />
                <col style={{ width: '100px' }} />
                <col style={{ width: '31.25%' }} />
              </colgroup>
              <tbody>
                <tr className="borderline-top">
                  <th>구분</th>
                  <td className="px-5px">
                    <input type="text" className="form-control" />
                  </td>
                  <th>플랫폼 명</th>
                  <td className="px-5px">
                    <input type="text" className="form-control" />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </Modal.Body>
        <Modal.Footer className="mod_footer_c justify-content-between">
          <div className="d-flex align-items-center ">
            <button className="btn btn-light color-3 btn_xs h-30px">
              + 채널 추가
            </button>
            <button className="btn btn-light color-3 btn_xs h-30px ms-8px">
              + 플랫폼 추가
            </button>
          </div>
          <div className="d-flex align-items-center ">
            <button className="btn btn-danger color-4 w-54px btn_xs">
              삭제
            </button>
            <button className="btn btn-primary color-3 btn_xs w-54px h-30px ms-8px">
              저장
            </button>
          </div>
        </Modal.Footer>
      </Modal>

      <Modal
        className="my_modal modal_560"
        show={showUnsavedConfirmModal}
        onHide={handleCancelUnsavedConfirm}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>입력 중인 내용이 있습니다.</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          수정 중인 내용이 사라질 수 있습니다. 그래도 이동하시겠습니까?
        </Modal.Body>
        <Modal.Footer className="mod_footer_c justify-content-end">
          <button
            className="btn btn-light color-3 btn_xs w-54px h-30px"
            onClick={handleCancelUnsavedConfirm}
            type="button"
          >
            취소
          </button>
          <button
            className="btn btn-primary color-3 btn_xs w-54px h-30px ms-8px"
            onClick={handleConfirmUnsavedAndClose}
            type="button"
          >
            확인
          </button>
        </Modal.Footer>
      </Modal>

      <h3 className="page_title mb-20px">매출입 통계</h3>

      <div className="flex-start-between flex-wrap">
        <Tabs
          className="my_tabs mb-20px"
          activeKey={key}
          onSelect={(nextKey) => setKey(nextKey ?? 'tab1')}
        >
          <Tab eventKey="tab1" title="직영데이터입력"></Tab>
          <Tab eventKey="tab2" title="직영 비용구조분석"></Tab>
          <Tab eventKey="tab3" title="직영광고분석"></Tab>
          <Tab eventKey="tab4" title="가맹점 모니터링"></Tab>
          <Tab eventKey="tab5" title="직영점비교"></Tab>
          <Tab eventKey="tab6" title="손익분석"></Tab>
        </Tabs>
      </div>

      {key === 'tab1' && (
        <>
          <div className="frm_row mb-20px">
            <button className="btn btn-primary color-3 w-106px btn_md ms-5px">
              데이터 업로드
            </button>
            <button className="btn btn-light color-3 w-100px btn_md ms-5px">
              + 데이터 추가
            </button>
            <button className="btn btn-light color-3 w-130px btn_md ms-5px">
              <img
                src={process.env.PUBLIC_URL + '/assets/icons/ico_download.svg'}
                alt=""
                className="me-5px"
              />
              데이터 다운로드
            </button>
            <button className="btn btn-light color-3 w-120px btn_md ms-5px">
              <img
                src={process.env.PUBLIC_URL + '/assets/icons/ico_download.svg'}
                alt=""
                className="me-5px"
              />
              샘플 다운로드
            </button>
          </div>

          <div className="filter_wrap lbl_120">
            <div className="flex-end-between">
              <div className="row w-100">
                <div className="col-md-3 col-12">
                  <div className="frm_row">
                    <label htmlFor="" className="form-label frm_label">
                      점포명
                    </label>
                    <select
                      className="form-select w-200px"
                      value={selectedStoreName}
                      onChange={(e) => setSelectedStoreName(e.target.value)}
                    >
                      <option value="">전체</option>
                      {storeOptions.map((storeName: string) => (
                        <option key={storeName} value={storeName}>
                          {storeName}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="col-md-5 col-12">
                  <div className="frm_row">
                    <label htmlFor="" className="form-label frm_label">
                      기간
                    </label>
                    <RangeDatepicker
                      className={'w-135px'}
                      classNameEnd={'w-135px'}
                      showButtons={true}
                      format={'month'}
                    />
                  </div>
                </div>
              </div>
              <div className="d-flex align-items-center justify-content-between">
                <button className="btn btn-success color-2 w-80px btn_sm ms-20px">
                  <img
                    src={
                      process.env.PUBLIC_URL + '/assets/icons/icon_search.svg'
                    }
                    alt=""
                  />
                  검색
                </button>
              </div>
            </div>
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
                            <th>점포명</th>
                            <th>년월</th>
                            <th>매출액</th>
                            <th>총매입</th>
                            <th>순이익</th>
                            <th>상세보기</th>
                            <th>삭제</th>
                          </tr>
                        </thead>
                        <tbody>
                          {DIRECT_INPUT_ROWS.map((row, index) => (
                            <tr
                              key={`${row.storeName}-${index}`}
                              className={`pointer ${
                                selectedRowIndex === index ? 'grey' : ''
                              }`}
                              onClick={() => handleSelectInputRow(index)}
                            >
                              <td>{row.storeName}</td>
                              <td className="text-center">{row.yearMonth}</td>
                              <td className="text-end">{row.sales}</td>
                              <td className="text-end">{row.totalPurchase}</td>
                              <td
                                className={`text-end ${
                                  row.isProfitPositive ? 't-green' : 't-red'
                                }`}
                              >
                                {row.profit}
                              </td>
                              <td>
                                <button
                                  className="btn btn-light color-2 w-54px btn_xs h-30px m-auto"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleRequestEditRow(index);
                                  }}
                                >
                                  수정
                                </button>
                              </td>
                              <td>
                                <button className="btn btn-danger btn_sm w-54px h-30px m-auto">
                                  삭제
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <div className="d-flex align-items-center justify-content-between gap-5px flex-wrap">
                      <div className="p-left w-100px h-40px"></div>
                      <div className="pagination-container">
                        <ul>
                          <li className="pg_nav disabled">
                            <img
                              src={
                                process.env.PUBLIC_URL +
                                '/assets/icons/pg_first_disabled.png'
                              }
                              alt="First Page"
                              className=""
                            />
                          </li>
                          <li className="pg_nav disabled">
                            <img
                              src={
                                process.env.PUBLIC_URL +
                                '/assets/icons/pg_prev_disabled.png'
                              }
                              alt="Previous Page"
                              className=""
                            />
                          </li>
                          <li className="active">1</li>
                          <li className="">2</li>
                          <li className="">3</li>
                          <li className="">4</li>
                          <li className="">5</li>
                          <li className="pg_nav">
                            <img
                              src={
                                process.env.PUBLIC_URL +
                                '/assets/icons/pg_next.png'
                              }
                              alt="Next Page"
                              className=""
                            />
                          </li>
                          <li className="pg_nav">
                            <img
                              src={
                                process.env.PUBLIC_URL +
                                '/assets/icons/pg_last.png'
                              }
                              alt="Last Page"
                              className=""
                            />
                          </li>
                        </ul>
                      </div>
                      <button
                        className="btn btn-primary color-2 w-100px btn_md"
                        onClick={handleOpenCreateInputInfo}
                      >
                        데이터 입력
                      </button>
                    </div>
                  </div>
                  <div className="detail_table">
                    <div className="d-flex flex-row gap-20px">
                      <div className="left">
                        <div className="table_stats f-15">비용 항목</div>
                        <div className="table_scroll">
                          <table className="table table-bordered my_table mw-unset">
                            <tbody>
                              {selectedInputRow.costRows.map(
                                (costItem, costIndex) => (
                                  <tr
                                    key={`${costItem.label}-${costIndex}`}
                                    className={
                                      costIndex === 0 ? 'borderline-top' : ''
                                    }
                                  >
                                    <th>{costItem.label}</th>
                                    <td className="text-end">
                                      {costItem.value}
                                    </td>
                                  </tr>
                                ),
                              )}
                            </tbody>
                          </table>
                        </div>
                      </div>
                      <div className="right">
                        <div className="table_stats f-15">
                          광고비 <span className="col_line">|</span>
                          {selectedInputRow.adTotal}
                        </div>
                        <div className="table_scroll">
                          <table className="table table-bordered my_table mw-unset">
                            <tbody>
                              {selectedInputRow.adRows.map(
                                (adItem, adIndex) => (
                                  <tr
                                    key={`${adItem.label}-${adIndex}`}
                                    className={
                                      adIndex === 0 ? 'borderline-top' : ''
                                    }
                                  >
                                    <th>{adItem.label}</th>
                                    <td className="text-end">{adItem.value}</td>
                                  </tr>
                                ),
                              )}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {showInputInfo && (
              <div
                className="myaccordion active"
                onChangeCapture={markInputInfoDirty}
              >
                <div className="myaccordion_header">
                  <h3 className="card_heading">입력 정보</h3>
                </div>
                <div className="myaccordion_content light">
                  <div className="table_stats f-15">기본정보</div>
                  <div className="table_scroll mb-20px">
                    <table className="table table-bordered my_table mw-unset">
                      <colgroup>
                        <col style={{ width: '120px' }} />
                        <col style={{ width: '12.5%' }} />
                        <col style={{ width: '120px' }} />
                        <col style={{ width: '12.5%' }} />
                        <col style={{ width: '120px' }} />
                        <col style={{ width: '12.5%' }} />
                        <col style={{ width: '120px' }} />
                        <col style={{ width: '12.5%' }} />
                      </colgroup>
                      <tbody>
                        <tr className="borderline-top">
                          <th>가맹점</th>
                          <td className="px-5px">
                            <select
                              className="form-select"
                              value={inputInfoForm.storeName}
                              onChange={(e) =>
                                handleInputInfoFieldChange(
                                  'storeName',
                                  e.target.value,
                                )
                              }
                              disabled={isStoreCenterLocked}
                            >
                              {!isStoreCenterLocked ? (
                                <>
                                  <option value="">선택</option>
                                  {storeOptions.map((storeName: string) => (
                                    <option key={storeName} value={storeName}>
                                      {storeName}
                                    </option>
                                  ))}
                                </>
                              ) : (
                                <option>{inputInfoForm.storeName}</option>
                              )}
                            </select>
                          </td>
                          <th>년월</th>
                          <td className="px-5px">
                            <input
                              className="form-control text-center"
                              value={inputInfoForm.yearMonth}
                              onChange={(e) =>
                                handleInputInfoFieldChange(
                                  'yearMonth',
                                  e.target.value,
                                )
                              }
                              readOnly={isStoreCenterLocked}
                            />
                          </td>
                          <th>
                            매출<span className="f-12">(만원)</span>
                          </th>
                          <td className="px-5px">
                            <input
                              className="form-control text-end"
                              value={inputInfoForm.sales}
                              onChange={(e) =>
                                handleInputInfoFieldChange(
                                  'sales',
                                  e.target.value,
                                )
                              }
                            />
                          </td>
                          <th>
                            물류비용<span className="f-12">(만원)</span>
                          </th>
                          <td className="px-5px">
                            <input
                              className="form-control text-end"
                              value={inputInfoForm.totalPurchase}
                              onChange={(e) =>
                                handleInputInfoFieldChange(
                                  'totalPurchase',
                                  e.target.value,
                                )
                              }
                            />
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <div className="table_stats f-15">인건비</div>
                  <div className="table_scroll mb-20px">
                    <table className="table table-bordered my_table mw-unset">
                      <colgroup>
                        <col style={{ width: '120px' }} />
                        <col style={{ width: '12.5%' }} />
                        <col style={{ width: '120px' }} />
                        <col style={{ width: '12.5%' }} />
                        <col style={{ width: '120px' }} />
                        <col style={{ width: '12.5%' }} />
                        <col style={{ width: '120px' }} />
                        <col style={{ width: '12.5%' }} />
                        <col style={{ width: '120px' }} />
                        <col style={{ width: '12.5%' }} />
                      </colgroup>
                      <tbody>
                        <tr className="borderline-top">
                          <th>인건비1</th>
                          <td className="px-5px">
                            <input
                              type="text"
                              className="form-control text-end"
                              value={inputInfoForm.laborCost1}
                              onChange={(e) =>
                                handleInputInfoFieldChange(
                                  'laborCost1',
                                  e.target.value,
                                )
                              }
                            />
                          </td>
                          <th>인건비2</th>
                          <td className="px-5px">
                            <input
                              type="text"
                              className="form-control text-end"
                              value={inputInfoForm.laborCost2}
                              onChange={(e) =>
                                handleInputInfoFieldChange(
                                  'laborCost2',
                                  e.target.value,
                                )
                              }
                            />
                          </td>
                          <th>인건비3</th>
                          <td className="px-5px">
                            <input
                              type="text"
                              className="form-control text-end"
                              value={inputInfoForm.laborCost3}
                              onChange={(e) =>
                                handleInputInfoFieldChange(
                                  'laborCost3',
                                  e.target.value,
                                )
                              }
                            />
                          </td>
                          <th>인건비4</th>
                          <td className="px-5px">
                            <input
                              type="text"
                              className="form-control text-end"
                              value={inputInfoForm.laborCost4}
                              onChange={(e) =>
                                handleInputInfoFieldChange(
                                  'laborCost4',
                                  e.target.value,
                                )
                              }
                            />
                          </td>
                          <th>인건비5</th>
                          <td className="px-5px">
                            <input
                              type="text"
                              className="form-control text-end"
                              value={inputInfoForm.laborCost5}
                              onChange={(e) =>
                                handleInputInfoFieldChange(
                                  'laborCost5',
                                  e.target.value,
                                )
                              }
                            />
                          </td>
                        </tr>
                        <tr>
                          <th>인센티브1</th>
                          <td className="px-5px">
                            <input
                              type="text"
                              className="form-control text-end"
                              value={inputInfoForm.incentive1}
                              onChange={(e) =>
                                handleInputInfoFieldChange(
                                  'incentive1',
                                  e.target.value,
                                )
                              }
                            />
                          </td>
                          <th>인센티브2</th>
                          <td className="px-5px">
                            <input
                              type="text"
                              className="form-control text-end"
                              value={inputInfoForm.incentive2}
                              onChange={(e) =>
                                handleInputInfoFieldChange(
                                  'incentive2',
                                  e.target.value,
                                )
                              }
                            />
                          </td>
                          <th>인센티브3</th>
                          <td className="px-5px">
                            <input
                              type="text"
                              className="form-control text-end"
                              value={inputInfoForm.incentive3}
                              onChange={(e) =>
                                handleInputInfoFieldChange(
                                  'incentive3',
                                  e.target.value,
                                )
                              }
                            />
                          </td>
                          <th>인센티브4</th>
                          <td className="px-5px">
                            <input
                              type="text"
                              className="form-control text-end"
                              value={inputInfoForm.incentive4}
                              onChange={(e) =>
                                handleInputInfoFieldChange(
                                  'incentive4',
                                  e.target.value,
                                )
                              }
                            />
                          </td>
                          <th>인센티브5</th>
                          <td className="px-5px">
                            <input
                              type="text"
                              className="form-control text-end"
                              value={inputInfoForm.incentive5}
                              onChange={(e) =>
                                handleInputInfoFieldChange(
                                  'incentive5',
                                  e.target.value,
                                )
                              }
                            />
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <div className="table_stats f-15">기타비용</div>
                  <div className="table_scroll">
                    <table className="table table-bordered my_table mw-unset">
                      <colgroup>
                        <col style={{ width: '120px' }} />
                        <col style={{ width: '12.5%' }} />
                        <col style={{ width: '120px' }} />
                        <col style={{ width: '12.5%' }} />
                        <col style={{ width: '120px' }} />
                        <col style={{ width: '12.5%' }} />
                        <col style={{ width: '120px' }} />
                        <col style={{ width: '12.5%' }} />
                        <col style={{ width: '120px' }} />
                        <col style={{ width: '12.5%' }} />
                      </colgroup>
                      <tbody>
                        <tr className="borderline-top">
                          <th>임차료</th>
                          <td className="px-5px">
                            <input
                              type="text"
                              className="form-control text-end"
                              value={inputInfoForm.rentCost}
                              onChange={(e) =>
                                handleInputInfoFieldChange(
                                  'rentCost',
                                  e.target.value,
                                )
                              }
                            />
                          </td>
                          <th>운영비</th>
                          <td className="px-5px">
                            <input
                              type="text"
                              className="form-control text-end"
                              value={inputInfoForm.operatingCost}
                              onChange={(e) =>
                                handleInputInfoFieldChange(
                                  'operatingCost',
                                  e.target.value,
                                )
                              }
                            />
                          </td>
                          <th>차량비</th>
                          <td className="px-5px">
                            <input
                              type="text"
                              className="form-control text-end"
                              value={inputInfoForm.vehicleCost}
                              onChange={(e) =>
                                handleInputInfoFieldChange(
                                  'vehicleCost',
                                  e.target.value,
                                )
                              }
                            />
                          </td>
                          <th>복리후생</th>
                          <td className="px-5px">
                            <input
                              type="text"
                              className="form-control text-end"
                              value={inputInfoForm.welfareCost}
                              onChange={(e) =>
                                handleInputInfoFieldChange(
                                  'welfareCost',
                                  e.target.value,
                                )
                              }
                            />
                          </td>
                          <th>감가상각</th>
                          <td className="px-5px">
                            <input
                              type="text"
                              className="form-control text-end"
                              value={inputInfoForm.depreciationCost}
                              onChange={(e) =>
                                handleInputInfoFieldChange(
                                  'depreciationCost',
                                  e.target.value,
                                )
                              }
                            />
                          </td>
                        </tr>
                        <tr>
                          <th>로열티</th>
                          <td className="px-5px">
                            <input
                              type="text"
                              className="form-control text-end"
                              value={inputInfoForm.royalty}
                              onChange={(e) =>
                                handleInputInfoFieldChange(
                                  'royalty',
                                  e.target.value,
                                )
                              }
                            />
                          </td>
                          <th>기타</th>
                          <td className="px-5px">
                            <input
                              type="text"
                              className="form-control text-end"
                              value={inputInfoForm.etcCost}
                              onChange={(e) =>
                                handleInputInfoFieldChange(
                                  'etcCost',
                                  e.target.value,
                                )
                              }
                            />
                          </td>
                          <th></th>
                          <td className="px-5px"></td>
                          <th></th>
                          <td className="px-5px"></td>
                          <th></th>
                          <td className="px-5px"></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <hr className="mb-0" />
                  <div className="myaccordion_header">
                    <h3 className="card_heading">광고비</h3>
                    <div className="myaccordion_toolbar">
                      <div className="frm_row">
                        <button
                          className="btn btn-light color-3 btn_xs h-30px ms-5px"
                          onClick={handleAddChannelSection}
                          type="button"
                        >
                          + 채널 추가
                        </button>
                        <button
                          className="btn btn-danger btn_sm h-30px ms-5px"
                          onClick={handleDeleteChannels}
                          type="button"
                        >
                          - 채널 삭제
                        </button>
                        <button className="btn btn-light color-2 w-54px btn_xs h-30px ms-5px">
                          수정
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="myaccordion_content light">
                    <div
                      className="grid_2 maxw-1380px gap-20px mb-20px"
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                        gap: '20px',
                        maxWidth: '1380px',
                      }}
                    >
                      {channelSections.map((channel) => (
                        <article className="ad_line_sec" key={channel.id}>
                          <div className="d-flex align-items-center justify-content-between mb-20px">
                            <div className="frm_row">
                              <input
                                className="form-check-input"
                                type="checkbox"
                                checked={checkedChannelIds.includes(channel.id)}
                                onChange={() => handleToggleChannel(channel.id)}
                              />
                              <label className="form-label frm_label w-fit ms-8px me-20px">
                                채널명
                              </label>
                              <select className="form-select w-190px">
                                <option>{channel.name}</option>
                              </select>
                            </div>

                            <button
                              className="btn btn-light color-3 btn_xs h-30px"
                              onClick={() => handleAddPlatform(channel.id)}
                              type="button"
                            >
                              + 플랫폼 추가
                            </button>
                          </div>

                          <div className="table_scroll">
                            <table className="table table-bordered my_table mw-unset">
                              <colgroup>
                                <col style={{ width: '120px' }} />
                                <col style={{ width: '31.25%' }} />
                                <col style={{ width: '120px' }} />
                                <col style={{ width: '31.25%' }} />
                              </colgroup>
                              <tbody>
                                {channel.platforms.map(
                                  (platform, platformIndex) => (
                                    <tr
                                      key={`${channel.id}-${platform.id}`}
                                      className={
                                        platformIndex === 0
                                          ? 'borderline-top'
                                          : ''
                                      }
                                    >
                                      <th>플랫폼{platformIndex + 1}</th>
                                      <td className="px-5px">
                                        <select className="form-select">
                                          <option>{platform.name}</option>
                                        </select>
                                      </td>
                                      <th>금액{platformIndex + 1}</th>
                                      <td className="px-5px">
                                        <div className="d-flex align-items-center gap-10px">
                                          <input
                                            type="text"
                                            className="form-control text-end"
                                          />
                                          <button
                                            className="btn btn-default p-0"
                                            onClick={() =>
                                              handleDeletePlatform(
                                                channel.id,
                                                platform.id,
                                              )
                                            }
                                            type="button"
                                          >
                                            <img
                                              className="m-0"
                                              src={
                                                process.env.PUBLIC_URL +
                                                '/assets/icons/btn_del_send2.png'
                                              }
                                              alt=""
                                            />
                                          </button>
                                        </div>
                                      </td>
                                    </tr>
                                  ),
                                )}
                                <tr>
                                  <th
                                    className="text-center sum"
                                    colSpan={3}
                                    style={{ backgroundColor: '#E5EAF9' }}
                                  >
                                    합계
                                  </th>
                                  <td className="px-5px">
                                    <input
                                      type="text"
                                      className="form-control text-end"
                                    />
                                  </td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        </article>
                      ))}
                    </div>
                    <div className="d-flex align-items-center gap-10px w-100">
                      <div
                        className="total_result"
                        style={{
                          flex: 1,
                          height: '38px',
                          backgroundColor: '#e5ebf7',
                          borderRadius: '4px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '36px',
                        }}
                      >
                        <span style={{ fontSize: '12px', color: '#232323' }}>
                          총 합계
                        </span>
                        <p
                          className="point"
                          style={{ margin: 0, fontSize: '23px' }}
                        >
                          <b style={{ color: '#3b73d9', fontSize: '24px' }}>
                            615,000
                          </b>{' '}
                          <span style={{ color: '#3b73d9', fontSize: '20px' }}>
                            원
                          </span>
                        </p>
                      </div>
                      <button
                        className="btn btn-primary color-3 w-90px btn_md"
                        onClick={() => {
                          handleShowModal1();
                        }}
                      >
                        채널관리
                      </button>
                    </div>
                  </div>
                  <hr className="mb-0 mt-0" />
                  <div className="myaccordion_toolbar flex-center-end pd-20px">
                    <button className="btn btn-primary color-3 w-90px btn_md">
                      저장
                    </button>
                  </div>
                </div>
              </div>
            )}
          </TabContent>
        </>
      )}

      {key === 'tab2' && (
        <TabContent>
          <div className="myaccordion active mb-20px">
            <div className="myaccordion_header">
              <h3 className="card_heading">
                월별 비용 항목별 추이
                <span className="sub_point">스택차트</span>
              </h3>
              <div className="myaccordion_toolbar">
                <span className="f-12 color-70 f-regular">단위 만원</span>
              </div>
            </div>
            <div className="myaccordion_content light">
              <div className="charts_bg_wrap">
                <StatsChartPublish1 />
              </div>
            </div>
          </div>
          <div className="myaccordion active mb-20px">
            <div className="myaccordion_header">
              <h3 className="card_heading">매출 대비 비용 비율 추이</h3>
            </div>
            <div className="myaccordion_content light">
              <div className="charts_bg_wrap">
                <StatsChartPublish2 />
              </div>
            </div>
          </div>
          <div className="myaccordion active mb-20px">
            <div className="myaccordion_header">
              <h3 className="card_heading">센터별 비용 구조 비교</h3>
            </div>
            <div className="myaccordion_content light">
              <div className="d-flex flex-row gap-20px">
                <div className="charts_bg_wrap">
                  <StatsChartPublish3 />
                </div>
                <div className="charts_bg_wrap">
                  <StatsChartPublish4 />
                </div>
              </div>
            </div>
          </div>
          <div className="myaccordion active">
            <div className="myaccordion_header">
              <h3 className="card_heading">
                센터별 비용 구조 상세
                <span className="sub_point">6개월 평균</span>
              </h3>
            </div>
            <div className="myaccordion_content light">
              <div className="d-flex flex-row gap-20px">
                <div className="charts_bg_wrap pd-30">
                  <StatsChartPublish5 />
                </div>
                <div className="charts_bg_wrap pd-30">
                  <StatsChartPublish5 />
                </div>
              </div>
            </div>
          </div>
        </TabContent>
      )}

      {key === 'tab3' && (
        <TabContent>
          <div className="myaccordion active mb-20px">
            <div className="myaccordion_header">
              <h3 className="card_heading">광고 채널별 총 지출</h3>
            </div>
            <div className="myaccordion_content light">
              <div className="charts_bg_wrap">
                <StatsChartTab3Publish1 />
              </div>
            </div>
          </div>
          <div className="myaccordion active">
            <div className="myaccordion_header">
              <h3 className="card_heading">월별 광고비 추이</h3>
            </div>
            <div className="myaccordion_content light">
              <div className="charts_bg_wrap">
                <StatsChartTab3Publish2 />
              </div>
            </div>
          </div>
        </TabContent>
      )}

      {key === 'tab4' && (
        <TabContent>
          <div className="myaccordion active">
            <div className="myaccordion_header">
              <h3 className="card_heading">
                가맹점 전체 본사 수익 분석
                <span className="sub_point">27개점</span>
              </h3>
            </div>
            <div className="myaccordion_content light">
              <div className="charts_bg_wrap">
                <StatsChartTab4Publish1 />
              </div>
            </div>
          </div>
        </TabContent>
      )}

      {key === 'tab5' && (
        <TabContent>
          <div className="myaccordion active mb-20px">
            <div className="myaccordion_header">
              <h3 className="card_heading">점포별 평균 매출 비교</h3>
            </div>
            <div className="myaccordion_content light">
              <div className="charts_bg_wrap">
                <StatsChartTab5Publish1 />
              </div>
            </div>
          </div>
          <div className="myaccordion active">
            <div className="myaccordion_header">
              <h3 className="card_heading">직영매출순익비교</h3>
            </div>
            <div className="myaccordion_content light">
              <div className="charts_bg_wrap">
                <StatsChartTab5Publish2 />
              </div>
            </div>
          </div>
        </TabContent>
      )}

      {key === 'tab6' && (
        <TabContent>
          <div className="myaccordion active mb-20px">
            <div className="myaccordion_header">
              <h3 className="card_heading">매출 및 비용 추이</h3>
            </div>
            <div className="myaccordion_content light">
              <div className="charts_bg_wrap">
                <StatsChartTab6Publish1 />
              </div>
            </div>
          </div>
          <div className="myaccordion active mb-20px">
            <div className="myaccordion_header">
              <h3 className="card_heading">순이익 추이</h3>
            </div>
            <div className="myaccordion_content light">
              <div className="charts_bg_wrap">
                <StatsChartTab6Publish2 />
              </div>
            </div>
          </div>
          <div className="myaccordion active">
            <div className="myaccordion_header">
              <h3 className="card_heading">월간 / 주간 4단계 손익 추이</h3>
            </div>
            <div className="myaccordion_content light">
              <div className="charts_bg_wrap">
                <StatsChartTab6Publish3 />
              </div>
            </div>
          </div>
        </TabContent>
      )}
    </>
  );
};

export default StatisticsNew2;
