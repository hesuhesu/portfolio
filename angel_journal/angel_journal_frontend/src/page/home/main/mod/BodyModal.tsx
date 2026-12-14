import { useState } from 'react';
import { useModal } from '../../../../common/hooks/useModal';
import { GetSymptomForm } from '../../../../interface/symptom-log';
import { Row } from '../features/Right/TabContainer';
import { usePostSymptomLog } from '../../../../hooks/symptom/usePostSymptomLog';
import { schoolInfo } from '../../../../common/state';
import { useAtomValue } from 'jotai';
import { useQueryClient } from '@tanstack/react-query';
import { BODY_PART_META, BodyPartMeta } from '../../../../common/types';

const BodyModal = ({
  data,
  item,
  // onSelectComplete,
  onClose,
  pos,
  setRows,
}: {
  data: Partial<Row>;
  item: GetSymptomForm;
  // onSelectComplete: (body: string[]) => void;
  onClose: (result: { mode: number; pos: { x: number; y: number } }) => void;
  pos: { x: number; y: number };
  setRows?: React.Dispatch<React.SetStateAction<Row[]>>;
}) => {
  const qc = useQueryClient();
  const school = useAtomValue(schoolInfo);
  const { handleModal, resetModal } = useModal();
  const [selectedBody, setSelectedBody] = useState<string[]>([]);

  const { mutate: postSymptomLog } = usePostSymptomLog();

  //부위 세부 선택 팝업
  const [isPartPopupOpen1, setIsPartPopupOpen1] = useState(false);
  const [isPartPopupOpen2, setIsPartPopupOpen2] = useState(false);
  const [isPartPopupOpen3, setIsPartPopupOpen3] = useState(false);
  const [isPartPopupOpen4, setIsPartPopupOpen4] = useState(false);
  const [isPartPopupOpen5, setIsPartPopupOpen5] = useState(false);
  const [isPartPopupOpen6, setIsPartPopupOpen6] = useState(false);
  const [isPartPopupOpen7, setIsPartPopupOpen7] = useState(false);
  const [isPartPopupOpen8, setIsPartPopupOpen8] = useState(false);
  const [isPartPopupOpen9, setIsPartPopupOpen9] = useState(false);

  // 발가락
  const handlePartButtonClick1 = () => {
    toggleBody('발가락');
    setIsPartPopupOpen1(true);
  };
  const handleClosePartPopup1 = () => {
    setIsPartPopupOpen1(false);
  };
  // 발톱
  const handlePartButtonClick2 = () => {
    toggleBody('발톱');
    setIsPartPopupOpen2(true);
  };
  const handleClosePartPopup2 = () => {
    setIsPartPopupOpen2(false);
  };
  // 얼굴
  const handlePartButtonClick3 = () => {
    // if (item.symptom === '찰과상') {
    //   handleModal({
    //     isOpen: true,
    //     contents: '얼굴 부위는 찰과상 선택이 불가합니다.',
    //     type: 'alert',
    //     depth: 2,
    //   });
    //   return;
    // }
    setIsPartPopupOpen3(true);
  };
  const handleClosePartPopup3 = () => {
    setIsPartPopupOpen3(false);
  };
  // 손가락
  const handlePartButtonClick4 = () => {
    toggleBody('손가락');
    setIsPartPopupOpen4(true);
  };
  const handleClosePartPopup4 = () => {
    setIsPartPopupOpen4(false);
  };
  // 손톱
  const handlePartButtonClick5 = () => {
    toggleBody('손톱');
    setIsPartPopupOpen5(true);
  };
  const handleClosePartPopup5 = () => {
    setIsPartPopupOpen5(false);
  };
  // 몸통
  const handlePartButtonClick6 = () => {
    setIsPartPopupOpen6(true);
  };
  const handleClosePartPopup6 = () => {
    setIsPartPopupOpen6(false);
  };
  // 뒷머리
  const handlePartButtonClick7 = () => {
    setIsPartPopupOpen7(true);
  };
  const handleClosePartPopup7 = () => {
    setIsPartPopupOpen7(false);
  };
  // 뒷몸통
  const handlePartButtonClick8 = () => {
    setIsPartPopupOpen8(true);
  };
  const handleClosePartPopup8 = () => {
    setIsPartPopupOpen8(false);
  };
  // 뒷 발
  const handlePartButtonClick9 = () => {
    setIsPartPopupOpen9(true);
  };
  const handleClosePartPopup9 = () => {
    setIsPartPopupOpen9(false);
  };

  const toggleBody = (string: string) => {
    setSelectedBody((prev) =>
      prev.includes(string)
        ? prev.filter((n) => n !== string)
        : [...prev, string],
    );
  };

  // depth 를 기반으로 가장 깊은 부위만 선택하도록 필터링(마지막 depth 에는 2가지인데, 이 때 2개가 선택될 수도 있게 구성)
  const pickDeepestBodyParts = (selected: string[]) => {
    const metaMap = new Map(BODY_PART_META.map((m) => [m.key, m]));

    const selectedMetas = selected
      .map((key) => metaMap.get(key))
      .filter(Boolean) as BodyPartMeta[];

    return selected.filter((key) => {
      const meta = metaMap.get(key);
      if (!meta) return true;

      // 규칙 D: depth 1 제거
      if (
        meta.depth === 1 &&
        selectedMetas.some((m) => m.group === meta.group && m.depth >= 2)
      ) {
        return false;
      }

      // 규칙 A: 같은 parent에서 더 깊은 depth가 있으면 제거
      const hasDeeperInSameParent = selectedMetas.some(
        (other) =>
          other.group === meta.group &&
          other.parent === meta.key &&
          other.depth > meta.depth,
      );

      return !hasDeeperInSameParent;
    });
  };

  const handleSubmit = () => {
    // onSelectComplete(selectedBody);
    const refinedBody = pickDeepestBodyParts(selectedBody);
    const payload = [
      {
        oid: item.commcodeOid,
        code: item.symptomCategoryCode,
        name: item.symptom + '(' + refinedBody.join(',') + ')',
        symptomBaseOid: item.oid,
        handwritingYn: 'N',
      },
    ] as any;
    onSubmitFunction(payload);
  };

  const onSubmitFunction = (payload: any) => {
    postSymptomLog(
      {
        schoolOid: school?.oid ?? null,
        diaryLogOid: data?.diaryLogOid ?? null,
        symptomList: payload,
      },
      {
        onSuccess: (res) => {
          if (String(res?.data?.code) === '0000' && res?.status === 200) {
            qc.invalidateQueries({
              queryKey: ['getDiaryDiaryOidDailyReport'],
            });
            const resultList: {
              name: string;
              oid: number;
              symptomOid: number;
              symptomBaseOid: number;
              handwritingYn: string;
            }[] = res.data.result?.symptomList ?? [];

            const prevList = data.symptomList ?? [];

            const newList = [
              // 1) 체크된 항목들(checkedMap)
              ...Object.values(payload).map((item: any, idx) => ({
                symptomCommcodeOid: item.oid,
                symptomLogOid: resultList[idx]?.oid ?? item.oid,
                symptomOid: resultList[idx]?.symptomOid ?? null,
                symptomBaseOid: resultList[idx]?.symptomBaseOid ?? null,
                code: item.code,
                name: item.name,
                symptomHandwritingYn: 'N',
              })),
            ];

            // 4. 기존 리스트와 병합 (중복 제거)
            const mergedList = [
              ...prevList,
              ...newList.filter(
                (newItem) =>
                  !prevList.some(
                    (prevItem) =>
                      prevItem.symptomLogOid === newItem.symptomLogOid,
                  ),
              ),
            ];

            if (data.mid === undefined || !setRows) return;
            // 5. 최종 onSelect 호출 및 모달 닫기
            setRows((prev: Row[]) =>
              prev.map((row: Row) =>
                row.mid === data.mid
                  ? {
                      ...row,
                      symptomList: mergedList,
                    }
                  : row,
              ),
            );
            resetModal(1);
            onClose({ mode: 2, pos: { x: pos.x, y: pos.y } });
          }
        },
      },
    );
  };

  return (
    <>
      <div className='modal_body'>
        <div className='humanbody_contents_wrap'>
          <button className='selected_btn color1' onClick={handleSubmit}>
            선택 완료
          </button>
          <button className='selected_btn color1' onClick={handleSubmit}>
            선택 완료{' '}
          </button>
          <div className='humanbody_front'>
            <div className='humanbody_front_arrow' />
            <div className='humanbody_front_arrow2' />

            {/* 부위 클릭 시 나오는 팝업 */}
            {/* 발가락 팝업 */}
            {isPartPopupOpen1 && (
              <div className='humanbody_detail_btns_popup_wrap bodypart1'>
                <header className='humanbody_popup_header'>
                  <h3>발가락</h3>
                  <button
                    className='closed_btn'
                    onClick={handleClosePartPopup1}
                  >
                    <img
                      alt='closed icon'
                      src={`${import.meta.env.VITE_URL_PATH}/assets/icons/humanbody_popup_closed_icon.svg`}
                      className=''
                    />
                  </button>
                </header>
                <section className='humanbody_popup_body'>
                  <div className='body_sec_btns_group mb-5px'>
                    <button
                      className={`left ${selectedBody.includes('좌측 엄지 발가락') ? 'active' : ''}`}
                      onClick={() => toggleBody('좌측 엄지 발가락')}
                    >
                      좌
                    </button>
                    <p
                      className={`${selectedBody.includes('엄지 발가락') ? 'active-18afba' : ''}`}
                      onClick={() => toggleBody('엄지 발가락')}
                    >
                      엄지
                    </p>
                    <button
                      className={`right ${selectedBody.includes('우측 엄지 발가락') ? 'active' : ''}`}
                      onClick={() => toggleBody('우측 엄지 발가락')}
                    >
                      우
                    </button>
                  </div>
                  <div className='body_sec_btns_group mb-5px'>
                    <button
                      className={`left ${selectedBody.includes('좌측 검지 발가락') ? 'active' : ''}`}
                      onClick={() => toggleBody('좌측 검지 발가락')}
                    >
                      좌
                    </button>
                    <p
                      className={`${selectedBody.includes('검지 발가락') ? 'active-18afba' : ''}`}
                      onClick={() => toggleBody('검지 발가락')}
                    >
                      검지
                    </p>
                    <button
                      className={`right ${selectedBody.includes('우측 검지 발가락') ? 'active' : ''}`}
                      onClick={() => toggleBody('우측 검지 발가락')}
                    >
                      우
                    </button>
                  </div>
                  <div className='body_sec_btns_group mb-5px'>
                    <button
                      className={`left ${selectedBody.includes('좌측 중지 발가락') ? 'active' : ''}`}
                      onClick={() => toggleBody('좌측 중지 발가락')}
                    >
                      좌
                    </button>
                    <p
                      className={`${selectedBody.includes('중지 발가락') ? 'active-18afba' : ''}`}
                      onClick={() => toggleBody('중지 발가락')}
                    >
                      중지
                    </p>
                    <button
                      className={`right ${selectedBody.includes('우측 중지 발가락') ? 'active' : ''}`}
                      onClick={() => toggleBody('우측 중지 발가락')}
                    >
                      우
                    </button>
                  </div>
                  <div className='body_sec_btns_group mb-5px'>
                    <button
                      className={`left ${selectedBody.includes('좌측 약지 발가락') ? 'active' : ''}`}
                      onClick={() => toggleBody('좌측 약지 발가락')}
                    >
                      좌
                    </button>
                    <p
                      className={`${selectedBody.includes('약지 발가락') ? 'active-18afba' : ''}`}
                      onClick={() => toggleBody('약지 발가락')}
                    >
                      약지
                    </p>
                    <button
                      className={`right ${selectedBody.includes('우측 약지 발가락') ? 'active' : ''}`}
                      onClick={() => toggleBody('우측 약지 발가락')}
                    >
                      우
                    </button>
                  </div>
                  <div className='body_sec_btns_group'>
                    <button
                      className={`left ${selectedBody.includes('좌측 새끼 발가락') ? 'active' : ''}`}
                      onClick={() => toggleBody('좌측 새끼 발가락')}
                    >
                      좌
                    </button>
                    <p
                      className={`${selectedBody.includes('새끼 발가락') ? 'active-18afba' : ''}`}
                      onClick={() => toggleBody('새끼 발가락')}
                    >
                      새끼
                    </p>
                    <button
                      className={`right ${selectedBody.includes('우측 새끼 발가락') ? 'active' : ''}`}
                      onClick={() => toggleBody('우측 새끼 발가락')}
                    >
                      우
                    </button>
                  </div>
                </section>
              </div>
            )}

            {/* 발톱 팝업 */}
            {isPartPopupOpen2 && (
              <div className='humanbody_detail_btns_popup_wrap bodypart2'>
                <header className='humanbody_popup_header'>
                  <h3>발톱</h3>
                  <button
                    className='closed_btn'
                    onClick={handleClosePartPopup2}
                  >
                    <img
                      alt='closed icon'
                      src={`${import.meta.env.VITE_URL_PATH}/assets/icons/humanbody_popup_closed_icon.svg`}
                      className=''
                    />
                  </button>
                </header>
                <section className='humanbody_popup_body'>
                  <div className='body_sec_btns_group mb-5px'>
                    <button
                      className={`left ${selectedBody.includes('좌측 엄지 발톱') ? 'active' : ''}`}
                      onClick={() => toggleBody('좌측 엄지 발톱')}
                    >
                      좌
                    </button>
                    <p
                      className={`${selectedBody.includes('엄지 발톱') ? 'active-18afba' : ''}`}
                      onClick={() => toggleBody('엄지 발톱')}
                    >
                      엄지
                    </p>
                    <button
                      className={`right ${selectedBody.includes('우측 엄지 발톱') ? 'active' : ''}`}
                      onClick={() => toggleBody('우측 엄지 발톱')}
                    >
                      우
                    </button>
                  </div>
                  <div className='body_sec_btns_group mb-5px'>
                    <button
                      className={`left ${selectedBody.includes('좌측 검지 발톱') ? 'active' : ''}`}
                      onClick={() => toggleBody('좌측 검지 발톱')}
                    >
                      좌
                    </button>
                    <p
                      className={`${selectedBody.includes('검지 발톱') ? 'active-18afba' : ''}`}
                      onClick={() => toggleBody('검지 발톱')}
                    >
                      검지
                    </p>
                    <button
                      className={`right ${selectedBody.includes('우측 검지 발톱') ? 'active' : ''}`}
                      onClick={() => toggleBody('우측 검지 발톱')}
                    >
                      우
                    </button>
                  </div>
                  <div className='body_sec_btns_group mb-5px'>
                    <button
                      className={`left ${selectedBody.includes('좌측 중지 발톱') ? 'active' : ''}`}
                      onClick={() => toggleBody('좌측 중지 발톱')}
                    >
                      좌
                    </button>
                    <p
                      className={`${selectedBody.includes('중지 발톱') ? 'active-18afba' : ''}`}
                      onClick={() => toggleBody('중지 발톱')}
                    >
                      중지
                    </p>
                    <button
                      className={`right ${selectedBody.includes('우측 중지 발톱') ? 'active' : ''}`}
                      onClick={() => toggleBody('우측 중지 발톱')}
                    >
                      우
                    </button>
                  </div>
                  <div className='body_sec_btns_group mb-5px'>
                    <button
                      className={`left ${selectedBody.includes('좌측 약지 발톱') ? 'active' : ''}`}
                      onClick={() => toggleBody('좌측 약지 발톱')}
                    >
                      좌
                    </button>
                    <p
                      className={`${selectedBody.includes('약지 발톱') ? 'active-18afba' : ''}`}
                      onClick={() => toggleBody('약지 발톱')}
                    >
                      약지
                    </p>
                    <button
                      className={`right ${selectedBody.includes('우측 약지 발톱') ? 'active' : ''}`}
                      onClick={() => toggleBody('우측 약지 발톱')}
                    >
                      우
                    </button>
                  </div>
                  <div className='body_sec_btns_group'>
                    <button
                      className={`left ${selectedBody.includes('좌측 새끼 발톱') ? 'active' : ''}`}
                      onClick={() => toggleBody('좌측 새끼 발톱')}
                    >
                      좌
                    </button>
                    <p
                      className={`${selectedBody.includes('새끼 발톱') ? 'active-18afba' : ''}`}
                      onClick={() => toggleBody('새끼 발톱')}
                    >
                      새끼
                    </p>
                    <button
                      className={`right ${selectedBody.includes('우측 새끼 발톱') ? 'active' : ''}`}
                      onClick={() => toggleBody('우측 새끼 발톱')}
                    >
                      우
                    </button>
                  </div>
                </section>
              </div>
            )}

            {/* 얼굴 팝업 */}
            {isPartPopupOpen3 && (
              <div className='humanbody_detail_btns_popup_wrap bodypart3'>
                <header className='humanbody_popup_header'>
                  <h3>얼굴</h3>
                  <button
                    className='closed_btn'
                    onClick={handleClosePartPopup3}
                  >
                    <img
                      alt='closed icon'
                      src={`${import.meta.env.VITE_URL_PATH}/assets/icons/humanbody_popup_closed_icon.svg`}
                      className=''
                    />
                  </button>
                </header>
                <section className='humanbody_popup_body'>
                  <div className='flex_row g-6px'>
                    <div className='left_wrap flex_col'>
                      <button
                        className={`humanbody_face_btn mb-5px ${selectedBody.includes('이마') ? 'active-18afba' : ''}`}
                        onClick={() => toggleBody('이마')}
                      >
                        이마
                      </button>
                      <button
                        className={`humanbody_face_btn mb-5px ${selectedBody.includes('코') ? 'active-18afba' : ''}`}
                        onClick={() => toggleBody('코')}
                      >
                        코
                      </button>
                      <button
                        className={`humanbody_face_btn mb-5px ${selectedBody.includes('입술') ? 'active-18afba' : ''}`}
                        onClick={() => toggleBody('입술')}
                      >
                        입술
                      </button>
                      <button
                        className={`humanbody_face_btn mb-5px ${selectedBody.includes('입') ? 'active-18afba' : ''}`}
                        onClick={() => toggleBody('입')}
                      >
                        입
                      </button>
                      <button
                        className={`humanbody_face_btn mb-5px ${selectedBody.includes('목') ? 'active-18afba' : ''}`}
                        onClick={() => toggleBody('목')}
                      >
                        목
                      </button>
                    </div>
                    <div className='right_Wrap face_btns_wrap'>
                      <div className='body_sec_btns_group mb-5px'>
                        <button
                          className={`left ${selectedBody.includes('좌측 귀') ? 'active' : ''}`}
                          onClick={() => toggleBody('좌측 귀')}
                        >
                          좌
                        </button>
                        <p
                          className={`${selectedBody.includes('귀') ? 'active-18afba' : ''}`}
                          onClick={() => toggleBody('귀')}
                        >
                          귀
                        </p>
                        <button
                          className={`right ${selectedBody.includes('우측 귀') ? 'active' : ''}`}
                          onClick={() => toggleBody('우측 귀')}
                        >
                          우
                        </button>
                      </div>
                      <div className='body_sec_btns_group mb-5px'>
                        <button
                          className={`left ${selectedBody.includes('좌측 눈썹') ? 'active' : ''}`}
                          onClick={() => toggleBody('좌측 눈썹')}
                        >
                          좌
                        </button>
                        <p
                          className={`${selectedBody.includes('눈썹') ? 'active-18afba' : ''}`}
                          onClick={() => toggleBody('눈썹')}
                        >
                          눈썹
                        </p>
                        <button
                          className={`right ${selectedBody.includes('우측 눈썹') ? 'active' : ''}`}
                          onClick={() => toggleBody('우측 눈썹')}
                        >
                          우
                        </button>
                      </div>
                      <div className='body_sec_btns_group mb-5px'>
                        <button
                          className={`left ${selectedBody.includes('좌측 눈') ? 'active' : ''}`}
                          onClick={() => toggleBody('좌측 눈')}
                        >
                          좌
                        </button>
                        <p
                          className={`${selectedBody.includes('눈') ? 'active-18afba' : ''}`}
                          onClick={() => toggleBody('눈')}
                        >
                          눈
                        </p>
                        <button
                          className={`right ${selectedBody.includes('우측 눈') ? 'active' : ''}`}
                          onClick={() => toggleBody('우측 눈')}
                        >
                          우
                        </button>
                      </div>
                      <div className='body_sec_btns_group mb-5px'>
                        <button
                          className={`left ${selectedBody.includes('좌측 뺨') ? 'active' : ''}`}
                          onClick={() => toggleBody('좌측 뺨')}
                        >
                          좌
                        </button>
                        <p
                          className={`${selectedBody.includes('뺨') ? 'active-18afba' : ''}`}
                          onClick={() => toggleBody('뺨')}
                        >
                          뺨
                        </p>
                        <button
                          className={`right ${selectedBody.includes('우측 뺨') ? 'active' : ''}`}
                          onClick={() => toggleBody('우측 뺨')}
                        >
                          우
                        </button>
                      </div>
                      <div className='flex_row_between g-5px'>
                        <button
                          className={`humanbody_face_btn mb-5px ${selectedBody.includes('인중') ? 'active-18afba' : ''}`}
                          onClick={() => toggleBody('인중')}
                        >
                          인중
                        </button>
                        <button
                          className={`humanbody_face_btn mb-5px ${selectedBody.includes('턱') ? 'active-18afba' : ''}`}
                          onClick={() => toggleBody('턱')}
                        >
                          턱
                        </button>
                      </div>
                    </div>
                  </div>
                </section>
              </div>
            )}

            {/* 손가락 팝업 */}
            {isPartPopupOpen4 && (
              <div className='humanbody_detail_btns_popup_wrap bodypart4'>
                <header className='humanbody_popup_header'>
                  <h3>손가락</h3>
                  <button
                    className='closed_btn'
                    onClick={handleClosePartPopup4}
                  >
                    <img
                      alt='closed icon'
                      src={`${import.meta.env.VITE_URL_PATH}/assets/icons/humanbody_popup_closed_icon.svg`}
                      className=''
                    />
                  </button>
                </header>
                <section className='humanbody_popup_body'>
                  <div className='body_sec_btns_group mb-5px'>
                    <button
                      className={`left ${selectedBody.includes('좌측 엄지 손가락') ? 'active' : ''}`}
                      onClick={() => toggleBody('좌측 엄지 손가락')}
                    >
                      좌
                    </button>
                    <p
                      className={`${selectedBody.includes('엄지 손가락') ? 'active-18afba' : ''}`}
                      onClick={() => toggleBody('엄지 손가락')}
                    >
                      엄지
                    </p>
                    <button
                      className={`right ${selectedBody.includes('우측 엄지 손가락') ? 'active' : ''}`}
                      onClick={() => toggleBody('우측 엄지 손가락')}
                    >
                      우
                    </button>
                  </div>
                  <div className='body_sec_btns_group mb-5px'>
                    <button
                      className={`left ${selectedBody.includes('좌측 검지 손가락') ? 'active' : ''}`}
                      onClick={() => toggleBody('좌측 검지 손가락')}
                    >
                      좌
                    </button>
                    <p
                      className={`${selectedBody.includes('검지 손가락') ? 'active-18afba' : ''}`}
                      onClick={() => toggleBody('검지 손가락')}
                    >
                      검지
                    </p>
                    <button
                      className={`right ${selectedBody.includes('우측 검지 손가락') ? 'active' : ''}`}
                      onClick={() => toggleBody('우측 검지 손가락')}
                    >
                      우
                    </button>
                  </div>
                  <div className='body_sec_btns_group mb-5px'>
                    <button
                      className={`left ${selectedBody.includes('좌측 중지 손가락') ? 'active' : ''}`}
                      onClick={() => toggleBody('좌측 중지 손가락')}
                    >
                      좌
                    </button>
                    <p
                      className={`${selectedBody.includes('중지 손가락') ? 'active-18afba' : ''}`}
                      onClick={() => toggleBody('중지 손가락')}
                    >
                      중지
                    </p>
                    <button
                      className={`right ${selectedBody.includes('우측 중지 손가락') ? 'active' : ''}`}
                      onClick={() => toggleBody('우측 중지 손가락')}
                    >
                      우
                    </button>
                  </div>
                  <div className='body_sec_btns_group mb-5px'>
                    <button
                      className={`left ${selectedBody.includes('좌측 약지 손가락') ? 'active' : ''}`}
                      onClick={() => toggleBody('좌측 약지 손가락')}
                    >
                      좌
                    </button>
                    <p
                      className={`${selectedBody.includes('약지 손가락') ? 'active-18afba' : ''}`}
                      onClick={() => toggleBody('약지 손가락')}
                    >
                      약지
                    </p>
                    <button
                      className={`right ${selectedBody.includes('우측 약지 손가락') ? 'active' : ''}`}
                      onClick={() => toggleBody('우측 약지 손가락')}
                    >
                      우
                    </button>
                  </div>
                  <div className='body_sec_btns_group'>
                    <button
                      className={`left ${selectedBody.includes('좌측 새끼 손가락') ? 'active' : ''}`}
                      onClick={() => toggleBody('좌측 새끼 손가락')}
                    >
                      좌
                    </button>
                    <p
                      className={`${selectedBody.includes('새끼 손가락') ? 'active-18afba' : ''}`}
                      onClick={() => toggleBody('새끼 손가락')}
                    >
                      새끼
                    </p>
                    <button
                      className={`right ${selectedBody.includes('우측 새끼 손가락') ? 'active' : ''}`}
                      onClick={() => toggleBody('우측 새끼 손가락')}
                    >
                      우
                    </button>
                  </div>
                </section>
              </div>
            )}

            {/* 손톱 팝업 */}
            {isPartPopupOpen5 && (
              <div className='humanbody_detail_btns_popup_wrap bodypart5'>
                <header className='humanbody_popup_header'>
                  <h3>손톱</h3>
                  <button
                    className='closed_btn'
                    onClick={handleClosePartPopup5}
                  >
                    <img
                      alt='closed icon'
                      src={`${import.meta.env.VITE_URL_PATH}/assets/icons/humanbody_popup_closed_icon.svg`}
                      className=''
                    />
                  </button>
                </header>
                <section className='humanbody_popup_body'>
                  <div className='body_sec_btns_group mb-5px'>
                    <button
                      className={`left ${selectedBody.includes('좌측 엄지 손톱') ? 'active' : ''}`}
                      onClick={() => toggleBody('좌측 엄지 손톱')}
                    >
                      좌
                    </button>
                    <p
                      className={`${selectedBody.includes('엄지 손톱') ? 'active-18afba' : ''}`}
                      onClick={() => toggleBody('엄지 손톱')}
                    >
                      엄지
                    </p>
                    <button
                      className={`right ${selectedBody.includes('우측 엄지 손톱') ? 'active' : ''}`}
                      onClick={() => toggleBody('우측 엄지 손톱')}
                    >
                      우
                    </button>
                  </div>
                  <div className='body_sec_btns_group mb-5px'>
                    <button
                      className={`left ${selectedBody.includes('좌측 검지 손톱') ? 'active' : ''}`}
                      onClick={() => toggleBody('좌측 검지 손톱')}
                    >
                      좌
                    </button>
                    <p
                      className={`${selectedBody.includes('검지 손톱') ? 'active-18afba' : ''}`}
                      onClick={() => toggleBody('검지 손톱')}
                    >
                      검지
                    </p>
                    <button
                      className={`right ${selectedBody.includes('우측 검지 손톱') ? 'active' : ''}`}
                      onClick={() => toggleBody('우측 검지 손톱')}
                    >
                      우
                    </button>
                  </div>
                  <div className='body_sec_btns_group mb-5px'>
                    <button
                      className={`left ${selectedBody.includes('좌측 중지 손톱') ? 'active' : ''}`}
                      onClick={() => toggleBody('좌측 중지 손톱')}
                    >
                      좌
                    </button>
                    <p
                      className={`${selectedBody.includes('중지 손톱') ? 'active-18afba' : ''}`}
                      onClick={() => toggleBody('중지 손톱')}
                    >
                      중지
                    </p>
                    <button
                      className={`right ${selectedBody.includes('우측 중지 손톱') ? 'active' : ''}`}
                      onClick={() => toggleBody('우측 중지 손톱')}
                    >
                      우
                    </button>
                  </div>
                  <div className='body_sec_btns_group mb-5px'>
                    <button
                      className={`left ${selectedBody.includes('좌측 약지 손톱') ? 'active' : ''}`}
                      onClick={() => toggleBody('좌측 약지 손톱')}
                    >
                      좌
                    </button>
                    <p
                      className={`${selectedBody.includes('약지 손톱') ? 'active-18afba' : ''}`}
                      onClick={() => toggleBody('약지 손톱')}
                    >
                      약지
                    </p>
                    <button
                      className={`right ${selectedBody.includes('우측 약지 손톱') ? 'active' : ''}`}
                      onClick={() => toggleBody('우측 약지 손톱')}
                    >
                      우
                    </button>
                  </div>
                  <div className='body_sec_btns_group'>
                    <button
                      className={`left ${selectedBody.includes('좌측 새끼 손톱') ? 'active' : ''}`}
                      onClick={() => toggleBody('좌측 새끼 손톱')}
                    >
                      좌
                    </button>
                    <p
                      className={`${selectedBody.includes('새끼 손톱') ? 'active-18afba' : ''}`}
                      onClick={() => toggleBody('새끼 손톱')}
                    >
                      새끼
                    </p>
                    <button
                      className={`right ${selectedBody.includes('우측 새끼 손톱') ? 'active' : ''}`}
                      onClick={() => toggleBody('우측 새끼 손톱')}
                    >
                      우
                    </button>
                  </div>
                </section>
              </div>
            )}

            {/** 몸통 전면 */}
            {isPartPopupOpen6 && (
              <div className='humanbody_detail_btns_popup_wrap bodypart5 w-170px'>
                <header className='humanbody_popup_header'>
                  <h3>몸통 전면</h3>
                  <button
                    className='closed_btn'
                    onClick={handleClosePartPopup6}
                  >
                    <img
                      alt='closed icon'
                      src={`${import.meta.env.VITE_URL_PATH}/assets/icons/humanbody_popup_closed_icon.svg`}
                      className=''
                    />
                  </button>
                </header>
                <section className='humanbody_popup_body'>
                  <div className='body_sec_btns_group mb-5px'>
                    <button
                      className={`left ${selectedBody.includes('좌측 쇄골') ? 'active' : ''}`}
                      onClick={() => toggleBody('좌측 쇄골')}
                    >
                      좌
                    </button>
                    <p
                      className={`${selectedBody.includes('쇄골') ? 'active-18afba' : ''}`}
                      onClick={() => toggleBody('쇄골')}
                    >
                      쇄골
                    </p>
                    <button
                      className={`right ${selectedBody.includes('우측 쇄골') ? 'active' : ''}`}
                      onClick={() => toggleBody('우측 쇄골')}
                    >
                      우
                    </button>
                  </div>
                  <div className='body_sec_btns_group mb-5px'>
                    <button
                      className={`left ${selectedBody.includes('좌측 어깨') ? 'active' : ''}`}
                      onClick={() => toggleBody('좌측 어깨')}
                    >
                      좌
                    </button>
                    <p
                      className={`${selectedBody.includes('어깨') ? 'active-18afba' : ''}`}
                      onClick={() => toggleBody('어깨')}
                    >
                      어깨
                    </p>
                    <button
                      className={`right ${selectedBody.includes('우측 어깨') ? 'active' : ''}`}
                      onClick={() => toggleBody('우측 어깨')}
                    >
                      우
                    </button>
                  </div>
                  <div className='body_sec_btns_group mb-5px'>
                    <button
                      className={`left ${selectedBody.includes('좌측 가슴') ? 'active' : ''}`}
                      onClick={() => toggleBody('좌측 가슴')}
                    >
                      좌
                    </button>
                    <p
                      className={`${selectedBody.includes('가슴') ? 'active-18afba' : ''}`}
                      onClick={() => toggleBody('가슴')}
                    >
                      가슴
                    </p>
                    <button
                      className={`right ${selectedBody.includes('우측 가슴') ? 'active' : ''}`}
                      onClick={() => toggleBody('우측 가슴')}
                    >
                      우
                    </button>
                  </div>
                  <div className='body_sec_btns_group mb-5px'>
                    <button
                      className={`left ${selectedBody.includes('좌측 명치') ? 'active' : ''}`}
                      onClick={() => toggleBody('좌측 명치')}
                    >
                      좌
                    </button>
                    <p
                      className={`${selectedBody.includes('명치') ? 'active-18afba' : ''}`}
                      onClick={() => toggleBody('명치')}
                    >
                      명치
                    </p>
                    <button
                      className={`right ${selectedBody.includes('우측 명치') ? 'active' : ''}`}
                      onClick={() => toggleBody('우측 명치')}
                    >
                      우
                    </button>
                  </div>
                  <div className='body_sec_btns_group mb-5px'>
                    <button
                      className={`left ${selectedBody.includes('좌측 늑골궁') ? 'active' : ''}`}
                      onClick={() => toggleBody('좌측 늑골궁')}
                    >
                      좌
                    </button>
                    <p
                      className={`${selectedBody.includes('늑골궁') ? 'active-18afba' : ''}`}
                      onClick={() => toggleBody('늑골궁')}
                    >
                      늑골궁
                    </p>
                    <button
                      className={`right ${selectedBody.includes('우측 늑골궁') ? 'active' : ''}`}
                      onClick={() => toggleBody('우측 늑골궁')}
                    >
                      우
                    </button>
                  </div>
                  <div className='body_sec_btns_group mb-5px'>
                    <button
                      className={`left ${selectedBody.includes('좌측 골반') ? 'active' : ''}`}
                      onClick={() => toggleBody('좌측 골반')}
                    >
                      좌
                    </button>
                    <p
                      className={`${selectedBody.includes('골반') ? 'active-18afba' : ''}`}
                      onClick={() => toggleBody('골반')}
                    >
                      골반
                    </p>
                    <button
                      className={`right ${selectedBody.includes('우측 골반') ? 'active' : ''}`}
                      onClick={() => toggleBody('우측 골반')}
                    >
                      우
                    </button>
                  </div>
                </section>
              </div>
            )}

            {/** 뒷머리 */}
            {isPartPopupOpen7 && (
              <div className='humanbody_detail_btns_popup_wrap bodypart7'>
                <header className='humanbody_popup_header'>
                  <h3>뒷머리</h3>
                  <button
                    className='closed_btn'
                    onClick={handleClosePartPopup7}
                  >
                    <img
                      alt='closed icon'
                      src={`${import.meta.env.VITE_URL_PATH}/assets/icons/humanbody_popup_closed_icon.svg`}
                      className=''
                    />
                  </button>
                </header>
                <section className='humanbody_popup_body'>
                  <div className='flex_row g-6px'>
                    <div className='left_wrap flex_col'>
                      <button
                        className={`humanbody_face_btn mb-5px w-130px ${selectedBody.includes('두개관') ? 'active-18afba' : ''}`}
                        onClick={() => toggleBody('두개관')}
                      >
                        두개관
                      </button>
                      <div className='flex_row_between g-5px'>
                        <button
                          className={`humanbody_face_btn mb-5px w-130px ${selectedBody.includes('두부후면') ? 'active-18afba' : ''}`}
                          onClick={() => toggleBody('두부후면')}
                        >
                          두부후면
                        </button>
                      </div>
                      <div className='body_sec_btns_group mb-5px'>
                        <button
                          className={`left ${selectedBody.includes('좌측 귀뒤') ? 'active' : ''}`}
                          onClick={() => toggleBody('좌측 귀뒤')}
                        >
                          좌
                        </button>
                        <p
                          className={`${selectedBody.includes('귀뒤') ? 'active-18afba' : ''}`}
                          onClick={() => toggleBody('귀뒤')}
                        >
                          귀뒤
                        </p>
                        <button
                          className={`right ${selectedBody.includes('우측 귀뒤') ? 'active' : ''}`}
                          onClick={() => toggleBody('우측 귀뒤')}
                        >
                          우
                        </button>
                      </div>
                      <button
                        className={`humanbody_face_btn mb-5px w-130px ${selectedBody.includes('뒷목') ? 'active-18afba' : ''}`}
                        onClick={() => toggleBody('뒷목')}
                      >
                        뒷목
                      </button>
                    </div>
                  </div>
                  <div className='right_Wrap face_btns_wrap'></div>
                </section>
              </div>
            )}

            {/** 몸통 전면 */}
            {isPartPopupOpen8 && (
              <div className='humanbody_detail_btns_popup_wrap bodypart8 w-170px'>
                <header className='humanbody_popup_header'>
                  <h3>몸통 후면</h3>
                  <button
                    className='closed_btn'
                    onClick={handleClosePartPopup8}
                  >
                    <img
                      alt='closed icon'
                      src={`${import.meta.env.VITE_URL_PATH}/assets/icons/humanbody_popup_closed_icon.svg`}
                      className=''
                    />
                  </button>
                </header>
                <section className='humanbody_popup_body'>
                  <div className='body_sec_btns_group mb-5px'>
                    <button
                      className={`left ${selectedBody.includes('좌측 등') ? 'active' : ''}`}
                      onClick={() => toggleBody('좌측 등')}
                    >
                      좌
                    </button>
                    <p
                      className={`${selectedBody.includes('등') ? 'active-18afba' : ''}`}
                      onClick={() => toggleBody('등')}
                    >
                      등
                    </p>
                    <button
                      className={`right ${selectedBody.includes('우측 등') ? 'active' : ''}`}
                      onClick={() => toggleBody('우측 등')}
                    >
                      우
                    </button>
                  </div>
                  <div className='body_sec_btns_group mb-5px'>
                    <button
                      className={`left ${selectedBody.includes('좌측 허리측면') ? 'active' : ''}`}
                      onClick={() => toggleBody('좌측 허리측면')}
                    >
                      좌
                    </button>
                    <p
                      className={`${selectedBody.includes('허리측면') ? 'active-18afba' : ''}`}
                      onClick={() => toggleBody('허리측면')}
                    >
                      허리측면
                    </p>
                    <button
                      className={`right ${selectedBody.includes('우측 허리측면') ? 'active' : ''}`}
                      onClick={() => toggleBody('우측 허리측면')}
                    >
                      우
                    </button>
                  </div>
                  <div className='body_sec_btns_group mb-5px'>
                    <button
                      className={`left ${selectedBody.includes('좌측 허리') ? 'active' : ''}`}
                      onClick={() => toggleBody('좌측 허리')}
                    >
                      좌
                    </button>
                    <p
                      className={`${selectedBody.includes('허리') ? 'active-18afba' : ''}`}
                      onClick={() => toggleBody('허리')}
                    >
                      허리
                    </p>
                    <button
                      className={`right ${selectedBody.includes('우측 허리') ? 'active' : ''}`}
                      onClick={() => toggleBody('우측 허리')}
                    >
                      우
                    </button>
                  </div>
                  <div className='body_sec_btns_group mb-5px'>
                    <button
                      className={`left ${selectedBody.includes('좌측 엉덩이') ? 'active' : ''}`}
                      onClick={() => toggleBody('좌측 엉덩이')}
                    >
                      좌
                    </button>
                    <p
                      className={`${selectedBody.includes('엉덩이') ? 'active-18afba' : ''}`}
                      onClick={() => toggleBody('엉덩이')}
                    >
                      엉덩이
                    </p>
                    <button
                      className={`right ${selectedBody.includes('우측 엉덩이') ? 'active' : ''}`}
                      onClick={() => toggleBody('우측 엉덩이')}
                    >
                      우
                    </button>
                  </div>
                </section>
              </div>
            )}

            {/** 발 */}
            {isPartPopupOpen9 && (
              <div className='humanbody_detail_btns_popup_wrap bodypart9 w-170px'>
                <header className='humanbody_popup_header'>
                  <h3>발</h3>
                  <button
                    className='closed_btn'
                    onClick={handleClosePartPopup9}
                  >
                    <img
                      alt='closed icon'
                      src={`${import.meta.env.VITE_URL_PATH}/assets/icons/humanbody_popup_closed_icon.svg`}
                      className=''
                    />
                  </button>
                </header>
                <section className='humanbody_popup_body'>
                  <div className='body_sec_btns_group mb-5px'>
                    <button
                      className={`left ${selectedBody.includes('좌측 발목') ? 'active' : ''}`}
                      onClick={() => toggleBody('좌측 발목')}
                    >
                      좌
                    </button>
                    <p
                      className={`${selectedBody.includes('발목') ? 'active-18afba' : ''}`}
                      onClick={() => toggleBody('발목')}
                    >
                      발목
                    </p>
                    <button
                      className={`right ${selectedBody.includes('우측 발목') ? 'active' : ''}`}
                      onClick={() => toggleBody('우측 발목')}
                    >
                      우
                    </button>
                  </div>
                  <div className='body_sec_btns_group mb-5px'>
                    <button
                      className={`left ${selectedBody.includes('좌측 복숭아뼈') ? 'active' : ''}`}
                      onClick={() => toggleBody('좌측 복숭아뼈')}
                    >
                      좌
                    </button>
                    <p
                      className={`${selectedBody.includes('복숭아뼈') ? 'active-18afba' : ''}`}
                      onClick={() => toggleBody('복숭아뼈')}
                    >
                      복숭아뼈
                    </p>
                    <button
                      className={`right ${selectedBody.includes('우측 복숭아뼈') ? 'active' : ''}`}
                      onClick={() => toggleBody('우측 복숭아뼈')}
                    >
                      우
                    </button>
                  </div>
                  <div className='body_sec_btns_group mb-5px'>
                    <button
                      className={`left ${selectedBody.includes('좌측 발꿈치') ? 'active' : ''}`}
                      onClick={() => toggleBody('좌측 발꿈치')}
                    >
                      좌
                    </button>
                    <p
                      className={`${selectedBody.includes('발꿈치') ? 'active-18afba' : ''}`}
                      onClick={() => toggleBody('발꿈치')}
                    >
                      발꿈치
                    </p>
                    <button
                      className={`right ${selectedBody.includes('우측 발꿈치') ? 'active' : ''}`}
                      onClick={() => toggleBody('우측 발꿈치')}
                    >
                      우
                    </button>
                  </div>
                  <div className='body_sec_btns_group mb-5px'>
                    <button
                      className={`left ${selectedBody.includes('좌측 발바닥') ? 'active' : ''}`}
                      onClick={() => toggleBody('좌측 발바닥')}
                    >
                      좌
                    </button>
                    <p
                      className={`${selectedBody.includes('발바닥') ? 'active-18afba' : ''}`}
                      onClick={() => toggleBody('발바닥')}
                    >
                      발바닥
                    </p>
                    <button
                      className={`right ${selectedBody.includes('우측 발바닥') ? 'active' : ''}`}
                      onClick={() => toggleBody('우측 발바닥')}
                    >
                      우
                    </button>
                  </div>
                </section>
              </div>
            )}

            <button
              className={`front f-h1 ${selectedBody.includes('두부전면') ? 'active' : ''}`}
              onClick={() => toggleBody('두부전면')}
            >
              <div className='circle' />
              <span>두부전면</span>
            </button>
            <div onClick={handlePartButtonClick3}>
              <div className='face_area' />
              <button
                className={`front f-h2 ${selectedBody.includes('이마') ? 'active' : ''}`}
                onClick={() => toggleBody('이마')}
              >
                <div className='circle' />
                <span>이마</span>
              </button>
              <button
                className={`front f-h3 ${selectedBody.includes('눈썹') ? 'active' : ''}`}
                onClick={() => toggleBody('눈썹')}
              >
                <div className='circle' />
                <span>눈썹</span>
              </button>
              <button
                className={`front f-h4 ${selectedBody.includes('귀') ? 'active' : ''}`}
                onClick={() => toggleBody('귀')}
              >
                <div className='circle' />
                <span>귀</span>
              </button>
              <button
                className={`front f-h5 ${selectedBody.includes('눈') ? 'active' : ''}`}
                onClick={() => toggleBody('눈')}
              >
                <div className='circle' />
                <span>눈</span>
              </button>
              <button
                className={`front f-h6 ${selectedBody.includes('코') ? 'active' : ''}`}
                onClick={() => toggleBody('코')}
              >
                <div className='circle' />
                <span>코</span>
              </button>
              <button
                className={`front f-h7 ${selectedBody.includes('뺨') ? 'active' : ''}`}
                onClick={() => toggleBody('뺨')}
              >
                <div className='circle' />
                <span>뺨</span>
              </button>
              <button
                className={`front f-h8 ${selectedBody.includes('인중') ? 'active' : ''}`}
                onClick={() => toggleBody('인중')}
              >
                <div className='circle' />
                <span>인중</span>
              </button>
              <button
                className={`front f-h9 ${selectedBody.includes('입') ? 'active' : ''}`}
                onClick={() => toggleBody('입')}
              >
                <div className='circle' />
                <span>입</span>
              </button>
              <button
                className={`front f-h10 ${selectedBody.includes('입술') ? 'active' : ''}`}
                onClick={() => toggleBody('입술')}
              >
                <div className='circle' />
                <span>입술</span>
              </button>
              <button
                className={`front f-h11 ${selectedBody.includes('턱') ? 'active' : ''}`}
                onClick={() => toggleBody('턱')}
              >
                <div className='circle' />
                <span>턱</span>
              </button>
              <button
                className={`front f-h12 ${selectedBody.includes('목') ? 'active' : ''}`}
                onClick={() => toggleBody('목')}
              >
                <div className='circle' />
                <span>목</span>
              </button>
            </div>

            <button
              className={`front f-b1 ${selectedBody.includes('쇄골') ? 'active' : ''}`}
              onClick={() => {
                handlePartButtonClick6();
                toggleBody('쇄골');
              }}
            >
              <div className='circle' />
              <span>쇄골</span>
            </button>
            <button
              className={`front f-b2 ${selectedBody.includes('어깨') ? 'active' : ''}`}
              onClick={() => {
                handlePartButtonClick6();
                toggleBody('어깨');
              }}
            >
              <div className='circle' />
              <span>어깨</span>
            </button>
            <button
              className={`front f-b3 ${selectedBody.includes('삼각근전면부/우') ? 'active' : ''}`}
              onClick={() => {
                toggleBody('삼각근전면부/우');
              }}
            >
              <div className='circle' />
              <span>
                삼각근
                <br />
                전면부/우
              </span>
            </button>
            <button
              className={`front f-b3-2 ${selectedBody.includes('삼각근전면부/좌') ? 'active' : ''}`}
              onClick={() => {
                toggleBody('삼각근전면부/좌');
              }}
            >
              <div className='circle' />
              <span>
                삼각근
                <br />
                전면부/좌
              </span>
            </button>
            <button
              className={`front f-b4-1 ${selectedBody.includes('액와/우') ? 'active' : ''}`}
              onClick={() => toggleBody('액와/우')}
            >
              <div className='circle' />
              <span>액와/우</span>
            </button>
            <button
              className={`front f-b4 ${selectedBody.includes('가슴') ? 'active' : ''}`}
              onClick={() => {
                handlePartButtonClick6();
                toggleBody('가슴');
              }}
            >
              <div className='circle' />
              <span>가슴</span>
            </button>
            <button
              className={`front f-b4-2 ${selectedBody.includes('액와/좌') ? 'active' : ''}`}
              onClick={() => toggleBody('액와/좌')}
            >
              <div className='circle' />
              <span>액와/좌</span>
            </button>
            <button
              className={`front f-b5 ${selectedBody.includes('상완/우') ? 'active' : ''}`}
              onClick={() => {
                toggleBody('상완/우');
              }}
            >
              <div className='circle' />
              <span>상완/우</span>
            </button>
            <button
              className={`front f-b5-2 ${selectedBody.includes('상완/좌') ? 'active' : ''}`}
              onClick={() => {
                toggleBody('상완/좌');
              }}
            >
              <div className='circle' />
              <span>상완/좌</span>
            </button>
            <button
              className={`front f-b6 ${selectedBody.includes('명치') ? 'active' : ''}`}
              onClick={() => {
                handlePartButtonClick6();
                toggleBody('명치');
              }}
            >
              <div className='circle' />
              <span>명치</span>
            </button>
            <button
              className={`front f-b7 ${selectedBody.includes('상지/우') ? 'active' : ''}`}
              onClick={() => {
                toggleBody('상지/우');
              }}
            >
              <div className='circle' />
              <span>상지/우</span>
            </button>
            <button
              className={`front f-b7-2 ${selectedBody.includes('상지/좌') ? 'active' : ''}`}
              onClick={() => {
                toggleBody('상지/좌');
              }}
            >
              <div className='circle' />
              <span>상지/좌</span>
            </button>
            <button
              className={`front f-b8 ${selectedBody.includes('늑골궁') ? 'active' : ''}`}
              onClick={() => {
                handlePartButtonClick6();
                toggleBody('늑골궁');
              }}
            >
              <div className='circle' />
              <span>늑골궁</span>
            </button>
            <button
              className={`front f-b9 ${selectedBody.includes('전완/우') ? 'active' : ''}`}
              onClick={() => {
                toggleBody('전완/우');
              }}
            >
              <div className='circle' />
              <span>전완/우</span>
            </button>
            <button
              className={`front f-b9-2 ${selectedBody.includes('전완/좌') ? 'active' : ''}`}
              onClick={() => {
                toggleBody('전완/좌');
              }}
            >
              <div className='circle' />
              <span>전완/좌</span>
            </button>
            <button
              className={`front f-b10 ${selectedBody.includes('우상복부') ? 'active' : ''}`}
              onClick={() => toggleBody('우상복부')}
            >
              <div className='circle' />
              <span>우상복부</span>
            </button>
            <button
              className={`front f-b11 ${selectedBody.includes('좌상복부') ? 'active' : ''}`}
              onClick={() => toggleBody('좌상복부')}
            >
              <div className='circle' />
              <span>좌상복부</span>
            </button>
            <button
              className={`front f-b12 ${selectedBody.includes('복부') ? 'active' : ''}`}
              onClick={() => toggleBody('복부')}
            >
              <div className='circle' />
              <span>복부</span>
            </button>
            <button
              className={`front f-b13 ${selectedBody.includes('우하복부') ? 'active' : ''}`}
              onClick={() => toggleBody('우하복부')}
            >
              <div className='circle' />
              <span>우하복부</span>
            </button>
            <button
              className={`front f-b14 ${selectedBody.includes('좌하복부') ? 'active' : ''}`}
              onClick={() => toggleBody('좌하복부')}
            >
              <div className='circle' />
              <span>좌하복부</span>
            </button>
            <button
              className={`front f-b15 ${selectedBody.includes('손목/우') ? 'active' : ''}`}
              onClick={() => toggleBody('손목/우')}
            >
              <div className='circle' />
              <span>손목/우</span>
            </button>
            <button
              className={`front f-b16 ${selectedBody.includes('골반') ? 'active' : ''}`}
              onClick={() => {
                handlePartButtonClick6();
                toggleBody('골반');
              }}
            >
              <div className='circle' />
              <span>골반</span>
            </button>
            <button
              className={`front f-b17 ${selectedBody.includes('손목/좌') ? 'active' : ''}`}
              onClick={() => toggleBody('손목/좌')}
            >
              <div className='circle' />
              <span>손목/좌</span>
            </button>
            <button
              className={`front f-b18 ${selectedBody.includes('손바닥/우') ? 'active' : ''}`}
              onClick={() => toggleBody('손바닥/우')}
            >
              <div className='circle' />
              <span>손바닥/우</span>
            </button>
            <button
              className={`front f-b18-2 ${selectedBody.includes('손등/좌') ? 'active' : ''}`}
              onClick={() => toggleBody('손등/좌')}
            >
              <div className='circle' />
              <span>손등/좌</span>
            </button>
            <button
              className={`front f-b19 ${selectedBody.includes('생식기') ? 'active' : ''}`}
              onClick={() => toggleBody('생식기')}
            >
              <div className='circle' />
              <span>생식기</span>
            </button>
            <div>
              <div className='finger_area' />
              <button
                className={`front f-b20 ${
                  selectedBody.includes('손가락') ? 'active' : ''
                }`}
                onClick={handlePartButtonClick4}
              >
                <div className='circle' />
                <span>손가락</span>
              </button>
            </div>

            <button
              className={`front f-b21 ${
                selectedBody.includes('손톱') ? 'active' : ''
              }`}
              onClick={handlePartButtonClick5}
            >
              <div className='circle' />
              <span>손톱</span>
            </button>

            <button
              className={`front f-l1 ${selectedBody.includes('대퇴부/우') ? 'active' : ''}`}
              onClick={() => {
                toggleBody('대퇴부/우');
              }}
            >
              <div className='circle' />
              <span>대퇴부/우</span>
            </button>
            <button
              className={`front f-l1-2 ${selectedBody.includes('대퇴부/좌') ? 'active' : ''}`}
              onClick={() => {
                toggleBody('대퇴부/좌');
              }}
            >
              <div className='circle' />
              <span>대퇴부/좌</span>
            </button>
            <button
              className={`front f-l2 ${selectedBody.includes('무릎/우') ? 'active' : ''}`}
              onClick={() => {
                toggleBody('무릎/우');
              }}
            >
              <div className='circle' />
              <span>무릎/우</span>
            </button>
            <button
              className={`front f-l2-2 ${selectedBody.includes('무릎/좌') ? 'active' : ''}`}
              onClick={() => {
                toggleBody('무릎/좌');
              }}
            >
              <div className='circle' />
              <span>무릎/좌</span>
            </button>
            <button
              className={`front f-l3 ${selectedBody.includes('하지/우') ? 'active' : ''}`}
              onClick={() => {
                toggleBody('하지/우');
              }}
            >
              <div className='circle' />
              <span>하지/우</span>
            </button>
            <button
              className={`front f-l3-2 ${selectedBody.includes('하지/좌') ? 'active' : ''}`}
              onClick={() => {
                toggleBody('하지/좌');
              }}
            >
              <div className='circle' />
              <span>하지/좌</span>
            </button>
            <button
              className={`front f-l4 ${selectedBody.includes('발등/우') ? 'active' : ''}`}
              onClick={() => toggleBody('발등/우')}
            >
              <div className='circle' />
              <span>발등/우</span>
            </button>
            <button
              className={`front f-l5 ${selectedBody.includes('발등/좌') ? 'active' : ''}`}
              onClick={() => toggleBody('발등/좌')}
            >
              <div className='circle' />
              <span>발등/좌</span>
            </button>
            <button
              className={`front f-l6 ${
                selectedBody.includes('발가락') ? 'active' : ''
              }`}
              onClick={handlePartButtonClick1}
            >
              <div className='circle' />
              <span>발가락</span>
            </button>
            <button
              className={`front f-l7 
              ${selectedBody.includes('발톱') ? 'active' : ''}`}
              onClick={handlePartButtonClick2}
            >
              <div className='circle' />
              <span>발톱</span>
            </button>
          </div>

          {/* 몸통 후면 */}
          <div className='humanbody_back'>
            <div className='humanbody_back_arrow' />
            <button
              className={`back b-1 ${selectedBody.includes('두개관') ? 'active' : ''}`}
              onClick={() => {
                handlePartButtonClick7();
                toggleBody('두개관');
              }}
            >
              <div className='circle' />
              <span>두개관</span>
            </button>
            <button
              className={`back b-2 ${selectedBody.includes('두부후면') ? 'active' : ''}`}
              onClick={() => {
                handlePartButtonClick7();
                toggleBody('두부후면');
              }}
            >
              <div className='circle' />
              <span>두부후면</span>
            </button>
            <button
              className={`back b-17 ${selectedBody.includes('귀뒤') ? 'active' : ''}`}
              onClick={() => {
                handlePartButtonClick7();
                toggleBody('귀뒤');
              }}
            >
              <div className='circle' />
              <span>귀뒤</span>
            </button>
            <button
              className={`back b-3 ${selectedBody.includes('뒷목') ? 'active' : ''}`}
              onClick={() => {
                handlePartButtonClick7();
                toggleBody('뒷목');
              }}
            >
              <div className='circle' />
              <span>뒷목</span>
            </button>
            <button
              className={`back b-4 ${selectedBody.includes('삼각근후면부/좌') ? 'active' : ''}`}
              onClick={() => {
                toggleBody('삼각근후면부/좌');
              }}
            >
              <div className='circle' />
              <span>
                삼각근
                <br />
                후면부/좌
              </span>
            </button>
            <button
              className={`back b-4-2 ${selectedBody.includes('삼각근후면부/우') ? 'active' : ''}`}
              onClick={() => {
                toggleBody('삼각근후면부/우');
              }}
            >
              <div className='circle' />
              <span>
                삼각근
                <br />
                후면부/우
              </span>
            </button>
            <button
              className={`back b-5 ${selectedBody.includes('등') ? 'active' : ''}`}
              onClick={() => {
                handlePartButtonClick8();
                toggleBody('등');
              }}
            >
              <div className='circle' />
              <span>등</span>
            </button>
            <button
              className={`back b-6 ${selectedBody.includes('팔꿈치/좌') ? 'active' : ''}`}
              onClick={() => {
                toggleBody('팔꿈치/좌');
              }}
            >
              <div className='circle' />
              <span>팔꿈치/좌</span>
            </button>
            <button
              className={`back b-6-2 ${selectedBody.includes('팔꿈치/우') ? 'active' : ''}`}
              onClick={() => {
                toggleBody('팔꿈치/우');
              }}
            >
              <div className='circle' />
              <span>팔꿈치/우</span>
            </button>
            <button
              className={`back b-7 ${selectedBody.includes('허리') ? 'active' : ''}`}
              onClick={() => {
                handlePartButtonClick8();
                toggleBody('허리');
              }}
            >
              <div className='circle' />
              <span>허리</span>
            </button>
            <button
              className={`back b-8 ${selectedBody.includes('엉덩이') ? 'active' : ''}`}
              onClick={() => {
                handlePartButtonClick8();
                toggleBody('엉덩이');
              }}
            >
              <div className='circle' />
              <span>엉덩이</span>
            </button>
            <button
              className={`back b-9 ${selectedBody.includes('손등/우') ? 'active' : ''}`}
              onClick={() => {
                toggleBody('손등/우');
              }}
            >
              <div className='circle' />
              <span>손등/우</span>
            </button>
            <button
              className={`back b-10 ${selectedBody.includes('대퇴뒤/좌') ? 'active' : ''}`}
              onClick={() => {
                toggleBody('대퇴뒤/좌');
              }}
            >
              <div className='circle' />
              <span>대퇴뒤/좌</span>
            </button>
            <button
              className={`back b-10-2 ${selectedBody.includes('대퇴뒤/우') ? 'active' : ''}`}
              onClick={() => {
                toggleBody('대퇴뒤/우');
              }}
            >
              <div className='circle' />
              <span>대퇴뒤/우</span>
            </button>
            {/* <button
              className={`back b-11 ${selectedBody.includes('하지/우') ? 'active' : ''}`}
              onClick={() => toggleBody('하지/우')}
            >
              <div className='circle' />
              <span>하지/우</span>
            </button>
            <button
              className={`back b-11-2 ${selectedBody.includes('하지/좌') ? 'active' : ''}`}
              onClick={() => toggleBody('하지/좌')}
            >
              <div className='circle' />
              <span>하지/좌</span>
            </button> */}
            <button
              className={`back b-12 ${selectedBody.includes('오금/좌') ? 'active' : ''}`}
              onClick={() => {
                toggleBody('오금/좌');
              }}
            >
              <div className='circle' />
              <span>오금/좌</span>
            </button>
            <button
              className={`back b-12-2 ${selectedBody.includes('오금/우') ? 'active' : ''}`}
              onClick={() => {
                toggleBody('오금/우');
              }}
            >
              <div className='circle' />
              <span>오금/우</span>
            </button>
            <button
              className={`back b-13 ${selectedBody.includes('종아리/좌') ? 'active' : ''}`}
              onClick={() => {
                toggleBody('종아리/좌');
              }}
            >
              <div className='circle' />
              <span>종아리/좌</span>
            </button>
            <button
              className={`back b-13-2 ${selectedBody.includes('종아리/우') ? 'active' : ''}`}
              onClick={() => {
                toggleBody('종아리/우');
              }}
            >
              <div className='circle' />
              <span>종아리/우</span>
            </button>
            <button
              className={`back b-14 ${selectedBody.includes('복숭아뼈') ? 'active' : ''}`}
              onClick={() => {
                handlePartButtonClick9();
                toggleBody('복숭아뼈');
              }}
            >
              <div className='circle' />
              <span>복숭아뼈</span>
            </button>
            <button
              className={`back b-15 ${selectedBody.includes('발꿈치') ? 'active' : ''}`}
              onClick={() => {
                handlePartButtonClick9();
                toggleBody('발꿈치');
              }}
            >
              <div className='circle' />
              <span>발꿈치</span>
            </button>
            <button
              className={`back b-16 ${selectedBody.includes('발바닥') ? 'active' : ''}`}
              onClick={() => {
                handlePartButtonClick9();
                toggleBody('발바닥');
              }}
            >
              <div className='circle' />
              <span>발바닥</span>
            </button>
            {/** 신규 */}
            <button
              className={`back b-18 ${selectedBody.includes('허리측면') ? 'active' : ''}`}
              onClick={() => {
                handlePartButtonClick8();
                toggleBody('허리측면');
              }}
            >
              <div className='circle' />
              <span>허리측면</span>
            </button>
            <button
              className={`back b-19 ${selectedBody.includes('발목') ? 'active' : ''}`}
              onClick={() => {
                handlePartButtonClick9();
                toggleBody('발목');
              }}
            >
              <div className='circle' />
              <span>발목</span>
            </button>
            <button
              className={`back b-20 ${selectedBody.includes('손바닥/좌') ? 'active' : ''}`}
              onClick={() => toggleBody('손바닥/좌')}
            >
              <div className='circle' />
              <span>손바닥/좌</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default BodyModal;
