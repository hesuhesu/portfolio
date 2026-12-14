import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import SelectBox from '../../../../common/components/basic/SelectBox';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import ReusableModal, {
  ModalHeader,
} from '../../../../common/components/modal/ReusableModal';
import { usePutOwnerAdminSettingsUserMembersMemberOid } from '../../../../hooks/owner-admin-settings/usePutOwnerAdminSettingsUserMembersMemberOid';
import {
  GetOwnerAdminSettingsUserSearchFormData,
  PutOwnerAdminSettingsUserMembersMemberOidApiForm,
} from '../../../../interface/owner-admin-settings';
import { useModal } from '../../../../common/hooks/useModal';
import { usePatchOwnerAdminSettingsUserMembers1004BangInfoMemberOid } from '../../../../hooks/owner-admin-settings/usePatchOwnerAdminSettingsUserMembers1004BangInfoMemberOid';

const UserModifyModal = ({
  data,
  isOpen,
  onClose,
}: {
  data: GetOwnerAdminSettingsUserSearchFormData;
  isOpen: boolean;
  onClose: () => void;
}) => {
  const form = useForm<PutOwnerAdminSettingsUserMembersMemberOidApiForm>({
    defaultValues: {
      memberOid: data.memberOid,
      schoolList: data.schoolList?.length ? [data?.schoolList[0]] : [],
      password: '',
      email: data.email,
      adminMemo: data.adminMemo,
    },
  });

  const { handleModal } = useModal();

  const { mutate: putOwnerAdminSettingsUserMembersMemberOid } =
    usePutOwnerAdminSettingsUserMembersMemberOid();

  const { mutate: patchOwnerAdminSettingsUserMembers1004BangInfoMemberOid } =
    usePatchOwnerAdminSettingsUserMembers1004BangInfoMemberOid();

  const selectedSchoolOid = form.watch('schoolList.0.schoolOid');
  const adminYn = form.watch('schoolList.0.adminYn');

  useEffect(() => {
    if (!data || !data.schoolList?.length) return;

    const firstSchool = data?.schoolList[0];

    form.reset({
      memberOid: data.memberOid,
      schoolList: [
        {
          ...firstSchool,
          schoolOid: String(firstSchool.oid), // ⭐ string으로 통일
        },
      ],
      password: '',
      email: data.email,
      adminMemo: data.adminMemo,
    });
  }, [data, form]);

  useEffect(() => {
    if (!selectedSchoolOid) return;

    const school = data.schoolList.find(
      (s) => String(s.oid) === String(selectedSchoolOid),
    );

    if (!school) return;

    form.setValue('schoolList.0.schoolName', school.schoolName);
    // form.setValue('schoolList.0.businessNum', school.businessNum);
    form.setValue('schoolList.0.adminYn', school.adminYn);
  }, [selectedSchoolOid, data.schoolList, form]);

  const putFunc = (
    formData: PutOwnerAdminSettingsUserMembersMemberOidApiForm,
  ) => {
    const selectedSchool = formData.schoolList[0];

    const mergedSchoolList = data.schoolList.map((school) => {
      const isSelected =
        String(school.oid) === String(selectedSchool.schoolOid);

      return {
        schoolOid: isSelected ? selectedSchool.schoolOid : String(school.oid),
        schoolName: isSelected ? selectedSchool.schoolName : school.schoolName,
        // businessNum,
        adminYn: isSelected ? selectedSchool.adminYn : school.adminYn,
      };
    });

    putOwnerAdminSettingsUserMembersMemberOid(
      {
        ...formData,
        schoolList: mergedSchoolList,
      },
      {
        onSuccess: (res) => {
          if (String(res?.data?.code) === '0000' && res?.status === 200) {
            patchOwnerAdminSettingsUserMembers1004BangInfoMemberOid(
              {
                memberOid: formData.memberOid,
                email: formData.email,
                password: !!formData.password ? formData.password : null,
              },
              {
                onSuccess: (res) => {
                  if (
                    String(res?.data?.code) === '0000' &&
                    res?.status === 200
                  ) {
                    onClose();
                  }
                },
              },
            );
          }
        },
      },
    );
  };

  const onSubmit = (
    formData: PutOwnerAdminSettingsUserMembersMemberOidApiForm,
  ) => {
    if (!!formData?.password?.length) {
      handleModal({
        isOpen: true,
        contents:
          '비밀번호가 입력되어 있습니다.\n' +
          '저장 시 비밀번호도 함께 변경됩니다.\n\n계속 진행 하시겠습니까?',
        type: 'select',
        depth: 2,
        btnText: '네',
        btnText2: '아니요',
        callback: () => {
          putFunc(formData);
        },
      });
    } else {
      putFunc(formData);
    }
  };

  return (
    <>
      <ReusableModal isOpen={isOpen} onClose={onClose} width='520px'>
        <ModalHeader title='회원정보' onClose={onClose} />

        <div className='modal_body'>
          <div className='input_group'>
            <span>학교명</span>
            <SelectBox
              control={form.control}
              name='schoolList.0.schoolOid'
              placeholder='학교를 선택해주세요.'
              list={data.schoolList.map((school) => ({
                value: String(school.oid),
                label:
                  school.schoolName +
                  (school.adminWaitingYn === 'Y'
                    ? ' (관리자 승인 대기)'
                    : school.approvedYn === 'N'
                      ? ' (승인 대기)'
                      : school.adminYn === 'Y'
                        ? ' (정)'
                        : ' (부)'),
              }))}
            />
            {/* <input
              type='text'
              className='my_input'
              value={data.schoolName}
              disabled
            /> */}
          </div>
          {/* <div className='input_group'>
            <span>사업자번호</span>
            <input
              type='text'
              className='my_input'
              {...form.register('schoolList.0.businessNum')}
              disabled
            />
          </div> */}
          <div className='input_group'>
            <span>비밀번호</span>
            <input
              type='password'
              className='my_input'
              placeholder='변경하는 경우에만 입력하세요.'
              {...form.register('password')}
            />
          </div>
          <div className='input_group'>
            <span>이메일</span>
            <input
              type='text'
              className='my_input'
              {...form.register('email')}
            />
          </div>
          <div className='input_group'>
            <span>권한</span>
            <div className='radio_wrap'>
              <div className='radio_group'>
                <input
                  type='radio'
                  id='op1'
                  name='options1'
                  checked={adminYn === 'N'}
                  onClick={() => form.setValue('schoolList.0.adminYn', 'N')}
                />
                <label htmlFor='op1'>선생님(부)</label>
              </div>

              <div className='radio_group'>
                <input
                  type='radio'
                  id='op2'
                  name='options1'
                  checked={adminYn === 'Y'}
                  onClick={() => form.setValue('schoolList.0.adminYn', 'Y')}
                />
                <label htmlFor='op2'>선생님(정)</label>
              </div>
            </div>
          </div>
          <div className='input_group'>
            <span>메모</span>
            <div className='textarea_wrap'>
              <textarea
                placeholder='메모를 입력해주세요.'
                className='my_textarea mh-123px'
                {...form.register('adminMemo')}
              />
            </div>
          </div>
          <div className='flex_end g-10px'>
            <TotalBtn
              btnText='취소'
              className='line w-92px h-46px'
              onClick={onClose}
            />
            <TotalBtn
              btnText='저장'
              className='color1 color1_2 w-92px h-46px'
              onClick={form.handleSubmit(onSubmit)}
            />
          </div>
        </div>
      </ReusableModal>
    </>
  );
};

export default UserModifyModal;
