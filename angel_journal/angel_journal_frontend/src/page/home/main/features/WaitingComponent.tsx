import { useQueryClient } from '@tanstack/react-query';
import dayjs from 'dayjs';
import { useAtomValue } from 'jotai';
import { useEffect, useMemo, useRef, useState } from 'react';
import EmptyTr from '../../../../common/components/EmptyTr';
import useGoToNavigation from '../../../../common/hooks/useGoToNavigation';
import { useModal } from '../../../../common/hooks/useModal';
import { jwtInfo, schoolInfo } from '../../../../common/state';
import { useGetAdminMedicalSurvey } from '../../../../hooks/admin-medical-survey/useGetAdminMedicalSurvey';
import { usePostDiaryLog } from '../../../../hooks/diary/usePostDiaryLog';
import { useGetMedicalSurveyWaiting } from '../../../../hooks/medical-survey/useGetMedicalSurveyWaiting';
import { useMedicalWaitingSse } from '../../../../hooks/medical-survey/useMedicalWaitingSse';
import { usePutMedicalSurveyOidWaitingState } from '../../../../hooks/medical-survey/usePutMedicalSurveyOidWaitingState';
import {
  defaultPostDiaryLogApiForm,
  GetDiaryForm,
} from '../../../../interface/diary';
import {
  defaultGetMedicalSurveyWaitingApiForm,
  GetMedicalSurveyWaitingApiForm,
  GetMedicalSurveyWaitingForm,
} from '../../../../interface/medical-survey';
import { usePopup } from '../hooks/usePopup';
import HealthUtilizationRecordPopup from '../popups/HealthUtilizationRecordPopup';
import QuestionnairePopup from '../popups/QuestionnairePopup';
import { GetAdminProgramManagementForm } from '../../../../interface/admin-program-management';

interface HoverRowInfo {
  data: GetMedicalSurveyWaitingForm;
  rect: DOMRect;
}

const columns = [
  { key: 'no', label: 'No', width: '40px', sortable: true },
  { key: 'school', label: '학교', width: '35px' },
  { key: 'grade', label: '학년/반', sortable: true },
  { key: 'name', label: '이름/성별', width: '105px', sortable: true },
  { key: 'survey', label: '문진표', width: '50px' },
  { key: 'process', label: '진행', width: '50px' },
];

const WaitingComponent = ({
  getDiary,
  getAdminProgramManagement,
  schoolSub,
}: {
  getDiary: GetDiaryForm;
  getAdminProgramManagement: GetAdminProgramManagementForm;
  schoolSub?: string;
}) => {
  const qc = useQueryClient();
  const jwt = useAtomValue(jwtInfo);
  const school = useAtomValue(schoolInfo);

  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  const { popups, openPopup, closePopup } = usePopup();

  // ✅ query string에서 date 추출
  const queryDate = new URLSearchParams(window.location.search).get('date');

  // 문진표
  const [hover, setHover] = useState<HoverRowInfo | null>(null);
  const [questionnaire, setQuestionnaire] = useState<number | null>(null);

  const [waitingSearchParams, setWaitingSearchParams] =
    useState<GetMedicalSurveyWaitingApiForm>({
      ...defaultGetMedicalSurveyWaitingApiForm,
      state: '0',
      schoolSub: schoolSub ?? null,
    });

  // 대기자 조회 (갱신은 SSE 수신 시 invalidate 로 재호출)
  const { data: getMedicalSurveyWaiting } =
    useGetMedicalSurveyWaiting(waitingSearchParams);
  const waitingSseEnabled =
    !!waitingSearchParams?.date &&
    !!waitingSearchParams?.schoolOid &&
    !!waitingSearchParams?.state;
  useMedicalWaitingSse(waitingSseEnabled, waitingSearchParams?.schoolOid);
  const { data: getAdminMedicalSurveyForm } = useGetAdminMedicalSurvey(
    Number(school?.oid),
    questionnaire,
  );

  // 대기자 진료로 넘기기
  const { mutate: postDiaryLog } = usePostDiaryLog();
  // 대기자 상태 변경
  const { mutate: putMedicalSurveyOidWaitingState } =
    usePutMedicalSurveyOidWaitingState();

  const [sortStates, setSortStates] = useState({
    grade: null as 'up' | 'down' | null,
    name: null as 'up' | 'down' | null,
  });
  const sortedData = useMemo(() => {
    if (!getMedicalSurveyWaiting) return [];

    let result = [...getMedicalSurveyWaiting];

    if (sortStates.grade) {
      result.sort((a, b) => {
        const v1 = `${a.grade ?? ''}-${a.className ?? ''}`;
        const v2 = `${b.grade ?? ''}-${b.className ?? ''}`;
        return sortStates.grade === 'up'
          ? v1.localeCompare(v2)
          : v2.localeCompare(v1);
      });
    }

    if (sortStates.name) {
      result.sort((a, b) => {
        const n1 = a.name ?? '';
        const n2 = b.name ?? '';
        return sortStates.name === 'up'
          ? n1.localeCompare(n2)
          : n2.localeCompare(n1);
      });
    }

    return result;
  }, [getMedicalSurveyWaiting, sortStates]);
  const toggleSort = (column: keyof typeof sortStates) => {
    setSortStates((prev) => {
      const next =
        prev[column] === null
          ? 'up'
          : prev[column] === 'up'
            ? 'down'
            : null;
      return {
        grade: null,
        name: null,
        [column]: next,
      };
    });
  };
  const getSortClass = (column: keyof typeof sortStates) => {
    const state = sortStates[column];
    return state ? `sort sort_${state}_red` : 'sort sort_down';
  };

  useEffect(() => {
    if (queryDate) {
      setWaitingSearchParams((prev) => ({
        ...prev,
        date: queryDate,
      }));
    }
  }, [queryDate]);

  useEffect(() => {
    // school 객체 참조가 바뀌어도 실제 oid/sub 값이 같으면 상태를 유지해
    // SSE 재연결이 불필요하게 다시 발생하지 않도록 한다.
    const nextSchoolOid = school?.oid ? Number(school.oid) : null;
    const nextSchoolSub = schoolSub ?? null;
    setWaitingSearchParams((prev) => {
      if (
        prev.schoolOid === nextSchoolOid &&
        (prev.schoolSub ?? null) === nextSchoolSub
      ) {
        return prev;
      }
      return {
        ...prev,
        schoolOid: nextSchoolOid,
        schoolSub: nextSchoolSub,
      };
    });
  }, [school?.oid, schoolSub]);

  // 문진표 설정
  const handleSetUpQuestionnaire = () => {
    // if (school?.adminYn !== 'Y') {
    //   handleModal({
    //     isOpen: true,
    //     title: '문진표 설정',
    //     contents: '문진표 설정은 관리자만 접근할 수 있습니다.',
    //     type: 'alert',
    //   });
    //   return;
    // }
    goToNavigation('menu/setting?tab=questionnaire', {}, false);
  };

  const handleShowQuestionnaire = (item: GetMedicalSurveyWaitingForm) => {
    if (
      getAdminMedicalSurveyForm?.usingDetail?.[getDiary?.schoolSub]
        ?.map(
          (detail: { [key: number]: 'Y' | 'N' }) =>
            detail[Number(item.patient?.grade)],
        )
        ?.includes('N')
    ) {
      handleModal({
        isOpen: true,
        title: '문진표 확인',
        contents: '해당 학년은 \n문진표를 작성하지 않는 학년입니다.',
        type: 'alert',
      });
      return;
    }
    setQuestionnaire(item.oid);
  };

  const handleRight = (item: GetMedicalSurveyWaitingForm) => {
    // 대기자 state가 0인지 확인
    if (item.state !== 0) {
      handleModal({
        isOpen: true,
        title: '진료 불가',
        contents: `이미 처리된 대기자입니다.\n현재 상태: ${item.state === 1 ? '대기중' : item.state === 2 ? '진료중' : '완료'}`,
        type: 'alert',
      });
      return;
    }

    putMedicalSurveyOidWaitingState(
      {
        oid: item.oid,
        state: 2,
      },
      {
        onSuccess: (res) => {
          if (String(res?.data?.code) === '0000' && res?.status === 200) {
            // 성공 시 상태값 변경
            postDiaryLog(
              {
                data: {
                  ...defaultPostDiaryLogApiForm,
                  diaryOid: getDiary?.diaryOid,
                  schoolOid: Number(school?.oid),
                  entryTime: dayjs().format('HH:mm'),
                  flag: item.patient.patientType,
                  patientOid: item.patient.patientOid,
                  treater: String(jwt?.name),
                  memberOid: Number(jwt?.['1004IlgUserOid']),
                  type: 'DIARY_LOG_INSERT',
                  medicalSurveyOid: item.oid,
                },
              },
              {
                onSuccess: (res) => {
                  if (
                    String(res?.data?.code) === '0000' &&
                    res?.status === 200
                  ) {
                    qc.invalidateQueries({
                      queryKey: ['getDiaryLog'],
                    });
                    if (getAdminProgramManagement?.logPopupYn === 'Y') {
                      openPopup(
                        'healthRecord',
                        {
                          x: 999,
                          y: 999,
                        },
                        {
                          patientOid: item.patient?.patientOid,
                          flag: item.patient?.patientType,
                        },
                      );
                    }
                  }
                },
              },
            );
            return;
          }
        },
      },
    );
  };

  const handleGoToKio = () => {
    localStorage.setItem('kio_autoLogin', 'true');
    localStorage.removeItem('kio_angel_accessToken');
    localStorage.removeItem('kio_schoolOid');
    localStorage.removeItem('kio_schoolSub');
    localStorage.removeItem('kio_authId');
    localStorage.removeItem('kio_authPw');
    window.open(`${import.meta.env.VITE_URL_PATH}/kio`, '_blank');
  };

  // 각 행의 ref를 저장
  const rowRefs = useRef<Record<number, HTMLTableCellElement | null>>({});

  return (
    <>
      {hover && (
        <div
          className='tooltip_wrap detail'
          style={{
            position: 'absolute',
            top: `${hover.rect.top + window.scrollY}px`,
            left: `${hover.rect.right + 20}px`, // 셀 오른쪽에 띄움
            zIndex: 1000,
          }}
        >
          <div className='tooltip_content_sec'>
            <h5>건강상태</h5>
            <ul>
              <li>{hover.data.patient.healthMemo || '특이사항 없음'}</li>
            </ul>
          </div>
          <div className='tooltip_content_sec'>
            <h5>주의사항</h5>
            <ul>
              <li>{hover.data.patient.caution || '주의사항 없음'}</li>
            </ul>
          </div>
        </div>
      )}
      {popups.healthRecord.show && popups.healthRecord.position && (
        <HealthUtilizationRecordPopup
          onClose={() => closePopup('healthRecord')}
          // position={popups.healthRecord.position}
          patientOid={popups.healthRecord.data?.patientOid || 0}
          target={popups.healthRecord.data?.flag || ''}
          type='popup3'
        />
      )}
      {questionnaire && (
        <QuestionnairePopup
          getAdminMedicalSurveyForm={getAdminMedicalSurveyForm}
          basicData={getMedicalSurveyWaiting?.find(
            (item: GetMedicalSurveyWaitingForm) => item.oid === questionnaire,
          )}
          id={questionnaire}
          onClose={() => setQuestionnaire(null)}
        />
      )}
      <div className='my_table_wrap' style={{ minHeight: '90px' }}>
        <table className='my_table'>
          <colgroup>
            <col style={{ width: '40px' }} />
            {/* <col style={{ width: '35px' }} /> */}
            <col />
            {/* <col style={{ width: '40px' }} /> */}
            <col style={{ width: '105px' }} />
            <col style={{ width: '50px' }} />
            <col style={{ width: '50px' }} />
          </colgroup>
          <thead>
            <tr>
              <th>No</th>
              {/* <th>학교</th> */}
              <th
                className={getSortClass('grade')}
                onClick={() => toggleSort('grade')}
              >
                <span className='t-nowrap'>학년/반</span>
              </th>
              {/* <th>번호</th> */}
              <th
                className={getSortClass('name')}
                onClick={() => toggleSort('name')}
              >
                <span className='t-nowrap'>이름/성별</span>
              </th>
              <th>문진표</th>
              <th>진행</th>
            </tr>
          </thead>
          <tbody>
            {sortedData?.length > 0 ? (
              sortedData?.map(
                (item: GetMedicalSurveyWaitingForm, index: number) => (
                  <tr key={item.oid}>
                    <td>{index + 1}</td>
                    {/* <td>
                      {item.patient.schoolType === 'E'
                        ? '초'
                        : item.patient.schoolType === 'M'
                          ? '중'
                          : item.patient.schoolType === 'H'
                            ? '고'
                            : item.patient.schoolType === 'K'
                              ? '유'
                              : item.patient.schoolType === 'S'
                                ? '특'
                                : item.patient.schoolType === 'C'
                                  ? '사'
                                  : '외'}
                    </td> */}
                    <td>
                      {item.patient.patientType === 'S'
                        ? (item.patient.grade + '-' + item.patient.classNumber)
                            .length > 6
                          ? (
                              item.patient.grade +
                              '-' +
                              item.patient.classNumber
                            ).slice(0, 6) + '..'
                          : item.patient.grade + '-' + item.patient.classNumber
                        : '-'}
                    </td>
                    {/* <td>{item.patient?.patientNumber}</td> */}
                    <td
                      ref={(el) => (rowRefs.current[item.oid] = el)}
                      onMouseEnter={() => {
                        const el = rowRefs.current[item.oid];
                        if (el) {
                          const rect = el.getBoundingClientRect();
                          if (
                            item.patient?.specialYn === 'Y' ||
                            item.patient?.tocareYn === 'Y'
                          ) {
                            setHover({ data: item, rect });
                          }
                        }
                      }}
                      onMouseLeave={() => setHover(null)}
                    >
                      <div className='flex_row_center'>
                        {item.patient.tocareYn === 'N' &&
                          item.patient.specialYn === 'N' &&
                          null}
                        {item.patient.tocareYn === 'N' &&
                          item.patient.specialYn === 'Y' && (
                            <span className='mark1' />
                          )}
                        {item.patient.tocareYn === 'Y' &&
                          item.patient.specialYn === 'N' && (
                            <span className='mark2' />
                          )}
                        {item.patient.tocareYn === 'Y' &&
                          item.patient.specialYn === 'Y' && (
                            <span className='mark3' />
                          )}
                        {item.patient.name
                          ? item.patient.name.length > 3
                            ? item.patient.name.slice(0, 3) + '...'
                            : item.patient.name
                          : ''}
                        {item.patient.name || item.patient.gender ? '/' : ''}
                        {item.patient.gender === 'M'
                          ? '남'
                          : item.patient.gender === 'F'
                            ? '여'
                            : '기타'}
                      </div>
                    </td>
                    <td>
                      {getAdminMedicalSurveyForm?.usingDetail?.[
                        getDiary?.schoolSub
                      ]
                        ?.map(
                          (detail: { [key: number]: 'Y' | 'N' }) =>
                            detail[Number(item.patient?.grade)],
                        )
                        ?.includes('N') ? (
                        '-'
                      ) : (
                        <button
                          className='main_table_btn color3'
                          onClick={() => handleShowQuestionnaire(item)}
                        >
                          문진표
                        </button>
                      )}
                    </td>
                    <td>
                      <button
                        className='main_table_btn color1'
                        onClick={() => handleRight(item)}
                        disabled={!dayjs(queryDate).isSame(dayjs(), 'day')}
                      >
                        진료
                      </button>
                    </td>
                  </tr>
                ),
              )
            ) : (
              <EmptyTr colSpan={5} />
            )}
          </tbody>
        </table>
      </div>
      <div className='flex_row_between mt-15px'>
        <span className='count_text f-16px'>
          총&nbsp;
          <span className='point'>{getMedicalSurveyWaiting?.length ?? 0}</span>
          명
        </span>
        <div className='flex_row_center'>
          <button
            type='button'
            className='kio mr-0px ml-10px'
            onClick={handleGoToKio}
          >
            키오스크 바로가기
          </button>
          <button
            type='button'
            className='set_btn mr-0px ml-10px'
            onClick={handleSetUpQuestionnaire}
          >
            문진표 설정
          </button>
        </div>
      </div>
    </>
  );
};

export default WaitingComponent;
