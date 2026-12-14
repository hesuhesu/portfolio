import { useMemo } from 'react';
import TotalBtn from '../../../../common/components/button/TotalBtn';
import EmptyTr from '../../../../common/components/EmptyTr';
import { PaginationMain } from '../../../../common/components/pagination/PaginationMain';
import { useModal } from '../../../../common/hooks/useModal';
import MasterFileUploadModal from '../../../../common/mod/MasterFileUploadModal';
import { downloadPublicFile } from '../../../../common/utils/downloadPublicFile';
import {
  findLedTeam,
  findMemberTeam,
  formatTeamLabel,
  ROLE_LABEL,
  Role,
  resolveSalesJobRole,
} from '../../../../common/utils/role';
import { useDeleteManageAuthSales } from '../../../../hooks/계정관리/useDeleteManageAuthSales';
import { useGetManageAuthSalesCe } from '../../../../hooks/계정관리/useGetManageAuthSalesCe';
import { useGetManageAuthTeams } from '../../../../hooks/계정관리/useGetManageAuthTeams';
import { usePostManageAuthSalesPasswordReset } from '../../../../hooks/계정관리/usePostManageAuthSalesPasswordReset';
import {
  GetManageAuthSalesApiForm,
  GetManageAuthSalesForm,
  GetManageAuthSalesFormList,
} from '../../../../interfaces/계정관리';
import ModifyModal from '../mod/ModifyModal';
import RegisterModal from '../mod/RegisterModal';
import TeamManageModal from '../mod/TeamManageModal';
import VendorListModal from '../mod/VendorListModal';

const List = ({
  searchParams,
  getManageAuthSales,
  selectedCodes,
  setSelectedCodes,
}: {
  searchParams: GetManageAuthSalesApiForm;
  getManageAuthSales: GetManageAuthSalesForm;
  selectedCodes: Set<string>;
  setSelectedCodes: React.Dispatch<React.SetStateAction<Set<string>>>;
}) => {
  const { handleModal } = useModal();

  const { mutate: deleteManageAuthSales } = useDeleteManageAuthSales();
  const { mutate: postManageAuthSalesPasswordReset } =
    usePostManageAuthSalesPasswordReset();
  const { data: ceUids = [] } = useGetManageAuthSalesCe();
  const { data: teams = [] } = useGetManageAuthTeams();

  const teamLeaderSgrps = useMemo(
    () =>
      teams
        .map((t) => t.leaderSgrp)
        .filter((sgrp): sgrp is string => !!sgrp),
    [teams],
  );

  const handleCheck = (code: string, checked: boolean) => {
    setSelectedCodes((prev) => {
      const newSet = new Set(prev);
      if (checked) newSet.add(code);
      else newSet.delete(code);
      return newSet;
    });
  };

  const handleAllCheck = (checked: boolean) => {
    setSelectedCodes((prev) => {
      const newSet = new Set(prev);

      currentPageCodes.forEach((sgrpCode) => {
        if (checked) newSet.add(sgrpCode);
        else newSet.delete(sgrpCode);
      });

      return newSet;
    });
  };

  const currentPageCodes =
    getManageAuthSales?.list?.map((item) => item.sgrpCode) ?? [];

  const isAllChecked =
    currentPageCodes.length > 0 &&
    currentPageCodes.every((sgrpCode) => selectedCodes.has(sgrpCode));

  const handleDetail = (item: GetManageAuthSalesFormList) => {
    handleModal({
      isOpen: true,
      title: '담당 거래처 목록',
      className: 'm_md',
      contents: <VendorListModal depth={1} data={item} />,
      type: '',
      depth: 1,
    });
  };

  const handleMasterFileUploadModal = () => {
    handleModal({
      isOpen: true,
      title: '마스터 파일 등록',
      className: 'm_md',
      contents: <MasterFileUploadModal depth={1} mode='manager' />,
      type: '',
      depth: 1,
    });
  };

  const handleTeamManageModal = () => {
    handleModal({
      isOpen: true,
      title: '영업팀 관리',
      className: 'm_md',
      contents: <TeamManageModal depth={1} />,
      type: '',
      depth: 1,
    });
  };

  const handleDownloadBalanceSample = async () => {
    await downloadPublicFile('사용자 계정 마스터 파일 샘플.xlsx');
  };

  const handleDelete = () => {
    if (selectedCodes.size === 0) {
      handleModal({
        isOpen: true,
        contents: '삭제할 계정을 선택해주세요.',
        type: 'alert',
        depth: 1,
        callback: () => {},
      });
      return;
    }
    handleModal({
      isOpen: true,
      contents: '선택한 계정을 삭제하시겠습니까?',
      type: 'select',
      depth: 1,
      callback: () => {
        deleteManageAuthSales(
          Array.from(selectedCodes).map((sgrp) => ({ sgrp })),
          {
            onSuccess: (res) => {
              if (String(res?.data?.code) === '0000' && res?.status === 200) {
                setSelectedCodes(new Set());
              }
            },
          },
        );
      },
    });
  };

  const handlePasswordReset = () => {
    if (selectedCodes.size === 0) {
      handleModal({
        isOpen: true,
        contents: '비밀번호를 초기화할 계정을 선택해주세요.',
        type: 'alert',
        depth: 1,
        callback: () => {},
      });
      return;
    }
    handleModal({
      isOpen: true,
      contents: '선택한 계정의 비밀번호를\n 초기화 하시겠습니까?',
      type: 'select',
      depth: 1,
      callback: () => {
        postManageAuthSalesPasswordReset(
          Array.from(selectedCodes).map((sgrp) => ({ sgrp })),
          {
            onSuccess: (res) => {
              if (String(res?.data?.code) === '0000' && res?.status === 200) {
                setSelectedCodes(new Set());
              }
            },
          },
        );
      },
    });
  };

  const handleRegisterModal = () => {
    handleModal({
      isOpen: true,
      title: `사용자 계정 등록`,
      className: 'm_md',
      contents: <RegisterModal depth={1} />,
      type: '',
      depth: 1,
    });
  };
  const handleModifyModal = (item: GetManageAuthSalesFormList) => {
    const jobRole = resolveSalesJobRole(
      item.sgrpCode,
      ceUids,
      teamLeaderSgrps,
    );
    handleModal({
      isOpen: true,
      title: `사용자 계정 수정`,
      className: 'm_md',
      contents: <ModifyModal depth={1} data={item} jobRole={jobRole} />,
      type: '',
      depth: 1,
    });
  };

  return (
    <>
      <section className='main_contents'>
        <div className='flex_row_between'>
          <div className='sub_title_sec'>
            <h5 className='sub_title'>목록</h5>
            <p className='total mb-10px'>
              검색기록{' '}
              <b className='point'>{getManageAuthSales?.totalCount ?? 0}</b>건
            </p>
          </div>

          <div className='flex_row_center g-8px'>
            <TotalBtn
              className='grey1'
              btnText='영업팀 관리'
              onClick={handleTeamManageModal}
            />
            <TotalBtn
              className='grey2 excel'
              btnText='샘플 다운로드'
              onClick={handleDownloadBalanceSample}
            />
            <TotalBtn
              className='black'
              btnText='+ 마스터 파일 등록'
              onClick={handleMasterFileUploadModal}
            />
          </div>
        </div>
        <>
          <table className='my_table web mb-25px'>
            <colgroup>
              <col style={{ width: '70px' }} />
              <col style={{ width: '70px' }} />
              <col />
              <col />
              <col />
              <col />
              <col style={{ width: '9.93%' }} />
            </colgroup>
            <thead>
              <tr>
                <th>
                  <div className='flex_center_center'>
                    <input
                      type='checkbox'
                      name=''
                      id=''
                      className='my_checkbox'
                      checked={isAllChecked}
                      onChange={(e) => handleAllCheck(e.target.checked)}
                    />
                  </div>
                </th>
                <th>No.</th>
                <th>직무</th>
                <th>팀</th>
                <th>아이디</th>
                <th>이름</th>
                <th>수정</th>
              </tr>
            </thead>
            <tbody>
              {getManageAuthSales?.list?.length > 0 ? (
                getManageAuthSales.list.map((item, index) => {
                  const jobRole = resolveSalesJobRole(
                    item.sgrpCode,
                    ceUids,
                    teamLeaderSgrps,
                  );
                  // 팀장→담당 팀, 팀원→소속 팀, 그 외(통합관리자·영업관리)는 '-'
                  const teamLabel =
                    jobRole === Role.RSM
                      ? formatTeamLabel(findLedTeam(item.sgrpCode, teams))
                      : jobRole === Role.SALES_MEMBER
                        ? formatTeamLabel(
                            findMemberTeam(item.sgrpCode, teams),
                          )
                        : '-';
                  // 직무 텍스트 색: 영업관리(primary) / 팀장(blue) / 팀원(기본)
                  const jobRoleColorClass =
                    jobRole === Role.CE
                      ? 't-primary'
                      : jobRole === Role.RSM
                        ? 't-blue'
                        : '';
                  return (
                    <tr
                      className='pointer'
                      key={item.sgrpCode}
                      onClick={() => handleDetail(item)}
                    >
                      <td
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCheck(
                            item.sgrpCode,
                            !selectedCodes.has(item.sgrpCode),
                          );
                        }}
                      >
                        <input
                          type='checkbox'
                          name=''
                          id=''
                          className='my_checkbox'
                          checked={selectedCodes.has(item.sgrpCode)}
                        />
                      </td>
                      <td>
                        {index +
                          1 +
                          (searchParams.page! - 1) * searchParams.size!}
                      </td>
                      <td className={jobRoleColorClass}>
                        {ROLE_LABEL[jobRole]}
                      </td>
                      <td className=''>{teamLabel}</td>
                      <td className=''>
                        {item.sgrpCode ? item.sgrpCode : '-'}
                      </td>
                      <td>{item.name ? item.name : '-'}</td>
                      <td className='pd-0px'>
                        <TotalBtn
                          className='grey3 w-48px h-28px f-14px m-auto'
                          btnText='수정'
                          onClick={(e) => {
                            e.stopPropagation();
                            handleModifyModal(item);
                          }}
                        />
                      </td>
                    </tr>
                  );
                })
              ) : (
                <EmptyTr colSpan={7} />
              )}
            </tbody>
          </table>
          <div className='contents_bottom_wrap'>
            <div className='web-bottom_btns_wrap left'>
              <TotalBtn
                className='grey1'
                btnText='선택 삭제'
                onClick={handleDelete}
              />
              <TotalBtn
                className='line w-164px'
                btnText='선택 비밀번호 초기화'
                onClick={handlePasswordReset}
              />
            </div>

            <PaginationMain
              totalCount={getManageAuthSales?.totalCount ?? 0}
              limit={Number(searchParams?.size)}
            />

            <div className='web-bottom_btns_wrap right'>
              <TotalBtn
                className='black'
                btnText='+ 직원 계정 등록'
                onClick={handleRegisterModal}
              />
            </div>
          </div>
        </>
      </section>
    </>
  );
};

export default List;
