import { useMemo } from 'react';
import { useForm } from 'react-hook-form';
import TotalBtn from '../../../../common/components/button/TotalBtn';
import { useModal } from '../../../../common/hooks/useModal';
import {
  findLedTeam,
  findMemberTeam,
  formatTeamLabel,
  ROLE_LABEL,
  Role,
  RoleCode,
} from '../../../../common/utils/role';
import { useDeleteManageAuthSalesCe } from '../../../../hooks/계정관리/useDeleteManageAuthSalesCe';
import { useGetManageAuthTeams } from '../../../../hooks/계정관리/useGetManageAuthTeams';
import { usePatchManageAuthSales } from '../../../../hooks/계정관리/usePatchManageAuthSales';
import { usePatchManageAuthSalesCe } from '../../../../hooks/계정관리/usePatchManageAuthSalesCe';
import {
  GetManageAuthSalesFormList,
  PatchManageAuthSalesApiForm,
} from '../../../../interfaces/계정관리';

const ModifyModal = ({
  depth,
  data,
  jobRole,
}: {
  depth: number;
  data: GetManageAuthSalesFormList;
  jobRole: RoleCode;
}) => {
  const { handleModal, resetModal } = useModal();
  const { handleSubmit, register } = useForm<PatchManageAuthSalesApiForm>({
    defaultValues: { ...data, sgrp: data.sgrpCode },
  });
  const { data: teams = [] } = useGetManageAuthTeams(
    jobRole === Role.RSM || jobRole === Role.SALES_MEMBER,
  );

  const ledTeam = useMemo(
    () => findLedTeam(data.sgrpCode, teams),
    [teams, data.sgrpCode],
  );
  const ledTeamLabel = formatTeamLabel(ledTeam);

  const memberTeam = useMemo(
    () => findMemberTeam(data.sgrpCode, teams),
    [teams, data.sgrpCode],
  );
  const memberTeamLabel = formatTeamLabel(memberTeam);

  const { mutate: patchManageAuthSales } = usePatchManageAuthSales();
  const { mutate: patchManageAuthSalesCe } = usePatchManageAuthSalesCe(
    depth + 1,
  );
  const { mutate: deleteManageAuthSalesCe } = useDeleteManageAuthSalesCe(
    depth + 1,
  );

  const handleClose = () => resetModal(depth);

  const onSubmit = (formData: PatchManageAuthSalesApiForm) => {
    if (formData?.name?.trim() === '') {
      handleModal({
        isOpen: true,
        contents: '필수 입력 항목을 모두 입력해주세요.',
        type: 'alert',
        depth: depth + 1,
      });
      return;
    }
    handleModal({
      isOpen: true,
      contents: '해당 계정 정보를 수정하시겠습니까?',
      type: 'select',
      depth: depth + 1,
      callback: () => {
        patchManageAuthSales(
          { sgrp: data?.sgrpCode, name: formData?.name },
          {
            onSuccess: (res) => {
              if (String(res?.data?.code) === '0000' && res?.status === 200) {
                resetModal(depth);
              }
            },
          },
        );
      },
    });
  };

  const handleAssignCe = () => {
    handleModal({
      isOpen: true,
      contents:
        '영업관리로 지정하시겠습니까?\n팀장/팀원 배정은 해제됩니다.',
      type: 'select',
      depth: depth + 1,
      callback: () => {
        patchManageAuthSalesCe(data.sgrpCode, {
          onSuccess: (res) => {
            if (String(res?.data?.code) === '0000' && res?.status === 200) {
              resetModal(depth);
            }
          },
        });
      },
    });
  };

  const handleRevokeCe = () => {
    handleModal({
      isOpen: true,
      contents: '영업관리 권한을 해제하시겠습니까?\n영업팀원으로 변경됩니다.',
      type: 'select',
      depth: depth + 1,
      callback: () => {
        deleteManageAuthSalesCe(data.sgrpCode, {
          onSuccess: (res) => {
            if (String(res?.data?.code) === '0000' && res?.status === 200) {
              resetModal(depth);
            }
          },
        });
      },
    });
  };

  return (
    <>
      <section className='modal_body'>
        <table className='my_table col_table'>
          <colgroup>
            <col style={{ width: '140px' }} />
          </colgroup>
          <tbody>
            <tr>
              <th>분류</th>
              <td className='t-left'>직원</td>
            </tr>
            <tr>
              <th>직무</th>
              <td className='t-left'>{ROLE_LABEL[jobRole]}</td>
            </tr>
            {jobRole === Role.RSM && (
              <tr>
                <th>담당 팀</th>
                <td className='t-left'>{ledTeamLabel}</td>
              </tr>
            )}
            {jobRole === Role.SALES_MEMBER && (
              <tr>
                <th>소속 팀</th>
                <td className='t-left'>{memberTeamLabel}</td>
              </tr>
            )}
            <tr>
              <th>
                아이디<span className='required'>*</span>
              </th>
              <td className='t-left'>{data.sgrpCode}</td>
            </tr>
            <tr>
              <th>
                담당자<span className='required'>*</span>
              </th>
              <td className='t-left'>
                <input type='text' className='my_input' {...register('name')} />
              </td>
            </tr>
          </tbody>
        </table>
      </section>
      <footer className='modal_footer'>
        <div className='flex_row_between'>
          <div className='flex_row_center g-8px'>
            {(jobRole === Role.SALES_MEMBER || jobRole === Role.RSM) && (
              <TotalBtn
                className='line'
                btnText='영업관리 지정'
                onClick={handleAssignCe}
              />
            )}
            {jobRole === Role.CE && (
              <TotalBtn
                className='line'
                btnText='영업관리 해제'
                onClick={handleRevokeCe}
              />
            )}
          </div>
          <div className='flex_row_center g-8px'>
            <TotalBtn btnText='취소' className='grey1' onClick={handleClose} />
            <TotalBtn
              btnText='저장'
              className='color1'
              onClick={handleSubmit(onSubmit)}
            />
          </div>
        </div>
      </footer>
    </>
  );
};

export default ModifyModal;
