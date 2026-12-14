import { useMemo, useState } from 'react';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import { usePrint } from '../../../../common/hooks/usePrint';
import { GetMedicineStockForm } from '../../../../interface/medicine';
import dayjs from 'dayjs';
import { useExcelDownload } from '../../../../common/hooks/useExcelDownload';
import { useFormContext } from 'react-hook-form';
import { useModal } from '../../../../common/hooks/useModal';
import MedicineDetailInfoModal from '../../../../common/mod/MedicineDetailInfoModal';
import MedicineUsageListModal from '../mod/MedicineUsageListModal';
import PurchaseModal from '../mod/PurchaseModal';
import ModifyModal from '../mod/ModifyModal';
import EmptyTr from '../../../../common/components/EmptyTr';

const List = ({
  getMedicineStock,
}: {
  getMedicineStock: GetMedicineStockForm[];
}) => {
  const { handleModal } = useModal();

  const { printRef, handlePrint: runPrint } = usePrint();

  const { getValues } = useFormContext<GetMedicineStockForm>();

  const { mutate: excelDownload } = useExcelDownload({
    apiName: 'getMedicineStockExcelApi',
    depth: 2,
    name: '의약품 재고 현황',
    format: 'xlsx',
  });

  const [sortStates, setSortStates] = useState({
    sort1: null,
    sort2: null,
    sort3: null,
    sort4: null,
  });
  const normalizeString = (value?: string | null) => {
    return value?.trim() || '';
  };
  const normalizeNumber = (value?: number | null) => value ?? 0;
  const normalizeDate = (value?: string | null) =>
    dayjs(value).isValid() ? dayjs(value).valueOf() : 0;

  const compareString = (
    a?: string | null,
    b?: string | null,
    order: 'up' | 'down' | null = 'up',
  ) => {
    const v1 = normalizeString(a);
    const v2 = normalizeString(b);

    return order === 'up'
      ? v1.localeCompare(v2, 'ko', { sensitivity: 'base' })
      : v2.localeCompare(v1, 'ko', { sensitivity: 'base' });
  };
  const sortedData = useMemo(() => {
    if (!getMedicineStock) return [];

    let result = [...getMedicineStock];

    if (sortStates.sort1) {
      result.sort((a, b) =>
        compareString(a.abbrName, b.abbrName, sortStates.sort1),
      );
    }

    if (sortStates.sort2) {
      result.sort((a, b) =>
        compareString(a.drugName, b.drugName, sortStates.sort2),
      );
    }

    if (sortStates.sort3) {
      result.sort((a, b) =>
        sortStates.sort3 === 'up'
          ? normalizeNumber(a.stock) - normalizeNumber(b.stock)
          : normalizeNumber(b.stock) - normalizeNumber(a.stock),
      );
    }

    if (sortStates.sort4) {
      result.sort((a, b) => {
        const d1 = normalizeDate(a.expireDate1);
        const d2 = normalizeDate(b.expireDate1);

        return sortStates.sort4 === 'up' ? d1 - d2 : d2 - d1;
      });
    }

    // if (sortStates.sort1) {
    //   result.sort((a, b) => {
    //     const v1 = `${a.grade ?? ''}-${a.className ?? ''}`;
    //     const v2 = `${b.grade ?? ''}-${b.className ?? ''}`;
    //     return sortStates.sort1 === 'down'
    //       ? v1.localeCompare(v2)
    //       : v2.localeCompare(v1);
    //   });
    // }

    // if (sortStates.sort2) {
    //   result.sort((a, b) => {
    //     const n1 = a.name ?? '';
    //     const n2 = b.name ?? '';
    //     return sortStates.sort2 === 'down'
    //       ? n1.localeCompare(n2)
    //       : n2.localeCompare(n1);
    //   });
    // }

    // if (sortStates.sort3) {
    //   result.sort((a, b) =>
    //     sortStates.sort3 === 'down' ? a.stock - b.stock : b.stock - a.stock,
    //   );
    // }

    // if (sortStates.sort4) {
    //   result.sort((a, b) => {
    //     const d1 = dayjs(a.date).isValid() ? dayjs(a.date).valueOf() : 0;
    //     const d2 = dayjs(b.date).isValid() ? dayjs(b.date).valueOf() : 0;

    //     return sortStates.sort4 === 'down' ? d1 - d2 : d2 - d1;
    //   });
    // }

    return result;
  }, [getMedicineStock, sortStates]);
  const toggleSort = (column: keyof typeof sortStates) => {
    setSortStates((prev) => {
      const next =
        prev[column] === null
          ? 'up'
          : prev[column] === 'up'
            ? 'down'
            : null;
      return {
        sort1: null,
        sort2: null,
        sort3: null,
        sort4: null,
        [column]: next,
      };
    });
  };
  const getSortClass = (column: keyof typeof sortStates) => {
    const state = sortStates[column];
    return state ? `sort sort_${state}_red` : 'sort sort_down';
  };

  const handleDetail = (item: GetMedicineStockForm) => {
    handleModal({
      isOpen: true,
      title: '약품 상세 정보',
      contents: <MedicineDetailInfoModal medicineOid={item.medicineOid} />,
      width: '520px',
      type: '',
    });
  };

  const handleExcelDownload = () => {
    excelDownload(getValues());
  };

  const fakeSave = () => {
    handleModal({
      isOpen: true,
      title: '저장 완료',
      contents: '저장이 완료되었습니다.',
      type: 'alert',
      depth: 1,
    });
  };

  const [usageListModal, setUsageListModal] = useState<number | null>(null);
  const [purchaseModal, setPurchaseModal] =
    useState<GetMedicineStockForm | null>(null);
  const [modifyModal, setModifyModal] = useState<boolean>(false);
  const [printStocks, setPrintStocks] = useState<
    Array<{
      no: number;
      abbrName: string;
      drugName: string;
      symptomText: string;
      unitDose: string;
      qttyDose: string;
      buy: string;
      used: string;
      stock: string;
      expireText: string;
      memo: string;
    }>
  >([]);

  const handlePrintClick = () => {
    const list = (sortedData ?? []).map((item, index) => ({
      no: index + 1,
      abbrName: item.abbrName ? item.abbrName : '-',
      drugName: item.drugName ? item.drugName : '-',
      symptomText:
        item.symptomCategoryList?.length > 0
          ? item.symptomCategoryList.join(', ')
          : '-',
      unitDose: item.unitDose ? item.unitDose : '-',
      qttyDose: item.qttyDose ? String(item.qttyDose) : '-',
      buy: item.buy ? String(item.buy) : '-',
      used: item.used ? String(item.used) : '-',
      stock: item.stock ? String(item.stock) : '-',
      expireText: `${item.expireDate1 ? `~ ${dayjs(item.expireDate1).format('YYYY.MM.DD')}` : '-'}${item.expireDate2 ? `\n~ ${dayjs(item.expireDate2).format('YYYY.MM.DD')}` : ''}`,
      memo: item.memo ? item.memo : '-',
    }));
    setPrintStocks(list);
    setTimeout(() => runPrint(), 0);
  };

  return (
    <>
      {usageListModal && (
        <MedicineUsageListModal
          oid={usageListModal}
          isOpen={true}
          onClose={() => setUsageListModal(null)}
        />
      )}
      {purchaseModal && (
        <PurchaseModal
          oid={purchaseModal}
          isOpen={true}
          onClose={() => setPurchaseModal(null)}
        />
      )}
      {modifyModal && (
        <ModifyModal isOpen={true} onClose={() => setModifyModal(false)} />
      )}
      <section className='page_contents_wrap'>
        <h3 className='title mb-25px'>
          약품현황 및 재고 목록
          <div className='result_count'>
            <span className='point'>{getMedicineStock?.length ?? 0}</span>건
          </div>
        </h3>
        <div className='my_table_wrap drug_table2 mb-25px'>
          <div className='print-area'>
            <table className='my_table basic_table pd-0'>
              <colgroup>
                {/* <col style={{ width: '3.76%' }} /> */}
                <col style={{ width: '3.76%' }} />
                <col style={{ width: '6.45%' }} />
                <col style={{ width: '13.44%' }} />
                <col style={{ width: '5.91%' }} />
                <col style={{ width: '4.30%' }} />
                <col style={{ width: '8.06%' }} />
                <col style={{ width: '6.45%' }} />
                <col style={{ width: '6.45%' }} />
                <col style={{ width: '6.45%' }} />
                <col style={{ width: '8.60%' }} />
                <col style={{ width: '4.30%' }} />
                <col style={{ width: '4.30%' }} />
                <col style={{ width: '4.30%' }} />
                <col style={{ width: '10.75%' }} />
              </colgroup>
              <thead>
                <tr>
                  {/* <th>
                    <input type='checkbox' className='my_checkbox' />
                  </th> */}
                  <th>No.</th>
                  <th
                    className={getSortClass('sort1')}
                    onClick={() => toggleSort('sort1')}
                  >
                    <span>약칭(출력명)</span>
                  </th>
                  <th
                    className={getSortClass('sort2')}
                    onClick={() => toggleSort('sort2')}
                  >
                    <span>약품명</span>
                  </th>
                  <th>사용증상</th>
                  <th>단위</th>
                  <th>규격</th>
                  <th>구매량</th>
                  <th>사용량</th>
                  <th
                    className={getSortClass('sort3')}
                    onClick={() => toggleSort('sort3')}
                  >
                    <span>현재고</span>
                  </th>
                  <th
                    className={getSortClass('sort4')}
                    onClick={() => toggleSort('sort4')}
                  >
                    <span>사용기한</span>
                  </th>
                  <th>사용내역</th>
                  <th>상세보기</th>
                  <th>구매</th>
                  <th>비고 </th>
                </tr>
              </thead>
              <tbody>
                {/** className="red focus" */}
                {sortedData?.length > 0 ? (
                  sortedData?.map((item, index) => (
                    <tr
                      className={
                        (item.expireDate2 &&
                          dayjs(item.expireDate2).isBefore(
                            dayjs().add(7, 'month'),
                          )) ||
                        (item.expireDate1 &&
                          dayjs(item.expireDate1).isBefore(
                            dayjs().add(7, 'month'),
                          ))
                          ? 'red'
                          : ''
                      }
                      key={item.medicineOid}
                    >
                      {/* <td>
                        <input type='checkbox' className='my_checkbox' />
                      </td> */}
                      <td>{index + 1}</td>
                      <td>{item.abbrName ? item.abbrName : '-'}</td>
                      <td>{item.drugName ? item.drugName : '-'}</td>
                      <td>
                        {item.symptomCategoryList?.length > 0
                          ? item.symptomCategoryList.join(', ')
                          : '-'}
                      </td>
                      <td>{item.unitDose ? item.unitDose : '-'}</td>
                      <td>{item.qttyDose ? item.qttyDose : '-'}</td>
                      <td>{item.buy ? item.buy : '-'}</td>
                      <td>{item.used ? item.used : '-'}</td>
                      <td>{item.stock ? item.stock : '-'}</td>
                      <td>
                        {item.expireDate1
                          ? '~ ' + dayjs(item.expireDate1).format('YYYY.MM.DD')
                          : '-'}
                        <br />
                        {item.expireDate2
                          ? '~ ' + dayjs(item.expireDate2).format('YYYY.MM.DD')
                          : '-'}
                      </td>
                      <td>
                        <button
                          className='list_btn'
                          onClick={() => setUsageListModal(item.medicineOid)}
                        />
                      </td>
                      <td>
                        <button
                          className='detail_btn'
                          onClick={() => handleDetail(item)}
                        />
                      </td>
                      <td>
                        <button
                          className='cart_btn'
                          onClick={() => setPurchaseModal(item)}
                        />
                      </td>
                      <td className='t-left pe-14px'>
                        {item.memo ? item.memo : '-'}
                      </td>
                    </tr>
                  ))
                ) : (
                  <EmptyTr colSpan={14} />
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className='flex_end g-8px'>
          <TotalBtn
            btnText='엑셀 다운로드'
            className='excel w-123px h-46px'
            onClick={handleExcelDownload}
          />
          <TotalBtn
            btnText='인쇄'
            className='line w-95px h-46px'
            onClick={handlePrintClick}
          />
          <TotalBtn
            btnText='재고 수정'
            className='line w-92px h-46px'
            onClick={() => setModifyModal(true)}
          />
          <TotalBtn
            btnText='저장'
            className='color1 w-92px h-46px'
            onClick={fakeSave}
            disabled={sortedData?.length === 0}
          />
        </div>
      </section>

      <div
        ref={printRef}
        className='print-area medicine-stock-print'
        style={{
          position: 'fixed',
          left: '-99999px',
          top: 0,
          width: 0,
          height: 0,
          overflow: 'hidden',
          visibility: 'hidden',
          pointerEvents: 'none',
        }}
      >
        <div style={{ marginBottom: '8px' }}>
          <h3
            style={{
              fontSize: '14px',
              fontWeight: 700,
              textAlign: 'center',
              marginBottom: '6px',
            }}
          >
            약품현황 및 재고 목록
          </h3>
          <div style={{ fontSize: '10px', textAlign: 'right' }}>
            전체 {printStocks.length}건
          </div>
        </div>
        <table className='my_table basic_table pd-0'>
          <colgroup>
            <col style={{ width: '42px' }} />
            <col style={{ width: '11%' }} />
            <col style={{ width: '16%' }} />
            <col style={{ width: '13%' }} />
            <col style={{ width: '6%' }} />
            <col style={{ width: '7%' }} />
            <col style={{ width: '7%' }} />
            <col style={{ width: '7%' }} />
            <col style={{ width: '7%' }} />
            <col style={{ width: '12%' }} />
            <col style={{ width: '12%' }} />
          </colgroup>
          <thead>
            <tr>
              <th>No.</th>
              <th>약칭</th>
              <th>약품명</th>
              <th>사용증상</th>
              <th>단위</th>
              <th>규격</th>
              <th>구매량</th>
              <th>사용량</th>
              <th>현재고</th>
              <th>사용기한</th>
              <th>비고</th>
            </tr>
          </thead>
          <tbody>
            {printStocks.length > 0 ? (
              printStocks.map((item) => (
                <tr key={`stock-print-${item.no}-${item.drugName}`}>
                  <td>{item.no}</td>
                  <td>{item.abbrName}</td>
                  <td>{item.drugName}</td>
                  <td>{item.symptomText}</td>
                  <td>{item.unitDose}</td>
                  <td>{item.qttyDose}</td>
                  <td>{item.buy}</td>
                  <td>{item.used}</td>
                  <td>{item.stock}</td>
                  <td style={{ whiteSpace: 'pre-line' }}>{item.expireText}</td>
                  <td>{item.memo}</td>
                </tr>
              ))
            ) : (
              <EmptyTr colSpan={11} />
            )}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default List;
