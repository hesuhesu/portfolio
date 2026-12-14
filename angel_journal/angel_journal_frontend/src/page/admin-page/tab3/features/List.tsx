import { useFormContext } from 'react-hook-form';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import { usePrint } from '../../../../common/hooks/usePrint';
import {
  GetOwnerFrequencySearchApiForm,
  GetOwnerFrequencySearchForm,
} from '../../../../interface/owner-frequency';
import { useExcelDownload } from '../../../../common/hooks/useExcelDownload';
import dayjs from 'dayjs';
import EmptyTr from '../../../../common/components/EmptyTr';

const List = ({
  getOwnerFrequencySearch,
}: {
  getOwnerFrequencySearch: GetOwnerFrequencySearchForm;
}) => {
  const { printRef, handlePrint } = usePrint();
  const { getValues } = useFormContext<GetOwnerFrequencySearchApiForm>();
  const { mutate: excelDownload } = useExcelDownload({
    apiName: 'getOwnerFrequencyExcelDownloadApi',
    depth: 2,
    name: '다빈도 약품_이용현황',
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
          <h3 className='title'>다빈도 약품현황</h3>
          <span className='f-222'>
            <b className='f-222'>
              학교수{' '}
              <span className='point'>
                {getOwnerFrequencySearch?.schoolCount ?? 0}
              </span>{' '}
              (학생수 남{' '}
              <span className='point'>
                {getOwnerFrequencySearch?.maleStudentCount ?? 0}
              </span>{' '}
              / 여{' '}
              <span className='point'>
                {getOwnerFrequencySearch?.femaleStudentCount ?? 0}
              </span>
              )
            </b>
            * 년도별로 변경
            <span className='me-15px f-222'>단위:명</span>
          </span>
        </div>
        <div className='my_table_wrap total_table_wrap mb-25px'>
          <div className='print-area admin-frequency-print' ref={printRef}>
            <div className='admin-frequency-print-header' style={{ display: 'none' }}>
              <h4>다빈도 약품현황</h4>
              <p>
                학교수 {getOwnerFrequencySearch?.schoolCount ?? 0} (학생수 남{' '}
                {getOwnerFrequencySearch?.maleStudentCount ?? 0} / 여{' '}
                {getOwnerFrequencySearch?.femaleStudentCount ?? 0})
              </p>
            </div>
            <table
              className={`my_table basic_table pd-0 total_table ${
                getOwnerFrequencySearch?.useGender
                  ? 'frequency-has-gender'
                  : 'frequency-no-gender'
              }`}
            >
              <colgroup>
                <col />
                {getOwnerFrequencySearch?.useGender && <col />}
                <col />
                <col />
                <col />
                <col />
                <col />
              </colgroup>
              <thead>
                <tr>
                  <th>약품명</th>
                  {getOwnerFrequencySearch?.useGender && (
                    <th>성별</th>
                  )}
                  <th>유치원</th>
                  <th>초등학교</th>
                  <th>중학교</th>
                  <th>고등학교</th>
                  <th>계</th>
                </tr>
              </thead>
              <tbody>
                {getOwnerFrequencySearch?.medicines?.length > 0 ? (
                  getOwnerFrequencySearch?.medicines?.map((item, index) => {
                    return (
                      <>
                        {getOwnerFrequencySearch?.useGender ? (
                          <>
                            <tr>
                              <td rowSpan={3} className='t-left pe-14px'>
                                {item.drugName}
                              </td>
                              <td>남성</td>
                              <td>
                                {item.data?.find(
                                  (item2) => item2.gender === 'M',
                                )?.k || '-'}
                              </td>
                              <td>
                                {item.data?.find(
                                  (item2) => item2.gender === 'M',
                                )?.e || '-'}
                              </td>
                              <td>
                                {item.data?.find(
                                  (item2) => item2.gender === 'M',
                                )?.m || '-'}
                              </td>
                              <td>
                                {item.data?.find(
                                  (item2) => item2.gender === 'M',
                                )?.h || '-'}
                              </td>
                              <td>
                                {item.data?.find(
                                  (item2) => item2.gender === 'M',
                                )?.total || '-'}
                              </td>
                            </tr>
                            <tr>
                              <td>여성</td>
                              <td>
                                {item.data?.find(
                                  (item2) => item2.gender === 'F',
                                )?.k || '-'}
                              </td>
                              <td>
                                {item.data?.find(
                                  (item2) => item2.gender === 'F',
                                )?.e || '-'}
                              </td>
                              <td>
                                {item.data?.find(
                                  (item2) => item2.gender === 'F',
                                )?.m || '-'}
                              </td>
                              <td>
                                {item.data?.find(
                                  (item2) => item2.gender === 'F',
                                )?.h || '-'}
                              </td>
                              <td>
                                {item.data?.find(
                                  (item2) => item2.gender === 'F',
                                )?.total || '-'}
                              </td>
                            </tr>
                            <tr>
                              <th>계</th>
                              <th>
                                {item.data?.find(
                                  (item2) => item2.gender === '계',
                                )?.k || '-'}
                              </th>
                              <th>
                                {item.data?.find(
                                  (item2) => item2.gender === '계',
                                )?.e || '-'}
                              </th>
                              <th>
                                {item.data?.find(
                                  (item2) => item2.gender === '계',
                                )?.m || '-'}
                              </th>
                              <th>
                                {item.data?.find(
                                  (item2) => item2.gender === '계',
                                )?.h || '-'}
                              </th>
                              <th>
                                {item.data?.find(
                                  (item2) => item2.gender === '계',
                                )?.total || '-'}
                              </th>
                            </tr>
                          </>
                        ) : (
                          <tr>
                            <td className='t-left pe-14px'>{item.drugName}</td>
                            <td>
                              {item.data?.find((item2) => item2.gender === '계')
                                ?.k || '-'}
                            </td>
                            <td>
                              {item.data?.find((item2) => item2.gender === '계')
                                ?.e || '-'}
                            </td>
                            <td>
                              {item.data?.find((item2) => item2.gender === '계')
                                ?.m || '-'}
                            </td>
                            <td>
                              {item.data?.find((item2) => item2.gender === '계')
                                ?.h || '-'}
                            </td>
                            <td>
                              {item.data?.find((item2) => item2.gender === '계')
                                ?.total || '-'}
                            </td>
                          </tr>
                        )}
                      </>
                    );
                  })
                ) : (
                  <EmptyTr
                    colSpan={getOwnerFrequencySearch?.useGender ? 7 : 6}
                  />
                )}
              </tbody>
              {getOwnerFrequencySearch?.medicines?.length > 0 && (
                <tfoot>
                  {getOwnerFrequencySearch?.useGender ? (
                    <>
                      <tr>
                        <th rowSpan={3}>합계</th>
                        <td>남성</td>
                        <td>
                          {getOwnerFrequencySearch?.summary?.find(
                            (item) => item.gender === 'M',
                          )?.k || '-'}
                        </td>
                        <td>
                          {getOwnerFrequencySearch?.summary?.find(
                            (item) => item.gender === 'M',
                          )?.e || '-'}
                        </td>
                        <td>
                          {getOwnerFrequencySearch?.summary?.find(
                            (item) => item.gender === 'M',
                          )?.m || '-'}
                        </td>
                        <td>
                          {getOwnerFrequencySearch?.summary?.find(
                            (item) => item.gender === 'M',
                          )?.h || '-'}
                        </td>
                        <td>
                          {getOwnerFrequencySearch?.summary?.find(
                            (item) => item.gender === 'M',
                          )?.total || '-'}
                        </td>
                      </tr>
                      <tr>
                        <td>여성</td>
                        <td>
                          {getOwnerFrequencySearch?.summary?.find(
                            (item) => item.gender === 'F',
                          )?.k || '-'}
                        </td>
                        <td>
                          {getOwnerFrequencySearch?.summary?.find(
                            (item) => item.gender === 'F',
                          )?.e || '-'}
                        </td>
                        <td>
                          {getOwnerFrequencySearch?.summary?.find(
                            (item) => item.gender === 'F',
                          )?.m || '-'}
                        </td>
                        <td>
                          {getOwnerFrequencySearch?.summary?.find(
                            (item) => item.gender === 'F',
                          )?.h || '-'}
                        </td>
                        <td>
                          {getOwnerFrequencySearch?.summary?.find(
                            (item) => item.gender === 'F',
                          )?.total || '-'}
                        </td>
                      </tr>
                      <tr>
                        <th>계</th>
                        <th>
                          {getOwnerFrequencySearch?.summary?.find(
                            (item) => item.gender === '계',
                          )?.k || '-'}
                        </th>
                        <th>
                          {getOwnerFrequencySearch?.summary?.find(
                            (item) => item.gender === '계',
                          )?.e || '-'}
                        </th>
                        <th>
                          {getOwnerFrequencySearch?.summary?.find(
                            (item) => item.gender === '계',
                          )?.m || '-'}
                        </th>
                        <th>
                          {getOwnerFrequencySearch?.summary?.find(
                            (item) => item.gender === '계',
                          )?.h || '-'}
                        </th>
                        <th>
                          {getOwnerFrequencySearch?.summary?.find(
                            (item) => item.gender === '계',
                          )?.total || '-'}
                        </th>
                      </tr>
                    </>
                  ) : (
                    <tr>
                      <td>합계</td>
                      <td>
                        {getOwnerFrequencySearch?.summary?.find(
                          (item) => item.gender === '계',
                        )?.k || '-'}
                      </td>
                      <td>
                        {getOwnerFrequencySearch?.summary?.find(
                          (item) => item.gender === '계',
                        )?.e || '-'}
                      </td>
                      <td>
                        {getOwnerFrequencySearch?.summary?.find(
                          (item) => item.gender === '계',
                        )?.m || '-'}
                      </td>
                      <td>
                        {getOwnerFrequencySearch?.summary?.find(
                          (item) => item.gender === '계',
                        )?.h || '-'}
                      </td>
                      <td>
                        {getOwnerFrequencySearch?.summary?.find(
                          (item) => item.gender === '계',
                        )?.total || '-'}
                      </td>
                    </tr>
                  )}
                </tfoot>
              )}
            </table>
          </div>
          <div style={{ display: 'none' }}>
            <div className='admin-summary-print-header'>
              <h4>다빈도 약품현황</h4>
              <p>전체 {getOwnerFrequencySearch?.medicines?.length ?? 0}건</p>
            </div>
            <table className='my_table basic_table pd-0 total_table'>
              <colgroup>
                <col />
              </colgroup>
              <thead>
                <tr>
                  <th style={{ width: '600px' }}>약품명</th>
                  {getOwnerFrequencySearch?.useGender && (
                    <th style={{ width: '120px' }}>성별</th>
                  )}
                  <th>유치원</th>
                  <th>초등학교</th>
                  <th>중학교</th>
                  <th>고등학교</th>
                  <th style={{ width: '120px' }}>계</th>
                </tr>
              </thead>
              <tbody>
                {getOwnerFrequencySearch?.medicines?.length > 0 ? (
                  getOwnerFrequencySearch?.medicines?.map((item) => {
                    return (
                      <>
                        {getOwnerFrequencySearch?.useGender ? (
                          <>
                            <tr>
                              <td rowSpan={3} className='t-left pe-14px'>
                                {item.drugName}
                              </td>
                              <td>남성</td>
                              <td>
                                {item.data?.find((item2) => item2.gender === 'M')
                                  ?.k || '-'}
                              </td>
                              <td>
                                {item.data?.find((item2) => item2.gender === 'M')
                                  ?.e || '-'}
                              </td>
                              <td>
                                {item.data?.find((item2) => item2.gender === 'M')
                                  ?.m || '-'}
                              </td>
                              <td>
                                {item.data?.find((item2) => item2.gender === 'M')
                                  ?.h || '-'}
                              </td>
                              <td>
                                {item.data?.find((item2) => item2.gender === 'M')
                                  ?.total || '-'}
                              </td>
                            </tr>
                            <tr>
                              <td>여성</td>
                              <td>
                                {item.data?.find((item2) => item2.gender === 'F')
                                  ?.k || '-'}
                              </td>
                              <td>
                                {item.data?.find((item2) => item2.gender === 'F')
                                  ?.e || '-'}
                              </td>
                              <td>
                                {item.data?.find((item2) => item2.gender === 'F')
                                  ?.m || '-'}
                              </td>
                              <td>
                                {item.data?.find((item2) => item2.gender === 'F')
                                  ?.h || '-'}
                              </td>
                              <td>
                                {item.data?.find((item2) => item2.gender === 'F')
                                  ?.total || '-'}
                              </td>
                            </tr>
                            <tr>
                              <th>계</th>
                              <th>
                                {item.data?.find((item2) => item2.gender === '계')
                                  ?.k || '-'}
                              </th>
                              <th>
                                {item.data?.find((item2) => item2.gender === '계')
                                  ?.e || '-'}
                              </th>
                              <th>
                                {item.data?.find((item2) => item2.gender === '계')
                                  ?.m || '-'}
                              </th>
                              <th>
                                {item.data?.find((item2) => item2.gender === '계')
                                  ?.h || '-'}
                              </th>
                              <th>
                                {item.data?.find((item2) => item2.gender === '계')
                                  ?.total || '-'}
                              </th>
                            </tr>
                          </>
                        ) : (
                          <tr>
                            <td className='t-left pe-14px'>{item.drugName}</td>
                            <td>
                              {item.data?.find((item2) => item2.gender === '계')
                                ?.k || '-'}
                            </td>
                            <td>
                              {item.data?.find((item2) => item2.gender === '계')
                                ?.e || '-'}
                            </td>
                            <td>
                              {item.data?.find((item2) => item2.gender === '계')
                                ?.m || '-'}
                            </td>
                            <td>
                              {item.data?.find((item2) => item2.gender === '계')
                                ?.h || '-'}
                            </td>
                            <td>
                              {item.data?.find((item2) => item2.gender === '계')
                                ?.total || '-'}
                            </td>
                          </tr>
                        )}
                      </>
                    );
                  })
                ) : (
                  <EmptyTr
                    colSpan={getOwnerFrequencySearch?.useGender ? 7 : 6}
                  />
                )}
              </tbody>
              {getOwnerFrequencySearch?.medicines?.length > 0 && (
                <tfoot>
                  {getOwnerFrequencySearch?.useGender ? (
                    <>
                      <tr>
                        <th rowSpan={3}>합계</th>
                        <td>남성</td>
                        <td>
                          {getOwnerFrequencySearch?.summary?.find(
                            (item) => item.gender === 'M',
                          )?.k || '-'}
                        </td>
                        <td>
                          {getOwnerFrequencySearch?.summary?.find(
                            (item) => item.gender === 'M',
                          )?.e || '-'}
                        </td>
                        <td>
                          {getOwnerFrequencySearch?.summary?.find(
                            (item) => item.gender === 'M',
                          )?.m || '-'}
                        </td>
                        <td>
                          {getOwnerFrequencySearch?.summary?.find(
                            (item) => item.gender === 'M',
                          )?.h || '-'}
                        </td>
                        <td>
                          {getOwnerFrequencySearch?.summary?.find(
                            (item) => item.gender === 'M',
                          )?.total || '-'}
                        </td>
                      </tr>
                      <tr>
                        <td>여성</td>
                        <td>
                          {getOwnerFrequencySearch?.summary?.find(
                            (item) => item.gender === 'F',
                          )?.k || '-'}
                        </td>
                        <td>
                          {getOwnerFrequencySearch?.summary?.find(
                            (item) => item.gender === 'F',
                          )?.e || '-'}
                        </td>
                        <td>
                          {getOwnerFrequencySearch?.summary?.find(
                            (item) => item.gender === 'F',
                          )?.m || '-'}
                        </td>
                        <td>
                          {getOwnerFrequencySearch?.summary?.find(
                            (item) => item.gender === 'F',
                          )?.h || '-'}
                        </td>
                        <td>
                          {getOwnerFrequencySearch?.summary?.find(
                            (item) => item.gender === 'F',
                          )?.total || '-'}
                        </td>
                      </tr>
                      <tr>
                        <th>계</th>
                        <th>
                          {getOwnerFrequencySearch?.summary?.find(
                            (item) => item.gender === '계',
                          )?.k || '-'}
                        </th>
                        <th>
                          {getOwnerFrequencySearch?.summary?.find(
                            (item) => item.gender === '계',
                          )?.e || '-'}
                        </th>
                        <th>
                          {getOwnerFrequencySearch?.summary?.find(
                            (item) => item.gender === '계',
                          )?.m || '-'}
                        </th>
                        <th>
                          {getOwnerFrequencySearch?.summary?.find(
                            (item) => item.gender === '계',
                          )?.h || '-'}
                        </th>
                        <th>
                          {getOwnerFrequencySearch?.summary?.find(
                            (item) => item.gender === '계',
                          )?.total || '-'}
                        </th>
                      </tr>
                    </>
                  ) : (
                    <tr>
                      <td>합계</td>
                      <td>
                        {getOwnerFrequencySearch?.summary?.find(
                          (item) => item.gender === '계',
                        )?.k || '-'}
                      </td>
                      <td>
                        {getOwnerFrequencySearch?.summary?.find(
                          (item) => item.gender === '계',
                        )?.e || '-'}
                      </td>
                      <td>
                        {getOwnerFrequencySearch?.summary?.find(
                          (item) => item.gender === '계',
                        )?.m || '-'}
                      </td>
                      <td>
                        {getOwnerFrequencySearch?.summary?.find(
                          (item) => item.gender === '계',
                        )?.h || '-'}
                      </td>
                      <td>
                        {getOwnerFrequencySearch?.summary?.find(
                          (item) => item.gender === '계',
                        )?.total || '-'}
                      </td>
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
