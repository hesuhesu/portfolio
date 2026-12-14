import { useEffect, useMemo, useState } from 'react';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import EmptyTr from '../../../../common/components/EmptyTr';
import { useModal } from '../../../../common/hooks/useModal';
import { usePrint } from '../../../../common/hooks/usePrint';
import MedicineDetailInfoModal from '../../../../common/mod/MedicineDetailInfoModal';
import { formatOneDecimal } from '../../../../common/utils/formatOneDecimal';
import { useDeleteMedicine } from '../../../../hooks/medicine/useDeleteMedicine';
import { GetMedicineForm } from '../../../../interface/medicine';
import PurchaseModal from '../../tab2/mod/PurchaseModal';
import MedicineEditModal from '../mod/MedicineEditModal';
import dayjs from 'dayjs';

const RegisterSchoolMedicine = ({
  getMedicine,
}: {
  getMedicine: GetMedicineForm[];
}) => {
  const { printRef, handlePrint: runPrint } = usePrint();
  const { handleModal } = useModal();

  // 등록된 의약품 삭제
  const { mutate: deleteMedicine } = useDeleteMedicine();

  const [data, setData] = useState<GetMedicineForm[] | null>(
    getMedicine ?? null,
  );
  const [checkedRows, setCheckedRows] = useState<GetMedicineForm[]>([]);
  const [printMedicines, setPrintMedicines] = useState<
    Array<{
      no: number;
      abbrName: string;
      drugName: string;
      usingAmount: string;
      unit: string;
      symptomText: string;
    }>
  >([]);
  useEffect(() => {
    if (!getMedicine) return;
    setData(getMedicine);
  }, [getMedicine]);

  /** 전체 선택 체크박스 */
  const toggleAll = (checked: boolean) => {
    if (!getMedicine) return;
    setCheckedRows(checked ? getMedicine.map((m: GetMedicineForm) => m) : []);
  };

  /** 단일 체크박스 */
  const toggleCheckbox = (medicine: GetMedicineForm) => {
    setCheckedRows((prev) =>
      prev.includes(medicine)
        ? prev.filter((m) => m !== medicine)
        : [...prev, medicine],
    );
  };

  const [sortStates, setSortStates] = useState({
    sort1: null,
    sort2: null,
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
    if (!getMedicine) return [];

    let result = [...getMedicine];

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

    return result;
  }, [getMedicine, sortStates]);

  const handlePrintClick = () => {
    const list = (sortedData ?? []).map((item: GetMedicineForm, index: number) => ({
      no: index + 1,
      abbrName: item.abbrName ?? '',
      drugName: item.drugName ?? '',
      usingAmount: formatOneDecimal(item.qttyDose) ?? '',
      unit: item.unitDose ?? '-',
      symptomText:
        item.symptomCategoryList?.length > 0
          ? item.symptomCategoryList.join(', ')
          : '-',
    }));

    setPrintMedicines(list);
    setTimeout(() => runPrint(), 0);
  };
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
        [column]: next,
      };
    });
  };
  const getSortClass = (column: keyof typeof sortStates) => {
    const state = sortStates[column];
    return state ? `sort sort_${state}_red` : 'sort sort_down';
  };

  // 내용 수정 핸들러
  const handleEdit = (item: GetMedicineForm) => {
      handleModal({
        isOpen: true,
      title: '학교 약품 수정',
      width: '520px',
      contents: <MedicineEditModal medicine={item} />,
      type: '',
    });
  };

  // 의약품 상세 정보 보기
  const handleMedicineDetail = (oid: number) => {
    handleModal({
      isOpen: true,
      title: '의약품 상세 정보 보기',
      width: '520px',
      contents: <MedicineDetailInfoModal medicineOid={oid} />,
      type: '',
    });
  };

  const handleDelete = () => {
    handleModal({
      isOpen: true,
      title: '확인',
      contents: '선택한 약품을 삭제하시겠습니까?',
      type: 'select',
      callback: () => {
        deleteMedicine(
          checkedRows.map((item) => item.oid),
          {
            onSuccess: (res) => {
              if (String(res?.data?.code) === '0000' && res?.status === 200) {
                setCheckedRows([]);
                return;
              }
            },
          },
        );
      },
    });
  };

  const [purchaseModal, setPurchaseModal] = useState<GetMedicineForm | null>(
    null,
  );
  return (
    <>
      {purchaseModal && (
        <PurchaseModal
          oid={purchaseModal}
          isOpen={true}
          onClose={() => setPurchaseModal(null)}
        />
      )}
      <section className='page_contents_wrap right_sec'>
        <h3 className='title mb-20px'>
          등록된 학교 약품
          <div className='result_count'>
            <span className='point'>{getMedicine?.length ?? 0}</span>건
          </div>
        </h3>

        <div className='my_table_wrap drug_table mb-25px'>
          <div className='print-area'>
            <table
              className='my_table basic_table pd-0'
              style={{ width: '100%', minWidth: '1077px' }}
            >
              <colgroup>
                <col style={{ width: '4.00%' }} />
                <col style={{ width: '4.60%' }} />
                <col style={{ width: '9.20%' }} />
                <col style={{ width: '18.40%' }} />
                <col style={{ width: '8%' }} />
                <col style={{ width: '9.20%' }} />
                <col style={{ width: '5%' }} />
                <col style={{ width: '5%' }} />
                <col />
                <col style={{ width: '80px' }} />
              </colgroup>
              <thead>
                <tr>
                  <th>
                    <input
                      type='checkbox'
                      className='my_checkbox'
                      checked={
                        getMedicine?.length > 0 &&
                        checkedRows.length === getMedicine?.length
                      }
                      onChange={(e) => toggleAll(e.target.checked)}
                    />
                  </th>
                  <th>No.</th>
                  <th
                    className={getSortClass('sort1')}
                    onClick={() => toggleSort('sort1')}
                  >
                    <span>
                      약칭
                      <br />
                      (출력명)
                    </span>
                  </th>
                  <th
                    className={getSortClass('sort2')}
                    onClick={() => toggleSort('sort2')}
                  >
                    <span>약품명</span>
                  </th>
                  <th>
                    1회
                    <br />
                    사용량
                  </th>
                  <th>단위</th>
                  <th>상세보기</th>
                  <th>구매</th>
                  <th>사용증상</th>
                  <th>수정</th>
                </tr>
              </thead>
              <tbody>
                {sortedData && sortedData?.length > 0 ? (
                  sortedData?.map((item: GetMedicineForm, index: number) => (
                    <tr key={item.oid}>
                      <td>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          checked={checkedRows.includes(item)}
                          onChange={() => toggleCheckbox(item)}
                        />
                      </td>
                      <td>{index + 1}</td>
                      <td className={item.abbrName ? 't-left' : ''}>
                        {item.abbrName ?? ''}
                      </td>
                      <td className={'t-left'}>
                        {item.drugName ? item.drugName : ''}
                      </td>
                      <td>
                        {formatOneDecimal(item.qttyDose)}
                      </td>
                      <td>
                        {item.unitDose ?? '-'}
                      </td>
                      <td>
                        <button
                          className='detail_btn'
                          onClick={() => handleMedicineDetail(item.oid)}
                        />
                      </td>
                      <td>
                        <button
                          className='cart_btn'
                          onClick={() => setPurchaseModal(item)}
                        />
                      </td>
                      <td className='t-left'>
                          {item.symptomCategoryList?.length > 0
                          ? item.symptomCategoryList?.map((item) => item).join(', ')
                            : '-'}
                        </td>

                      <td>
                          <TotalBtn
                            btnText='수정'
                            className='color3 w-60px h-30px m-auto f-500'
                            onClick={() => handleEdit(item)}
                          />
                      </td>
                    </tr>
                  ))
                ) : (
                  <EmptyTr colSpan={10} />
                )}
              </tbody>
            </table>
          </div>
        </div>
        <div className='flex_row_between'>
          <TotalBtn
            btnText='선택 삭제'
            className='line w-95px h-46px'
            onClick={handleDelete}
          />
          <div className='flex-center'>
            <TotalBtn
              btnText='인쇄'
              className='line color1 w-92px h-46px'
              onClick={handlePrintClick}
            />
          </div>
        </div>
      </section>

      <div
        ref={printRef}
        className='print-area school-medicine-print'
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
            등록된 학교 약품 목록
          </h3>
          <div style={{ fontSize: '10px', textAlign: 'right' }}>
            전체 {printMedicines.length}건
          </div>
        </div>
        <table className='my_table basic_table pd-0'>
          <colgroup>
            <col style={{ width: '50px' }} />
            <col style={{ width: '20%' }} />
            <col style={{ width: '30%' }} />
            <col style={{ width: '15%' }} />
            <col style={{ width: '10%' }} />
            <col style={{ width: '25%' }} />
          </colgroup>
          <thead>
            <tr>
              <th>No.</th>
              <th>약칭</th>
              <th>약품명</th>
              <th>1회 사용량</th>
              <th>단위</th>
              <th>사용증상</th>
            </tr>
          </thead>
          <tbody>
            {printMedicines.length > 0 ? (
              printMedicines.map((m) => (
                <tr key={`print-${m.no}-${m.abbrName}`}>
                  <td>{m.no}</td>
                  <td>{m.abbrName || '-'}</td>
                  <td>{m.drugName || '-'}</td>
                  <td>{m.usingAmount || '-'}</td>
                  <td>{m.unit || '-'}</td>
                  <td>{m.symptomText || '-'}</td>
                </tr>
              ))
            ) : (
              <EmptyTr colSpan={6} />
            )}
          </tbody>
          <tfoot>
            <tr>
              <td
                colSpan={6}
                style={{
                  border: 0,
                  height: '6mm',
                  padding: 0,
                  background: '#fff',
                }}
              />
            </tr>
          </tfoot>
        </table>
      </div>
    </>
  );
};

export default RegisterSchoolMedicine;
