import dayjs from 'dayjs';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import EmptyTr from '../../../../common/components/EmptyTr';
import {
  GetStatisticsEventApiForm,
  GetStatisticsEventForm,
} from '../../../../interface/statistics';
import { useExcelDownload } from '../../../../common/hooks/useExcelDownload';
import { SchoolListInfo } from '../../../../common/state';

const List = ({
  searchParams,
  getStatisticsEvent,
  school,
}: {
  searchParams: GetStatisticsEventApiForm;
  getStatisticsEvent: GetStatisticsEventForm;
  school: SchoolListInfo | any;
}) => {
  const { mutate: excelDownload } = useExcelDownload({
    apiName: 'getStatisticsEventExcelDownloadApi',
    depth: 2,
    name: '행사 검색 집계',
    format: 'xlsx',
  });

  const handleExcelDownload = () => {
    excelDownload({
      ...searchParams,
      startDate: dayjs(searchParams.startDate).format('YYYYMMDD'),
      endDate: dayjs(searchParams.endDate).format('YYYYMMDD'),
    });
  };

  return (
    <>
      <section className='page_contents_wrap'>
        <h3 className='title mb-25px'>
          행사 목록
          <div className='result_count'>
            <span className='point'>
              {getStatisticsEvent?.events?.length ?? 0}
            </span>
            건
          </div>
        </h3>
        <div className='my_table_wrap drug_table2 mb-25px'>
          <table className='my_table basic_table pd-0'>
            <colgroup>
              <col style={{ width: '80px' }} />
              <col style={{ width: '160px' }} />
              <col />
              <col />
            </colgroup>
            <thead>
              <tr>
                <th>No.</th>
                <th>날짜</th>
                <th>{school?.memo1Name || '-'}</th>
                <th>{school?.memo2Name || '-'}</th>
              </tr>
            </thead>
            <tbody>
              {getStatisticsEvent?.events?.length > 0 ? (
                getStatisticsEvent?.events?.map((item, index) => (
                  <tr>
                    <td>{index + 1}</td>
                    <td>
                      {item.date ? dayjs(item.date).format('YYYY.MM.DD') : '-'}
                    </td>
                    <td className='t-left pe-12px'>
                      {item.schoolEvent ? item.schoolEvent : '-'}
                    </td>
                    <td className='t-left pe-12px'>
                      {item.healthEvent ? item.healthEvent : '-'}
                    </td>
                  </tr>
                ))
              ) : (
                <EmptyTr colSpan={4} />
              )}
            </tbody>
          </table>
        </div>

        <div className='flex_end'>
          <TotalBtn
            btnText='엑셀 다운로드'
            className='excel w-123px h-46px'
            onClick={handleExcelDownload}
          />
        </div>
      </section>
    </>
  );
};

export default List;
