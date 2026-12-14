import { useAtomValue } from 'jotai';
import DisplayNumber from '../../../../../common/components/fields/number/DisplayNumber';
import { siteInfo } from '../../../../../common/state';
import { GetMaterialRequestApiForm } from '../../../../../interface/material';

const Filter = ({
  totalAmount,
  searchParams,
  searchParamsNavigation,
}: {
  totalAmount: number;
  searchParams: GetMaterialRequestApiForm;
  searchParamsNavigation: any;
}) => {
  const site = useAtomValue(siteInfo);

  // 자재 요청 합계 금액
  // const { data: getMaterialRequestTotal, refetch } = useGetMaterialRequestTotal(
  //   [Number(site?.siteId)],
  // );

  const handleChangeTab = (gubun: string) => {
    searchParamsNavigation(
      'experience-material-request',
      {
        gubun: gubun,
        limit: 1000,
        pageNo: 1,
      },
      false,
    );
    // 여러 관리자에 의해 데이터가 변경될 수 있으므로 탭 변경 시 합계 금액 재조회
    // refetch();
  };

  return (
    <>
      <section className='flex_row_between_center mb-16px'>
        <div className='tab_wrap'>
          <button
            className={`tab-btn ${searchParams.gubun === '1' ? 'active' : ''}`}
            onClick={() => handleChangeTab('1')}
          >
            전체
          </button>
          <button
            className={`tab-btn ${searchParams.gubun === '2' ? 'active' : ''}`}
            onClick={() => handleChangeTab('2')}
          >
            주자재
          </button>
          <button
            className={`tab-btn ${searchParams.gubun === '3' ? 'active' : ''}`}
            onClick={() => handleChangeTab('3')}
          >
            소모자재 및 기타
          </button>
        </div>

        <article className='bg_grey'>
          <span className='mr-12px'>요청자재 합계 금액</span>
          <span className='t-444'>
            <span className='point f-500'>
              <DisplayNumber value={totalAmount ?? 0} className='point f-500' />
            </span>
            원
          </span>
        </article>
      </section>
    </>
  );
};

export default Filter;
