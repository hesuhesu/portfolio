import { useEffect, useState } from 'react';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import { useAtomValue } from 'jotai';
import { schoolInfo } from '../../../../common/state';
import { useGetAdminMedicalSurvey } from '../../../../hooks/admin-medical-survey/useGetAdminMedicalSurvey';
import { usePatchAdminMedicalSurveyOid } from '../../../../hooks/admin-medical-survey/usePatchAdminMedicalSurveyOid';
import { defaultPatchAdminMedicalSurveyApiOidForm } from '../../../../interface/admin-medical-survey';
type SchoolType = 'K' | 'E' | 'M' | 'H' | 'S' | 'C';
type GradeYN = Record<string, 'Y' | 'N'>;

// API에서 내려오는 구조 예시:
// { H: [{1: "N"}, {2: "Y"}], M: [{1: "N"}, {2: "N"}, {12: "Y"}] }
interface ParsedData {
  [key: string]: { [key: string]: 'Y' | 'N' }[];
}

const schoolLabels: Record<SchoolType, string> = {
  K: '유치원',
  E: '초등학교',
  M: '중학교',
  H: '고등학교',
  S: '특수학교',
  C: '사업체',
};

const Tab4 = () => {
  const school = useAtomValue(schoolInfo);
  const { data: getAdminMedicalSurvey } = useGetAdminMedicalSurvey(
    school?.oid ?? null,
    1,
  );
  const { mutate: patchAdminMedicalSurvey } = usePatchAdminMedicalSurveyOid();

  // 동적으로 학년 정보를 저장
  const [gradeState, setGradeState] = useState<
    Partial<Record<SchoolType, GradeYN>>
  >({});

  const [questionUseYn, setQuestionUseYn] = useState<Record<number, 'Y' | 'N'>>(
    {
      1: 'Y',
      2: 'Y',
      3: 'Y',
      4: 'N',
      5: 'N',
      6: 'N',
    },
  );

  // ✅ API 데이터 파싱
  useEffect(() => {
    if (getAdminMedicalSurvey) {
      setQuestionUseYn({
        1: getAdminMedicalSurvey.no1UseYn || 'Y',
        2: getAdminMedicalSurvey.no2UseYn || 'Y',
        3: getAdminMedicalSurvey.no3UseYn || 'Y',
        4: getAdminMedicalSurvey.no4UseYn || 'N',
        5: getAdminMedicalSurvey.no5UseYn || 'N',
        6: getAdminMedicalSurvey.no6UseYn || 'N',
      });
    }
    if (getAdminMedicalSurvey?.usingDetail) {
      const parsed: Record<SchoolType, GradeYN> = {
        K: {},
        E: {},
        M: {},
        H: {},
        S: {},
        C: {},
      };

      // Object.entries(getAdminMedicalSurvey?.usingDetail as ParsedData).forEach(
      //   ([schoolType, grades]) => {
      //     parsed[schoolType as SchoolType] = {};
      //     grades.forEach((g) => {
      //       const [gradeNum, yn] = Object.entries(g)[0];
      //       parsed[schoolType as SchoolType][Number(gradeNum)] = yn as
      //         | 'Y'
      //         | 'N';
      //     });
      //   },
      // );
      Object.entries(getAdminMedicalSurvey?.usingDetail as ParsedData).forEach(
        ([schoolType, grades]) => {
          parsed[schoolType as SchoolType] = {};
          grades.forEach((g) => {
            const [gradeNum, yn] = Object.entries(g)[0];
            parsed[schoolType as SchoolType][String(gradeNum)] = yn;
          });
        },
      );
      setGradeState(parsed);
    }
  }, [getAdminMedicalSurvey]);

  // 전체 토글
  const handleAllToggle = () => {
    const allChecked = Object.values(gradeState).every((grades) =>
      Object.values(grades).every((v) => v === 'Y'),
    );

    const newState: Record<SchoolType, GradeYN> = {
      K: {},
      E: {},
      M: {},
      H: {},
      S: {},
      C: {},
    };
    Object.entries(gradeState).forEach(([schoolType, grades]) => {
      const newGrades: GradeYN = {};
      Object.keys(grades).forEach((gradeNum) => {
        newGrades[gradeNum] = allChecked ? 'N' : 'Y';
      });
      newState[schoolType as SchoolType] = newGrades;
    });
    setGradeState(newState);
  };

  // 개별 토글
  const handleToggle = (schoolType: SchoolType, gradeNum: number) => {
    setGradeState((prev) => {
      const currentGrades = (prev[schoolType] ?? {}) as GradeYN;
      const currentYN = currentGrades[gradeNum] ?? 'N';
      return {
        ...prev,
        [schoolType]: {
          ...currentGrades,
          [gradeNum]: currentYN === 'Y' ? 'N' : 'Y',
        },
      };
    });
  };

  // 저장
  const handleSave = () => {
    const cleaned = Object.fromEntries(
      Object.entries(gradeState)
        .filter(([_, grades]) => Object.keys(grades).length > 0)
        .map(([schoolType, grades]) => [
          schoolType,
          Object.entries(grades).map(([gradeNum, yn]) => ({ [gradeNum]: yn })),
        ]),
    );

    const payload = {
      ...defaultPatchAdminMedicalSurveyApiOidForm,
      oid: getAdminMedicalSurvey?.oid ?? null,
      schoolOid: school?.oid ?? null,
      usingDetail: cleaned, // 빈 객체 제거 후
      no1UseYn: questionUseYn[1],
      no2UseYn: questionUseYn[2],
      no3UseYn: questionUseYn[3],
      no4UseYn: questionUseYn[4],
      no5UseYn: questionUseYn[5],
      no6UseYn: questionUseYn[6],
    };
    patchAdminMedicalSurvey(payload);
  };

  const handleQuestionToggle = (no: number, value: 'Y' | 'N') => {
    setQuestionUseYn((prev) => ({
      ...prev,
      [no]: value,
    }));
  };

  return (
    <>
      <h3 className='title mb-25px'>대기자 문진표 질문 관리</h3>
      <div className='input_row_wrap'>
        <span className='mr-15px'>사용 학년</span>
        <span className='sub_text'>
          미사용 학년은 학년, 반, 이름만 입력할 수 있습니다.
        </span>
      </div>

      <div className='checkbox_wrap mb-25px'>
        {/* 전체 선택 */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            marginBottom: '10px',
          }}
        >
          <input
            type='checkbox'
            className='my_checkbox'
            id='op_all'
            checked={Object.values(gradeState).every((grades) =>
              Object.values(grades).every((v) => v === 'Y'),
            )}
            onChange={handleAllToggle}
          />
          <label
            htmlFor='op_all'
            className='login_label f-222'
            style={{ marginLeft: '6px' }}
          >
            전체
          </label>
        </div>

        {/* 학교별 */}
        {Object.entries(gradeState)
          .filter(([_, grades]) => Object.keys(grades).length > 0) // ✅ 데이터 없는 건 제외
          .map(([schoolType, grades]) => (
            <div
              key={schoolType}
              style={{
                display: 'flex',
                alignItems: 'center',
                marginBottom: '10px',
              }}
            >
              {/* 학교명 */}
              <span
                style={{
                  display: 'inline-block',
                  width: '75px',
                  fontWeight: 'bold',
                  textAlign: 'center',
                }}
              >
                {schoolLabels[schoolType as SchoolType]}
              </span>

              {/* 학년도별 체크박스 */}
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                {Object.entries(grades).map(([gradeNum, yn]) => (
                  <div
                    key={gradeNum}
                    style={{ display: 'flex', alignItems: 'center' }}
                  >
                    <input
                      type='checkbox'
                      className='my_checkbox'
                      id={`${schoolType}_${gradeNum}`}
                      checked={yn === 'Y'}
                      onChange={() =>
                        handleToggle(schoolType as SchoolType, Number(gradeNum))
                      }
                    />
                    <label
                      htmlFor={`${schoolType}_${gradeNum}`}
                      className='login_label f-222'
                      style={{ marginLeft: '4px' }}
                    >
                      {gradeNum}학년
                    </label>
                  </div>
                ))}
              </div>
            </div>
          ))}
      </div>
      <p className='mini_title'>문진표 질문 목록</p>
      <div className='my_table_wrap setting_table mb-20px'>
        <table className='my_table basic_table'>
          <colgroup>
            <col style={{ width: '70px' }} />
            <col style={{ width: '360px' }} />
            <col />
            <col style={{ width: '180px' }} />
          </colgroup>
          <thead>
            <tr>
              <th>No.</th>
              <th>질문 제목</th>
              <th>질문 내용</th>
              <th>사용 여부</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td className='t-left pe-14px'>어디가 아픈가요?</td>
              <td className='t-left pe-14px'>
                ① 머리 ② 배 ③ 감기 ④ 상처 ⑤ 기타
              </td>
              <td>
                <div className='radio_wrap w-fit m-auto'>
                  {/* <div className='radio_group'>
                    <input
                      type='radio'
                      id='op8'
                      name='options1'
                      value='Y'
                      checked={questionUseYn[1] === 'Y'}
                      onChange={() => handleQuestionToggle(1, 'Y')}
                    />
                    <label htmlFor='op8'>사용</label>
                  </div>
                  <div className='radio_group'>
                    <input
                      type='radio'
                      id='op9'
                      name='options1'
                      value='N'
                      checked={questionUseYn[1] === 'N'}
                      onChange={() => handleQuestionToggle(1, 'N')}
                    />
                    <label htmlFor='op9'>미사용</label>
                  </div> */}
                  -
                </div>
              </td>
            </tr>
            <tr>
              <td>2</td>
              <td className='t-left pe-14px'>언제부터 아팠나요?</td>
              <td className='t-left pe-14px'>
                ① 오늘 ② 어제 ③ 며칠 전부터 계속 ④ 모름
              </td>
              <td>
                <div className='radio_wrap w-fit m-auto'>
                  {/* <div className='radio_group'>
                    <input
                      type='radio'
                      id='op10'
                      name='options2'
                      value='option2'
                      checked={questionUseYn[2] === 'Y'}
                      onChange={() => handleQuestionToggle(2, 'Y')}
                    />
                    <label htmlFor='op10'>사용</label>
                  </div>
                  <div className='radio_group'>
                    <input
                      type='radio'
                      id='op11'
                      name='options2'
                      value='option2'
                      checked={questionUseYn[2] === 'N'}
                      onChange={() => handleQuestionToggle(2, 'N')}
                    />
                    <label htmlFor='op11'>미사용</label>
                  </div> */}
                  -
                </div>
              </td>
            </tr>
            <tr>
              <td>3</td>
              <td className='t-left pe-14px'>
                얼마나 아픈가요?(0~10까지 통증척도 표시)
              </td>
              <td className='t-left pe-14px'>0~10 까지 선택</td>
              <td>
                <div className='radio_wrap w-fit m-auto'>
                  {/* <div className='radio_group'>
                    <input
                      type='radio'
                      id='op12'
                      name='options3'
                      value='option3'
                      checked={questionUseYn[3] === 'Y'}
                      onChange={() => handleQuestionToggle(3, 'Y')}
                    />
                    <label htmlFor='op12'>사용</label>
                  </div>
                  <div className='radio_group'>
                    <input
                      type='radio'
                      id='op13'
                      name='options3'
                      value='option3'
                      checked={questionUseYn[3] === 'N'}
                      onChange={() => handleQuestionToggle(3, 'N')}
                    />
                    <label htmlFor='op13'>미사용</label>
                  </div> */}
                  -
                </div>
              </td>
            </tr>
            <tr>
              <td>4</td>
              <td className='t-left pe-14px'>약은 먹었나요?</td>
              <td className='t-left pe-14px'>① 아니오 ② 예</td>
              <td>
                <div className='radio_wrap w-fit m-auto'>
                  <div className='radio_group'>
                    <input
                      type='radio'
                      id='op14'
                      name='options4'
                      value='option4'
                      checked={questionUseYn[4] === 'Y'}
                      onChange={() => handleQuestionToggle(4, 'Y')}
                    />
                    <label htmlFor='op14'>사용</label>
                  </div>
                  <div className='radio_group'>
                    <input
                      type='radio'
                      id='op15'
                      name='options4'
                      value='option4'
                      checked={questionUseYn[4] === 'N'}
                      onChange={() => handleQuestionToggle(4, 'N')}
                    />
                    <label htmlFor='op15'>미사용</label>
                  </div>
                </div>
              </td>
            </tr>
            <tr>
              <td>5</td>
              <td className='t-left pe-14px'>
                약이나 음식에 알레르기가 있나요?
              </td>
              <td className='t-left pe-14px'>① 없다. ② 있다.</td>
              <td>
                <div className='radio_wrap w-fit m-auto'>
                  <div className='radio_group'>
                    <input
                      type='radio'
                      id='op16'
                      name='options5'
                      value='option5'
                      checked={questionUseYn[5] === 'Y'}
                      onChange={() => handleQuestionToggle(5, 'Y')}
                    />
                    <label htmlFor='op16'>사용</label>
                  </div>
                  <div className='radio_group'>
                    <input
                      type='radio'
                      id='op17'
                      name='options5'
                      value='option5'
                      checked={questionUseYn[5] === 'N'}
                      onChange={() => handleQuestionToggle(5, 'N')}
                    />
                    <label htmlFor='op17'>미사용</label>
                  </div>
                </div>
              </td>
            </tr>
            <tr>
              <td>6</td>
              <td className='t-left pe-14px'>
                보건선생님께 바라는 점이 있으면 적어주세요.
              </td>
              <td className='t-left pe-14px'>주관식</td>
              <td>
                <div className='radio_wrap w-fit m-auto'>
                  <div className='radio_group'>
                    <input
                      type='radio'
                      id='op18'
                      name='options6'
                      value='option6'
                      checked={questionUseYn[6] === 'Y'}
                      onChange={() => handleQuestionToggle(6, 'Y')}
                    />
                    <label htmlFor='op18'>사용</label>
                  </div>
                  <div className='radio_group'>
                    <input
                      type='radio'
                      id='op19'
                      name='options6'
                      value='option6'
                      checked={questionUseYn[6] === 'N'}
                      onChange={() => handleQuestionToggle(6, 'N')}
                    />
                    <label htmlFor='op19'>미사용</label>
                  </div>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className='flex_end'>
        <TotalBtn
          btnText='저장'
          className='color1 w-92px h-46px'
          onClick={handleSave}
        />
      </div>
    </>
  );
};

export default Tab4;
