import { useForm } from 'react-hook-form';
import PwInputGroup from '../../../../common/components/basic/PwInputGroup';
import TextInputGroup from '../../../../common/components/basic/TextInputGroup';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import { usePostAuthOriginCheck } from '../../../../hooks/auth/usePostAuthOriginCheck';
import { usePostAuthReissue } from '../../../../hooks/auth/usePostAuthReissue';
import { usePatchMemberOidSchool } from '../../../../hooks/member/usePatchMemberOidSchool';
import { usePostMemberOidSchool } from '../../../../hooks/member/usePostMemberOidSchool';
import { PostAuthOriginCheckApiForm } from '../../../../interface/auth';
import { useModal } from '../../../../common/hooks/useModal';

const AuthModal = ({
  data,
  oid,
  type,
  setActiveTab,
  setIsManualAdd,
}: {
  data: any;
  oid: number | null;
  type: string;
  setActiveTab: (tab: string) => void;
  setIsManualAdd: (isManualAdd: boolean) => void;
}) => {
  const { resetModal } = useModal();

  const { control, handleSubmit } = useForm<PostAuthOriginCheckApiForm>();

  const { mutate: postAuthOriginCheck } = usePostAuthOriginCheck();

  // 소속 학교 추가
  const { mutate: postMemberOidSchool } = usePostMemberOidSchool();
  // 소속 학교 수정
  const { mutate: patchMemberOidSchool } = usePatchMemberOidSchool();

  // jwt 토큰 갱신
  const { mutate: postAuthReissue } = usePostAuthReissue();

  const onSubmit = (formData: PostAuthOriginCheckApiForm) => {
    postAuthOriginCheck(
      {
        id: formData.id,
        password: formData.password,
        schoolOid: data?.schoolOid,
      },
      {
        onSuccess: (res) => {
          if (String(res?.data?.code) === '0000' && res?.status === 200) {
            if (type === 'POST') {
              postMemberOidSchool(
                { ...data, oid: data?.oid },
                {
                  onSuccess: (res) => {
                    if (
                      String(res?.data?.code) === '0000' &&
                      res?.status === 200
                    ) {
                      setActiveTab(
                        res?.data?.result?.schoolOid?.toString() || '',
                      );
                      postAuthReissue();
                      setIsManualAdd(false); // ✅ 추가
                      resetModal(1);
                    }
                  },
                },
              );
            } else if (type === 'PATCH') {
              patchMemberOidSchool(
                { ...data, oid: oid },
                {
                  onSuccess: (res) => {
                    if (
                      String(res?.data?.code) === '0000' &&
                      res?.status === 200
                    ) {
                      setActiveTab(
                        res?.data?.result?.schoolOid?.toString() || '',
                      );
                      postAuthReissue();
                      resetModal(1);
                    }
                  },
                },
              );
            }
          }
        },
      },
    );
  };

  return (
    <>
      <div className='modal_body'>
        <div className='intro_contents_wrap'>
          <TextInputGroup
            control={control}
            name='id'
            className='mt-20px w-400px'
            labeltext='아이디'
            Placeholder='아이디를 입력해주세요.'
          />
          <PwInputGroup
            control={control}
            className='mb-30px w-400px'
            name='password'
            pwLabelText='비밀번호'
            placeholder='비밀번호를 입력해주세요.'
          />
          <TotalBtn
            btnText='인증'
            type='submit'
            onClick={handleSubmit(onSubmit)}
          />
          {/* <div className='checkbox_group mt-25px mb-25px'>
            <input
              type='checkbox'
              className='my_checkbox'
              id='autologin'
              checked={autoLogin}
              onChange={() => setAutoLogin(!autoLogin)}
            />
            <label htmlFor='autologin' className='login_label'>
              자동로그인
            </label>
          </div>
          <div className='find_wrap'>
            <button type='button' onClick={handleFindId}>
              아이디 찾기
            </button>
            <button type='button' onClick={handleFindPw}>
              비밀번호 찾기
            </button>
          </div> */}
        </div>
      </div>
    </>
  );
};

export default AuthModal;
