import { useAtomValue } from 'jotai';
import { useState, useRef, useEffect } from 'react';
import { Accordion } from 'react-bootstrap';
import { schoolInfo } from '../../../../common/state';
import DraggableWrapper from '../../../../common/wrapper/DraggableWrapper';
import { useGetCommcodeSolution } from '../../../../hooks/commcode/useGetCommcodeSolution';
import { Row } from '../features/Right/TabContainer';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import {
  GetCommcodeSolutionForm,
  GetCommcodeSolutionFormCodeInfoList,
} from '../../../../interface/commcode';
import TimePicker from '../../../../common/components/basic/TimePicker';
import { usePostTreatmentLog } from '../../../../hooks/treatment-log/usePostTreatmentLog';
import {
  defaultPostTreatmentLogApiFormTreatmentInfoList,
  defaultPostTreatmentLogApiFormTreatmentInfoListTreatmentDetail,
} from '../../../../interface/treatment-log';
import { useModal } from '../../../../common/hooks/useModal';
import { formatTime } from '../../../../common/utils/formatTime';
import EmergencyDetailModal from '../mod/EmergencyDetailModal';
import HealthManagementDetailCardModal from '../mod/HealthManagementDetailCardModal';
import { setY } from '../../../../common/utils/setY';

const Select4 = ({
  onClose,
  position,
  data,
  setRows,
}: {
  onClose: () => void;
  position: { x: number; y: number };
  data: Partial<Row>;
  setRows: React.Dispatch<React.SetStateAction<Row[]>>;
}) => {
  const school = useAtomValue(schoolInfo);

  const { handleModal } = useModal();

  const [keyword, setKeyword] = useState<string>('');
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const [cursorPosition, setCursorPosition] = useState<number>(0);

  const [pos, setPos] = useState<{ x: number; y: number }>({
    x: position.x + 70,
    y: setY(position.y, 431.19),
  });
  // accordion 열기 닫기
  const [activeKey, setActiveKey] = useState<string | null>(null);
  // 선택된 처치 항목

  const [editMode, setEditMode] = useState<string>('');

  // 보건지도
  const [healthGuide, setHealthGuide] = useState<string>('');
  // 통증 척도
  const [selectedGauge, setSelectedGauge] = useState<number>(5);
  // V/S 측정 값들 상태 관리
  const [vitalSigns, setVitalSigns] = useState({
    tTemperature: '36.5', // T 체온
    bpSystolic: '110', // BP 수축
    bpDiastolic: '70', // BP 이완
    pPulse: '80', // P 맥박
    rBreath: '18', // R 호흡
  });
  // 침상안정 시작 / 종료 시간
  const [bedRestStartTime, setBedRestStartTime] = useState<string>(
    formatTime(String(data?.ltime)),
  );
  const [bedRestEndTime, setBedRestEndTime] = useState<string>('');

  const symptomList = data.symptomList ?? [];

  // V/S 측정 체크박스 관리
  const [vitalSignsCheck, setVitalSignsCheck] = useState<{
    temperature: boolean; // T 체온
    bp: boolean; // BP 수축/이완
    pulse: boolean; // P 맥박
    breath: boolean; // R 호흡
  }>({
    temperature: false, // T 체온
    bp: false, // BP 수축/이완
    pulse: false, // P 맥박
    breath: false, // R 호흡
  });

  // symptomNameList 처리
  const symptomNameList = Array.from(
    new Set(symptomList.map((item) => item.name.split('(')[0].trim())),
  ).join(',');

  // symptomCommcodeOidList 처리
  const symptomCommcodeOidList = Array.from(
    new Set(symptomList.map((item) => item.symptomCommcodeOid)),
  ).join(',');

  const symptomBaseOidList = Array.from(
    new Set(
      symptomList
        .map((item) => item.symptomBaseOid)
        .filter((oid) => oid !== null && oid !== undefined),
    ),
  ).join(',');

  const symptomBaseNameList = Array.from(
    new Set(
      symptomList
        .map((item) => item.name?.split('(')[0].trim())
        .filter((name) => !!name),
    ),
  ).join(',');

  const { data: getCommcodeSolution } = useGetCommcodeSolution({
    schoolOid: school?.oid ?? null,
    symptomCommcodeOidList: symptomCommcodeOidList,
    symptomNameList: symptomNameList,
    symptomBaseOidList: symptomBaseOidList,
    symptomBaseNameList: symptomBaseNameList,
  });
  const { mutate: postTreatmentLog } = usePostTreatmentLog();

  const handleToggle = () => {
    setActiveKey(activeKey === 'expand' ? null : 'expand');
  };

  const handleClose = () => onClose();

  // 커서 위치 복원
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.setSelectionRange(cursorPosition, cursorPosition);
    }
  }, [keyword, cursorPosition]);

  const handleCustomTreatment = (value: string) => {
    if (value.trim() === '') {
      handleModal({
        isOpen: true,
        title: '오류',
        contents: '처치명을 입력해주세요.',
        type: 'alert',
      });
      return;
    }
    handleRegisterTreatment([{ code: 'Z', codeValue: value }]);
  };

  // 일반 맞춤 / 약품 처방
  const handleRegisterTreatment = (
    itemList: GetCommcodeSolutionFormCodeInfoList[],
  ) => {
    const treatmentList = itemList.map((item) => {
      const isNumericCode = /^\d+$/.test(item.code); // 숫자 여부 판단

      return {
        ...defaultPostTreatmentLogApiFormTreatmentInfoList,
        medicineOid: isNumericCode ? Number(item.code) : null,
        treatmentCode: !isNumericCode ? item.code : '',
        treatment: item.codeValue,
        handwritingYn: item.code === 'Z' ? 'Y' : 'N',
      };
    });

    postTreatmentLog(
      {
        diaryLogOid: Number(data?.diaryLogOid),
        treatmentInfoList: treatmentList,
      },
      {
        onSuccess: (res) => {
          if (String(res?.data?.code) === '0000' && res?.status === 200) {
            if (data.mid === undefined || !setRows) return;
            setRows((prev: Row[]) =>
              prev.map((row: Row) =>
                row.mid === data.mid
                  ? {
                      ...row,
                      treatmentList: [
                        ...(row.treatmentList ?? []),
                        ...treatmentList.map((t, index) => ({
                          // Provide a placeholder treatmentLogOid for the local UI model
                          treatmentLogOid:
                            res?.data?.result?.treatmentInfoList?.[index]
                              ?.treatmentLogOid,
                          medicineOid: t.medicineOid,
                          treatmentCode: t.treatmentCode,
                          treatment: t.treatment,
                          treatmentDetail: (t as any).treatmentDetail ?? null,
                          treatmentHandwritingYn:
                            (t as any).handwritingYn ?? 'N',
                        })),
                      ],
                    }
                  : row,
              ),
            );
            onClose();
          }
        },
      },
    );
  };

  // 9가지 유형
  const handleRegister9Treatment = (
    str: string,
    code: string = '',
    notWrite = false,
    oid: number | null = null,
  ) => {
    if (str === '보건지도') {
      if (notWrite) {
        const addData = {
          ...defaultPostTreatmentLogApiFormTreatmentInfoList,
          treatmentCode: 'D',
          treatment: '보건지도',
          treatmentDetail: {
            ...defaultPostTreatmentLogApiFormTreatmentInfoListTreatmentDetail,
            healthGuide: '',
          },
          handwritingYn: 'N',
        };
        postTreatmentLog(
          {
            diaryLogOid: Number(data?.diaryLogOid),
            treatmentInfoList: [addData],
          },
          {
            onSuccess: (res) => {
              if (String(res?.data?.code) === '0000' && res?.status === 200) {
                if (data.mid === undefined || !setRows) return;
                setRows((prev: Row[]) =>
                  prev.map((row: Row) =>
                    row.mid === data.mid
                      ? {
                          ...row,
                          treatmentList: [
                            ...(row.treatmentList ?? []),
                            {
                              ...addData,
                              treatment:
                                res?.data?.result?.treatmentInfoList?.[0]
                                  ?.treatment,
                              treatmentLogOid:
                                res?.data?.result?.treatmentInfoList?.[0]
                                  ?.treatmentLogOid,
                              treatmentHandwritingYn:
                                (addData as any).handwritingYn ?? 'N',
                            },
                          ],
                        }
                      : row,
                  ),
                );
                onClose();
              }
            },
          },
        );
        return;
      }
      // if (healthGuide.trim() === '') {
      //   handleModal({
      //     isOpen: true,
      //     title: '오류',
      //     contents: '보건지도 내용을 입력해주세요.',
      //     type: 'alert',
      //   });
      //   return;
      // }
      const addData = {
        ...defaultPostTreatmentLogApiFormTreatmentInfoList,
        treatmentCode: 'D',
        treatment: '보건지도',
        handwritingYn: 'N',
        treatmentDetail: {
          ...defaultPostTreatmentLogApiFormTreatmentInfoListTreatmentDetail,
          healthGuide: healthGuide,
        },
      };
      postTreatmentLog(
        {
          diaryLogOid: Number(data?.diaryLogOid),
          treatmentInfoList: [addData],
        },
        {
          onSuccess: (res) => {
            if (String(res?.data?.code) === '0000' && res?.status === 200) {
              if (data.mid === undefined || !setRows) return;
              setRows((prev: Row[]) =>
                prev.map((row: Row) =>
                  row.mid === data.mid
                    ? {
                        ...row,
                        treatmentList: [
                          ...(row.treatmentList ?? []),
                          {
                            ...addData,
                            treatment:
                              res?.data?.result?.treatmentInfoList?.[0]
                                ?.treatment,
                            treatmentLogOid:
                              res?.data?.result?.treatmentInfoList?.[0]
                                ?.treatmentLogOid,
                            treatmentHandwritingYn:
                              (addData as any).handwritingYn ?? 'N',
                          },
                        ],
                      }
                    : row,
                ),
              );
              onClose();
            }
          },
        },
      );
    } else if (str === '침상안정') {
      if (notWrite) {
        const addData = {
          ...defaultPostTreatmentLogApiFormTreatmentInfoList,
          treatmentCode: 'E',
          treatment: '침상안정',
          handwritingYn: 'N',
          treatmentDetail: {
            ...defaultPostTreatmentLogApiFormTreatmentInfoListTreatmentDetail,
            bedRestStartTime: null,
            bedRestEndTime: null,
          },
        };
        postTreatmentLog(
          {
            diaryLogOid: Number(data?.diaryLogOid),
            treatmentInfoList: [addData],
          },
          {
            onSuccess: (res) => {
              if (String(res?.data?.code) === '0000' && res?.status === 200) {
                if (data.mid === undefined || !setRows) return;
                setRows((prev: Row[]) =>
                  prev.map((row: Row) =>
                    row.mid === data.mid
                      ? {
                          ...row,
                          treatmentList: [
                            ...(row.treatmentList ?? []),
                            {
                              ...addData,
                              treatmentLogOid:
                                res?.data?.result?.treatmentInfoList?.[0]
                                  ?.treatmentLogOid,
                              treatment:
                                res?.data?.result?.treatmentInfoList?.[0]
                                  ?.treatment,
                              treatmentHandwritingYn:
                                (addData as any).handwritingYn ?? 'N',
                            },
                          ],
                        }
                      : row,
                  ),
                );
                onClose();
              }
            },
          },
        );
        return;
      }
      if (!bedRestStartTime || !bedRestEndTime) {
        handleModal({
          isOpen: true,
          title: '오류',
          contents: '침상안정 시간을 모두 선택해주세요.',
          type: 'alert',
        });
        return;
      }
      const addData = {
        ...defaultPostTreatmentLogApiFormTreatmentInfoList,
        treatmentCode: 'E',
        treatment: '침상안정',
        handwritingYn: 'N',
        treatmentDetail: {
          ...defaultPostTreatmentLogApiFormTreatmentInfoListTreatmentDetail,
          bedRestStartTime: bedRestStartTime,
          bedRestEndTime: bedRestEndTime,
        },
      };
      postTreatmentLog(
        {
          diaryLogOid: Number(data?.diaryLogOid),
          treatmentInfoList: [addData],
        },
        {
          onSuccess: (res) => {
            if (String(res?.data?.code) === '0000' && res?.status === 200) {
              if (data.mid === undefined || !setRows) return;
              setRows((prev: Row[]) =>
                prev.map((row: Row) =>
                  row.mid === data.mid
                    ? {
                        ...row,
                        treatmentList: [
                          ...(row.treatmentList ?? []),
                          {
                            ...addData,
                            treatment:
                              res?.data?.result?.treatmentInfoList?.[0]
                                ?.treatment,
                            treatmentLogOid:
                              res?.data?.result?.treatmentInfoList?.[0]
                                ?.treatmentLogOid,
                            treatmentHandwritingYn:
                              (addData as any).handwritingYn ?? 'N',
                          },
                        ],
                      }
                    : row,
                ),
              );
              onClose();
            }
          },
        },
      );
    } else if (str === 'V/S측정') {
      if (
        vitalSigns.tTemperature === '' ||
        vitalSigns.bpSystolic === '' ||
        vitalSigns.bpDiastolic === '' ||
        vitalSigns.pPulse === '' ||
        vitalSigns.rBreath === ''
      ) {
        handleModal({
          isOpen: true,
          title: '오류',
          contents: 'V/S측정 값을 모두 입력해주세요.',
          type: 'alert',
        });
        return;
      }
      const addData = {
        ...defaultPostTreatmentLogApiFormTreatmentInfoList,
        treatmentCode: 'J',
        treatment: 'V/S측정',
        handwritingYn: 'N',
        treatmentDetail: {
          ...defaultPostTreatmentLogApiFormTreatmentInfoListTreatmentDetail,
          tTemperature: vitalSignsCheck.temperature
            ? vitalSigns.tTemperature
            : null,
          bpShrink: vitalSignsCheck.bp ? vitalSigns.bpSystolic : null,
          bpRelax: vitalSignsCheck.bp ? vitalSigns.bpDiastolic : null,
          pPressure: vitalSignsCheck.pulse ? vitalSigns.pPulse : null,
          breath: vitalSignsCheck.breath ? vitalSigns.rBreath : null,
        },
      };
      postTreatmentLog(
        {
          diaryLogOid: Number(data?.diaryLogOid),
          treatmentInfoList: [addData],
        },
        {
          onSuccess: (res) => {
            if (String(res?.data?.code) === '0000' && res?.status === 200) {
              if (data.mid === undefined || !setRows) return;
              setRows((prev: Row[]) =>
                prev.map((row: Row) =>
                  row.mid === data.mid
                    ? {
                        ...row,
                        treatmentList: [
                          ...(row.treatmentList ?? []),
                          {
                            ...addData,
                            treatmentLogOid:
                              res?.data?.result?.treatmentInfoList?.[0]
                                ?.treatmentLogOid,
                            treatmentHandwritingYn:
                              (addData as any).handwritingYn ?? 'N',
                            treatment:
                              res?.data?.result?.treatmentInfoList?.[0]
                                ?.treatment,
                          },
                        ],
                      }
                    : row,
                ),
              );
              onClose();
            }
          },
        },
      );
    } else if (str === '통증척도') {
      const addData = {
        ...defaultPostTreatmentLogApiFormTreatmentInfoList,
        treatmentCode: 'N',
        treatment: `통증척도`,
        handwritingYn: 'N',
        treatmentDetail: {
          ...defaultPostTreatmentLogApiFormTreatmentInfoListTreatmentDetail,
          painScale: selectedGauge,
        },
      };
      postTreatmentLog(
        {
          diaryLogOid: Number(data?.diaryLogOid),
          treatmentInfoList: [addData],
        },
        {
          onSuccess: (res) => {
            if (String(res?.data?.code) === '0000' && res?.status === 200) {
              if (data.mid === undefined || !setRows) return;
              setRows((prev: Row[]) =>
                prev.map((row: Row) =>
                  row.mid === data.mid
                    ? {
                        ...row,
                        treatmentList: [
                          ...(row.treatmentList ?? []),
                          {
                            ...addData,
                            treatment: `통증척도(${selectedGauge})`,
                            treatmentLogOid:
                              res?.data?.result?.treatmentInfoList?.[0]
                                ?.treatmentLogOid,
                            treatmentHandwritingYn:
                              (addData as any).handwritingYn ?? 'N',
                          },
                        ],
                      }
                    : row,
                ),
              );
              onClose();
            }
          },
        },
      );
    } else {
      const addData = {
        ...defaultPostTreatmentLogApiFormTreatmentInfoList,
        treatmentCode: code,
        treatment: str,
        handwritingYn: 'N',
      };
      postTreatmentLog(
        {
          diaryLogOid: Number(data?.diaryLogOid),
          treatmentInfoList: [addData],
        },
        {
          onSuccess: (res) => {
            if (String(res?.data?.code) === '0000' && res?.status === 200) {
              if (data.mid === undefined || !setRows) return;
              setRows((prev: Row[]) =>
                prev.map((row: Row) =>
                  row.mid === data.mid
                    ? {
                        ...row,
                        treatmentList: [
                          ...(row.treatmentList ?? []),
                          {
                            ...addData,
                            treatmentLogOid:
                              res?.data?.result?.treatmentInfoList?.[0]
                                ?.treatmentLogOid,
                            treatmentHandwritingYn:
                              (addData as any).handwritingYn ?? 'N',
                            healthConsultationCardOid:
                              str === '건강관리' ? (oid ?? null) : undefined,
                            emergencyTransferCardOid:
                              str === '병원이송' ? (oid ?? null) : undefined,
                          },
                        ],
                      }
                    : row,
                ),
              );
              onClose();
            }
          },
        },
      );
    }
  };

  // 소수점 1자리로 반올림 + 문자열 변환
  const updateVitalSign = (key: keyof typeof vitalSigns, delta: number) => {
    setVitalSigns((prev) => {
      const current = parseFloat(prev[key]) || 0;
      const updated = Math.round((current + delta) * 10) / 10; // 소수점 1자리 반올림
      return { ...prev, [key]: updated.toString() };
    });
  };

  const [emergencyDetailModal, setEmergencyDetailModal] =
    useState<boolean>(false);
  const [healthManagementDetailCardModal, setHealthManagementDetailCardModal] =
    useState<boolean>(false);

  const [lineCount, setLineCount] = useState(1);

  const adjustTextareaHeight = () => {
    const textarea = inputRef.current; // textareaRef → inputRef
    if (textarea) {
      // 높이를 최소 높이로 초기화
      textarea.style.height = '20px';
      // 텍스트 높이에 맞춰 높이 조절 (최대 높이 제한)
      const newHeight = Math.min(textarea.scrollHeight, 65);
      textarea.style.height = `${newHeight}px`;

      // 65px를 초과하면 overflow-y 스크롤 활성화
      if (textarea.scrollHeight > 65) {
        textarea.style.overflowY = 'auto';
      } else {
        textarea.style.overflowY = 'hidden';
      }

      // 실제 줄 수 계산 (텍스트 영역의 높이와 줄 높이를 기준으로)
      const lineHeight = parseInt(getComputedStyle(textarea).lineHeight) || 20;
      const actualLineCount = Math.floor(newHeight / lineHeight);
      setLineCount(actualLineCount);
    }
  };

  // keyword가 변경될 때마다 높이 조절
  useEffect(() => {
    adjustTextareaHeight();
  }, [keyword]);

  return (
    <>
      {emergencyDetailModal && (
        <EmergencyDetailModal
          data={data}
          isOpen={true}
          onClose={(boolean: boolean, oid?: number) => {
            setEmergencyDetailModal(false);
            if (!boolean) return;
            handleRegister9Treatment('병원이송', 'G', false, oid);
          }}
        />
      )}
      {healthManagementDetailCardModal && (
        <HealthManagementDetailCardModal
          data={data}
          isOpen={true}
          onClose={(boolean: boolean, oid?: number) => {
            setHealthManagementDetailCardModal(false);
            if (!boolean) return;
            handleRegister9Treatment('건강상담', 'F', false, oid);
          }}
        />
      )}

      {/* <Tooltip
        id='my-tooltip'
        place='top'
        opacity={1}
        noArrow={true}
        offset={-32}
        className='tooltip_wrap2'
      >
        <p className='t-center'>드레싱, 냉찜질, 보건지도, 침상안정, 통증척도</p>
      </Tooltip> */}
      <DraggableWrapper
        position={pos}
        onPositionChange={setPos}
        cancel='input, button, textarea' // ✅ input, button 클릭 시 드래그 안됨
      >
        <div
          className='popup_wrap ver3 fade-in-1'
          style={{
            position: 'absolute',
            right: '10px',
            top: '0px',
            // bottom: '32%',
            width: 'fit-content',
          }}
        >
          <header className='popup_header'>
            {/* <div className='popup_input_group'>
              <input
                ref={inputRef}
                type='text'
                className='my_input'
                placeholder='직접 입력해주세요.'
                value={keyword}
                onChange={(e) => {
                  const target = e.target as HTMLInputElement;
                  setCursorPosition(target.selectionStart || 0);
                  setKeyword(e.target.value);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    handleCustomTreatment(String(e.currentTarget.value));
                  }
                }}
                onSelect={(e) => {
                  const target = e.target as HTMLInputElement;
                  setCursorPosition(target.selectionStart || 0);
                }}
                onClick={(e) => {
                  const target = e.target as HTMLInputElement;
                  setCursorPosition(target.selectionStart || 0);
                }}
              />
            </div> */}

            <div className='popup_textarea_wrap main_popup_textarea mb-15px'>
              <textarea
                ref={inputRef}
                className='my_textarea'
                placeholder='직접 입력해주세요.'
                value={keyword}
                onChange={(e) => {
                  const target = e.target as HTMLTextAreaElement;
                  setCursorPosition(target.selectionStart || 0);
                  setKeyword(e.target.value);
                  // 다음 렌더링 사이클에서 높이 조절
                  setTimeout(() => adjustTextareaHeight(), 0);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    handleCustomTreatment(String(e.currentTarget.value));
                  }
                }}
                onSelect={(e) => {
                  const target = e.target as HTMLTextAreaElement;
                  setCursorPosition(target.selectionStart || 0);
                }}
                onClick={(e) => {
                  const target = e.target as HTMLTextAreaElement;
                  setCursorPosition(target.selectionStart || 0);
                }}
                style={{
                  resize: 'none',
                  minHeight: '20px',
                  maxHeight: '65px',
                }}
                maxLength={1000}
              />
              {lineCount >= 2 && (
                <div className='text_count_wrap'>
                  <span className='text_count'>{keyword.length}/1000</span>
                </div>
              )}
            </div>
            <button className='popup_closed' onClick={handleClose}>
              <img
                alt='closed icon'
                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/popup_closed-icon2.svg`}
                className=''
              />
            </button>
          </header>
          <main className='popup_body flex_row'>
            <div>
              <div className='popup_contents_container'>
                <div className='flex_row'>
                  {/* 처음 보이는 3개 항목 */}
                  <div className='grid-container'>
                    <button
                      className={`item ${data?.treatmentList?.some((t) => t.treatmentCode === 'A') ? 'active' : ''}`}
                      onClick={() => handleRegister9Treatment('드레싱', 'A')}
                    >
                      <div className=''>드레싱</div>
                    </button>
                    <button
                      className={`item ${data?.treatmentList?.some((t) => t.treatmentCode === 'B') ? 'active' : ''}`}
                      onClick={() => handleRegister9Treatment('냉찜질', 'B')}
                    >
                      <div>냉찜질</div>
                    </button>
                    <button
                      className={`item ${data?.treatmentList?.some((t) => t.treatmentCode === 'D') ? 'active' : ''}`}
                      onClick={() =>
                        handleRegister9Treatment('보건지도', 'D', true)
                      }
                    >
                      <div className=''>
                        보건지도
                        <button
                          type='button'
                          onClick={(e) => {
                            e.stopPropagation();
                            setEditMode('보건지도');
                          }}
                        >
                          <img
                            src='assets/icons/accordion_text_edit.svg'
                            className='ml-5px mb-2px'
                          />
                        </button>
                      </div>
                    </button>
                  </div>

                  <button className='accordion_btn' onClick={handleToggle}>
                    {activeKey ? (
                      <img
                        alt='closed icon'
                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/accordion_up.svg`}
                        className=''
                      />
                    ) : (
                      <img
                        alt='open icon'
                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/accordion_down.svg`}
                        className=''
                      />
                    )}
                  </button>
                </div>

                {/* 아코디언으로 숨겨진 내용 */}
                <Accordion activeKey={activeKey}>
                  <Accordion.Item eventKey='expand'>
                    <Accordion.Header style={{ display: 'none' }} />
                    <Accordion.Body className='p-0'>
                      <div className='grid-container  mt-5px'>
                        <button
                          type='button'
                          className={`item ${data?.treatmentList?.some((t) => t.treatmentCode === 'C') ? 'active' : ''}`}
                          onClick={() =>
                            handleRegister9Treatment('온찜질', 'C')
                          }
                        >
                          <div className=''>온찜질</div>
                        </button>
                        <button
                          type='button'
                          className={`item ${data?.treatmentList?.some((t) => t.treatmentCode === 'E') ? 'active' : ''}`}
                          onClick={() =>
                            handleRegister9Treatment('침상안정', 'E', true)
                          }
                        >
                          <div className=''>
                            침상안정{' '}
                            <button
                              type='button'
                              onClick={(e) => {
                                e.stopPropagation();
                                setEditMode('침상안정');
                              }}
                            >
                              <img
                                src='assets/icons/accordion_text_edit.svg'
                                className='ml-5px mb-2px'
                              />
                            </button>
                          </div>
                        </button>
                        <button
                          type='button'
                          className={`item ${data?.treatmentList?.some((t) => t.treatmentCode === 'N') ? 'active' : ''}`}
                          onClick={() => setEditMode('통증척도')}
                        >
                          <div className=''>
                            통증척도
                            <button type='button'>
                              <img
                                src='assets/icons/accordion_text_edit.svg'
                                className='ml-5px mb-2px'
                              />
                            </button>
                          </div>
                        </button>
                        <button
                          type='button'
                          className={`item ${data?.treatmentList?.some((t) => t.treatmentCode === 'F') ? 'active' : ''}`}
                          onClick={() => {
                            if (data?.flag !== 'S') {
                              handleRegister9Treatment(
                                '건강상담',
                                'F',
                                false,
                                data?.healthConsultationCardOid
                                  ? data.healthConsultationCardOid
                                  : null,
                              );
                              return;
                            }
                            setHealthManagementDetailCardModal(true);
                          }}
                        >
                          <div className=''>건강상담</div>
                        </button>
                        <button
                          type='button'
                          className={`item ${data?.treatmentList?.some((t) => t.treatmentCode === 'J') ? 'active' : ''}`}
                          onClick={() => setEditMode('V/S측정')}
                        >
                          <div className=''>
                            V/S측정
                            <button type='button'>
                              <img
                                src='assets/icons/accordion_text_edit.svg'
                                className='ml-5px mb-2px'
                              />
                            </button>
                          </div>
                        </button>
                        <button
                          type='button'
                          className={`item ${data?.treatmentList?.some((t) => t.treatmentCode === 'G') ? 'active' : ''}`}
                          onClick={() => {
                            if (data?.flag !== 'S') {
                              handleRegister9Treatment(
                                '병원이송',
                                'G',
                                false,
                                data?.hospitalTransferOid
                                  ? data.hospitalTransferOid
                                  : null,
                              );
                              return;
                            }
                            setEmergencyDetailModal(true);
                          }}
                        >
                          <div className=''>병원이송</div>
                        </button>
                      </div>
                    </Accordion.Body>
                  </Accordion.Item>
                </Accordion>
              </div>
              <div>
                <div>
                  <div className='popup-scroll-container h-146px mt-4px'>
                    <div className='flex_grid_wrap'>
                      {getCommcodeSolution
                        ?.slice(9)
                        .map((item: GetCommcodeSolutionForm) => {
                          const itemCodes =
                            item.codeInfoList?.map((info) => info.code) ?? [];

                          const treatmentCodes =
                            data?.treatmentList?.map((t) =>
                              String(t.treatmentCode),
                            ) ?? [];
                          const medicineOids =
                            data?.treatmentList?.map((m) =>
                              String(m.medicineOid),
                            ) ?? [];

                          // 숫자로 판별 (item의 코드가 모두 숫자일 경우에만 medicine으로 판단)
                          const isNumberCode = itemCodes.every(
                            (code) => !isNaN(Number(code)),
                          );

                          // 각 유형별 비교 대상 리스트 결정
                          const targetList = isNumberCode
                            ? medicineOids
                            : treatmentCodes;

                          // itemCodes의 모든 code가 targetList 안에 포함되어야 함
                          const isActive = itemCodes.every((code) =>
                            targetList.includes(String(code)),
                          );

                          return (
                            <button
                              key={item.codeInfoList
                                ?.map((info) => info.code)
                                .join(',')}
                              className={`item ${isActive ? 'active' : ''}`}
                              onClick={() =>
                                handleRegisterTreatment(item.codeInfoList)
                              }
                              title={item.codeInfoList
                                ?.map((info) => info.codeValue)
                                .join(', ')}
                            >
                              <div>
                                {item.codeInfoList
                                  ?.map((info) => info.codeValue)
                                  .join(', ')}
                              </div>
                            </button>
                          );
                        })}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {editMode === '보건지도' && (
              <div className='edit_sec_wrap mw-330px'>
                <div className='bg_wwrap'>
                  <h5>보건지도 내용</h5>
                  <div className='popup_textarea_wrap'>
                    <textarea
                      className='my_textarea popup_textarea'
                      placeholder='보건지도 내용을 입력해주세요.'
                      value={healthGuide}
                      onChange={(e) => setHealthGuide(e.target.value)}
                    />
                    <div className='text_count_wrap'>
                      <span className='text_count'>
                        {healthGuide.length}/200
                      </span>
                    </div>
                  </div>
                </div>
                <div className='flex_end mt-20px'>
                  <TotalBtn
                    btnText='저장'
                    className='color1 w-70px h-38px'
                    onClick={() => handleRegister9Treatment('보건지도')}
                  />
                </div>
              </div>
            )}

            {editMode === '침상안정' && (
              <div className='edit_sec_wrap mw-330px'>
                <div className='bg_wwrap'>
                  <h5 className='mb-15px'>침상안정 시간 선택</h5>
                  <div className='time_select_wrap flex_row_between_center'>
                    <TimePicker
                      value={bedRestStartTime}
                      onChange={(time) => setBedRestStartTime(time)}
                      inputClass='w-139px h-44px'
                    />
                    <span>-</span>
                    <TimePicker
                      value={bedRestEndTime}
                      onChange={(time) => setBedRestEndTime(time)}
                      inputClass='w-139px h-44px'
                    />
                  </div>
                </div>
                <div className='flex_end mt-15px'>
                  <TotalBtn
                    btnText='저장'
                    className='color1 w-70px h-38px'
                    onClick={() => handleRegister9Treatment('침상안정', 'E')}
                  />
                </div>
              </div>
            )}

            {editMode === 'V/S측정' && (
              <div className='edit_sec_wrap'>
                <div className='bg_wwrap'>
                  <h5 className='mb-15px'>
                    V/S 측정 (체크한 값만 저장됩니다.)
                  </h5>
                  <div className='vs_edit_wrap'>
                    <div className='vs_check_contents_wrap'>
                      <div className='checkbox_group flex_row_between_center'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          checked={vitalSignsCheck?.temperature}
                          onChange={(e) =>
                            setVitalSignsCheck((prev) => ({
                              ...prev,
                              temperature: e.target.checked,
                            }))
                          }
                        />
                        <label className='login_label'>
                          <div className='bp flex_row_center'>
                            <span>T 체온</span>

                            <div className='control_btns flex_row'>
                              <button
                                onClick={() => {
                                  updateVitalSign('tTemperature', -0.2);
                                  setVitalSignsCheck((prev) => ({
                                    ...prev,
                                    temperature: true,
                                  }));
                                }}
                              >
                                -0.2
                              </button>
                              <button
                                onClick={() => {
                                  updateVitalSign('tTemperature', -0.1);
                                  setVitalSignsCheck((prev) => ({
                                    ...prev,
                                    temperature: true,
                                  }));
                                }}
                              >
                                -0.1
                              </button>
                              <input
                                type='text'
                                className='my_input'
                                placeholder='입력'
                                value={vitalSigns.tTemperature}
                                onChange={(e) => {
                                  setVitalSigns({
                                    ...vitalSigns,
                                    tTemperature: e.target.value,
                                  });
                                  setVitalSignsCheck((prev) => ({
                                    ...prev,
                                    temperature: true,
                                  }));
                                }}
                              />
                              <button
                                onClick={() => {
                                  updateVitalSign('tTemperature', +0.1);
                                  setVitalSignsCheck((prev) => ({
                                    ...prev,
                                    temperature: true,
                                  }));
                                }}
                              >
                                +0.1
                              </button>
                              <button
                                onClick={() => {
                                  updateVitalSign('tTemperature', +0.2);
                                  setVitalSignsCheck((prev) => ({
                                    ...prev,
                                    temperature: true,
                                  }));
                                }}
                              >
                                +0.2
                              </button>
                            </div>
                          </div>
                        </label>
                      </div>
                    </div>
                    <div className='vs_check_contents_wrap'>
                      <div className='checkbox_group flex_row_between_center'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          checked={vitalSignsCheck?.bp}
                          onChange={(e) =>
                            setVitalSignsCheck((prev) => ({
                              ...prev,
                              bp: e.target.checked,
                            }))
                          }
                        />
                        <label className='login_label'>
                          <div className='bp flex_row mb-10px'>
                            <div className='flex_col_end'>
                              <span>BP 혈압</span>
                              <span className='point'>수축</span>
                            </div>
                            <div className='control_btns flex_row'>
                              <button
                                onClick={() => {
                                  setVitalSigns({
                                    ...vitalSigns,
                                    bpSystolic: (
                                      parseFloat(vitalSigns.bpSystolic) - 20
                                    ).toString(),
                                  });
                                  setVitalSignsCheck((prev) => ({
                                    ...prev,
                                    bp: true,
                                  }));
                                }}
                              >
                                -20
                              </button>
                              <button
                                onClick={() => {
                                  setVitalSigns({
                                    ...vitalSigns,
                                    bpSystolic: (
                                      parseFloat(vitalSigns.bpSystolic) - 10
                                    ).toString(),
                                  });
                                  setVitalSignsCheck((prev) => ({
                                    ...prev,
                                    bp: true,
                                  }));
                                }}
                              >
                                -10
                              </button>
                              <input
                                type='text'
                                className='my_input'
                                placeholder='입력'
                                value={vitalSigns.bpSystolic}
                                onChange={(e) => {
                                  setVitalSigns({
                                    ...vitalSigns,
                                    bpSystolic: e.target.value,
                                  });
                                  setVitalSignsCheck((prev) => ({
                                    ...prev,
                                    bp: true,
                                  }));
                                }}
                              />
                              <button
                                onClick={() => {
                                  setVitalSigns({
                                    ...vitalSigns,
                                    bpSystolic: (
                                      parseFloat(vitalSigns.bpSystolic) + 10
                                    ).toString(),
                                  });
                                  setVitalSignsCheck((prev) => ({
                                    ...prev,
                                    bp: true,
                                  }));
                                }}
                              >
                                +10
                              </button>
                              <button
                                onClick={() => {
                                  setVitalSigns({
                                    ...vitalSigns,
                                    bpSystolic: (
                                      parseFloat(vitalSigns.bpSystolic) + 20
                                    ).toString(),
                                  });
                                  setVitalSignsCheck((prev) => ({
                                    ...prev,
                                    bp: true,
                                  }));
                                }}
                              >
                                +20
                              </button>
                            </div>
                          </div>
                          <div className='bp flex_row'>
                            <div className='flex_col_end'>
                              <span>BP 혈압</span>
                              <span className='point'>이완</span>
                            </div>

                            <div className='control_btns flex_row'>
                              <button
                                onClick={() => {
                                  setVitalSigns({
                                    ...vitalSigns,
                                    bpDiastolic: (
                                      parseFloat(vitalSigns.bpDiastolic) - 20
                                    ).toString(),
                                  });
                                  setVitalSignsCheck((prev) => ({
                                    ...prev,
                                    bp: true,
                                  }));
                                }}
                              >
                                -20
                              </button>
                              <button
                                onClick={() => {
                                  setVitalSigns({
                                    ...vitalSigns,
                                    bpDiastolic: (
                                      parseFloat(vitalSigns.bpDiastolic) - 10
                                    ).toString(),
                                  });
                                  setVitalSignsCheck((prev) => ({
                                    ...prev,
                                    bp: true,
                                  }));
                                }}
                              >
                                -10
                              </button>
                              <input
                                type='text'
                                className='my_input'
                                placeholder='입력'
                                value={vitalSigns.bpDiastolic}
                                onChange={(e) => {
                                  setVitalSigns({
                                    ...vitalSigns,
                                    bpDiastolic: e.target.value,
                                  });
                                  setVitalSignsCheck((prev) => ({
                                    ...prev,
                                    bp: true,
                                  }));
                                }}
                              />
                              <button
                                onClick={() => {
                                  setVitalSigns({
                                    ...vitalSigns,
                                    bpDiastolic: (
                                      parseFloat(vitalSigns.bpDiastolic) + 10
                                    ).toString(),
                                  });
                                  setVitalSignsCheck((prev) => ({
                                    ...prev,
                                    bp: true,
                                  }));
                                }}
                              >
                                +10
                              </button>
                              <button
                                onClick={() => {
                                  setVitalSigns({
                                    ...vitalSigns,
                                    bpDiastolic: (
                                      parseFloat(vitalSigns.bpDiastolic) + 20
                                    ).toString(),
                                  });
                                  setVitalSignsCheck((prev) => ({
                                    ...prev,
                                    bp: true,
                                  }));
                                }}
                              >
                                +20
                              </button>
                            </div>
                          </div>
                        </label>
                      </div>
                    </div>
                    <div className='vs_check_contents_wrap'>
                      <div className='checkbox_group flex_row_between_center'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          checked={vitalSignsCheck?.pulse}
                          onChange={(e) =>
                            setVitalSignsCheck((prev) => ({
                              ...prev,
                              pulse: e.target.checked,
                            }))
                          }
                        />
                        <label className='login_label'>
                          <div className='bp flex_row_center'>
                            <span>P 맥박</span>
                            <div className='control_btns flex_row'>
                              <button
                                onClick={() => {
                                  setVitalSigns({
                                    ...vitalSigns,
                                    pPulse: (
                                      parseFloat(vitalSigns.pPulse) - 2
                                    ).toString(),
                                  });
                                  setVitalSignsCheck((prev) => ({
                                    ...prev,
                                    pulse: true,
                                  }));
                                }}
                              >
                                -2
                              </button>
                              <button
                                onClick={() => {
                                  setVitalSigns({
                                    ...vitalSigns,
                                    pPulse: (
                                      parseFloat(vitalSigns.pPulse) - 1
                                    ).toString(),
                                  });
                                  setVitalSignsCheck((prev) => ({
                                    ...prev,
                                    pulse: true,
                                  }));
                                }}
                              >
                                -1
                              </button>
                              <input
                                type='text'
                                className='my_input'
                                placeholder='입력'
                                value={vitalSigns.pPulse}
                                onChange={(e) => {
                                  setVitalSigns({
                                    ...vitalSigns,
                                    pPulse: e.target.value,
                                  });
                                  setVitalSignsCheck((prev) => ({
                                    ...prev,
                                    pulse: true,
                                  }));
                                }}
                              />
                              <button
                                onClick={() => {
                                  setVitalSigns({
                                    ...vitalSigns,
                                    pPulse: (
                                      parseFloat(vitalSigns.pPulse) + 1
                                    ).toString(),
                                  });
                                  setVitalSignsCheck((prev) => ({
                                    ...prev,
                                    pulse: true,
                                  }));
                                }}
                              >
                                +1
                              </button>
                              <button
                                onClick={() => {
                                  setVitalSigns({
                                    ...vitalSigns,
                                    pPulse: (
                                      parseFloat(vitalSigns.pPulse) + 2
                                    ).toString(),
                                  });
                                  setVitalSignsCheck((prev) => ({
                                    ...prev,
                                    pulse: true,
                                  }));
                                }}
                              >
                                +2
                              </button>
                            </div>
                          </div>
                        </label>
                      </div>
                    </div>
                    <div className='vs_check_contents_wrap'>
                      <div className='checkbox_group flex_row_between_center'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          checked={vitalSignsCheck?.breath}
                          onChange={(e) =>
                            setVitalSignsCheck((prev) => ({
                              ...prev,
                              breath: e.target.checked,
                            }))
                          }
                        />
                        <label className='login_label'>
                          <div className='bp flex_row_center'>
                            <span>R 호흡</span>
                            <div className='control_btns flex_row'>
                              <button
                                type='button'
                                onClick={() => {
                                  setVitalSigns({
                                    ...vitalSigns,
                                    rBreath: (
                                      parseFloat(vitalSigns.rBreath) - 2
                                    ).toString(),
                                  });
                                  setVitalSignsCheck((prev) => ({
                                    ...prev,
                                    breath: true,
                                  }));
                                }}
                              >
                                -2
                              </button>
                              <button
                                onClick={() => {
                                  setVitalSigns({
                                    ...vitalSigns,
                                    rBreath: (
                                      parseFloat(vitalSigns.rBreath) - 1
                                    ).toString(),
                                  });
                                  setVitalSignsCheck((prev) => ({
                                    ...prev,
                                    breath: true,
                                  }));
                                }}
                              >
                                -1
                              </button>
                              <input
                                type='text'
                                className='my_input'
                                placeholder='입력'
                                value={vitalSigns.rBreath}
                                onChange={(e) => {
                                  setVitalSigns({
                                    ...vitalSigns,
                                    rBreath: e.target.value,
                                  });
                                  setVitalSignsCheck((prev) => ({
                                    ...prev,
                                    breath: true,
                                  }));
                                }}
                              />
                              <button
                                onClick={() => {
                                  setVitalSigns({
                                    ...vitalSigns,
                                    rBreath: (
                                      parseFloat(vitalSigns.rBreath) + 1
                                    ).toString(),
                                  });
                                  setVitalSignsCheck((prev) => ({
                                    ...prev,
                                    breath: true,
                                  }));
                                }}
                              >
                                +1
                              </button>
                              <button
                                onClick={() => {
                                  setVitalSigns({
                                    ...vitalSigns,
                                    rBreath: (
                                      parseFloat(vitalSigns.rBreath) + 2
                                    ).toString(),
                                  });
                                  setVitalSignsCheck((prev) => ({
                                    ...prev,
                                    breath: true,
                                  }));
                                }}
                              >
                                +2
                              </button>
                            </div>
                          </div>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
                <div className='flex_end mt-15px'>
                  <TotalBtn
                    btnText='저장'
                    className='color1 w-70px h-38px'
                    onClick={() => handleRegister9Treatment('V/S측정')}
                  />
                </div>
              </div>
            )}

            {editMode === '통증척도' && (
              <div className='edit_sec_wrap'>
                <div className='bg_wwrap'>
                  <div className='flex_row_between'>
                    <h5 className='mb-15px'>통증 척도</h5>
                    <span className='sub-text'>
                      통증척도
                      <span className='point me-7px'>{selectedGauge}</span>
                    </span>
                  </div>
                  <div className='btns_group'>
                    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                      <button
                        key={num}
                        className={`gauge ${num === selectedGauge ? 'active' : ''}`}
                        onClick={() => setSelectedGauge(num)}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                </div>
                <div className='flex_end mt-15px'>
                  <TotalBtn
                    btnText='저장'
                    className='color1 w-70px h-38px'
                    onClick={() => handleRegister9Treatment('통증척도')}
                  />
                </div>
              </div>
            )}
          </main>
        </div>
      </DraggableWrapper>
    </>
  );
};

export default Select4;
