import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useInView } from 'react-intersection-observer';
import { useGetTeamInfinite } from '../../hooks/team/useGetTeamInfinite';
import {
  defaultGetTeamApiForm,
  GetTeamApiForm,
  GetTeamFormList,
} from '../../interface/team';
import TotalBtn from '../components/button/TotalBtn';
import EmptyTr from '../components/EmptyTr';
import { useModal } from '../hooks/useModal';
import { useRole } from '../hooks/useRole';
import AddTeamModal from './AddTeamModal';
import ModifyTeamModal from './ModifyTeamModal';

// 사용 예시
// handleModal({
//       isOpen: true,
//       className: 'm_sm',
//       title: '팀 검색',
//       contents: <TeamSearchModal siteId={site.siteId} />,
//       type: '',
//       depth: 1,
//     });

const SearchTeamModal = ({ siteId }: { siteId: number }) => {
  const { handleModal } = useModal();
  const { role } = useRole();
  /** 팀 추가·수정은 현장 책임관리자(LV3)만 가능 — LV2/LV4는 API도 거부 */
  const canManageTeam = role === 3;

  const [searchParams, setSearchParams] = useState<GetTeamApiForm>({
    ...defaultGetTeamApiForm,
    siteId: siteId,
  });
  const { register, handleSubmit } = useForm<GetTeamApiForm>({
    defaultValues: searchParams,
  });

  const { data, isFetching, fetchNextPage, isFetchingNextPage, hasNextPage } =
    useGetTeamInfinite(searchParams);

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
  const onSubmit = (data: GetTeamApiForm) => {
    setSearchParams({ ...data, pageNo: 1 });
  };

  const handleAddTeam = () => {
    if (!canManageTeam) return;
    handleModal({
      isOpen: true,
      title: '팀 추가',
      className: 'm_sm',
      contents: <AddTeamModal siteId={siteId} />,
      type: '',
      depth: 2,
    });
  };

  const handleModifyTeam = (item: GetTeamFormList) => {
    if (!canManageTeam) return;
    handleModal({
      isOpen: true,
      title: '팀 수정',
      className: 'm_sm',
      contents: <ModifyTeamModal item={item} />,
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
          placeholder='팀코드/팀명'
          {...register('keyword')}
        />
        <button className='search-btn-icon' onClick={handleSubmit(onSubmit)} />
      </div>
      <div className='flex_row_between_center pb_10px'>
        <h3 className='title'>
          팀 목록
          <span className='point'>{list?.length ?? 0}</span>건
        </h3>
        <TotalBtn
          btnText='추가'
          className='color3'
          onClick={handleAddTeam}
          disabled={!canManageTeam}
        />
      </div>
      <ul className='my_list_wrap ulc'>
        {list?.length > 0 ? (
          list?.map((item, i) => (
            <li key={`${item.teamId}-${i}`}>
              <div className='li_top_contents mb-10px'>
                <span>{i + 1}</span>
                <p>{item.teamName}</p>
              </div>
              <div className='li_bottom_contents mb-10px'>
                <p>{item.description}</p>
                <TotalBtn
                  btnText='수정'
                  className='grey1 w-100 mt-10px'
                  onClick={() => handleModifyTeam(item)}
                  disabled={!canManageTeam}
                />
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

export default SearchTeamModal;
