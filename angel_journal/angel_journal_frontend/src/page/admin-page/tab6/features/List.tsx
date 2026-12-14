import React from 'react';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import DisplayNumber from '../../../../common/components/fields/number/DisplayNumber';
import { useModal } from '../../../../common/hooks/useModal';
import MedicineDetailInfoAllModal from '../../../../common/mod/MedicineDetailInfoAllModal';
import {
  GetOwnerTreatmentSearchApiForm,
  GetOwnerTreatmentSearchForm,
} from '../../../../interface/owner-treatment';
import MedicineDetailInfoModal from '../../../../common/mod/MedicineDetailInfoModal';
import EmptyTr from '../../../../common/components/EmptyTr';
import { usePrint } from '../../../../common/hooks/usePrint';
import { useFormContext } from 'react-hook-form';
import { useExcelDownload } from '../../../../common/hooks/useExcelDownload';
import dayjs from 'dayjs';

const SCHOOL_SUB_KEYS = ['K', 'E', 'M', 'H', 'S', 'W'];

const List = ({
  getOwnerTreatmentSearch,
}: {
  getOwnerTreatmentSearch: GetOwnerTreatmentSearchForm;
}) => {
  const { handleModal } = useModal();
  const { printRef, handlePrint } = usePrint();
  const { getValues } = useFormContext<GetOwnerTreatmentSearchApiForm>();
  const { mutate: excelDownload } = useExcelDownload({
    apiName: 'getOwnerTreatmentSearchExcelDownloadApi',
    depth: 2,
    name: '기간별_처치_누적_집계_현황',
    format: 'xlsx',
  });
  const handleExcelDownload = () => {
    excelDownload({
      ...getValues(),
      startDate: dayjs(getValues('startDate')).format('YYYYMMDD'),
      endDate: dayjs(getValues('endDate')).format('YYYYMMDD'),
    });
  };

  /** category: BASIC, QUASI, DRUG, ... */
  const rawStats = getOwnerTreatmentSearch?.treatmentStats ?? [];

  /** QUASI + DRUG 합치기 */
  const mergedStats = rawStats.reduce(
    (acc, cur) => {
      const groupKey =
        cur.category === 'QUASI' || cur.category === 'DRUG'
          ? 'DRUG_GROUP'
          : cur.category;

      if (!acc[groupKey]) acc[groupKey] = [];
      acc[groupKey].push(cur);

      return acc;
    },
    {} as Record<string, GetOwnerTreatmentSearchForm['treatmentStats']>,
  );

  /** 출력 순서 강제 — BASIC → DRUG_GROUP → 나머지 */
  const orderedGroupKeys = [
    'BASIC',
    'DRUG_GROUP',
    ...Object.keys(mergedStats).filter(
      (key) => key !== 'BASIC' && key !== 'DRUG_GROUP',
    ),
  ];
  const categoryLabelMap: Record<string, string> = {
    BASIC: '기본처치',
    DRUG_GROUP: '의약품/의약외품',
  };

  const renderSchoolCells = (schoolSubStats: any) => {
    return SCHOOL_SUB_KEYS.map((key) => {
      const item = schoolSubStats?.[key];
      return (
        <React.Fragment key={key}>
          <td>{item?.count ?? 0}</td>
          <td>{item?.countPercent ?? 0}%</td>
          <td>{item?.visitPercent ?? 0}%</td>
        </React.Fragment>
      );
    });
  };

  const handleMedicineDetail = (medicineOid: number) => {
    handleModal({
      isOpen: true,
      title: '의약품 상세 정보 보기',
      width: '520px',
      contents: <MedicineDetailInfoModal medicineOid={medicineOid} />,
      type: '',
    });
  };

  const renderTables = () => (
    <>
      <div className='my_table_wrap total_table_wrap2 th-40'>
        <table className='my_table basic_table pd-0 total_table'>
          <colgroup>
            <col style={{ width: '80px' }} />
            <col style={{ width: '200px' }} />
          </colgroup>
          <thead>
            <tr>
              <th colSpan={2}>금일 접속자</th>
              <th colSpan={3}>유치원</th>
              <th colSpan={3}>초등학교</th>
              <th colSpan={3}>중학교</th>
              <th colSpan={3}>고등학교</th>
              <th colSpan={3}>특수반</th>
              <th colSpan={3}>교직원</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={2}>
                {getOwnerTreatmentSearch?.visitorsBySchoolSub['ALL'] ? (
                  <DisplayNumber
                    value={getOwnerTreatmentSearch?.visitorsBySchoolSub['ALL']}
                  />
                ) : (
                  0
                )}
              </td>
              <td colSpan={3}>
                {getOwnerTreatmentSearch?.visitorsBySchoolSub['K'] ? (
                  <DisplayNumber
                    value={getOwnerTreatmentSearch?.visitorsBySchoolSub['K']}
                  />
                ) : (
                  0
                )}
                명
              </td>
              <td colSpan={3}>
                {getOwnerTreatmentSearch?.visitorsBySchoolSub['E'] ? (
                  <DisplayNumber
                    value={getOwnerTreatmentSearch?.visitorsBySchoolSub['E']}
                  />
                ) : (
                  0
                )}
                명
              </td>
              <td colSpan={3}>
                {getOwnerTreatmentSearch?.visitorsBySchoolSub['M'] ? (
                  <DisplayNumber
                    value={getOwnerTreatmentSearch?.visitorsBySchoolSub['M']}
                  />
                ) : (
                  0
                )}
                명
              </td>
              <td colSpan={3}>
                {getOwnerTreatmentSearch?.visitorsBySchoolSub['H'] ? (
                  <DisplayNumber
                    value={getOwnerTreatmentSearch?.visitorsBySchoolSub['H']}
                  />
                ) : (
                  0
                )}
                명
              </td>
              <td colSpan={3}>
                {getOwnerTreatmentSearch?.visitorsBySchoolSub['S'] ? (
                  <DisplayNumber
                    value={getOwnerTreatmentSearch?.visitorsBySchoolSub['S']}
                  />
                ) : (
                  0
                )}
                명
              </td>
              <td colSpan={3}>
                {getOwnerTreatmentSearch?.visitorsBySchoolSub['W'] ? (
                  <DisplayNumber
                    value={getOwnerTreatmentSearch?.visitorsBySchoolSub['W']}
                  />
                ) : (
                  0
                )}
                명
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className='my_table_wrap total_table_wrap3 mb-25px '>
        <table className='my_table basic_table pd-0 total_table'>
          <colgroup>
            <col style={{ width: '80px' }} />
            <col style={{ width: '200px' }} />
          </colgroup>

          <thead>
            <tr>
              <th>분류</th>
              <th>처치명(약품명)</th>
              {Array.from({ length: 6 }, (_, i) => (
                <React.Fragment key={`head-${i}`}>
                  <th>횟수</th>
                  <th>횟수대비</th>
                  <th>방문대비</th>
                </React.Fragment>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={2}>합계</td>
              {renderSchoolCells(getOwnerTreatmentSearch?.summary?.schoolSubStats)}
            </tr>
            {orderedGroupKeys?.length > 0 ? (
              orderedGroupKeys?.map((category) => {
                const rows = mergedStats[category];

                return (
                  <React.Fragment key={category}>
                    {rows?.map((row, index) => (
                      <tr key={row.name}>
                        {index === 0 && (
                          <td rowSpan={rows.length}>
                            {categoryLabelMap[category] ?? category}
                          </td>
                        )}

                        <td>
                          {category === 'DRUG_GROUP' ? (
                            <span className='add_text'>
                              <button
                                className='pill_icon2 mr-5px'
                                onClick={() => handleMedicineDetail(row.medicineOid)}
                              />
                              {row.name}
                            </span>
                          ) : (
                            row.name
                          )}
                        </td>

                        {renderSchoolCells(row.schoolSubStats)}
                      </tr>
                    ))}
                  </React.Fragment>
                );
              })
            ) : (
              <EmptyTr colSpan={20} />
            )}
          </tbody>
        </table>
      </div>
    </>
  );

  return (
    <>
      <section className='page_contents_wrap'>
        <div>
          <h3 className='title mb-25px'>기간별 처치 누적 집계</h3>
          {renderTables()}
        </div>
        <div className='print-area admin-treatment-print print-clone-only' ref={printRef}>
          <div className='admin-treatment-print-header'>
            <h4>기간별 처치 누적 집계</h4>
            <p>
              금일 접속자 {getOwnerTreatmentSearch?.visitorsBySchoolSub?.ALL ?? 0}명
            </p>
          </div>
          {renderTables()}
        </div>

        <div className='flex_row_between'>
          <div className='guide_text_wrap'>
            <div className='guide_icon' />
            <p>안내문구</p>
          </div>

          <div className='flex_row g-8px'>
            <TotalBtn
              btnText='엑셀 다운로드'
              className='excel w-123px h-46px'
              onClick={handleExcelDownload}
            />
            <TotalBtn
              btnText='인쇄'
              className='line w-92px h-46px'
              onClick={handlePrint}
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default List;
