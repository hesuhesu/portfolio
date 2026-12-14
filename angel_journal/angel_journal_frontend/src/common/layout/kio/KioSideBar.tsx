import dayjs from 'dayjs';
import { useAtom, useAtomValue } from 'jotai';
import { useEffect, useMemo } from 'react';
import { useGetMedicalSurveyWaiting } from '../../../hooks/kio/useGetMedicalSurveyWaiting';
import { GetMedicalSurveyWaitingForm } from '../../../interface/medical-survey';
import { kioJwtInfo, kioSchoolInfo, SchoolListInfo } from '../../state';

const KioSideBar = ({
  isFullscreen,
  onToggleFullscreen,
}: {
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}) => {
  const jwt = useAtomValue(kioJwtInfo);
  const [school, setSchool] = useAtom(kioSchoolInfo);

  // ✅ jwt의 schoolList를 그대로 options로 사용
  const schoolOptions: SchoolListInfo[] = useMemo(
    () => jwt?.schoolList ?? [],
    [jwt?.schoolList],
  );

  const { data: getMedicalSurveyWaiting } = useGetMedicalSurveyWaiting({
    schoolOid: Number(school?.oid),
    date: dayjs().format('YYYY-MM-DD'),
    state: '0',
  });

  // ✅ 최초 렌더링 시 선택값이 없고 schoolList가 존재한다면 첫 번째 학교를 기본 선택, 만약 localStorage에 학교 id 가 있으면 바로 찾아서 적용
  useEffect(() => {
    if (
      !school &&
      schoolOptions.length > 0 &&
      localStorage.getItem('kio_schoolOid') === null
    ) {
      setSchool(schoolOptions[0]);
      localStorage.setItem('kio_schoolOid', String(schoolOptions[0]?.oid));
    } else if (
      !school &&
      schoolOptions.length > 0 &&
      localStorage.getItem('kio_schoolOid') !== null
    ) {
      setSchool(
        schoolOptions.find(
          (s) => s.oid === Number(localStorage.getItem('kio_schoolOid')),
        ) || schoolOptions[0],
      );
    }
  }, [school, schoolOptions, setSchool]);

  const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent);

  return (
    <>
      <section
        className={`side_list_wrap ${isIOS && isFullscreen ? 'fullscreen' : ''} mt-0px`}
        onDoubleClick={onToggleFullscreen}
      >
        <div className='side_header'>
          <h3>진료 대기</h3>
          <h3>
            <span className='point'>
              {getMedicalSurveyWaiting?.length ?? 0}
            </span>
            명
          </h3>
        </div>
        <div className='wait_list_wrap'>
          <ul>
            {/* <li className='active'>
              <span>김OO</span>
              <div className='state'>진료중</div>
            </li>
            <li>
              <span>남지호</span>
              <div className='state'>대기 1</div>
            </li> */}
            {getMedicalSurveyWaiting?.map(
              (item: GetMedicalSurveyWaitingForm, index: number) => (
                <li className={item.state === 1 ? 'active' : ''}>
                  <span>
                    {item.patient.name
                      ? item.patient.name.length > 8
                        ? item.patient.name.slice(0, 8) + '...'
                        : item.patient.name
                      : ''}
                  </span>
                  <div className='state'>
                    {item.state === 1 ? '진료중' : `대기 ${index + 1}`}
                  </div>
                </li>
              ),
            )}
          </ul>
        </div>
      </section>
    </>
  );
};

export default KioSideBar;
