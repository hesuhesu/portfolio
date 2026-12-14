import { useState } from 'react';
import { useModal } from '../../../../common/hooks/useModal';
import { GetSymptomForm } from '../../../../interface/symptom-log';
import { Row } from '../features/Right/TabContainer';
import { usePostSymptomLog } from '../../../../hooks/symptom/usePostSymptomLog';
import { useAtomValue } from 'jotai';
import { schoolInfo } from '../../../../common/state';
import { useQueryClient } from '@tanstack/react-query';

const ToothModal = ({
  data,
  item,
  // onSelectComplete,
  onClose,
  pos,
  setRows,
}: {
  data: Partial<Row>;
  item: GetSymptomForm;
  // onSelectComplete: (selectedTeeth: number[]) => void;
  onClose: (result: { mode: number; pos: { x: number; y: number } }) => void;
  pos: { x: number; y: number };
  setRows?: React.Dispatch<React.SetStateAction<Row[]>>;
}) => {
  const qc = useQueryClient();
  const school = useAtomValue(schoolInfo);
  const { resetModal } = useModal();
  const [selectedTeeth, setSelectedTeeth] = useState<number[]>([]);

  const { mutate: postSymptomLog } = usePostSymptomLog();

  const toggleTooth = (num: number) => {
    setSelectedTeeth((prev) =>
      prev.includes(num) ? prev.filter((n) => n !== num) : [...prev, num],
    );
  };

  const handleSubmit = () => {
    // onSelectComplete(selectedTeeth);

    const payload = [
      {
        oid: item.commcodeOid,
        code: item.symptomCategoryCode,
        name:
          item.symptom +
          '(' +
          selectedTeeth.map((teeth) => toothKeyValue[teeth]).join(',') +
          ')',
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

  // 치아 부위별 매핑 (원래 태그에 맞게)
  const toothGroups = {
    앞니: [12, 11, 21, 22],
    송곳니: [13, 23],
    제1작은어금니: [14, 24],
    제2작은어금니: [15, 25],
    제1큰어금니: [16, 26],
    제2큰어금니: [17, 27],
    사랑니: [18, 28, 48, 38],
    제2대구치: [47, 37],
    제1대구치: [46, 36],
    제2소구치: [45, 35],
    제1소구치: [44, 34],
    견치: [43, 33],
    측절치: [42, 41, 31, 32],
  };

  const toothKeyValue: Record<number, string> = {
    11: '상악 우측 중철치',
    12: '상악 우측 측절치',
    13: '상악 우측 송곳니',
    14: '상악 우측 제1소구치',
    15: '상악 우측 제2소구치',
    16: '상악 우측 제1대구치',
    17: '상악 우측 제2대구치',
    18: '상악 우측 사랑니',
    21: '상악 좌측 중철치',
    22: '상악 좌측 측절치',
    23: '상악 좌측 송곳니',
    24: '상악 좌측 제1소구치',
    25: '상악 좌측 제2소구치',
    26: '상악 좌측 제1대구치',
    27: '상악 좌측 제2대구치',
    28: '상악 좌측 사랑니',
    31: '하악 좌측 중절치',
    32: '하악 좌측 측절치',
    33: '하악 좌측 견치',
    34: '하악 좌측 제1소구치',
    35: '하악 좌측 제2소구치',
    36: '하악 좌측 제1대구치',
    37: '하악 좌측 제2대구치',
    38: '하악 좌측 사랑니',
    41: '하악 우측 중절치',
    42: '하악 우측 측절치',
    43: '하악 우측 견치',
    44: '하악 우측 제1소구치',
    45: '하악 우측 제2소구치',
    46: '하악 우측 제1대구치',
    47: '하악 우측 제2대구치',
    48: '하악 우측 사랑니',
  };

  // 부위별 active 상태 확인 함수
  const isGroupActive = (groupTeeth: number[]) => {
    return groupTeeth.some((tooth) => selectedTeeth.includes(tooth));
  };

  return (
    <>
      <div className='modal_body'>
        <div className='tooth_contents_wrap'>
          <button className='selected_btn color1' onClick={handleSubmit}>
            선택 완료
          </button>
          <button className='selected_btn color1' onClick={handleSubmit}>
            선택 완료{' '}
          </button>
          <div className='part_title_wrap'>
            <span className='top_tooth'>상악</span>
            <span className='bottom_tooth'>하악</span>
          </div>
          <div className='tooth_sec'>
            <div className='part_name_wrap'>
              <span
                className={`t-n1 ${isGroupActive(toothGroups['앞니']) ? 'active' : ''}`}
              >
                앞니
              </span>
              <span
                className={`t-n2 ${isGroupActive(toothGroups['송곳니']) ? 'active' : ''}`}
              >
                송곳니
              </span>
              <span
                className={`t-n3 ${isGroupActive(toothGroups['제1작은어금니']) ? 'active' : ''}`}
              >
                제1 작은어금니
              </span>
              <span
                className={`t-n4 ${isGroupActive(toothGroups['제2작은어금니']) ? 'active' : ''}`}
              >
                제2 작은어금니
              </span>
              <span
                className={`t-n5 ${isGroupActive(toothGroups['제1큰어금니']) ? 'active' : ''}`}
              >
                제1 큰어금니
              </span>
              <span
                className={`t-n6 ${isGroupActive(toothGroups['제2큰어금니']) ? 'active' : ''}`}
              >
                제2 큰어금니
              </span>
              <span
                className={`t-n7 ${isGroupActive(toothGroups['사랑니']) ? 'active' : ''}`}
              >
                사랑니
                <br />
                [제3대구치]
              </span>
              <span
                className={`t-n8 ${isGroupActive(toothGroups['제2대구치']) ? 'active' : ''}`}
              >
                제2대구치
              </span>
              <span
                className={`t-n9 ${isGroupActive(toothGroups['제1대구치']) ? 'active' : ''}`}
              >
                제1대구치
              </span>
              <span
                className={`t-n10 ${isGroupActive(toothGroups['제2소구치']) ? 'active' : ''}`}
              >
                제2소구치
              </span>
              <span
                className={`t-n11 ${isGroupActive(toothGroups['제1소구치']) ? 'active' : ''}`}
              >
                제1소구치
              </span>
              <span
                className={`t-n12 ${isGroupActive(toothGroups['견치']) ? 'active' : ''}`}
              >
                견치
              </span>
              <span
                className={`t-n13 ${isGroupActive(toothGroups['측절치']) ? 'active' : ''}`}
              >
                측절치
              </span>
            </div>

            {/* 상악 - button 클래스의 숫자 = 치아 이미지 숫자 */}
            <button
              className={`tooth_selected_btn t-t18 ${selectedTeeth.includes(18) ? 'active' : ''}`}
              onClick={() => toggleTooth(18)}
            >
              <div className='circle' />
            </button>
            <button
              className={`tooth_selected_btn t-t17 ${selectedTeeth.includes(17) ? 'active' : ''}`}
              onClick={() => toggleTooth(17)}
            >
              <div className='circle' />
            </button>
            <button
              className={`tooth_selected_btn t-t16 ${selectedTeeth.includes(16) ? 'active' : ''}`}
              onClick={() => toggleTooth(16)}
            >
              <div className='circle' />
            </button>
            <button
              className={`tooth_selected_btn t-t15 ${selectedTeeth.includes(15) ? 'active' : ''}`}
              onClick={() => toggleTooth(15)}
            >
              <div className='circle' />
            </button>
            <button
              className={`tooth_selected_btn t-t14 ${selectedTeeth.includes(14) ? 'active' : ''}`}
              onClick={() => toggleTooth(14)}
            >
              <div className='circle' />
            </button>
            <button
              className={`tooth_selected_btn t-t13 ${selectedTeeth.includes(13) ? 'active' : ''}`}
              onClick={() => toggleTooth(13)}
            >
              <div className='circle' />
            </button>
            <button
              className={`tooth_selected_btn t-t12 ${selectedTeeth.includes(12) ? 'active' : ''}`}
              onClick={() => toggleTooth(12)}
            >
              <div className='circle' />
            </button>
            <button
              className={`tooth_selected_btn t-t11 ${selectedTeeth.includes(11) ? 'active' : ''}`}
              onClick={() => toggleTooth(11)}
            >
              <div className='circle' />
            </button>
            <button
              className={`tooth_selected_btn t-t21 ${selectedTeeth.includes(21) ? 'active' : ''}`}
              onClick={() => toggleTooth(21)}
            >
              <div className='circle' />
            </button>
            <button
              className={`tooth_selected_btn t-t22 ${selectedTeeth.includes(22) ? 'active' : ''}`}
              onClick={() => toggleTooth(22)}
            >
              <div className='circle' />
            </button>
            <button
              className={`tooth_selected_btn t-t23 ${selectedTeeth.includes(23) ? 'active' : ''}`}
              onClick={() => toggleTooth(23)}
            >
              <div className='circle' />
            </button>
            <button
              className={`tooth_selected_btn t-t24 ${selectedTeeth.includes(24) ? 'active' : ''}`}
              onClick={() => toggleTooth(24)}
            >
              <div className='circle' />
            </button>
            <button
              className={`tooth_selected_btn t-t25 ${selectedTeeth.includes(25) ? 'active' : ''}`}
              onClick={() => toggleTooth(25)}
            >
              <div className='circle' />
            </button>
            <button
              className={`tooth_selected_btn t-t26 ${selectedTeeth.includes(26) ? 'active' : ''}`}
              onClick={() => toggleTooth(26)}
            >
              <div className='circle' />
            </button>
            <button
              className={`tooth_selected_btn t-t27 ${selectedTeeth.includes(27) ? 'active' : ''}`}
              onClick={() => toggleTooth(27)}
            >
              <div className='circle' />
            </button>
            <button
              className={`tooth_selected_btn t-t28 ${selectedTeeth.includes(28) ? 'active' : ''}`}
              onClick={() => toggleTooth(28)}
            >
              <div className='circle' />
            </button>

            {/* 하악 */}
            <button
              className={`tooth_selected_btn t-b48 ${selectedTeeth.includes(48) ? 'active' : ''}`}
              onClick={() => toggleTooth(48)}
            >
              <div className='circle' />
            </button>
            <button
              className={`tooth_selected_btn t-b47 ${selectedTeeth.includes(47) ? 'active' : ''}`}
              onClick={() => toggleTooth(47)}
            >
              <div className='circle' />
            </button>
            <button
              className={`tooth_selected_btn t-b46 ${selectedTeeth.includes(46) ? 'active' : ''}`}
              onClick={() => toggleTooth(46)}
            >
              <div className='circle' />
            </button>
            <button
              className={`tooth_selected_btn t-b45 ${selectedTeeth.includes(45) ? 'active' : ''}`}
              onClick={() => toggleTooth(45)}
            >
              <div className='circle' />
            </button>
            <button
              className={`tooth_selected_btn t-b44 ${selectedTeeth.includes(44) ? 'active' : ''}`}
              onClick={() => toggleTooth(44)}
            >
              <div className='circle' />
            </button>
            <button
              className={`tooth_selected_btn t-b43 ${selectedTeeth.includes(43) ? 'active' : ''}`}
              onClick={() => toggleTooth(43)}
            >
              <div className='circle' />
            </button>
            <button
              className={`tooth_selected_btn t-b42 ${selectedTeeth.includes(42) ? 'active' : ''}`}
              onClick={() => toggleTooth(42)}
            >
              <div className='circle' />
            </button>
            <button
              className={`tooth_selected_btn t-b41 ${selectedTeeth.includes(41) ? 'active' : ''}`}
              onClick={() => toggleTooth(41)}
            >
              <div className='circle' />
            </button>
            <button
              className={`tooth_selected_btn t-b31 ${selectedTeeth.includes(31) ? 'active' : ''}`}
              onClick={() => toggleTooth(31)}
            >
              <div className='circle' />
            </button>
            <button
              className={`tooth_selected_btn t-b32 ${selectedTeeth.includes(32) ? 'active' : ''}`}
              onClick={() => toggleTooth(32)}
            >
              <div className='circle' />
            </button>
            <button
              className={`tooth_selected_btn t-b33 ${selectedTeeth.includes(33) ? 'active' : ''}`}
              onClick={() => toggleTooth(33)}
            >
              <div className='circle' />
            </button>
            <button
              className={`tooth_selected_btn t-b34 ${selectedTeeth.includes(34) ? 'active' : ''}`}
              onClick={() => toggleTooth(34)}
            >
              <div className='circle' />
            </button>
            <button
              className={`tooth_selected_btn t-b35 ${selectedTeeth.includes(35) ? 'active' : ''}`}
              onClick={() => toggleTooth(35)}
            >
              <div className='circle' />
            </button>
            <button
              className={`tooth_selected_btn t-b36 ${selectedTeeth.includes(36) ? 'active' : ''}`}
              onClick={() => toggleTooth(36)}
            >
              <div className='circle' />
            </button>
            <button
              className={`tooth_selected_btn t-b37 ${selectedTeeth.includes(37) ? 'active' : ''}`}
              onClick={() => toggleTooth(37)}
            >
              <div className='circle' />
            </button>
            <button
              className={`tooth_selected_btn t-b38 ${selectedTeeth.includes(38) ? 'active' : ''}`}
              onClick={() => toggleTooth(38)}
            >
              <div className='circle' />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ToothModal;
