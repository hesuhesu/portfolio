import React, { useMemo, useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import { Controller, useForm } from 'react-hook-form';
import { useAtomValue } from 'jotai';
import { franchiseIdAtom } from '../../../../common/state';
import {
  getPresaleItemKey,
  OrdersItemReq,
  PresaleItem,
  PresaleType,
} from '../../interface/register';
import { useGetPresaleList } from '../hooks/useGetPresaleList';
import { useGetExperiencePresaleList } from '../hooks/useGetExperiencePresaleList';
import { useModal } from '../../../../common/hooks/useModal';
import PaginationSub from '../../../../common/component/pagination/PaginationSub';
import EmptyTr from '../../../../common/component/EmptyTr';

interface Props {
  setSelectMultiple?: (items: PresaleItem[]) => void;
  orderList?: OrdersItemReq[];
  depth?: number;
}

// 선결제상품 선택 모달 — 판매/체험 탭별 목록 조회
export default function PreSaleSelectModalBody({
  setSelectMultiple,
  orderList = [],
  depth = 1,
}: Props) {
  const franchiseId = useAtomValue(franchiseIdAtom);
  const { resetModal } = useModal();
  const [activeTab, setActiveTab] = useState<PresaleType>('SALE');
  const [salePage, setSalePage] = useState(1);
  const [experiencePage, setExperiencePage] = useState(1);
  const [selectedItems, setSelectedItems] = useState<PresaleItem[]>([]);
  const [searchParams, setSearchParams] = useState({
    customerName: '',
    productName: '',
  });
  const pageSize = 10;

  const { control, handleSubmit } = useForm({
    defaultValues: {
      customerName: '',
      productName: '',
    },
  });

  const excludeSaleDetailIds = useMemo(() => {
    return orderList
      .filter((item) => item.saleDetailId)
      .map((item) => item.saleDetailId!);
  }, [orderList]);

  const excludeExperienceDetailIds = useMemo(() => {
    return orderList
      .filter((item) => item.experienceDetailId)
      .map((item) => item.experienceDetailId!);
  }, [orderList]);

  const searchQuery = {
    franchiseId,
    customerName: searchParams.customerName || undefined,
    productName: searchParams.productName || undefined,
  };

  const { data: saleData, isLoading: isSaleLoading } = useGetPresaleList({
    ...searchQuery,
    page: salePage,
    size: pageSize,
    excludeSaleDetailIds,
    enabled: activeTab === 'SALE',
  });

  const { data: experienceData, isLoading: isExperienceLoading } =
    useGetExperiencePresaleList({
      ...searchQuery,
      page: experiencePage,
      size: pageSize,
      excludeExperienceDetailIds,
      enabled: activeTab === 'EXPERIENCE',
    });

  const isLoading = activeTab === 'SALE' ? isSaleLoading : isExperienceLoading;

  const presaleList =
    activeTab === 'SALE'
      ? (saleData?.data ?? [])
      : (experienceData?.data ?? []);

  const totalCount =
    activeTab === 'SALE'
      ? (saleData?.total ?? 0)
      : (experienceData?.total ?? 0);

  const currentPage = activeTab === 'SALE' ? salePage : experiencePage;

  const handleSearch = handleSubmit((data) => {
    setSearchParams({
      customerName: data.customerName ?? '',
      productName: data.productName ?? '',
    });
    setSalePage(1);
    setExperiencePage(1);
    setSelectedItems([]);
  });

  const handleTabChange = (tab: string | null) => {
    if (tab !== 'SALE' && tab !== 'EXPERIENCE') return;
    setActiveTab(tab);
  };

  const handlePageChange = (newPageNo: number) => {
    if (activeTab === 'SALE') {
      setSalePage(newPageNo);
    } else {
      setExperiencePage(newPageNo);
    }
    setSelectedItems([]);
  };

  const handleSelect = () => {
    if (!setSelectMultiple) return;

    if (selectedItems.length === 0) {
      alert('선결제상품을 선택하세요.');
      return;
    }

    setSelectMultiple(selectedItems);
    resetModal(depth);
  };

  const handleRowClick = (item: PresaleItem) => {
    const key = getPresaleItemKey(item);
    setSelectedItems((prev) => {
      const isSelected = prev.some((p) => getPresaleItemKey(p) === key);
      return isSelected
        ? prev.filter((p) => getPresaleItemKey(p) !== key)
        : [...prev, item];
    });
  };

  const isSelected = (item: PresaleItem) => {
    const key = getPresaleItemKey(item);
    return selectedItems.some((p) => getPresaleItemKey(p) === key);
  };

  const getPresaleCodeLabel = (item: PresaleItem) => {
    if (item.presaleType === 'SALE') {
      return item.saleCode ?? '-';
    }
    return item.experienceId != null ? String(item.experienceId) : '-';
  };

  return (
    <form onSubmit={handleSearch}>
      <Modal.Body>
        <div className="filter_wrap filter_modal min-h-0">
          <div className="row">
            <div className="col-6">
              <div className="frm_row">
                <label htmlFor="" className="form-label frm_label">
                  고객명
                </label>
                <Controller
                  name="customerName"
                  control={control}
                  render={({ field }) => (
                    <input
                      type="text"
                      placeholder="고객명"
                      className="form-control w-150px"
                      {...field}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleSearch();
                        }
                      }}
                    />
                  )}
                />
              </div>
            </div>
            <div className="col-6">
              <div className="frm_row">
                <label htmlFor="" className="form-label frm_label">
                  제품명
                </label>
                <div className="flex-center-between w-100">
                  <Controller
                    name="productName"
                    control={control}
                    render={({ field }) => (
                      <input
                        type="text"
                        placeholder="제품명"
                        className="form-control w-339px"
                        {...field}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleSearch();
                          }
                        }}
                      />
                    )}
                  />
                  <button
                    className="btn btn-success color-2 btn_sm w-80px ms-5px"
                    type="submit"
                    disabled={isLoading}
                  >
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
          </div>
        </div>

        <div className="divider_modal" />

        <Tabs
          activeKey={activeTab}
          className="my_tabs mb-15px"
          onSelect={handleTabChange}
        >
          <Tab eventKey="SALE" title="판매" />
          <Tab eventKey="EXPERIENCE" title="체험" />
        </Tabs>

        <div className="table_stats">
          검색 결과 <span>{totalCount}</span>건 (선택: {selectedItems.length}건)
        </div>

        <div className="table_scroll">
          <table className="table table-bordered my_table">
            <colgroup>
              <col style={{ width: '100px' }} />
              <col style={{ width: '120px' }} />
              <col style={{ width: '100px' }} />
              <col style={{ width: '120px' }} />
              <col style={{ width: 'auto' }} />
              <col style={{ width: '120px' }} />
            </colgroup>
            <thead>
              <tr>
                <th>등록일</th>
                <th>코드</th>
                <th>고객명</th>
                <th>연락처</th>
                <th>제품명</th>
                <th>제조사</th>
              </tr>
            </thead>
            <tbody>
              {presaleList.length > 0 ? (
                presaleList.map((item) => (
                  <tr
                    key={getPresaleItemKey(item)}
                    className={isSelected(item) ? 'grey' : ''}
                    onClick={() => handleRowClick(item)}
                    style={{ cursor: 'pointer' }}
                  >
                    <td className="text-center">
                      {item.saleDate
                        ? new Date(item.saleDate).toLocaleDateString()
                        : '-'}
                    </td>
                    <td className="text-center">{getPresaleCodeLabel(item)}</td>
                    <td className="text-center">
                      {item.customerAlias || item.customerName}
                    </td>
                    <td className="text-center">{item.customerPhone}</td>
                    <td>{item.productName}</td>
                    <td className="text-center">{item.manufacturerName}</td>
                  </tr>
                ))
              ) : (
                <EmptyTr />
              )}
            </tbody>
          </table>
        </div>
        <PaginationSub
          totalCount={totalCount}
          currentPage={currentPage}
          onChangeCallback={handlePageChange}
        />
      </Modal.Body>
      {setSelectMultiple && (
        <Modal.Footer>
          <button
            className="btn btn-primary color-2 btn_sm w-60px"
            type="button"
            onClick={handleSelect}
            disabled={selectedItems.length === 0}
          >
            선택
          </button>
        </Modal.Footer>
      )}
    </form>
  );
}
