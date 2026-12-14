import { useFormContext } from 'react-hook-form';
import InputBtnGroup from '../../../../common/components/basic/InputBtnGroup';
import SelectBox from '../../../../common/components/basic/SelectBox';
import TextInputGroup from '../../../../common/components/basic/TextInputGroup';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import { useDaumPostcode } from '../../../../common/hooks/useDaumPostCode';
import useGoToNavigation from '../../../../common/hooks/useGoToNavigation';
import { useModal } from '../../../../common/hooks/useModal';
import { PostAuthSignUpApiForm } from '../../../../interface/auth';
import FindSchoolModal from '../../mod/FindSchoolModal';

const AuthComponent = ({
  onSubmit,
  id,
  password,
  flag,
  setFlag,
}: {
  onSubmit: (data: PostAuthSignUpApiForm) => void;
  id: string;
  password: string;
  flag: string;
  setFlag: (flag: string) => void;
}) => {
  const { goToNavigation } = useGoToNavigation();
  const { handleModal, resetModal } = useModal();

  const { handleSubmit, setValue, control, watch, register } =
    useFormContext<PostAuthSignUpApiForm>();

  const handleGoBack = () => goToNavigation('login', {}, false);

  const handleFindSchool = () => {
    handleModal({
      isOpen: true,
      title: '학교 검색',
      subTitle: '반드시 천사일지를 사용할 현재 근무 학교를 검색해 주세요.',
      width: '740px',
      contents: (
        <FindSchoolModal
          setValue={setValue}
          select={(school, dataflag) => {
            if (dataflag === 'Y') {
              // setFlag('true');
              setFlag('false');
            } else if (dataflag === 'N') {
              setFlag('false');
            } else {
              setFlag('');
            }
            setValue('schoolName', school.schoolName);
            setValue('schoolOid', school.oid);
            setValue('businessNumber', school.businessNum);
            setValue('zip', school.zip);
            setValue('addr1', school.addr1);
            setValue('addr2', school.addr2);
            setValue('type', school.type);

            // 기존 schoolSubList 무시하고 덧씌움
            if (school.type === 'A') {
              setValue('subList', school.schoolSub);
              setValue('schoolSubList', school.schoolSub); // 새로 초기화
            } else {
              setValue('subList', []);
              setValue('schoolSubList', [school.type]);
            }
            resetModal(1);
          }}
          schoolName={watch('schoolName')}
          id={id}
          password={password}
        />
      ),
      depth: 1,
      type: '',
    });
  };

  const handleDaumPost = useDaumPostcode({
    setValue: setValue,
    postalCodeField: 'zip',
    addressField: 'addr1',
  });

  // ✅ 체크박스 토글 시 subList 관리
  const handleToggleSub = (sub: string) => {
    const current = watch('schoolSubList') || [];
    if (current.includes(sub)) {
      setValue(
        'schoolSubList',
        current.filter((item) => item !== sub),
      );
    } else {
      setValue('schoolSubList', [...current, sub]);
    }
  };

  const subList = watch('subList') || [];
  const selectedSubList = watch('schoolSubList') || [];

  const onError = (errors: any) => {
    if (errors.privacyAgree) {
      handleModal({
        isOpen: true,
        title: '알림',
        contents: '개인정보 수집·이용에 동의해주세요.',
        type: 'alert',
      });
    }
  };
  return (
    <form onSubmit={handleSubmit(onSubmit, onError)}>
      <h3 className='title underline mb-22px'>학교 정보 입력</h3>
      <InputBtnGroup
        control={control}
        name='schoolName'
        labeltext='학교명'
        Placeholder='학교명을 검색해주세요.'
        requiredShow
        btnText='검색'
        btnClass='color2'
        disabled={true}
        onClick={handleFindSchool}
        secondText='학교 검색 시 주소를 꼭 확인해주세요.(동명이교 주의)'
      />

      {/* <TextInputGroup
        control={control}
        name='businessNumber'
        labeltext='사업자번호'
        requiredShow
        disabled={true}
      /> */}

      <div className='input_group'>
        <span>
          학교급<span className='required'>*</span>
        </span>
        <SelectBox
          control={control}
          name='type'
          list={[
            { label: '선택', value: '' },
            { label: '병설', value: 'A' },
            { label: '유치원', value: 'K' },
            { label: '초등학교', value: 'E' },
            { label: '중학교', value: 'M' },
            { label: '고등학교', value: 'H' },
            { label: '특수학교', value: 'S' },
            { label: '사업체', value: 'C' },
          ]}
          disabled={true}
        />

        {watch('type') === 'A' && (
          <div className='checkbox_wrap'>
            {subList.includes('K') && (
              <div className='checkbox_group'>
                <input
                  type='checkbox'
                  className='my_checkbox'
                  id='op1'
                  checked={selectedSubList.includes('K')}
                  onChange={() => handleToggleSub('K')}
                />
                <label htmlFor='op1' className='login_label'>
                  유치원
                </label>
              </div>
            )}
            {subList.includes('E') && (
              <div className='checkbox_group'>
                <input
                  type='checkbox'
                  className='my_checkbox'
                  id='op2'
                  checked={selectedSubList.includes('E')}
                  onChange={() => handleToggleSub('E')}
                />
                <label htmlFor='op2' className='login_label'>
                  초등학교
                </label>
              </div>
            )}
            {subList.includes('M') && (
              <div className='checkbox_group'>
                <input
                  type='checkbox'
                  className='my_checkbox'
                  id='op3'
                  checked={selectedSubList.includes('M')}
                  onChange={() => handleToggleSub('M')}
                />
                <label htmlFor='op3' className='login_label'>
                  중학교
                </label>
              </div>
            )}
            {subList.includes('H') && (
              <div className='checkbox_group'>
                <input
                  type='checkbox'
                  className='my_checkbox'
                  id='op4'
                  checked={selectedSubList.includes('H')}
                  onChange={() => handleToggleSub('H')}
                />
                <label htmlFor='op4' className='login_label'>
                  고등학교
                </label>
              </div>
            )}
            {subList.includes('S') && (
              <div className='checkbox_group'>
                <input
                  type='checkbox'
                  className='my_checkbox'
                  id='op5'
                  checked={selectedSubList.includes('M')}
                  onChange={() => handleToggleSub('M')}
                />
                <label htmlFor='op5' className='login_label'>
                  특수학교
                </label>
              </div>
            )}
            {subList.includes('C') && (
              <div className='checkbox_group'>
                <input
                  type='checkbox'
                  className='my_checkbox'
                  id='op6'
                  checked={selectedSubList.includes('M')}
                  onChange={() => handleToggleSub('M')}
                />
                <label htmlFor='op6' className='login_label'>
                  사업체
                </label>
              </div>
            )}
          </div>
        )}
      </div>

      <div className='input_group'>
        <span>
          주소<span className='required'>*</span>
        </span>
        <div className='input_btn_group'>
          <input
            type='text'
            className='my_input postal_code'
            placeholder='우편번호'
            value={watch('zip') || ''}
            disabled
          />
          <input
            type='text'
            className='my_input'
            placeholder='주소를 검색해주세요.'
            value={watch('addr1') || ''}
            disabled
          />
          <button
            type='button'
            className='input_btn color2'
            onClick={handleDaumPost}
          >
            검색
          </button>
        </div>
        <input
          type='text'
          className='my_input mt-10px'
          placeholder='상세주소를 입력해주세요.'
          {...register('addr2')}
        />
      </div>

      <TextInputGroup
        control={control}
        name='roomTel'
        labeltext='보건실 연락처'
        Placeholder='보건실 연락처를 입력해주세요.'
        className='mt-25px'
      />

      <div className='checkbox_group privacy_wrap_re mt-25px mb-25px'>
        <input
          type='checkbox'
          className='my_checkbox'
          id='privacyagree'
          onChange={(e) => {
            if (e.target.checked) {
              setValue('privacyAgreeYn', 'Y');
            } else {
              setValue('privacyAgreeYn', 'N');
            }
          }}
        />
        <label htmlFor='privacyagree' className='login_label'>
          <a
            href='#'
            onClick={(e) => {
              e.preventDefault();
              window.open(
                import.meta.env.VITE_URL_PATH + '/privacy',
                'privacyPopup',
                'width=600,height=800,scrollbars=yes',
              );
            }}
          >
            개인정보처리방침
          </a>
          에 따른 개인정보 수집 및 활동에 동의합니다.
          <br />
          <a
            href='#'
            onClick={(e) => {
              e.preventDefault();
              window.open(
                import.meta.env.VITE_URL_PATH + '/privacy',
                'privacyPopup',
                'width=600,height=800,scrollbars=yes',
              );
            }}
          >
            (상세보기)
          </a>
        </label>
      </div>

      <div className='guide_text_wrap mb-30px'>
        <div className='guide_icon'></div>
        <p>허위 등록으로 적발될 경우 처벌 받을 수 있습니다.</p>
      </div>

      <div className='bottom_btns_wrap'>
        <TotalBtn className='line' btnText='돌아가기' onClick={handleGoBack} />
        <TotalBtn
          className='color1'
          btnText={`사용자 ${flag === 'true' ? '인증' : '등록'}`}
          onClick={handleSubmit(onSubmit, onError)}
          disabled={flag === ''}
        />
      </div>
    </form>
  );
};

export default AuthComponent;
