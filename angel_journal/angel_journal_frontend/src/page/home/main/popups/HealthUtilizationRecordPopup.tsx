import { useQueryClient } from '@tanstack/react-query';
import dayjs from 'dayjs';
import { useEffect, useRef, useState } from 'react';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import EmptyTr from '../../../../common/components/EmptyTr';
import { useExcelDownload } from '../../../../common/hooks/useExcelDownload';
import { useModal } from '../../../../common/hooks/useModal';
import { usePrint } from '../../../../common/hooks/usePrint';
import { formatTime } from '../../../../common/utils/formatTime';
import { maskName } from '../../../../common/utils/maskName';
import { useGetDiaryLogHistory } from '../../../../hooks/diary/useGetDiaryLogHistory';
import usePostDiaryLogCopyTreatmentFromHistory from '../../../../hooks/diary/usePostDiaryLogCopyTreatmentFromHistory';
import { useGetDiaryLogHistoryOrderNo } from '../../../../hooks/diary/useGetDiaryLogHistoryOrderNo';
import { usePatchExternalPersonOidHealth } from '../../../../hooks/external-person/usePatchExternalPersonOidHealth';
import { usePostHealthManagementMethod } from '../../../../hooks/health-management-method/usePostHealthManagementMethod';
import { usePostHealthRoomPass } from '../../../../hooks/health-room-pass/usePostHealthRoomPass';
import { usePatchStudentOidHealth } from '../../../../hooks/student/usePatchStudentOidHealth';
import { usePatchWorkerOidHealth } from '../../../../hooks/worker/usePatchWorkerOidHealth';
import {
  defaultGetDiaryLogHistoryApiForm,
  GetDiaryForm,
  GetDiaryLogHistorytreatmentHistory,
} from '../../../../interface/diary';
import { usePopup } from '../hooks/usePopup';
import HealthCenterCertificateModal from '../mod/HealthCenterCertificateModal';
import HealthManagementNoteModal from '../mod/HealthManagementNoteModal';
import PictureUploadPopup from './PictureUploadPopup';

const HealthUtilizationRecordPopup = ({
  onClose,
  patientOid,
  target,
  year = dayjs().year(),
  rows,
  callOid,
  zIndex,
  type,
}: {
  onClose: () => void;
  patientOid: number;
  target: string;
  year?: number;
  rows?: any;
  callOid?: number;
  zIndex?: number;
  type: 'popup1' | 'popup2' | 'popup3';
}) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  const [healthStatus, setHealthStatus] = useState(() => {
    // 로컬스토리지에서 건강상태 토글 상태 복원
    const savedHealthStatus = localStorage.getItem('healthStatusToggle');
    return savedHealthStatus === 'true';
  });

  const [healthStatusEdit, setHealthStatusEdit] = useState(false);
  const [healthMemo, setHealthMemo] = useState({
    healthMemo: '',
    caution: '',
  });

  const { popups, openPopup, closePopup } = usePopup();

  // 일지 hook 생성
  const { data: getDiaryLogHistory } = useGetDiaryLogHistory({
    ...defaultGetDiaryLogHistoryApiForm,
    patientOid: patientOid,
    target: target,
    year: year,
    limit: 1000,
    schoolOid: localStorage?.getItem('schoolOid') || null,
  });
  const { mutate: excelDownload } = useExcelDownload({
    apiName: 'getDiaryLogHistoryExcelApi',
    depth: 2,
    name: '보건이용기록',
    format: 'xlsx',
  });

  // 학생 건강상태/주의사항 수정
  const { mutate: patchStudentOidHealth } = usePatchStudentOidHealth();
  // 교직원 건강상태/주의사항 수정
  const { mutate: patchWorkerOidHealth } = usePatchWorkerOidHealth();
  // 외부학생/기타외부인 건강상태/주의사항 수정
  const { mutate: patchExternalPersonOidHealth } =
    usePatchExternalPersonOidHealth();

  // 보건실 이용 확인증 등록
  const { mutate: postHealthRoomPass } = usePostHealthRoomPass();
  // 건강관리 쪽지 등록
  const { mutate: postHealthManagementMethod } =
    usePostHealthManagementMethod();
  // 보건이용기록 → 선택한 일지로 처방 복사
  const { mutate: postCopyTreatmentFromHistory } =
    usePostDiaryLogCopyTreatmentFromHistory();

  useEffect(() => {
    if (getDiaryLogHistory) {
      setHealthMemo({
        healthMemo: getDiaryLogHistory.healthMemo || '',
        caution: getDiaryLogHistory.caution || '',
      });
    }
  }, [getDiaryLogHistory]);

  const handleHealthStatus = () => {
    if (healthStatusEdit || healthStatus) {
      setHealthStatus(false);
      setHealthStatusEdit(false);
      // 로컬스토리지에 토글 상태 저장
      localStorage.setItem('healthStatusToggle', 'false');

      return;
    }
    setHealthStatus(true);
    // 로컬스토리지에 토글 상태 저장
    localStorage.setItem('healthStatusToggle', 'true');
  };

  // 수정 모드 on
  const handleHealthStatusEdit = () => {
    setHealthStatusEdit(true);
    setHealthStatus(false);
    // 로컬스토리지에 토글 상태 저장 (편집 모드일 때는 토글 닫힘)
    localStorage.setItem('healthStatusToggle', 'false');
  };

  // 건강 상태 저장
  const handleHealthStatusEditSave = () => {
    // if (healthMemo.healthMemo === '' || healthMemo.caution === '') {
    //   handleModal({
    //     isOpen: true,
    //     contents: '건강상태와 주의사항을 모두 입력해주세요.',
    //     type: 'alert',
    //   });
    //   return;
    // }

    const commonStructure = {
      oid: patientOid,
      healthMemo: healthMemo.healthMemo,
      caution: healthMemo.caution,
    };
    const commonFunction = () => {
      setHealthStatusEdit(false);
      setHealthStatus(true);
      setHealthMemo({ healthMemo: '', caution: '' });
    };

    if (getDiaryLogHistory?.flag === 'S') {
      patchStudentOidHealth(commonStructure, {
        onSuccess: (res) => {
          if (String(res?.data?.code) === '0000' && res?.status === 200) {
            commonFunction();
            return;
          }
        },
      });
    } else if (getDiaryLogHistory?.flag === 'W') {
      patchWorkerOidHealth(commonStructure, {
        onSuccess: (res) => {
          if (String(res?.data?.code) === '0000' && res?.status === 200) {
            commonFunction();
            return;
          }
        },
      });
    } else {
      patchExternalPersonOidHealth(commonStructure, {
        onSuccess: (res) => {
          if (String(res?.data?.code) === '0000' && res?.status === 200) {
            commonFunction();
            return;
          }
        },
      });
    }
  };

  // 처치 및 처방 변경 확인 모달 표시
  const showTreatmentChangeModal = (
    item: GetDiaryLogHistorytreatmentHistory,
    parsedData: any,
    currentTreatment: string,
    savedCertificateKey: string,
    onConfirm: () => void,
  ) => {
    handleModal({
      isOpen: true,
      width: '350px',
      className: 'border_none',
      title: '처치 및 처방 변경 알림',
      contents: (
        <div style={{ padding: '10px' }}>
          <p style={{ lineHeight: '1.6', marginBottom: '16px' }}>
            처치 및 처방이 수정되었습니다.
            <br />
            '보건이용기록'의 처치 및 처방으로 변경하시겠습니까?
          </p>
          <div
            style={{ marginBottom: '20px', fontSize: '14px', color: '#666' }}
          >
            <p>
              <strong>[예]</strong> 보건이용기록의 처치 및 처방으로 변경
            </p>
            <p>
              <strong>[아니오]</strong> 기존 입실증 내용 유지
            </p>
          </div>
          <div
            className='flex_row_center'
            style={{ gap: '10px', justifyContent: 'center' }}
          >
            <TotalBtn
              btnText='예'
              className='color1 w-100px h-38px'
              onClick={() => {
                // 보건이용기록의 처치 및 처방으로 업데이트
                const baseData = parsedData?.formData || {
                  ...item?.healthRoomPass,
                  treatment: currentTreatment,
                  symptom: item?.symptoms || '',
                };

                const updatedData = {
                  ...baseData,
                  treatment: currentTreatment,
                  symptom: item?.symptoms || '',
                };

                const saveData = {
                  formData: updatedData,
                  initialDiaryData: {
                    symptom: item?.symptoms || '',
                    treatment: currentTreatment,
                  },
                  timestamp: Date.now(),
                };
                localStorage.setItem(
                  savedCertificateKey,
                  JSON.stringify(saveData),
                );

                handleModal({ isOpen: false, contents: '', type: '' });
                onConfirm();
              }}
            />
            <TotalBtn
              btnText='아니오'
              className='line w-100px h-38px'
              onClick={() => {
                handleModal({ isOpen: false, contents: '', type: '' });
                onConfirm();
              }}
            />
          </div>
        </div>
      ),
      type: '',
    });
  };

  // 처치 및 처방 변경 확인 처리
  const checkTreatmentChanges = (
    item: GetDiaryLogHistorytreatmentHistory,
    onConfirm: () => void,
  ) => {
    const savedCertificateKey = `healthCertificate_${item?.oid}`;
    const savedData = localStorage.getItem(savedCertificateKey);

    // console.log('=== 입실증 데이터 확인 ===');
    // console.log('저장 키:', savedCertificateKey);
    // console.log('저장된 데이터 존재:', !!savedData);

    // 현재 보건이용기록의 처치 및 처방
    const currentTreatment = item?.treatments || '';
    // console.log('현재 보건이용기록 처치:', currentTreatment);

    if (savedData) {
      // 이전에 입실증을 수정한 적이 있는 경우
      const parsedData = JSON.parse(savedData);
      const savedTreatment = parsedData.formData?.treatment || '';

      // 디버깅용 로그
      // console.log('=== 처치 및 처방 비교 (저장된 데이터 있음) ===');
      // console.log('저장된 처치:', savedTreatment);
      // console.log('현재 처치:', currentTreatment);
      // console.log('다른가?', savedTreatment !== currentTreatment);

      if (savedTreatment !== currentTreatment) {
        onConfirm();
        // 처치 및 처방이 다르면 확인 모달 표시
        // showTreatmentChangeModal(
        //   item,
        //   parsedData,
        //   currentTreatment,
        //   savedCertificateKey,
        //   onConfirm,
        // );
        return;
      }
    } else {
      // 처음 입실증을 여는 경우 - 입실증 기본값과 보건이용기록 비교
      const defaultTreatment = item?.healthRoomPass?.treatment || '';

      // console.log('=== 처치 및 처방 비교 (처음 열기) ===');
      // console.log('입실증 기본 처치:', defaultTreatment);
      // console.log('현재 보건이용기록 처치:', currentTreatment);
      // console.log('다른가?', defaultTreatment !== currentTreatment);

      if (defaultTreatment !== currentTreatment && currentTreatment) {
        onConfirm();
        // 보건이용기록에 처치가 있고, 입실증 기본값과 다르면 확인 모달 표시
        // showTreatmentChangeModal(
        //   item,
        //   null,
        //   currentTreatment,
        //   savedCertificateKey,
        //   onConfirm,
        // );
        return;
      }
    }

    // 변경사항이 없으면 바로 모달 열기
    onConfirm();
  };

  // 보건 이용 확인증 모달
  const handleHealthCenterCertificate = (
    item: GetDiaryLogHistorytreatmentHistory,
  ) => {
    const openCertificateModal = () => {
      // if (!item?.healthRoomPass) {
      //   postHealthRoomPass(item.oid, {
      //     onSuccess: (res) => {
      //       if (String(res?.data?.code) === '0000' && res?.status === 200) {
      //         handleModal({
      //           isOpen: true,
      //           width: '490px',
      //           className: 'border_none',
      //           title: '보건실 이용 확인증',
      //           closeIconSrc: `${import.meta.env.VITE_URL_PATH}/assets/icons/modal_closed-icon-white.svg`,
      //           headerClassName: 'modal_header_color',
      //           contents: (
      //             <HealthCenterCertificateModal
      //               item={{ ...item, healthRoomPass: res?.data?.result }}
      //               patientFlag={getDiaryLogHistory?.flag}
      //             />
      //           ),
      //           type: '',
      //         });
      //       }
      //     },
      //   });
      //   return;
      // }
      // handleModal({
      //   isOpen: true,
      //   width: '490px',
      //   className: 'border_none',
      //   title: '보건실 이용 확인증',
      //   closeIconSrc: `${import.meta.env.VITE_URL_PATH}/assets/icons/modal_closed-icon-white.svg`,
      //   headerClassName: 'modal_header_color',
      //   contents: (
      //     <HealthCenterCertificateModal
      //       item={item}
      //       patientFlag={getDiaryLogHistory?.flag}
      //     />
      //   ),
      //   type: '',
      // });
      postHealthRoomPass(item.oid, {
        onSuccess: (res) => {
          if (String(res?.data?.code) === '0000' && res?.status === 200) {
            handleModal({
              isOpen: true,
              width: '490px',
              className: 'border_none',
              title: '보건실 이용 확인증',
              closeIconSrc: `${import.meta.env.VITE_URL_PATH}/assets/icons/modal_closed-icon-white.svg`,
              headerClassName: 'modal_header_color',
              contents: (
                <HealthCenterCertificateModal
                  item={{ ...item, healthRoomPass: res?.data?.result }}
                  patientFlag={getDiaryLogHistory?.flag}
                />
              ),
              type: '',
            });
          }
        },
      });
    };

    // 처치 및 처방 변경 확인 후 모달 열기
    checkTreatmentChanges(item, openCertificateModal);

    // if (!item?.healthRoomPass) {
    // postHealthRoomPass(item.oid, {
    //   onSuccess: (res) => {
    //     if (String(res?.data?.code) === '0000' && res?.status === 200) {
    //       handleModal({
    //         isOpen: true,
    //         width: '490px',
    //         className: 'border_none',
    //         title: '보건실 이용 확인증',
    //         closeIconSrc: `${import.meta.env.VITE_URL_PATH}/assets/icons/modal_closed-icon-white.svg`,
    //         headerClassName: 'modal_header_color',
    //         contents: (
    //           <HealthCenterCertificateModal
    //             item={{ ...item, healthRoomPass: res?.data?.result }}
    //             patientFlag={getDiaryLogHistory?.flag}
    //           />
    //         ),
    //         type: '',
    //       });
    //     }
    //   },
    // });
    //   return;
    // }
    // handleModal({
    //   isOpen: true,
    //   width: '490px',
    //   className: 'border_none',
    //   title: '보건실 이용 확인증',
    //   closeIconSrc: `${import.meta.env.VITE_URL_PATH}/assets/icons/modal_closed-icon-white.svg`,
    //   headerClassName: 'modal_header_color',
    //   contents: (
    //     <HealthCenterCertificateModal
    //       item={item}
    //       patientFlag={getDiaryLogHistory?.flag}
    //     />
    //   ),
    //   type: '',
    // });
  };

  // 건강관리 쪽지 모달
  const handleHealthManagementNote = (
    item: GetDiaryLogHistorytreatmentHistory,
  ) => {
    if (!item?.healthManagementMethod) {
      postHealthManagementMethod(item?.oid, {
        onSuccess: (res) => {
          if (String(res?.data?.code) === '0000' && res?.status === 200) {
            handleModal({
              isOpen: true,
              width: '490px',
              className: 'border_none',
              title: '건강관리 쪽지',
              closeIconSrc: `${import.meta.env.VITE_URL_PATH}/assets/icons/modal_closed-icon-white.svg`,
              headerClassName: 'modal_header_color',
              contents: (
                <HealthManagementNoteModal
                  item={{ ...item, healthManagementMethod: res?.data?.result }}
                  patientFlag={getDiaryLogHistory?.flag}
                />
              ),
              type: '',
            });
            return;
          }
        },
      });
      return;
    }
    handleModal({
      isOpen: true,
      width: '490px',
      className: 'border_none',
      title: '건강관리 쪽지',
      closeIconSrc: `${import.meta.env.VITE_URL_PATH}/assets/icons/modal_closed-icon-white.svg`,
      headerClassName: 'modal_header_color',
      contents: (
        <HealthManagementNoteModal
          item={item}
          patientFlag={getDiaryLogHistory?.flag}
        />
      ),
      type: '',
    });
  };

  // ✅ 엑셀 다운로드
  const handleExcelDownload = () => {
    // handleModal({
    //   isOpen: true,
    //   title: '엑셀출력 옵션 설정',
    //   contents: <ExcelDownloadModal />,
    //   width: '675px',
    //   type: '',
    // });
    excelDownload({
      ...defaultGetDiaryLogHistoryApiForm,
      patientOid: patientOid,
      target: target,
      year: year,
      limit: 1000,
      schoolOid: localStorage?.getItem('schoolOid') || null,
    });
  };

  /** 히스토리 행의 처방을 메인에서 선택한 일지(targetDiaryLogOid)로 복사 */
  const handleCopyPrescriptionFromHistory = (
    item: GetDiaryLogHistorytreatmentHistory,
  ) => {
    if (!item.symptoms || !item.treatments) {
      handleNotFoundSelect('증상 및 처치 및 처방');
      return;
    }

    const setOid = rows?.find((row: any) => row.mid === callOid);

    if (!setOid?.diaryLogOid) {
      handleModal({
        isOpen: true,
        title: '처방 등록 오류',
        contents:
          '처방을 등록할 올바른 날짜를 선택해주세요.\n 메인페이지 달력에서 날짜를 선택한 부분으로 복사됩니다.',
        type: 'alert',
      });
      return;
    }

    postCopyTreatmentFromHistory(
      {
        sourceDiaryLogOid: item.oid,
        targetDiaryLogOid: setOid.diaryLogOid,
      },
      {
        onSuccess: (res) => {
          if (String(res?.data?.code) === '0000' && res?.status === 200) {
            qc.invalidateQueries({ queryKey: ['getDiaryLogHistory'] });
          }
        },
      },
    );
  };

  const handleNotFoundSelect = (string: string) => {
    handleModal({
      isOpen: true,
      title: '선택 오류',
      contents: `${string}을(를) 선택해주세요.`,
      type: 'alert',
    });
  };

  // 프린트 hook
  const { printRef, handlePrint } = usePrint();

  // 처치 기록 행 번호 툴팁 컴포넌트 분리
  const OrderNoTooltip = ({
    children,
    diaryOid,
    diaryLogOid,
    registDt,
  }: {
    children: any;
    diaryOid: number | null;
    diaryLogOid: number | null;
    registDt: string | null;
  }) => {
    const [isHover, setIsHover] = useState(false);
    const hoverTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const { data: number } = useGetDiaryLogHistoryOrderNo(
      {
        diaryLogOid,
        diaryOid,
      },
      isHover, // API는 300ms 후
    );

    const handleMouseEnter = () => {
      hoverTimerRef.current = setTimeout(() => {
        setIsHover(true);
      }, 300);
    };

    const handleMouseLeave = () => {
      if (hoverTimerRef.current) {
        clearTimeout(hoverTimerRef.current);
        hoverTimerRef.current = null;
      }
      setIsHover(false);
    };

    return (
      <td
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className='t-left'
        // ✅ title은 미리 존재 → 움직이지 않아도 바로 표시
        title={
          number
            ? `${number}번째 행에 기록된 항목입니다.\n기록일시: ${registDt}`
            : ''
        }
      >
        {children}
      </td>
    );
  };

  // 혹시 몰라서 남겨둠
  // const OrderNoTooltip = ({
  //   children,
  //   diaryOid,
  //   diaryLogOid,
  //   registDt,
  // }: {
  //   children: any;
  //   diaryOid: number | null;
  //   diaryLogOid: number | null;
  //   registDt: string | null;
  // }) => {
  //   const [isHover, setIsHover] = useState<boolean>(false);

  //   const { data: number } = useGetDiaryLogHistoryOrderNo(
  //     {
  //       diaryLogOid: diaryLogOid,
  //       diaryOid: diaryOid,
  //     },
  //     isHover,
  //   );
  //   return (
  //     <td
  //       onMouseEnter={() => setIsHover(true)}
  //       onMouseLeave={() => setIsHover(false)}
  //       className='t-left'
  //       title={`${number}번째 행에 기록된 항목입니다.\n기록일시: ${registDt}`}
  //     >
  //       {children}
  //     </td>
  //   );
  // };

  const tableWrapRef = useRef<HTMLDivElement>(null);
  const scrollTopRef = useRef(0);
  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  const toggleExpand = () => {
    if (isExpanded && tableWrapRef.current) {
      // 접히기 직전 스크롤 위치 저장
      scrollTopRef.current = tableWrapRef.current.scrollTop;
    }
    setIsExpanded((prev) => !prev);
  };

  useEffect(() => {
    if (isExpanded && tableWrapRef.current) {
      // 렌더 완료 후 스크롤 복원
      requestAnimationFrame(() => {
        tableWrapRef.current!.scrollTop = scrollTopRef.current;
      });
    }
  }, [isExpanded]);

  return (
    <>
      {healthStatus && (
        <>
          <div
            className={`tooltip_wrap detail`}
            style={{
              position: 'fixed',
              top: '20px',
              right: '5%',
            }}
          >
            <div className='tooltip_content_sec'>
              <h5>건강상태</h5>
              <button
                className='detailpopup_edit'
                onClick={handleHealthStatusEdit}
              />
              <ul>
                <li>
                  {getDiaryLogHistory?.healthMemo || '건강 상태 메모 없음'}
                </li>
              </ul>
            </div>
            <div className='tooltip_content_sec'>
              <h5>주의사항</h5>
              <ul>
                <li>{getDiaryLogHistory?.caution || '주의 사항 메모 없음'}</li>
              </ul>
            </div>
          </div>
        </>
      )}
      {healthStatusEdit && (
        <div
          className='tooltip_wrap detail'
          style={{ position: 'fixed', top: '20px', right: '10%' }}
        >
          <div className='tooltip_content_sec'>
            <h5>건강상태</h5>
            <button
              className='detailpopup_check'
              onClick={handleHealthStatusEditSave}
            />
            <textarea
              value={healthMemo.healthMemo}
              onChange={(e) =>
                setHealthMemo({ ...healthMemo, healthMemo: e.target.value })
              }
              className='my_textarea popup_textarea'
              placeholder='건강상태를 입력해주세요.'
            />
          </div>
          <div className='tooltip_content_sec'>
            <h5>주의사항</h5>
            <textarea
              value={healthMemo.caution}
              onChange={(e) =>
                setHealthMemo({ ...healthMemo, caution: e.target.value })
              }
              className='my_textarea popup_textarea'
              placeholder='주의사항을 입력해주세요.'
            />
          </div>
        </div>
      )}
      {popups.picture.show && popups.picture.position && (
        <PictureUploadPopup
          onClose={() => closePopup('picture')}
          position={popups.picture.position}
          data={{
            ...popups.picture.data,
            grade: getDiaryLogHistory?.grade,
            className: getDiaryLogHistory?.className,
            stdNo: getDiaryLogHistory?.stdNo,
            name: getDiaryLogHistory?.name,
            gender: getDiaryLogHistory?.gender,
          }}
          mode={2}
        />
      )}

      <div
        className={`popup_wrap ver2 print-area health-record-print z-index-${zIndex}`}
        style={{
          position: 'fixed',
          top: 70,
          right: '1%',
        }}
        ref={printRef} // 인쇄 영역 ref
      >
        <header className='popup_header'>
          <div className='flex_row mb-10px'>
            <h3 className=''>보건이용기록</h3>
            <div className='wrap_bg_card mr-20px me-30px pd-0_5px mb-0px'>
              <div
                className='flex_row_center_wrap g-0_8px'
                style={{
                  width: '300px',
                  minWidth: '300px',
                  justifyContent: 'center',
                }}
              >
                {getDiaryLogHistory?.flag !== 'W' ? (
                  <>
                    <span>
                      <span className='point ml-0px'>
                        {getDiaryLogHistory?.grade}-
                        {getDiaryLogHistory?.className}-
                        {getDiaryLogHistory?.no || '-'}
                      </span>
                    </span>
                  </>
                ) : (
                  <span>[교직원]</span>
                )}
                <span className='flex_row_center'>
                  <span className='point flex_row_center ml-0px'>
                    <span className='popup_name_wrap point'>
                      {getDiaryLogHistory?.specialYn === 'Y' &&
                        getDiaryLogHistory?.tocareYn === 'N' && (
                          <span className='mark1' />
                        )}
                      {getDiaryLogHistory?.specialYn === 'N' &&
                        getDiaryLogHistory?.tocareYn === 'Y' && (
                          <span className='mark2' />
                        )}
                      {getDiaryLogHistory?.specialYn === 'Y' &&
                        getDiaryLogHistory?.tocareYn === 'Y' && (
                          <span className='mark3' />
                        )}
                      {getDiaryLogHistory?.name}
                    </span>
                    /
                    {getDiaryLogHistory?.gender === 'M'
                      ? '남성'
                      : getDiaryLogHistory?.gender === 'F'
                        ? '여성'
                        : '-'}
                  </span>
                </span>
              </div>
            </div>
            <TotalBtn
              btnText='건강상태'
              className={`line w-115px h-38px mr-230px ${healthStatus ? 'close_icon active' : 'detail_icon'}`}
              // className='line w-115px h-38px mr-40px detail_icon'
              onClick={handleHealthStatus}
              disabled={getDiaryLogHistory?.length === 0}
            />
            <TotalBtn
              btnText='엑셀 다운로드'
              className='excel w-123px h-38px mr-8px'
              onClick={handleExcelDownload}
              disabled={getDiaryLogHistory?.length === 0}
            />
            <TotalBtn
              btnText='인쇄'
              className='line w-92px h-38px'
              onClick={handlePrint} // 인쇄 버튼에 이벤트 연결
              disabled={getDiaryLogHistory?.length === 0}
            />
          </div>

          <button
            className='popup_closed'
            onClick={() => {
              if (type === 'popup1') {
                sessionStorage.removeItem('popup1');
              } else if (type === 'popup2') {
                sessionStorage.removeItem('popup2');
              } else if (type === 'popup3') {
                sessionStorage.removeItem('popup3');
              }
              onClose();
            }}
          >
            <img
              alt='closed icon'
              src={`${import.meta.env.VITE_URL_PATH}/assets/icons/popup_closed-icon.svg`}
              className=''
            />
          </button>
        </header>
        <main className='popup_body'>
          <div
            ref={tableWrapRef}
            className='my_table_wrap popup_table health_record_table'
            // style={{ maxHeight: '190px' }}
            style={{
              maxHeight: isExpanded ? '80vh' : '190px',
            }}
          >
            {getDiaryLogHistory?.treatmentHistory?.length >= 5 && (
              <button
                style={{
                  position: 'absolute',
                  top: '42px',
                  right: '20px',
                }}
                className={`table_slide_btn ${isExpanded ? 'hide' : ''}`}
                onClick={toggleExpand}
              />
            )}
            <div className='health-record-title' style={{ display: 'none' }}>
              보건이용기록 - {getDiaryLogHistory?.name || ''}
            </div>
            <table className='my_table basic_table'>
              <colgroup>
                <col style={{ width: '40px' }} />
                <col style={{ width: '120px' }} />
                <col style={{ width: '40%' }} />
                <col style={{ width: '60%' }} />
                <col style={{ width: '40px' }} />
                <col style={{ width: '40px' }} />
                <col style={{ width: '40px' }} />
                <col style={{ width: '40px' }} />
                <col style={{ width: '50px' }} />
              </colgroup>
              <thead>
                <tr>
                  <th>No.</th>
                  <th>일시</th>
                  <th>증상</th>
                  <th>처치 및 처방</th>
                  <th>처방</th>
                  <th>사진</th>
                  <th>입실증</th>
                  <th>쪽지</th>
                  <th>처치자</th>
                </tr>
              </thead>
              <tbody
              // style={{ display: isExpanded ? 'table-row-group' : 'none' }}
              >
                {getDiaryLogHistory?.treatmentHistory?.length > 0 ? (
                  getDiaryLogHistory.treatmentHistory.map(
                    (
                      item: GetDiaryLogHistorytreatmentHistory,
                      index: number,
                    ) => (
                      <tr>
                        <td className='plr-0px'>
                          {getDiaryLogHistory?.treatmentHistory?.length - index}
                        </td>
                        <td className='plr-0px'>
                          <span className='t-nowrap'>
                            <b>
                              {item.registDt
                                ? dayjs(item.registDt).format('YY.MM.DD')
                                : '-'}
                            </b>{' '}
                            {item.ltime ? formatTime(item.ltime) : ''}
                          </span>
                        </td>
                        <OrderNoTooltip
                          diaryLogOid={item.oid}
                          diaryOid={item.diaryOid}
                          registDt={item.registDt}
                        >
                          {item.symptoms}
                        </OrderNoTooltip>
                        {/*<td*/}
                        {/*  className='t-left'*/}
                        {/*  title={`${item.orderNo}번째 행에 기록된 항목입니다.\n기록일시: ${item.registDt}`}*/}
                        {/*>*/}
                        {/*  {item.symptoms}*/}
                        {/*  /!*{item.symptomList*!/*/}
                        {/*  /!*  .map((symptom) => symptom.name)*!/*/}
                        {/*  /!*  .join(', ')}*!/*/}
                        {/*</td>*/}
                        <OrderNoTooltip
                          diaryLogOid={item.oid}
                          diaryOid={item.diaryOid}
                          registDt={item.registDt}
                        >
                          {item.treatments}
                        </OrderNoTooltip>
                        {/*<td*/}
                        {/*  className='t-left'*/}
                        {/*  title={`${item.orderNo}번째 행에 기록된 항목입니다.\n기록일시: ${item.registDt}`}*/}
                        {/*>*/}
                        {/*  {item?.treatments}*/}
                        {/*  /!*{item.treatmentList*!/*/}
                        {/*  /!*  .map((treatment) => treatment.treatment)*!/*/}
                        {/*  /!*  .join(', ')}*!/*/}
                        {/*</td>*/}
                        <td>
                          <button className='btn_icon'>
                            <img
                              alt='icon'
                              src={`${import.meta.env.VITE_URL_PATH}/assets/icons/recipe-icon-${item.myTreatmentYn === 'Y' ? 'active' : 'default'}.svg`}
                              onClick={() => {
                                handleCopyPrescriptionFromHistory(item);
                              }}
                            />
                          </button>
                        </td>
                        <td>
                          <button
                            className='btn_icon'
                            onClick={(e) =>
                              openPopup(
                                'picture',
                                {
                                  x: e.clientX,
                                  y: e.clientY,
                                },
                                {
                                  diaryLogOid: item.oid,
                                  diaryOid: item.diaryOid,
                                },
                              )
                            }
                          >
                            <img
                              alt='icon'
                              src={`${import.meta.env.VITE_URL_PATH}/assets/icons/photo-icon-${item.imageList?.length > 0 ? 'active' : 'default'}.svg`}
                            />
                          </button>
                        </td>
                        <td>
                          <button
                            className='btn_icon'
                            onClick={() => handleHealthCenterCertificate(item)}
                          >
                            <img
                              alt='icon'
                              src={`${import.meta.env.VITE_URL_PATH}/assets/icons/admission-icon-${item.healthRoomPass ? 'active' : 'default'}.svg`}
                            />
                          </button>
                        </td>
                        <td>
                          <button
                            className='btn_icon'
                            onClick={() => handleHealthManagementNote(item)}
                          >
                            <img
                              alt='icon'
                              src={`${import.meta.env.VITE_URL_PATH}/assets/icons/msg-icon-${item.healthManagementMethod ? 'active' : 'default'}.svg`}
                            />
                          </button>
                        </td>
                        <td
                          title={item?.treater?.length >= 4 ? item.treater : ''}
                        >
                          {item?.treater
                            ? // item.treater.length >= 4
                              //   ? `${item.treater[0]}*${item.treater[item.treater.length - 1]}`
                              //   : item.treater
                              maskName(item.treater)
                            : ''}
                        </td>
                      </tr>
                    ),
                  )
                ) : (
                  <EmptyTr colSpan={9} />
                )}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </>
  );
};

export default HealthUtilizationRecordPopup;
