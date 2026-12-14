import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useInView } from 'react-intersection-observer';
import { useGetAdmCompanyInfinite } from '../../hooks/company/useGetCompanyInfinite';
import {
  defaultGetAdmCompanyApiForm,
  GetAdmCompanyApiForm,
} from '../../interface/adm';
import { GetCompanyForm } from '../../interface/company';
import EmptyTr from '../components/EmptyTr';
import { useModal } from '../hooks/useModal';
import AddSiteModal from './AddSiteModal';

// 사용 예시
// handleModal({
//       isOpen: true,
//       className: 'm_sm',
//       title: '회사 검색',
//       contents: <CompanySearchModal siteId={site.siteId} />,
//       type: '',
//       depth: 1,
//     });

const SearchCompanyModal = () => {
  const { handleModal } = useModal();

  const [searchParams, setSearchParams] = useState<GetAdmCompanyApiForm>({
    ...defaultGetAdmCompanyApiForm,
  });
  const { register, handleSubmit } = useForm<GetAdmCompanyApiForm>({
    defaultValues: searchParams,
  });

  const { data, isFetching, fetchNextPage, isFetchingNextPage, hasNextPage } =
    useGetAdmCompanyInfinite(searchParams);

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
  const onSubmit = (data: GetAdmCompanyApiForm) => {
    setSearchParams({ ...data, pageNo: 1 });
  };

  const handleAddSite = (item: GetCompanyForm) => {
    handleModal({
      isOpen: true,
      title: '현장 추가',
      className: 'm_sm',
      contents: <AddSiteModal companyId={item.companyId} />,
      type: '',
      depth: 2,
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className='sc_input_wrap mb-20px mt-20px'>
        <input
          type='text'
          className='my_input search_input'
          placeholder='회사코드/회사명'
          {...register('keyword')}
        />
        <button className='search-btn-icon' onClick={handleSubmit(onSubmit)} />
      </div>
      <div className='flex_row_between_center pb_10px'>
        <h3 className='title'>
          회사 목록
          <span className='point'>{list?.length ?? 0}</span>건
        </h3>
      </div>
      <ul className='my_list_wrap ulc'>
        {list?.length > 0 ? (
          list?.map((item, i) => (
            <li className='pointer' onClick={() => handleAddSite(item)}>
              <div className='li_top_contents mb-10px'>
                <span>{i + 1}</span>
                <p>{item.companyName}</p>
              </div>
              <div className='li_bottom_contents mb-10px'>
                <p>{item.ceoName}</p>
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
      {!hasNextPage && list.length > 0 && <div>모든 결과를 불러왔습니다.</div>}
    </form>
  );
};

export default SearchCompanyModal;
