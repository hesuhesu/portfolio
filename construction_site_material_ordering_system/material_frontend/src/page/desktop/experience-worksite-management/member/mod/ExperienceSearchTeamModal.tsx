import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useInView } from 'react-intersection-observer';
import TotalBtn from '../../../../../common/components/button/TotalBtn';
import EmptyTr from '../../../../../common/components/EmptyTr';
import { useModal } from '../../../../../common/hooks/useModal';
import {
  defaultGetTeamApiForm,
  GetTeamApiForm,
  type GetTeamFormList,
} from '../../../../../interface/team';
import { useExperienceGetTeamInfinite } from '../../_local/worksiteLocalHooks';
import ExperienceAddTeamModal from './ExperienceAddTeamModal';
import ExperienceModifyTeamModal from './ExperienceModifyTeamModal';
import { formatNumberComma } from '../../../../../common/utils/formatNumberComma';

/** 체험 현장 — 팀 검색·목록·추가·수정 전부 로컬 스토어 (API 미호출) */
const ExperienceSearchTeamModal = ({ siteId }: { siteId: number }) => {
  const { handleModal } = useModal();

  const [searchParams, setSearchParams] = useState<GetTeamApiForm>({
    ...defaultGetTeamApiForm,
    siteId,
  });
  const { register, handleSubmit } = useForm<GetTeamApiForm>({
    defaultValues: searchParams,
  });

  const { data, isFetching, fetchNextPage, isFetchingNextPage, hasNextPage } =
    useExperienceGetTeamInfinite(searchParams);

  const list = data?.totalList ?? [];

  const { ref, inView } = useInView({ threshold: 0.5 });

  useEffect(() => {
    if (inView && !isFetchingNextPage && hasNextPage) {
      fetchNextPage();
    }
  }, [inView, isFetchingNextPage, hasNextPage, fetchNextPage]);

  const onSubmit = (form: GetTeamApiForm) => {
    setSearchParams({ ...form, siteId, pageNo: 1 });
  };

  const handleAddTeam = () => {
    handleModal({
      isOpen: true,
      title: '팀 추가',
      className: 'm_sm',
      contents: <ExperienceAddTeamModal siteId={siteId} />,
      type: '',
      depth: 2,
    });
  };

  const handleModifyTeam = (item: GetTeamFormList) => {
    handleModal({
      isOpen: true,
      title: '팀 수정',
      className: 'm_sm',
      contents: <ExperienceModifyTeamModal item={item} />,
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
        <button
          type='button'
          className='search-btn-icon'
          onClick={handleSubmit(onSubmit)}
        />
      </div>
      <div className='flex_row_between_center pb_10px'>
        <h3 className='title'>
          팀 목록
          <span className='point'>{formatNumberComma(list?.length ?? 0)}</span>건
        </h3>
        <TotalBtn
          btnText='추가'
          className='color3'
          onClick={handleAddTeam}
          disabled
        />
      </div>
      <ul className='my_list_wrap ulc'>
        {list?.length > 0 ? (
          list.map((item, i) => (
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
                  disabled
                />
              </div>
            </li>
          ))
        ) : (
          <EmptyTr colSpan={1} />
        )}
      </ul>
      <div className='h-40px' />
      {hasNextPage && <div ref={ref} style={{ height: 1 }} />}
      {isFetching && <div>불러오는 중...</div>}
      {!hasNextPage && list.length > 0 && <div>모든 결과를 불러왔습니다.</div>}
    </form>
  );
};

export default ExperienceSearchTeamModal;
