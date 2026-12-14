import { useAtom, useAtomValue, useSetAtom } from 'jotai';
import { useEffect, useState } from 'react';
import { Tab, Tabs } from 'react-bootstrap';
import { FormProvider, useForm } from 'react-hook-form';
import InputBtnGroup from '../../../../common/components/basic/InputBtnGroup';
import PwInputGroup from '../../../../common/components/basic/PwInputGroup';
import SelectBox from '../../../../common/components/basic/SelectBox';
import TextInputGroup from '../../../../common/components/basic/TextInputGroup';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import { useDaumPostcode } from '../../../../common/hooks/useDaumPostCode';
import { useModal } from '../../../../common/hooks/useModal';
import { jwtInfo, schoolInfo } from '../../../../common/state';
import { useGetMemberOid } from '../../../../hooks/member/useGetMemberOid';
import {
  defaultPatchMemberOidApiForm,
  GetMemberOidFormSchoolList,
  PatchMemberOidApiForm,
  PatchMemberOidSchoolApiForm,
} from '../../../../interface/member';
import FindSchoolModal from '../../../login/mod/FindSchoolModal';
import SignatureModal from '../mod/SignatureModal';
import WithDrawModal from '../mod/WithDrawModal';
import { usePatchMemberOidSchool } from '../../../../hooks/member/usePatchMemberOidSchool';
import { usePostMemberOidSchoolOut } from '../../../../hooks/member/usePostMemberOidSchoolOut';
import { usePostMemberOidSchool } from '../../../../hooks/member/usePostMemberOidSchool';
import { usePatchMemberOid } from '../../../../hooks/member/usePatchMemberOid';
import { usePostAuthReissue } from '../../../../hooks/auth/usePostAuthReissue';
import ResearchLogModal from '../mod/ResearchLogModal';
import AuthModal from '../mod/AuthModal';

const resetData = {
  schoolName: '',
  schoolOid: null,
  businessNum: '',
  zip: '',
  addr1: '',
  addr2: '',
  schoolType: '',
  roomTel: '',
  subList: [],
  schoolSubList: [],
};

const MyList = () => {
  const [jwt, setJwt] = useAtom(jwtInfo);
  const setSchool = useSetAtom(schoolInfo);

  const { handleModal, resetModal } = useModal();

  const [activeBigTab, setActiveBigTab] = useState<any>('학교 정보 입력');
  const [activeTab, setActiveTab] = useState<string>('');
  const [isManualAdd, setIsManualAdd] = useState(false); // ✅ 추가
  const [flagYn, setFlagYn] = useState<string>('');
  const [isExpanded, setIsExpanded] = useState(false); // 안내문구 접기/펼치기 상태

  // 🚀 학교 정보 저장 에러 메시지 상태
  const [schoolInfoError, setSchoolInfoError] = useState<string>('');

  // 학교 정보 입력
  const schoolInfoForm = useForm<PatchMemberOidSchoolApiForm>();
  // 내 정보 확인
  const myInfoForm = useForm<PatchMemberOidApiForm>({
    defaultValues: defaultPatchMemberOidApiForm,
  });

  const { data: getMemberOid, refetch: refetchMemberOid } = useGetMemberOid(
    Number(jwt?.['1004IlgUserOid']),
  );
  // 소속 학교 정보 수정
  const { mutate: patchMemberOidSchool } = usePatchMemberOidSchool({
    onError: (message) => {
      setSchoolInfoError(message); // 백엔드 에러 메시지를 화면에 표시
    },
    onSuccess: () => {
      setSchoolInfoError(''); // 성공 시 에러 메시지 초기화
    },
  });
  // 소속 학교 추가
  const { mutate: postMemberOidSchool } = usePostMemberOidSchool({
    onError: (message) => {
      setSchoolInfoError(message); // 백엔드 에러 메시지를 화면에 표시
    },
    onSuccess: () => {
      setSchoolInfoError(''); // 성공 시 에러 메시지 초기화
    },
  });
  // 학교 대기 처리(떠나기)
  const { mutate: postMemberOidSchoolOut } = usePostMemberOidSchoolOut();
  // 유저 정보 수정
  const { mutate: patchMemberOid } = usePatchMemberOid();
  // jwt 토큰 갱신
  const { mutate: postAuthReissue } = usePostAuthReissue();

  useEffect(() => {
    if (!getMemberOid) return;

    // ✅ 사용자가 +로 수동 초기화한 경우는 자동 선택 막기
    if (isManualAdd) return;

    // ✅ 학교가 0개면 무조건 수동 추가 모드
    if (!getMemberOid.schoolList?.length) {
      setIsManualAdd(true);
      setActiveTab('');
      setFlagYn('');
      schoolInfoForm.reset(resetData);
      return;
    }

    // activeTab이 비어있을 때 첫 번째 학교를 자동 선택
    if (activeTab === '' && getMemberOid.schoolList?.length > 0) {
      const firstSchool = getMemberOid.schoolList[0];
      setActiveTab(firstSchool.oid?.toString() || '');

      // schoolInfoForm 초기 세팅
      schoolInfoForm.reset({
        schoolName: firstSchool.name,
        schoolOid: firstSchool.oid,
        businessNum: firstSchool.businessNum,
        zip: firstSchool.zip,
        addr1: firstSchool.addr1,
        addr2: firstSchool.addr2,
        schoolType: firstSchool.schoolType,
        roomTel: firstSchool.roomTel,
        subList: firstSchool.schoolSubOriginList,
        schoolSubList: firstSchool.schoolSubList,
        beforeSchoolOid: null,
      });
      return;
    }

    setFlagYn('N');
    // activeTab이 이미 선택된 상태라면 해당 학교로 세팅
    const selectedSchool = getMemberOid.schoolList?.find(
      (school: GetMemberOidFormSchoolList) =>
        school.oid?.toString() === activeTab,
    );

    if (selectedSchool) {
      schoolInfoForm.reset({
        schoolName: selectedSchool.name,
        schoolOid: selectedSchool.oid,
        businessNum: selectedSchool.businessNum,
        zip: selectedSchool.zip,
        addr1: selectedSchool.addr1,
        addr2: selectedSchool.addr2,
        schoolType: selectedSchool.schoolType,
        roomTel: selectedSchool.roomTel,
        subList: selectedSchool.schoolSubOriginList,
        schoolSubList: selectedSchool.schoolSubList,
      });
    }
  }, [activeTab, getMemberOid, schoolInfoForm, isManualAdd]);

  // jwt가 나중에 로딩될 경우를 대비
  useEffect(() => {
    if (!getMemberOid) return;

    myInfoForm.reset({
      name: getMemberOid.name || '',
      mobilePhone: getMemberOid.mobilePhone || '',
      email: getMemberOid.email || '',
      newPassword: '',
      newPassword2: '',
    });
  }, [getMemberOid, myInfoForm]);

  // 🚀 학교명이 변경되면 에러 메시지 초기화
  useEffect(() => {
    const subscription = schoolInfoForm.watch((value, { name }) => {
      if (name === 'schoolName' && schoolInfoError) {
        setSchoolInfoError('');
      }
    });
    return () => subscription.unsubscribe();
  }, [schoolInfoForm, schoolInfoError]);

  // 학교찾기 + 주소찾기 로직
  const handleFindSchool = () => {
    handleModal({
      isOpen: true,
      title: '학교 검색',
      subTitle: '반드시 천사일지를 사용할 현재 근무 학교를 검색해 주세요.',
      width: '740px',
      contents: (
        <FindSchoolModal
          setValue={schoolInfoForm.setValue}
          select={(school, flag) => {
            if (flag) {
              // setFlag(flag);
              setFlagYn('N');
            }
            schoolInfoForm.setValue('schoolName', school.schoolName);
            schoolInfoForm.setValue('schoolOid', school.oid);
            schoolInfoForm.setValue('businessNum', school.businessNum);
            schoolInfoForm.setValue('zip', school.zip);
            schoolInfoForm.setValue('addr1', school.addr1);
            schoolInfoForm.setValue('addr2', school.addr2);
            schoolInfoForm.setValue('schoolType', school.type);

            // 검색으로 선택된 학교와 현재 학교가 다를 경우
            if (activeTab !== school.oid.toString()) {
              schoolInfoForm.setValue('beforeSchoolOid', Number(activeTab));
            }

            // 기존 schoolSubList 무시하고 덧씌움
            if (school.type === 'A') {
              schoolInfoForm.setValue('subList', school.schoolSub);
              schoolInfoForm.setValue('schoolSubList', school.schoolSub); // 새로 초기화
            } else {
              schoolInfoForm.setValue('subList', []);
              schoolInfoForm.setValue('schoolSubList', [school.type]);
            }
            resetModal(1);
          }}
          schoolName={schoolInfoForm.watch('schoolName')}
          id='hello'
          password='world'
        />
      ),
      depth: 1,
      type: '',
    });
  };
  const handleDaumPost = useDaumPostcode({
    setValue: schoolInfoForm.setValue,
    postalCodeField: 'postCode',
    addressField: 'address',
  });

  const onClickDaumPost = async () => {
    const result = (await handleDaumPost()) as any; // ⭐ 리턴값 받음
    // ⭐ 필요하면 여기서도 수동으로 setValue 추가 가능
    schoolInfoForm.setValue('zip', result.postCode);
    schoolInfoForm.setValue('addr1', result.address);
  };

  // 학교 대기 처리
  const handlePostMemberOidSchoolOut = () => {
    handleModal({
      isOpen: true,
      title: '확인',
      contents: '해당 학교를 학교대기 처리하시겠습니까?',
      type: 'select',
      callback: () => {
        postMemberOidSchoolOut(
          {
            oid: getMemberOid?.oid || null,
            schoolOid: schoolInfoForm.getValues('schoolOid') || null,
          },
          {
            onSuccess: (res) => {
              if (String(res?.data?.code) === '0000' && res?.status === 200) {
                // 학교대기 성공 후 첫 번째 학교로 재선택
                const remainingSchools = getMemberOid.schoolList?.filter(
                  (s: any) => s.oid !== schoolInfoForm.getValues('schoolOid'),
                );

                if (remainingSchools && remainingSchools.length > 0) {
                  const firstSchool = remainingSchools[0];
                  setActiveTab(firstSchool.oid?.toString() || '');
                  schoolInfoForm.reset({
                    schoolName: firstSchool.name,
                    schoolOid: firstSchool.oid,
                    businessNum: firstSchool.businessNum,
                    zip: firstSchool.zip,
                    addr1: firstSchool.addr1,
                    addr2: firstSchool.addr2,
                    schoolType: firstSchool.schoolType,
                    roomTel: firstSchool.roomTel,
                    subList: firstSchool.schoolSubOriginList,
                    schoolSubList: firstSchool.schoolSubList,
                    beforeSchoolOid: null,
                  });
                } else {
                  // 남은 학교가 없으면 초기화
                  setActiveTab('');
                  schoolInfoForm.reset(resetData);
                  localStorage.removeItem('schoolOid');
                  localStorage.removeItem('schoolSub');
                  setJwt((prev: any) => ({
                    ...prev,
                    schoolList: [],
                  }));
                  setSchool(null);
                }

                postAuthReissue();
                setIsManualAdd(false); // 수동 추가 상태 초기화
              }
            },
          },
        );
      },
    });
  };

  const schoolInfoOnSubmit = (data: PatchMemberOidSchoolApiForm) => {
    // 에러 메시지 초기화
    setSchoolInfoError('');

    if (isManualAdd) {
      if (getMemberOid.schoolList?.length >= 5) {
        setSchoolInfoError('소속 학교는 최대 5개까지 등록 가능합니다.');
        return;
      }
      if (flagYn === '') {
        setSchoolInfoError('선택할 수 있는 학교를 지정해주세요.');
        return;
      } else if (flagYn === 'N') {
        handleModal({
          isOpen: true,
          title: '확인',
          contents: '해당 학교 정보로 추가하시겠습니까??',
          type: 'select',
          callback: () => {
            postMemberOidSchool(
              { ...data, oid: getMemberOid?.oid },
              {
                onSuccess: (res) => {
                  if (
                    String(res?.data?.code) === '0000' &&
                    res?.status === 200
                  ) {
                    handleModal({
                      isOpen: true,
                      contents:
                        res?.data?.result?.approvedYn === 'Y'
                          ? '학교가 성공적으로 추가되었습니다.'
                          : '학교 추가 신청 완료되었습니다.\n승인 후 사용 가능합니다.',
                      type: 'alert',
                      depth: 3,
                      closeAction: () => {
                        setActiveTab(
                          res?.data?.result?.schoolOid?.toString() || '',
                        );
                        postAuthReissue();
                        setIsManualAdd(false); // ✅ 추가
                      },
                    });
                  }
                },
              },
            );
            schoolInfoForm.reset(resetData);
          },
        });
      } else if (flagYn === 'Y') {
        handleModal({
          isOpen: true,
          title: '계정 확인',
          width: '500px',
          contents: (
            <AuthModal
              data={data}
              oid={getMemberOid?.oid}
              type='POST'
              setActiveTab={setActiveTab}
              setIsManualAdd={setIsManualAdd}
            />
          ),
          type: '',
        });
      }
    } else {
      if (flagYn === '') {
        setSchoolInfoError('선택할 수 있는 학교를 지정해주세요.');
        return;
      } else if (flagYn === 'N') {
        handleModal({
          isOpen: true,
          title: '확인',
          contents: '해당 학교 정보로 수정하시겠습니까?',
          type: 'select',
          callback: () => {
            patchMemberOidSchool(
              { ...data, oid: getMemberOid?.oid },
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
                  }
                },
              },
            );
          },
        });
      } else if (flagYn === 'Y') {
        handleModal({
          isOpen: true,
          title: '계정 확인',
          width: '500px',
          contents: (
            <AuthModal
              data={data}
              oid={getMemberOid?.oid}
              type='PATCH'
              setActiveTab={setActiveTab}
              setIsManualAdd={setIsManualAdd}
            />
          ),
          type: '',
        });
      }
    }
  };

  /**
   * @description 내 정보 영역
   */

  const handleWithDrawModal = () => {
    handleModal({
      isOpen: true,
      title: '확인',
      contents: '천사일지 사용해지를 하시겠습니까?',
      type: 'select',
      callback: () => {
        handleModal({
          isOpen: true,
          title: '선생님의 피드백을 듣고 싶습니다.',
          width: '520px',
          contents: <WithDrawModal oid={getMemberOid?.oid} />,
          type: '',
          depth: 2,
        });
      },
    });
  };

  const myInfoOnSubmit = (data: PatchMemberOidApiForm) => {
    if (
      !data.newPassword ||
      !data.newPassword2 ||
      !data?.name ||
      !data?.mobilePhone ||
      !data?.email
    ) {
      handleModal({
        isOpen: true,
        title: '내 정보 관리',
        contents: '모든 정보를 작성해주세요.',
        type: 'alert',
      });
      return;
    }
    if (data.newPassword?.trim() !== data.newPassword2?.trim()) {
      handleModal({
        isOpen: true,
        title: '내 정보 관리',
        contents: '비밀번호와 비밀번호 확인이\n 일치하지 않습니다.',
        type: 'alert',
      });
      return;
    }
    patchMemberOid({
      oid: getMemberOid?.oid || null,
      name: data.name,
      mobilePhone: data.mobilePhone,
      email: data.email,
      newPassword: data.newPassword,
      newPassword2: data.newPassword2,
    });
  };

  // ✅ 체크박스 토글 시 subList 관리
  const handleToggleSub = (sub: string) => {
    const current = schoolInfoForm?.watch('schoolSubList') || [];
    if (current.includes(sub)) {
      schoolInfoForm.setValue(
        'schoolSubList',
        current.filter((item: string) => item !== sub),
      );
    } else {
      schoolInfoForm.setValue('schoolSubList', [...current, sub]);
    }
  };

  const subList = schoolInfoForm?.watch('subList') || [];
  const selectedSubList = schoolInfoForm?.watch('schoolSubList') || [];

  const [researchLogModalOpen, setResearchLogModalOpen] = useState(false);
  const [signatureModalOpen, setSignatureModalOpen] = useState(false);

  return (
    <>
      {researchLogModalOpen && (
        <ResearchLogModal
          oid={getMemberOid?.oid}
          isOpen={researchLogModalOpen}
          onClose={() => setResearchLogModalOpen(false)}
        />
      )}
      {signatureModalOpen && (
        <SignatureModal
          id={String(getMemberOid?.oid)}
          isOpen={true}
          onClose={() => setSignatureModalOpen(false)}
        />
      )}
      <main className='myinfo_wrap'>
        <div className='myinfo_contents_wrap w-800px'>
          <div className='logo_wrap'>
            <img
              alt='logo'
              src={`${import.meta.env.VITE_URL_PATH}/assets/icons/logo.svg`}
              className='intro_logo_img'
            />
            <span>학교 보건 기록 시스템</span>
          </div>
          <div className='myinfo_contents'>
            <h2>내 정보 확인</h2>
            <Tabs
              defaultActiveKey='학교 정보 입력'
              className='my_main_tabs'
              activeKey={activeBigTab}
              onSelect={(k) => setActiveBigTab(k)}
            >
              <Tab eventKey='학교 정보 입력' title='학교 정보 입력'>
                <p className='tab_sub_guide_text'>
                  소속된 학교를 선택하면, 해당 학교의 정보가 표시됩니다.
                </p>
                <article className='mini_tabs_wrap'>
                  {isManualAdd && (
                    <div
                      className='new_school_notice'
                      style={{
                        backgroundColor: '#fff3cd',
                        border: '1px solid #ffeaa7',
                        borderRadius: '4px',
                        padding: '12px 16px',
                        marginBottom: '0px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        width: '100%',
                        boxSizing: 'border-box',
                      }}
                    >
                      <div>
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            marginBottom: '4px',
                          }}
                        >
                          <span style={{ fontSize: '16px' }}>📝</span>
                          <span style={{ fontWeight: '600', color: '#856404' }}>
                            신규 학교 추가 중입니다
                          </span>
                        </div>
                        <div
                          style={{
                            color: '#856404',
                            fontSize: '14px',
                            marginLeft: '24px',
                          }}
                        >
                          아래 정보를 입력하고 저장을 해주세요
                        </div>
                      </div>
                      <button
                        type='button'
                        onClick={() => {
                          // 신규 학교 추가 취소 로직
                          setIsManualAdd(false);
                          setFlagYn('N');
                          // 데이터 재요청으로 처음 상태로 돌리기
                          refetchMemberOid();
                          // 첫 번째 학교로 탭 변경
                          if (getMemberOid?.schoolList?.length > 0) {
                            setActiveTab(
                              getMemberOid.schoolList[0].oid?.toString() || '',
                            );
                          }
                        }}
                        style={{
                          backgroundColor: '#dc3545',
                          color: 'white',
                          border: 'none',
                          borderRadius: '4px',
                          padding: '6px 12px',
                          fontSize: '14px',
                          fontWeight: '500',
                          cursor: 'pointer',
                          transition: 'background-color 0.2s',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = '#c82333';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = '#dc3545';
                        }}
                      >
                        추가 등록 취소
                      </button>
                    </div>
                  )}
                  {!isManualAdd && (
                    <>
                      <Tabs
                        className='my_info_tabs'
                        activeKey={activeTab}
                        onSelect={(key) => {
                          setActiveTab(key ?? '');
                          setIsManualAdd(false);
                          setFlagYn('N');
                        }}
                      >
                        {getMemberOid?.schoolList?.map(
                          (
                            school: GetMemberOidFormSchoolList,
                            index: number,
                          ) => (
                            <Tab
                              eventKey={school.oid?.toString()}
                              title={school.name}
                              key={school.oid}
                            />
                          ),
                        )}
                      </Tabs>
                      <button
                        className='tab_add_btn'
                        onClick={() => {
                          const schoolCount = getMemberOid?.schoolList?.length;

                          if (!schoolCount) {
                            handleFindSchool();
                            return;
                          }

                          handleModal({
                            isOpen: true,
                            type: 'select',
                            btnText: '학교 추가 등록',
                            btnText2: '취소',
                            title: '학교 추가 등록',
                            contents: (
                              <p>
                                <br />
                                학교를 추가로 등록합니다.
                                <br />
                                여러 학교에 근무하는 순회교사가 주로 사용하는
                                기능입니다.
                                <br />
                                <br />
                                학교를 추가하지 않고 근무교만 변경하려면
                                <br />
                                <b>[학교 변경]</b> 버튼을 눌러주세요.
                                <br />
                                <br />
                              </p>
                            ),
                            callback: () => {
                              if (schoolCount >= 5) {
                                handleModal({
                                  isOpen: true,
                                  contents:
                                    '소속 학교는 최대 5개까지 등록 가능합니다.',
                                  type: 'alert',
                                });
                                return;
                              }
                              setIsManualAdd(true); // ✅ 자동 선택 방지
                              setActiveTab('');
                              setFlagYn('');
                              schoolInfoForm.reset(resetData);
                            },
                          });
                        }}
                      >
                        +
                      </button>
                    </>
                  )}
                </article>

                {/* 🚀 승인 대기 메시지 - 학교 탭과 입력 필드 사이에 표시 */}
                {getMemberOid &&
                  getMemberOid?.schoolList?.find(
                    (school: any) => school.oid === Number(activeTab),
                  )?.approvedYn === 'N' && (
                    <div className='approval_waiting_message'>
                      <div className='approval_header'>
                        <p className='approval_title'>
                          <span className='highlight'>
                            {getMemberOid?.name}
                          </span>{' '}
                          선생님은 현재{' '}
                          <span className='status_badge'>
                            {getMemberOid?.schoolList?.find(
                              (school: any) => school.oid === Number(activeTab),
                            )?.adminWaitingYn === 'Y'
                              ? '관리자 승인 대기'
                              : '사용 대기'}
                          </span>{' '}
                          상태입니다 {!isExpanded && '...'}
                        </p>
                        <button
                          onClick={() => setIsExpanded(!isExpanded)}
                          className='toggle_button'
                        >
                          {isExpanded ? '접기' : '자세히보기'}
                        </button>
                      </div>

                      <div
                        className={`approval_details ${isExpanded ? 'expanded' : 'collapsed'}`}
                      >
                        <div className='approval_content'>
                          <p>
                            먼저 사용 중인 선생님께{' '}
                            <span className='step_highlight'>[접근 승인]</span>
                            을 받으신 후 이용하실 수 있습니다.
                            <br />
                            <br />
                            <strong>📋 승인 정보</strong>
                            <br />• <strong>승인자:</strong>{' '}
                            {getMemberOid?.schoolList?.find(
                              (school: any) => school.oid === Number(activeTab),
                            )?.adminName?.length
                              ? getMemberOid?.schoolList
                                  ?.find(
                                    (school: any) =>
                                      school.oid === Number(activeTab),
                                  )
                                  ?.adminName.join(', ') + ' 선생님'
                              : '관리자'}
                            <br />
                            <br />
                            <strong>🔧 승인 방법</strong>
                            <br />
                            {getMemberOid?.schoolList?.find(
                              (school: any) => school.oid === Number(activeTab),
                            )?.adminName?.length
                              ? getMemberOid?.schoolList
                                  ?.find(
                                    (school: any) =>
                                      school.oid === Number(activeTab),
                                  )
                                  ?.adminName.join(', ')
                              : '관리자'}{' '}
                            선생님의 화면에서
                            <br />
                            <span className='step_highlight'>
                              [메뉴 → 일지 사용자 현황 → 보건일지 사용 대기자
                              목록]
                            </span>{' '}
                            으로 이동
                            <br />→ 승인할 명단을 체크하고{' '}
                            <span className='step_highlight'>[승인]</span> 버튼
                            클릭
                            <br />
                            <br />
                            <strong>📞 대안 방법</strong>
                            <br />
                            {getMemberOid?.schoolList?.find(
                              (school: any) => school.oid === Number(activeTab),
                            )?.adminName?.length
                              ? getMemberOid?.schoolList
                                  ?.find(
                                    (school: any) =>
                                      school.oid === Number(activeTab),
                                  )
                                  ?.adminName.join(', ')
                              : '관리자'}{' '}
                            선생님의 부재로 승인이 어려운 경우,
                            <div className='contact_info'>
                              천사일지 고객센터{' '}
                              <span className='phone_number'>
                                010-5562-9844
                              </span>
                              로 문자 발송
                            </div>
                            근무 여부 확인 후 이용하실 수 있도록 조치해
                            드리겠습니다.
                            <div className='example_text'>
                              💬 문자 내용 예시: 승인 요청합니다. (충북 한국초)
                            </div>
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                <FormProvider {...schoolInfoForm}>
                  <InputBtnGroup
                    control={schoolInfoForm.control}
                    name='schoolName'
                    // labeltext={`${isManualAdd ? '신규 등록 학교명' : '학교명'}`}
                    className={isManualAdd ? 'new-school-label' : ''}
                    labeltext={'학교명'}
                    btnText={
                      getMemberOid?.schoolList?.length && !isManualAdd
                        ? '학교 변경'
                        : '검색'
                    }
                    btnClass='color1 h-46px'
                    inputClass='myinfo_input'
                    disabled
                    onClick={handleFindSchool}
                  />
                  {/* <TextInputGroup
                    control={schoolInfoForm.control}
                    name='businessNum'
                    // labeltext={`${isManualAdd === true ? '신규 사업자번호' : getMemberOid?.schoolList?.find((school: any) => school.oid === schoolInfoForm?.getValues('schoolOid'))?.approvedYn === 'Y' ? '소속 사업자번호' : '대기 사업자번호'}`}
                    labeltext={'사업자번호'}
                    inputClass='myinfo_input'
                    disabled
                  /> */}
                  <div className='input_group'>
                    <span>학교급</span>
                    <SelectBox
                      control={schoolInfoForm.control}
                      name='schoolType'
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
                      className='myinfo_input'
                    />
                    {schoolInfoForm?.watch('schoolType') === 'A' && (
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
                              checked={selectedSubList.includes('S')}
                              onChange={() => handleToggleSub('S')}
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
                              checked={selectedSubList.includes('C')}
                              onChange={() => handleToggleSub('C')}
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
                    <span>주소</span>
                    <div className='input_btn_group'>
                      <input
                        type='text'
                        className='my_input postal_code'
                        placeholder='우편번호'
                        {...schoolInfoForm.register('zip')}
                        disabled
                      />
                      <input
                        type='text'
                        className='my_input'
                        placeholder='주소를 검색해주세요.'
                        {...schoolInfoForm.register('addr1')}
                        disabled
                      />
                      <button
                        className='input_btn color1 h-46px'
                        onClick={onClickDaumPost}
                      >
                        검색
                      </button>
                    </div>
                    <input
                      type='text'
                      className='my_input mt-10px'
                      placeholder='상세주소를 입력해주세요.'
                      {...schoolInfoForm.register('addr2')}
                    />
                  </div>
                  <TextInputGroup
                    control={schoolInfoForm.control}
                    name='roomTel'
                    labeltext='보건실 연락처'
                    Placeholder='보건실 연락처를 입력해주세요.'
                    className='mb-25px'
                  />
                  <div className='guide_text_wrap mb-30px'>
                    <div className='guide_icon'></div>
                    <p>
                      학교 변경시 변경된 학교로 수정해주세요.
                      <br />
                      소속 학교가 없는 경우 ‘학교대기’를 선택해주세요.
                    </p>
                  </div>

                  {/* 🚀 학교 정보 에러 메시지 표시 - 버튼 바로 위 줄에 */}
                  {schoolInfoError && (
                    <div className='validation_error_message'>
                      {schoolInfoError}
                    </div>
                  )}

                  <div className='flex_end g-10px'>
                    {activeTab && (
                      <TotalBtn
                        btnText='학교 대기'
                        className='color2 w-100px h-46px'
                        onClick={handlePostMemberOidSchoolOut}
                      />
                    )}

                    <TotalBtn
                      btnText={flagYn === 'Y' ? '인증' : '저장'}
                      className='color1 w-100px h-46px'
                      onClick={schoolInfoForm.handleSubmit(schoolInfoOnSubmit)}
                      disabled={flagYn === ''}
                    />
                  </div>
                </FormProvider>
              </Tab>
              <Tab eventKey='내 정보 관리' title='내 정보 관리'>
                <FormProvider {...myInfoForm}>
                  <h3 className='title underline mt-20px mb-20px'>
                    내 정보 관리
                  </h3>
                  <div className='sec_1004bang_account_myinfo'>
                    <b>천사방ID</b>
                    <h5>{jwt?.loginId}</h5>
                  </div>
                  <TextInputGroup
                    control={myInfoForm.control}
                    name='name'
                    labeltext='성명'
                    disabled
                  />
                  <TextInputGroup
                    control={myInfoForm.control}
                    name='mobilePhone'
                    labeltext='연락처'
                  />
                  <TextInputGroup
                    control={myInfoForm.control}
                    name='email'
                    labeltext='이메일'
                  />
                  <PwInputGroup
                    control={myInfoForm.control}
                    name='newPassword'
                    pwLabelText='비밀번호 변경'
                  />
                  <PwInputGroup
                    control={myInfoForm.control}
                    name='newPassword2'
                    pwLabelText='비밀번호 확인'
                  />
                  <div className='input_group'>
                    <span>서명</span>
                    <TotalBtn
                      btnText='서명 등록'
                      className='color1 w-180px h-46px'
                      onClick={() => setSignatureModalOpen(true)}
                    />
                  </div>
                  <div className='input_group mb-30px'>
                    <span>로그인 기록 확인</span>
                    <TotalBtn
                      btnText='기록 보기'
                      className='color1 w-180px h-46px'
                      onClick={() => setResearchLogModalOpen(true)}
                    />
                  </div>
                  <div className='flex_end g-10px'>
                    <TotalBtn
                      btnText='천사일지 사용해지'
                      className='line w-150px h-46px'
                      onClick={handleWithDrawModal}
                    />
                    <TotalBtn
                      btnText='저장'
                      className='color1 w-100px h-46px'
                      onClick={myInfoForm.handleSubmit(myInfoOnSubmit)}
                    />
                  </div>
                </FormProvider>
              </Tab>
            </Tabs>
          </div>
        </div>
      </main>
    </>
  );
};

export default MyList;
