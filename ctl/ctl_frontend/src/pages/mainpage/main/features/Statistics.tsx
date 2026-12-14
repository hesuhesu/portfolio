import { formatNumberComma } from '../../../../common/utils/format';
import { useGetDashboardSummary } from '../../../../hooks/대시보드/useGetDashboardSummary';

const Statistics = () => {
  const { data: getDashboardSummary } = useGetDashboardSummary();

  return (
    <>
      <div className='grid_4_wrap g-20px mb-20px'>
        <article className='main_card blue'>
          <div className='flex_row_between_center flex_wrap'>
            <b className='main_card_title'>금일 업로드</b>
            <span className='date'>2026.06.02</span>
          </div>
          <div className='flex_end'>
            <b className='c_count'>
              {formatNumberComma(getDashboardSummary?.todayUploadCount ?? 0)}
              <span>건</span>
            </b>
          </div>
        </article>
        <article
          className='main_card red'
          data-tooltip-id='my-tooltip-children-card1'
        >
          <div className='flex_row_between_center'>
            <b className='main_card_title'>검토 필요 건수</b>
          </div>
          <div className='flex_end'>
            <b className='c_count'>
              {formatNumberComma(getDashboardSummary?.reviewNeededCount ?? 0)}
              <span>건</span>
            </b>
          </div>
        </article>
        <article className='main_card orange'>
          <div className='flex_row_between_center'>
            <b className='main_card_title'>승인 대기</b>
          </div>
          <div className='flex_end'>
            <b className='c_count'>
              {formatNumberComma(getDashboardSummary?.approvalPendingCount ?? 0)}
              <span>건</span>
            </b>
          </div>
        </article>
        <article className='main_card yellow'>
          <div className='flex_row_between_center'>
            <b className='main_card_title'>승인 완료</b>
          </div>
          <div className='flex_end'>
            <b className='c_count'>
              {formatNumberComma(
                getDashboardSummary?.approvalCompleteCount ?? 0,
              )}
              <span>건</span>
            </b>
          </div>
        </article>
      </div>
    </>
  );
};

export default Statistics;
