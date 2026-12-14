import { useAtomValue, useSetAtom } from 'jotai';
import { useEffect, useRef, useState } from 'react';
import { Accordion } from 'react-bootstrap';
import { useModal } from '../../../../common/hooks/useModal';
import { basicTab4Boolean, schoolInfo, scInfo } from '../../../../common/state';
import DraggableWrapper from '../../../../common/wrapper/DraggableWrapper';
import { useGetCommcodeSolution } from '../../../../hooks/commcode/useGetCommcodeSolution';
import {
  GetCommcodeSolutionForm,
  GetCommcodeSolutionFormCodeInfoList,
} from '../../../../interface/commcode';
import {
  GetMyTreatmentForm,
  GetMyTreatmentFormTreatmentList,
} from '../../../../interface/my-treatment';
import { defaultPostTreatmentLogApiFormTreatmentInfoList } from '../../../../interface/treatment-log';
import { setY } from '../../../../common/utils/setY';

const MainPopupPublish9 = ({
  onClose,
  position,
  data,
  setRows,
}: {
  onClose: () => void;
  position: { x: number; y: number };
  data: Partial<GetMyTreatmentForm>;
  setRows: React.Dispatch<React.SetStateAction<GetMyTreatmentForm[]>>;
}) => {
  const sc = useAtomValue(scInfo);
  const setBasicTab4Boolean = useSetAtom(basicTab4Boolean);
  const school = useAtomValue(schoolInfo);

  const { handleModal } = useModal();

  const [keyword, setKeyword] = useState<string>('');

  const [pos, setPos] = useState<{ x: number; y: number }>({
    x: position.x + 70,
    y: setY(position.y, 431.19),
  });
  // accordion 열기 닫기
  const [activeKey, setActiveKey] = useState<string | null>(null);
  // 선택된 처치 항목

  const handleToggle = () => {
    setActiveKey(activeKey === 'expand' ? null : 'expand');
  };

  const symptomList = data.symptomList ?? [];

  // symptomNameList 처리
  const symptomNameList = Array.from(
    new Set(symptomList.map((item: any) => item.symptom)),
  ).join(',');

  // symptomCommcodeOidList 처리
  const symptomCommcodeOidList = Array.from(
    new Set(
      symptomList
        .map((item: any) => {
          const match = sc.find((s) => s.code === item.symptomCategoryCode);
          return match ? match.oid : null;
        })
        .filter((oid: any) => oid !== null),
    ),
  ).join(',');

  const { data: getCommcodeSolution } = useGetCommcodeSolution({
    schoolOid: school?.oid ?? null,
    symptomCommcodeOidList: symptomCommcodeOidList,
    symptomNameList: symptomNameList,
  });

  const handleClose = () => onClose();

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
      };
    });

    if (data.mid === undefined || !setRows) return;
    setBasicTab4Boolean(true);
    setRows((prev: GetMyTreatmentForm[]) =>
      prev.map((row: GetMyTreatmentForm) =>
        row.mid === data.mid
          ? {
              ...row,
              treatmentList: [
                ...(row.treatmentList ?? []),
                ...treatmentList.map((t, index) => ({
                  // Provide a placeholder treatmentLogOid for the local UI model
                  medicineOid: t.medicineOid,
                  treatmentCode: t.treatmentCode,
                  treatment: t.treatment,
                  treatmentDetail: (t as any).treatmentDetail ?? null,
                })),
              ],
              modify: true,
            }
          : row,
      ),
    );
    onClose();
  };

  const handleRegister9Treatment = (str: string, code: string = '') => {
    const addData = {
      ...defaultPostTreatmentLogApiFormTreatmentInfoList,
      treatmentCode: code,
      treatment: str,
    };
    if (data.mid === undefined || !setRows) return;
    setRows((prev: GetMyTreatmentForm[]) =>
      prev.map((row: GetMyTreatmentForm) =>
        row.mid === data.mid
          ? {
              ...row,
              treatmentList: [
                ...(row.treatmentList ?? []),
                {
                  ...addData,
                },
              ],
              modify: true,
            }
          : row,
      ),
    );
    onClose();
  };

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [lineCount, setLineCount] = useState(1);

  const adjustTextareaHeight = () => {
    const textarea = textareaRef.current;
    if (textarea) {
      // 높이를 최소 높이로 초기화
      textarea.style.height = '20px';
      // 텍스트 높이에 맞춰 높이 조절 (최대 높이 제한)
      const newHeight = Math.min(textarea.scrollHeight, 65);
      textarea.style.height = `${newHeight}px`;

      if (textarea.scrollHeight > 65) {
        textarea.style.overflowY = 'auto';
      } else {
        textarea.style.overflowY = 'hidden';
      }

      const lineHeight = parseInt(getComputedStyle(textarea).lineHeight) || 20;
      const actualLineCount = Math.floor(newHeight / lineHeight);
      setLineCount(actualLineCount);
    }
  };

  // text가 변경될 때마다 높이 조절
  useEffect(() => {
    adjustTextareaHeight();
  }, [keyword]);

  return (
    <>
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
                type='text'
                className='my_input'
                placeholder='직접 입력해주세요.'
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    handleCustomTreatment(String(e.currentTarget.value));
                  }
                }}
              />
            </div> */}
            <div className='popup_textarea_wrap main_popup_textarea mb-15px'>
              <textarea
                className='my_textarea popup_textarea'
                placeholder='직접 입력해주세요.'
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    handleCustomTreatment(String(e.currentTarget.value));
                  }
                }}
                maxLength={1000}
                ref={textareaRef}
                style={{
                  resize: 'none',
                  minHeight: '20px',
                  maxHeight: '65px',
                }}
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
                      className={`item ${data?.treatmentList?.some((t: GetMyTreatmentFormTreatmentList) => t.treatment === '드레싱') ? 'active' : ''}`}
                      onClick={() => handleRegister9Treatment('드레싱', 'A')}
                    >
                      <div className=''>드레싱</div>
                    </button>
                    <button
                      className={`item ${data?.treatmentList?.some((t: GetMyTreatmentFormTreatmentList) => t.treatment === '냉찜질') ? 'active' : ''}`}
                      onClick={() => handleRegister9Treatment('냉찜질', 'B')}
                    >
                      <div>냉찜질</div>
                    </button>
                    <button
                      className={`item ${data?.treatmentList?.some((t: GetMyTreatmentFormTreatmentList) => t.treatment === '보건지도') ? 'active' : ''}`}
                      onClick={() => handleRegister9Treatment('보건지도', 'D')}
                    >
                      <div className='edit'>보건지도</div>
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
                          className={`item ${data?.treatmentList?.some((t: GetMyTreatmentFormTreatmentList) => t.treatment === '온찜질') ? 'active' : ''}`}
                          onClick={() =>
                            handleRegister9Treatment('온찜질', 'C')
                          }
                        >
                          <div className=''>온찜질</div>
                        </button>
                        <button
                          className={`item ${data?.treatmentList?.some((t: GetMyTreatmentFormTreatmentList) => t.treatment === '침상안정') ? 'active' : ''}`}
                          onClick={() =>
                            handleRegister9Treatment('침상안정', 'E')
                          }
                        >
                          <div className='edit'>침상안정</div>
                        </button>
                        <button
                          className={`item ${data?.treatmentList?.some((t: GetMyTreatmentFormTreatmentList) => t.treatment === '통증척도') ? 'active' : ''}`}
                          onClick={() =>
                            handleRegister9Treatment('통증척도', 'N')
                          }
                        >
                          <div className='edit'>통증척도</div>
                        </button>
                        <button
                          className={`item ${data?.treatmentList?.some((t: GetMyTreatmentFormTreatmentList) => t.treatment === '건강상담') ? 'active' : ''}`}
                          onClick={() =>
                            handleRegister9Treatment('건강상담', 'F')
                          }
                        >
                          <div className=''>건강상담</div>
                        </button>
                        <button
                          className={`item ${data?.treatmentList?.some((t: GetMyTreatmentFormTreatmentList) => t.treatment === 'V/S측정') ? 'active' : ''}`}
                          onClick={() =>
                            handleRegister9Treatment('V/S측정', 'J')
                          }
                        >
                          <div className='edit'>V/S측정</div>
                        </button>
                        <button
                          className={`item ${data?.treatmentList?.some((t: GetMyTreatmentFormTreatmentList) => t.treatment === '병원이송') ? 'active' : ''}`}
                          onClick={() =>
                            handleRegister9Treatment('병원이송', 'G')
                          }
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
                              String(t.treatment),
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
          </main>
        </div>
      </DraggableWrapper>
    </>
  );
};

export default MainPopupPublish9;
