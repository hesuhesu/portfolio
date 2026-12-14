import dayjs from 'dayjs';
import TotalBtn from '../../../../common/components/button/TotalBtn';
import EmptyTr from '../../../../common/components/EmptyTr';
import { PaginationMain } from '../../../../common/components/pagination/PaginationMain';
import { useDynamicSearchParams } from '../../../../common/hooks/useDynamicSearchParams';
import { useFileDownload } from '../../../../common/hooks/useFileDownload';
import { formatPhoneNumber } from '../../../../common/utils/formatPhoneNumber';
import { useGetSearchFail } from '../../../../hooks/search-fail/useGetSearchFail';
import { GetSearchFailForm } from '../../../../interface/search-fail';
import { formatNumberComma } from '../../../../common/utils/formatNumberComma';

const Main = () => {
  const { searchParams, searchParamsNavigation } = useDynamicSearchParams({
    limit: 10,
    pageNo: 1,
  });
  const { data: getSearchFail } = useGetSearchFail(searchParams);

  const { mutate: excelDownload } = useFileDownload({
    api: 'getSearchFailExcelDownloadApi',
    name: '검색 실패 목록 엑셀',
    format: 'xlsx',
  });

  const handleExcelDownload = () => excelDownload(null);

  return (
    <div className='main_contents_sec'>
      <section className='main_contents'>
        <div className='flex_row_between_center mb-14px'>
          <h3 className='title'>
            검색 실패 목록
            <span className='point'>{formatNumberComma(getSearchFail?.[0]?.totalCount ?? 0)}</span>
            건
            <TotalBtn
              btnText='엑셀 다운로드'
              className='grey2 excel me-20px'
              onClick={handleExcelDownload}
            />
          </h3>
          <span className='t-primary'>
            현장용어 차이로 인한 검색 실패를 줄여, 요청 시간을 절약하세요!
          </span>
        </div>
        <div className='table_wrap mb-16px'>
          <table className='my_table web_table'>
            <colgroup>
              <col style={{ width: '60px' }} />
              <col />
              <col style={{ width: '200px' }} />
              <col style={{ width: '250px' }} />
              <col style={{ width: '200px' }} />
              <col style={{ width: '200px' }} />
            </colgroup>
            <thead>
              <tr>
                <th>No.</th>
                <th>검색 실패 문자</th>
                <th>검색자</th>
                <th>연락처</th>
                <th>소속</th>
                <th>검색일</th>
              </tr>
            </thead>
            <tbody>
              {getSearchFail?.length > 0 ? (
                getSearchFail?.map((item: GetSearchFailForm, index: number) => (
                  <tr key={index}>
                    <td>
                      {formatNumberComma(getSearchFail?.[0]?.totalCount - index - 10 * (searchParams.pageNo - 1))}
                    </td>
                    <td className='t-left'>
                      {item.failKeyword ? item.failKeyword : '-'}
                    </td>
                    <td>{item.searcherName ? item.searcherName : '-'}</td>
                    <td>
                      {item.searcherPhoneNumber
                        ? formatPhoneNumber(item.searcherPhoneNumber)
                        : '-'}
                    </td>
                    <td></td>
                    <td>
                      {item.searchDateTime
                        ? dayjs(item.searchDateTime).format('YYYY.MM.DD')
                        : ''}
                    </td>
                  </tr>
                ))
              ) : (
                <EmptyTr colSpan={6} />
              )}
            </tbody>
          </table>
        </div>
        <PaginationMain totalCount={getSearchFail?.[0]?.totalCount ?? 0} />
      </section>
    </div>
  );
};

export default Main;
