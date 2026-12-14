import { useFormContext } from 'react-hook-form';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import {
  GetOwnerMedicineSearchApiForm,
  GetOwnerMedicineSearchForm,
} from '../../../../interface/owner-medicine';
import { useExcelDownload } from '../../../../common/hooks/useExcelDownload';
import { usePrint } from '../../../../common/hooks/usePrint';
import dayjs from 'dayjs';
import EmptyTr from '../../../../common/components/EmptyTr';

const List = ({
  getOwnerMedicineSearch,
}: {
  getOwnerMedicineSearch: GetOwnerMedicineSearchForm;
}) => {
  const { printRef, handlePrint } = usePrint();
  const { getValues } = useFormContext<GetOwnerMedicineSearchApiForm>();
  const { mutate: excelDownload } = useExcelDownload({
    apiName: 'getOwnerMedicineExcelDownloadApi',
    depth: 2,
    name: '전국_약품별_이용현황',
    format: 'xlsx',
  });

  const handleExcelDownload = () => {
    excelDownload({
      ...getValues(),
      startDate: dayjs().format('YYYYMMDD'),
      endDate: dayjs().format('YYYYMMDD'),
    });
  };

  return (
    <>
      <section className='page_contents_wrap'>
        <div className='flex_row_between_center mb-15px'>
          <h3 className='title'>전국 약품별 이용현황</h3>
          <span className='f-222'>
            <b className='f-222'>
              학교수{' '}
              <span className='point'>
                {getOwnerMedicineSearch?.schoolCount ?? 0}
              </span>{' '}
              (학생수 남{' '}
              <span className='point'>
                {getOwnerMedicineSearch?.maleStudentCount ?? 0}
              </span>{' '}
              / 여{' '}
              <span className='point'>
                {getOwnerMedicineSearch?.femaleStudentCount ?? 0}
              </span>
              )
            </b>
            * 년도별로 변경
            <span className='me-15px f-222'>단위:명,회</span>
          </span>
        </div>
        <div className='my_table_wrap total_table_wrap mb-25px'>
          <div>
            <table className='my_table basic_table pd-0 total_table'>
              <colgroup>
                {/* <col style={{ width: '120px' }} />
                <col style={{ width: '80px' }} />
                <col style={{ width: '160px' }} />
                <col style={{ width: '160px' }} /> */}
                <col />
              </colgroup>
              <thead>
                <tr>
                  <th style={{ width: '120px' }}>구분</th>
                  {getOwnerMedicineSearch?.useGender && (
                    <th style={{ width: '80px' }}>성별</th>
                  )}
                  <th style={{ width: '160px' }}>학생수</th>
                  <th style={{ width: '160px' }}>사용횟수</th>
                  <th>비고</th>
                </tr>
              </thead>
              <tbody>
                {getOwnerMedicineSearch?.data?.length > 0 ? (
                  getOwnerMedicineSearch?.data?.map((item, index) => (
                    <>
                      {getOwnerMedicineSearch?.useGender ? (
                        <>
                          <tr>
                            <td rowSpan={3}>{item.targetType}</td>
                            <td>남성</td>
                            <td>
                              {item.data?.find((item2) => item2.gender === 'M')
                                ?.studentCount || '-'}
                            </td>
                            <td>
                              {item.data?.find((item2) => item2.gender === 'M')
                                ?.usageCount || '-'}
                            </td>
                            <td className='t-left pe-14px'>비고내용</td>
                          </tr>
                          <tr>
                            <td>여성</td>
                            <td>
                              {item.data?.find((item2) => item2.gender === 'F')
                                ?.studentCount || '-'}
                            </td>
                            <td>
                              {item.data?.find((item2) => item2.gender === 'F')
                                ?.usageCount || '-'}
                            </td>
                            <td className='t-left pe-14px'>비고내용</td>
                          </tr>
                          <tr>
                            <th>계</th>
                            <th>
                              {item.data?.find((item2) => item2.gender === '계')
                                ?.studentCount || '-'}
                            </th>
                            <th>
                              {item.data?.find((item2) => item2.gender === '계')
                                ?.usageCount || '-'}
                            </th>
                            <th className='t-left pe-14px'>비고내용</th>
                          </tr>
                        </>
                      ) : (
                        <tr>
                          <td>{item.targetType}</td>
                          <td>
                            {item.data?.find((item2) => item2.gender === '계')
                              ?.studentCount || '-'}
                          </td>
                          <td>
                            {item.data?.find((item2) => item2.gender === '계')
                              ?.usageCount || '-'}
                          </td>
                          <td className='t-left pe-14px'>비고내용</td>
                        </tr>
                      )}
                    </>
                  ))
                ) : (
                  <EmptyTr colSpan={5} />
                )}
              </tbody>
              {getOwnerMedicineSearch?.data?.length > 0 && (
                <tfoot>
                  {getOwnerMedicineSearch?.useGender ? (
                    <>
                      <tr>
                        <th rowSpan={3}>합계</th>
                        <td>남성</td>
                        <td>
                          {getOwnerMedicineSearch?.summary?.find(
                            (item) => item.gender === 'M',
                          )?.studentCount || '-'}
                        </td>
                        <td>
                          {getOwnerMedicineSearch?.summary?.find(
                            (item) => item.gender === 'M',
                          )?.usageCount || '-'}
                        </td>
                        <td className='t-left pe-14px'>비고내용</td>
                      </tr>
                      <tr>
                        <td>여성</td>
                        <td>
                          {getOwnerMedicineSearch?.summary?.find(
                            (item) => item.gender === 'F',
                          )?.studentCount || '-'}
                        </td>
                        <td>
                          {getOwnerMedicineSearch?.summary?.find(
                            (item) => item.gender === 'F',
                          )?.usageCount || '-'}
                        </td>
                        <td className='t-left pe-14px'>비고내용</td>
                      </tr>
                      <tr>
                        <th>계</th>
                        <th>
                          {getOwnerMedicineSearch?.summary?.find(
                            (item) => item.gender === '계',
                          )?.studentCount || '-'}
                        </th>
                        <th>
                          {getOwnerMedicineSearch?.summary?.find(
                            (item) => item.gender === '계',
                          )?.usageCount || '-'}
                        </th>
                        <th className='t-left pe-14px'>비고내용</th>
                      </tr>
                    </>
                  ) : (
                    <tr>
                      <td>합계</td>
                      <td>
                        {getOwnerMedicineSearch?.summary?.find(
                          (item) => item.gender === '계',
                        )?.studentCount || '-'}
                      </td>
                      <td>
                        {getOwnerMedicineSearch?.summary?.find(
                          (item) => item.gender === '계',
                        )?.usageCount || '-'}
                      </td>
                      <td className='t-left pe-14px'>비고내용</td>
                    </tr>
                  )}
                </tfoot>
              )}
            </table>
          </div>
          <div className='print-area admin-summary-print print-clone-only' ref={printRef}>
            <div className='admin-summary-print-header'>
              <h4>전국 약품별 이용현황</h4>
              <p>전체 {getOwnerMedicineSearch?.data?.length ?? 0}건</p>
            </div>
            <table className='my_table basic_table pd-0 total_table'>
              <colgroup>
                <col />
              </colgroup>
              <thead>
                <tr>
                  <th style={{ width: '120px' }}>구분</th>
                  {getOwnerMedicineSearch?.useGender && (
                    <th style={{ width: '80px' }}>성별</th>
                  )}
                  <th style={{ width: '160px' }}>학생수</th>
                  <th style={{ width: '160px' }}>사용횟수</th>
                  <th>비고</th>
                </tr>
              </thead>
              <tbody>
                {getOwnerMedicineSearch?.data?.length > 0 ? (
                  getOwnerMedicineSearch?.data?.map((item) => (
                    <>
                      {getOwnerMedicineSearch?.useGender ? (
                        <>
                          <tr>
                            <td rowSpan={3}>{item.targetType}</td>
                            <td>남성</td>
                            <td>
                              {item.data?.find((item2) => item2.gender === 'M')
                                ?.studentCount || '-'}
                            </td>
                            <td>
                              {item.data?.find((item2) => item2.gender === 'M')
                                ?.usageCount || '-'}
                            </td>
                            <td className='t-left pe-14px'>비고내용</td>
                          </tr>
                          <tr>
                            <td>여성</td>
                            <td>
                              {item.data?.find((item2) => item2.gender === 'F')
                                ?.studentCount || '-'}
                            </td>
                            <td>
                              {item.data?.find((item2) => item2.gender === 'F')
                                ?.usageCount || '-'}
                            </td>
                            <td className='t-left pe-14px'>비고내용</td>
                          </tr>
                          <tr>
                            <th>계</th>
                            <th>
                              {item.data?.find((item2) => item2.gender === '계')
                                ?.studentCount || '-'}
                            </th>
                            <th>
                              {item.data?.find((item2) => item2.gender === '계')
                                ?.usageCount || '-'}
                            </th>
                            <th className='t-left pe-14px'>비고내용</th>
                          </tr>
                        </>
                      ) : (
                        <tr>
                          <td>{item.targetType}</td>
                          <td>
                            {item.data?.find((item2) => item2.gender === '계')
                              ?.studentCount || '-'}
                          </td>
                          <td>
                            {item.data?.find((item2) => item2.gender === '계')
                              ?.usageCount || '-'}
                          </td>
                          <td className='t-left pe-14px'>비고내용</td>
                        </tr>
                      )}
                    </>
                  ))
                ) : (
                  <EmptyTr colSpan={5} />
                )}
              </tbody>
              {getOwnerMedicineSearch?.data?.length > 0 && (
                <tfoot>
                  {getOwnerMedicineSearch?.useGender ? (
                    <>
                      <tr>
                        <th rowSpan={3}>합계</th>
                        <td>남성</td>
                        <td>
                          {getOwnerMedicineSearch?.summary?.find(
                            (item) => item.gender === 'M',
                          )?.studentCount || '-'}
                        </td>
                        <td>
                          {getOwnerMedicineSearch?.summary?.find(
                            (item) => item.gender === 'M',
                          )?.usageCount || '-'}
                        </td>
                        <td className='t-left pe-14px'>비고내용</td>
                      </tr>
                      <tr>
                        <td>여성</td>
                        <td>
                          {getOwnerMedicineSearch?.summary?.find(
                            (item) => item.gender === 'F',
                          )?.studentCount || '-'}
                        </td>
                        <td>
                          {getOwnerMedicineSearch?.summary?.find(
                            (item) => item.gender === 'F',
                          )?.usageCount || '-'}
                        </td>
                        <td className='t-left pe-14px'>비고내용</td>
                      </tr>
                      <tr>
                        <th>계</th>
                        <th>
                          {getOwnerMedicineSearch?.summary?.find(
                            (item) => item.gender === '계',
                          )?.studentCount || '-'}
                        </th>
                        <th>
                          {getOwnerMedicineSearch?.summary?.find(
                            (item) => item.gender === '계',
                          )?.usageCount || '-'}
                        </th>
                        <th className='t-left pe-14px'>비고내용</th>
                      </tr>
                    </>
                  ) : (
                    <tr>
                      <td>합계</td>
                      <td>
                        {getOwnerMedicineSearch?.summary?.find(
                          (item) => item.gender === '계',
                        )?.studentCount || '-'}
                      </td>
                      <td>
                        {getOwnerMedicineSearch?.summary?.find(
                          (item) => item.gender === '계',
                        )?.usageCount || '-'}
                      </td>
                      <td className='t-left pe-14px'>비고내용</td>
                    </tr>
                  )}
                </tfoot>
              )}
            </table>
          </div>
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
