import { formatNumberComma } from '../../../../common/utils/format';
import { GetProgressFormStatistics } from '../../../../interfaces/업무진행현황';

interface StatisticsProps {
  statistics?: GetProgressFormStatistics;
}

const Statistics = ({ statistics }: StatisticsProps) => {
  return (
    <>
      <section className='grid_4_wrap g-20px mb-20px'>
        <article className='card black'>
          <div className='card_title mb-8px'>전체</div>
          <p className='card_count'>
            <b>{formatNumberComma(statistics?.total ?? 0)}</b>건
          </p>
        </article>
        <article className='card grey'>
          <div className='card_title mb-8px'>검토 대기</div>
          <p className='card_count'>
            <b>{formatNumberComma(statistics?.waitingCount ?? 0)}</b>건
          </p>
        </article>
        <article className='card green'>
          <div className='card_title mb-8px'>승인 완료</div>
          <p className='card_count'>
            <b>{formatNumberComma(statistics?.completeCount ?? 0)}</b>건
          </p>
        </article>
        <article className='card blue'>
          <div className='card_title mb-8px'>자동 처리</div>
          <p className='card_count'>
            <b>{formatNumberComma(statistics?.autoCount ?? 0)}</b>건
          </p>
        </article>
      </section>
    </>
  );
};

export default Statistics;
