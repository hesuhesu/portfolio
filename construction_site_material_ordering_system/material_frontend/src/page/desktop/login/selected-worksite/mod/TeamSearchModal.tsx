import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useInView } from 'react-intersection-observer';
import EmptyTr from '../../../../../common/components/EmptyTr';
import useGoToNavigation from '../../../../../common/hooks/useGoToNavigation';
import { useModal } from '../../../../../common/hooks/useModal';
import { useGetTeamInfinite } from '../../../../../hooks/team/useGetTeamInfinite';
import { usePostTeamEnterTeam } from '../../../../../hooks/team/usePostTeamEnterTeam';
import {
  defaultGetTeamApiForm,
  GetTeamApiForm,
  GetTeamFormList,
} from '../../../../../interface/team';
import { formatNumberComma } from '../../../../../common/utils/formatNumberComma';

const TeamSearchModal = ({
  siteId,
  depth = 2,
}: {
  siteId: number;
  depth?: number;
}) => {
  const { handleModal, resetModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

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

  const form = useForm<{
    job: string;
    teamId: number | null;
    siteId: number | null;
  }>({
    defaultValues: { job: '', teamId: null, siteId: siteId },
  });

  const { mutate: postTeamEnterTeam } = usePostTeamEnterTeam(depth + 1);

  const handleAdminRegister = (item: GetTeamFormList) => {
    handleModal({
      isOpen: true,
      title: '직무입력',
      contents: (
        <input
          type='text'
          className='my_input'
          placeholder='직무를 입력해주세요.(최대 8글자)'
          {...form.register('job')}
        />
      ),
      type: 'select',
      callback: () => {
        if (form.getValues('job').trim() === '') {
          handleModal({
            isOpen: true,
            contents: '직무를 입력해주세요.',
            type: 'alert',
            depth: depth + 1,
          });
          return;
        }
        if (form.getValues('job').trim().length > 8) {
          handleModal({
            isOpen: true,
            contents: '직무는 최대 8글자까지 입력 가능합니다.',
            type: 'alert',
            depth: depth + 1,
          });
          return;
        }
        postTeamEnterTeam({
          ...form.getValues(),
          teamId: Number(item.teamId),
          siteId: Number(siteId),
        });
      },
      depth: depth,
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
      <h3 className='title mb-2px'>
        팀 목록
        <span className='point'>{formatNumberComma(list?.length ?? 0)}</span>건
      </h3>
      <ul className='my_list_wrap ulb'>
        {list?.length > 0 ? (
          list?.map((item, i) => (
            <li onClick={() => handleAdminRegister(item)}>
              <p>{item.teamName}</p>
              <div className='li_bottom_contents'>
                <p>{item.description}</p>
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

export default TeamSearchModal;
