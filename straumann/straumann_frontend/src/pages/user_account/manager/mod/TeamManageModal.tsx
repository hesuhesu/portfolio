import { useMemo, useState } from 'react';
import TotalBtn from '../../../../common/components/button/TotalBtn';
import EmptyTr from '../../../../common/components/EmptyTr';
import CustomInputSelect from '../../../../common/components/selectbox/CustomInputSelect';
import { useModal } from '../../../../common/hooks/useModal';
import { useDeleteManageAuthTeamsLeader } from '../../../../hooks/계정관리/useDeleteManageAuthTeamsLeader';
import { useDeleteManageAuthTeamsMember } from '../../../../hooks/계정관리/useDeleteManageAuthTeamsMember';
import { useGetManageAuthSales } from '../../../../hooks/계정관리/useGetManageAuthSales';
import { useGetManageAuthSalesCe } from '../../../../hooks/계정관리/useGetManageAuthSalesCe';
import { useGetManageAuthTeams } from '../../../../hooks/계정관리/useGetManageAuthTeams';
import { useGetManageAuthTeamsTeamCode } from '../../../../hooks/계정관리/useGetManageAuthTeamsTeamCode';
import { usePatchManageAuthTeamsLeader } from '../../../../hooks/계정관리/usePatchManageAuthTeamsLeader';
import { usePostManageAuthTeamsMember } from '../../../../hooks/계정관리/usePostManageAuthTeamsMember';
import { GetManageAuthSalesFormList } from '../../../../interfaces/계정관리';

const TeamManageModal = ({ depth }: { depth: number }) => {
  const { handleModal, resetModal } = useModal();
  const { data: teams = [] } = useGetManageAuthTeams();
  const { data: ceUids = [] } = useGetManageAuthSalesCe();
  const [selectedTeamCode, setSelectedTeamCode] = useState('');
  const [leaderSgrp, setLeaderSgrp] = useState('');
  const [memberSgrp, setMemberSgrp] = useState('');

  const { data: teamDetail } = useGetManageAuthTeamsTeamCode(
    selectedTeamCode,
    !!selectedTeamCode,
  );
  const { data: salesPage } = useGetManageAuthSales({
    keyword: '',
    size: 500,
    page: 1,
  });
  const salesList = (salesPage?.list ?? []) as GetManageAuthSalesFormList[];

  const { mutate: patchLeader } = usePatchManageAuthTeamsLeader(depth + 1);
  const { mutate: clearLeader } = useDeleteManageAuthTeamsLeader(depth + 1);
  const { mutate: postMember } = usePostManageAuthTeamsMember(depth + 1);
  const { mutate: deleteMember } = useDeleteManageAuthTeamsMember(depth + 1);

  const teamOptions = useMemo(
    () =>
      teams.map((team) => ({
        value: team.teamCode,
        label: team.teamName
          ? `${team.teamName} (${team.teamCode})`
          : team.teamCode,
      })),
    [teams],
  );

  // 전체 팀장 sgrp (어느 팀이든 팀장은 팀원 후보에서 제외)
  const leaderSgrpSet = useMemo(
    () =>
      new Set(
        teams
          .map((t) => t.leaderSgrp)
          .filter((sgrp): sgrp is string => !!sgrp),
      ),
    [teams],
  );

  const ceUidSet = useMemo(() => new Set(ceUids), [ceUids]);

  const currentMembers = teamDetail?.members ?? [];

  // 팀장 지정 후보: 영업관리 제외
  const leaderOptions = useMemo(
    () =>
      salesList
        .filter((s) => !ceUidSet.has(s.sgrpCode))
        .map((s) => ({
          value: s.sgrpCode,
          label: s.name ? `${s.name} (${s.sgrpCode})` : s.sgrpCode,
        })),
    [salesList, ceUidSet],
  );

  // 팀원 후보: 팀장·영업관리·이미 팀원인 사람 제외
  const memberOptions = useMemo(
    () =>
      salesList
        .filter(
          (s) =>
            !leaderSgrpSet.has(s.sgrpCode) &&
            !ceUidSet.has(s.sgrpCode) &&
            !currentMembers.includes(s.sgrpCode),
        )
        .map((s) => ({
          value: s.sgrpCode,
          label: s.name ? `${s.name} (${s.sgrpCode})` : s.sgrpCode,
        })),
    [salesList, leaderSgrpSet, ceUidSet, currentMembers],
  );

  const salesNameMap = useMemo(() => {
    const map = new Map<string, string>();
    salesList.forEach((s) => map.set(s.sgrpCode, s.name));
    return map;
  }, [salesList]);

  const handleSelectTeam = (teamCode: string) => {
    setSelectedTeamCode(teamCode);
    const team = teams.find((t) => t.teamCode === teamCode);
    setLeaderSgrp(team?.leaderSgrp ?? '');
    setMemberSgrp('');
  };

  const handleSetLeader = () => {
    if (!selectedTeamCode || !leaderSgrp) {
      handleModal({
        isOpen: true,
        contents: '팀과 팀장을 선택해주세요.',
        type: 'alert',
        depth: depth + 1,
      });
      return;
    }
    handleModal({
      isOpen: true,
      contents: '선택한 직원을 영업팀장으로 지정하시겠습니까?',
      type: 'select',
      depth: depth + 1,
      callback: () => {
        patchLeader({ teamCode: selectedTeamCode, data: { leaderSgrp } });
      },
    });
  };

  const handleClearLeader = () => {
    if (!selectedTeamCode) {
      handleModal({
        isOpen: true,
        contents: '팀을 선택해주세요.',
        type: 'alert',
        depth: depth + 1,
      });
      return;
    }
    if (!teamDetail?.leaderSgrp) {
      handleModal({
        isOpen: true,
        contents: '지정된 팀장이 없습니다.',
        type: 'alert',
        depth: depth + 1,
      });
      return;
    }
    handleModal({
      isOpen: true,
      contents: '팀장 지정을 해제하시겠습니까?\n팀장 자리는 공석이 됩니다.',
      type: 'select',
      depth: depth + 1,
      callback: () => {
        clearLeader(selectedTeamCode, {
          onSuccess: (res) => {
            if (String(res?.data?.code) === '0000' && res?.status === 200) {
              setLeaderSgrp('');
            }
          },
        });
      },
    });
  };

  const handleAddMember = () => {
    if (!selectedTeamCode || !memberSgrp) {
      handleModal({
        isOpen: true,
        contents: '팀과 추가할 팀원을 선택해주세요.',
        type: 'alert',
        depth: depth + 1,
      });
      return;
    }
    if (leaderSgrpSet.has(memberSgrp)) {
      handleModal({
        isOpen: true,
        contents: '팀장은 팀원으로 추가할 수 없습니다.',
        type: 'alert',
        depth: depth + 1,
      });
      return;
    }
    handleModal({
      isOpen: true,
      contents: '선택한 직원을 팀원으로 추가하시겠습니까?',
      type: 'select',
      depth: depth + 1,
      callback: () => {
        postMember(
          { teamCode: selectedTeamCode, memberSgrp },
          {
            onSuccess: (res) => {
              if (String(res?.data?.code) === '0000' && res?.status === 200) {
                setMemberSgrp('');
              }
            },
          },
        );
      },
    });
  };

  const handleRemoveMember = (sgrp: string) => {
    if (!selectedTeamCode) return;
    handleModal({
      isOpen: true,
      contents: '해당 팀원을 팀에서 제거하시겠습니까?',
      type: 'select',
      depth: depth + 1,
      callback: () => {
        deleteMember({ teamCode: selectedTeamCode, memberSgrp: sgrp });
      },
    });
  };

  const leaderDisplay = teamDetail?.leaderName
    ? `${teamDetail.leaderName} (${teamDetail.leaderSgrp})`
    : teamDetail?.leaderSgrp || '-';

  const hasLeader = !!teamDetail?.leaderSgrp;

  return (
    <>
      <section className='modal_body'>
        <table className='my_table col_table mb-20px'>
          <colgroup>
            <col style={{ width: '140px' }} />
          </colgroup>
          <tbody>
            <tr>
              <th>영업팀</th>
              <td className='t-left'>
                <CustomInputSelect
                  key={`team-${selectedTeamCode || 'empty'}`}
                  options={teamOptions}
                  defaultValue={selectedTeamCode}
                  onSelect={handleSelectTeam}
                  placeholder='선택'
                  className='h-34px'
                />
              </td>
            </tr>
            <tr>
              <th>팀장</th>
              <td className='t-left'>
                <div className='flex_row_center g-6px'>
                  <CustomInputSelect
                    key={`leader-${selectedTeamCode}-${leaderSgrp || 'empty'}`}
                    options={leaderOptions}
                    defaultValue={leaderSgrp}
                    onSelect={setLeaderSgrp}
                    placeholder='선택'
                    className='h-34px'
                    disabled={!selectedTeamCode}
                  />
                  <TotalBtn
                    className='grey2 w-80px'
                    btnText='지정'
                    onClick={handleSetLeader}
                  />
                </div>
              </td>
            </tr>
            <tr>
              <th>팀원</th>
              <td className='t-left'>
                <div className='flex_row_center g-6px'>
                  <CustomInputSelect
                    key={`member-${selectedTeamCode}-${memberSgrp || 'empty'}-${memberOptions.length}`}
                    options={memberOptions}
                    defaultValue={memberSgrp}
                    onSelect={setMemberSgrp}
                    placeholder='선택'
                    className='h-34px'
                    disabled={!selectedTeamCode}
                  />
                  <TotalBtn
                    className='grey2 w-80px'
                    btnText='추가'
                    onClick={handleAddMember}
                  />
                </div>
              </td>
            </tr>
          </tbody>
        </table>

        {selectedTeamCode && (
          <>
            <article className='modal_user_info mb-15px'>
              <div className='u_info_wrap'>
                현재 팀장
                <span>{hasLeader ? leaderDisplay : '공석'}</span>
              </div>
              {hasLeader && (
                <TotalBtn
                  className='grey1 w-80px h-28px f-14px'
                  btnText='해제'
                  onClick={handleClearLeader}
                />
              )}
              <div className='u_info_wrap'>
                팀원 수
                <span>{currentMembers.length}명</span>
              </div>
            </article>

            <p className='total mb-10px'>
              팀원 목록 <b className='point'>{currentMembers.length}</b>건
            </p>
            <table className='my_table web mb-5px'>
              <colgroup>
                <col style={{ width: '70px' }} />
                <col />
                <col />
                <col style={{ width: '100px' }} />
              </colgroup>
              <thead>
                <tr>
                  <th>No.</th>
                  <th>아이디</th>
                  <th>이름</th>
                  <th>제거</th>
                </tr>
              </thead>
              <tbody>
                {currentMembers.length > 0 ? (
                  currentMembers.map((sgrp, index) => (
                    <tr key={sgrp}>
                      <td>{index + 1}</td>
                      <td>{sgrp}</td>
                      <td>{salesNameMap.get(sgrp) ?? '-'}</td>
                      <td className='pd-0px'>
                        <TotalBtn
                          className='grey3 w-48px h-28px f-14px m-auto'
                          btnText='제거'
                          onClick={() => handleRemoveMember(sgrp)}
                        />
                      </td>
                    </tr>
                  ))
                ) : (
                  <EmptyTr colSpan={4} />
                )}
              </tbody>
            </table>
          </>
        )}
      </section>
      <footer className='modal_footer'>
        <div className='flex_end'>
          <TotalBtn
            btnText='확인'
            className='color1'
            onClick={() => resetModal(depth)}
          />
        </div>
      </footer>
    </>
  );
};

export default TeamManageModal;
