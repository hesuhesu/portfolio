import { useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import TotalBtn from '../../../../../common/components/button/TotalBtn';
import MemberExposurePermissionFields from '../../../../../common/components/member/MemberExposurePermissionFields';
import CustomSelectUc from '../../../../../common/components/selectbox/CustomSelectUc';
import { useModal } from '../../../../../common/hooks/useModal';
import { useRole } from '../../../../../common/hooks/useRole';
import { storedDefaultsForRole } from '../../../../../common/hooks/useSitePermissions';
import { usePutMemberRole } from '../../../../../hooks/member/usePutMemberRole';
import { useGetTeam } from '../../../../../hooks/team/useGetTeam';
import {
  GetMemberFormList,
  PutMemberRoleApiForm,
} from '../../../../../interface/member';
import { GetTeamFormList } from '../../../../../interface/team';

const MemberModifyModal = ({ data }: { data: GetMemberFormList }) => {
  const { handleModal, resetModal } = useModal();
  // const { data: getMemberId } = useGetMemberId({
  //   id: id,
  //   siteId: siteId,
  //   teamId: teamId ? Number(teamId) : null,
  // });

  const { role } = useRole();
  /** 권한 select 변경 감지 — 최초 진입 시 기존 canViewPrice 유지 */
  const prevRoleRef = useRef<string | null>(null);

  const {
    register,
    control,
    watch,
    setValue,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<PutMemberRoleApiForm>({
    defaultValues: {
      siteId: data.siteId,
      uid: String(data.uid),
      role: String(data.role),
      job: data.job,
      teamId: data.teamId != null ? String(data.teamId) : null,
      canViewPrice: data.canViewPrice ?? true,
    },
  });

  const { data: getTeam } = useGetTeam({
    siteId: Number(data.siteId),
    gubun: '',
    keyword: '',
  });
  const { mutate: putMemberRole } = usePutMemberRole();

  const teamList =
    getTeam?.list?.map((team: GetTeamFormList) => ({
      value: String(team.teamId),
      label: team.teamName,
    })) ?? [];

  const formRole = watch('role');

  useEffect(() => {
    if (data) {
      reset({
        siteId: data.siteId,
        uid: String(data.uid),
        role: String(data.role),
        job: data.job,
        teamId: data.teamId != null ? String(data.teamId) : null,
        canViewPrice: data.canViewPrice ?? true,
      });
      prevRoleRef.current = String(data.role);
    }
  }, [data, reset]);

  useEffect(() => {
    if (!formRole) return;
    if (formRole === '3' || formRole === '4') {
      setValue('teamId', null);
    }
    // 최초·데이터 동기화: 기존 단가/금액 권한 유지
    if (prevRoleRef.current === null) {
      prevRoleRef.current = formRole;
      return;
    }
    if (prevRoleRef.current === formRole) return;
    prevRoleRef.current = formRole;
    // 사용자가 권한을 바꾼 경우에만 역할 기본값 적용
    const defaults = storedDefaultsForRole(formRole);
    setValue('canViewPrice', defaults.viewPrice);
  }, [formRole, setValue]);

  const onSubmit = (formData: PutMemberRoleApiForm) => {
    if (
      formData.role === '5' &&
      (formData.teamId == null ||
        formData.teamId === '' ||
        formData.teamId === 'null')
    ) {
      handleModal({
        isOpen: true,
        contents: '팀을 선택해주세요.',
        type: 'alert',
        depth: 2,
      });
      return;
    }

    handleModal({
      isOpen: true,
      contents: '멤버 정보를 수정하시겠습니까?',
      type: 'select',
      callback: () => {
        putMemberRole(formData, {
          onSuccess: (res) => {
            resetModal(1);
          },
        });
      },
      depth: 2,
    });
  };

  return (
    <>
      <section className='modal_body'>
        <div className='flex-center'>
          <label className='modal_label w-90px mb-8px'>이름</label>
          <input
            type='text'
            className='my_input mb-12px'
            defaultValue={data.uname}
            disabled
          />
        </div>
        <div className='flex-center'>
          <label className='modal_label w-90px mb-8px'>직무</label>
          <div style={{ width: '100%' }}>
            <input
              type='text'
              className='my_input mb-12px'
              {...register('job', {
                maxLength: {
                  value: 8,
                  message: '직무는 8글자 이하로 입력해주세요.',
                },
              })}
            />
          </div>
        </div>

        {errors.job && (
          <div className='flex-center'>
            <p
              style={{ color: 'red', fontSize: '12px' }}
              className='mb-12px ml-18px'
            >
              {errors.job.message}
            </p>
          </div>
        )}

        <div className='flex-center'>
          <label className='modal_label w-90px mb-8px'>권한</label>
          <CustomSelectUc
            control={control}
            name='role'
            options={
              role === 2 || role === 3
                ? [
                    { value: '3', label: '책임관리자' },
                    { value: '4', label: '일반관리자' },
                    { value: '5', label: '팀원' },
                  ]
                : role === 4
                  ? [
                      { value: '4', label: '일반관리자' },
                      { value: '5', label: '팀원' },
                    ]
                  : []
            }
            className='mb-12px'
          />
        </div>
        <MemberExposurePermissionFields formRole={formRole} control={control} />
        {formRole === '5' && (
          <div className='flex-center'>
            <label className='modal_label w-90px mb-8px'>팀</label>
            <CustomSelectUc
              control={control}
              name='teamId'
              options={teamList}
              className='mb-12px'
            />
          </div>
        )}
      </section>
      <footer className='modal_footer'>
        <div className='flex_end'>
          <TotalBtn
            btnText='수정하기'
            className='grey1'
            onClick={handleSubmit(onSubmit)}
          />
        </div>
      </footer>
    </>
  );
};

export default MemberModifyModal;
