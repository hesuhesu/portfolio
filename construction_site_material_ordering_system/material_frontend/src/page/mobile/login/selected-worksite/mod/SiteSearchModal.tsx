import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useInView } from 'react-intersection-observer';
import EmptyTr from '../../../../../common/components/EmptyTr';
import { useModal } from '../../../../../common/hooks/useModal';
import { useGetSiteAllInfinite } from '../../../../../hooks/site/useGetSiteAllInfinite';
import {
  defaultGetSiteAllApiForm,
  GetSiteAllApiForm,
  GetSiteFormList,
} from '../../../../../interface/site';
import { formatNumberComma } from '../../../../../common/utils/formatNumberComma';

const SiteSearchModal = ({
  setSite,
}: {
  setSite: React.Dispatch<React.SetStateAction<GetSiteFormList | null>>;
}) => {
  const { resetModal } = useModal();

  const [searchParams, setSearchParams] = useState<GetSiteAllApiForm>(
    defaultGetSiteAllApiForm,
  );
  const { register, handleSubmit } = useForm<GetSiteAllApiForm>({
    defaultValues: searchParams,
  });

  /** 📌 Infinite Query 사용 */
  const { data, isFetching, fetchNextPage, isFetchingNextPage, hasNextPage } =
    useGetSiteAllInfinite(searchParams);

  // 평탄화된 리스트
  const list = data?.totalList ?? [];

  /** sentinel */
  const { ref, inView } = useInView({
    threshold: 0.5,
  });

  /** 📌 무한스크롤 트리거 */
  useEffect(() => {
    if (inView && !isFetchingNextPage && hasNextPage) {
      fetchNextPage();
    }
  }, [inView, isFetchingNextPage, hasNextPage]);

  /** 📌 검색 실행 */
  const onSubmit = (data: GetSiteAllApiForm) => {
    // 첫 페이지부터 다시 조회
    setSearchParams({ ...data, pageNo: 1 });
  };

  /** 📌 선택 */
  const handleSelectSite = (item: GetSiteFormList) => {
    setSite(item);
    resetModal(1);
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className='sc_input_wrap mb-20px mt-20px'>
          <input
            type='text'
            className='my_input search_input'
            placeholder='현장코드/현장명'
            {...register('keyword')}
          />
          <button
            className='search-btn-icon'
            onClick={handleSubmit(onSubmit)}
          />
        </div>

        <h3 className='title mb-2px'>
          현장 목록 <span className='point'>{formatNumberComma(list.length)}</span>건
        </h3>

        <ul className='my_list_wrap ula'>
          {list.length > 0 ? (
            list.map((item, i) => (
              <li key={item.siteId} onClick={() => handleSelectSite(item)}>
                <p>{item.siteName}</p>
                <div className='li_bottom_contents'>
                  <span>{item.companyName}</span>
                  <span>{item.siteCode}</span>
                </div>
              </li>
            ))
          ) : (
            <EmptyTr colSpan={1} />
          )}
        </ul>

        {/* 아래 간격 확보 */}
        <div className='h-40px' />

        {/* infinite scroll sentinel */}
        {hasNextPage && <div ref={ref} style={{ height: 1 }} />}

        {isFetching && <div>불러오는 중...</div>}
        {!hasNextPage && list.length > 0 && (
          <div>모든 결과를 불러왔습니다.</div>
        )}
      </form>
    </>
  );
};

export default SiteSearchModal;
