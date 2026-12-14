import dayjs from 'dayjs';
import { useAtomValue } from 'jotai';
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import TotalBtn from '../../../common/components/basic/TotalBtn';
import useGoToNavigation from '../../../common/hooks/useGoToNavigation';
import { kioSchoolInfo } from '../../../common/state';
import { yearChanging } from '../../../common/utils/yearChanging';
import { useGetSchoolSchoolOidGrade } from '../../../hooks/kio/useGetSchoolSchoolOidGrade';
import {
  defaultGetSchoolSchoolOidAffiliationApiForm,
  GetSchoolSchoolOidGradeApiForm,
} from '../../../interface/school';

const GradeSelect = () => {
  const location = useLocation();
  const school = useAtomValue(kioSchoolInfo);
  const { goToNavigation } = useGoToNavigation();

  const [schoolSub, setSchoolSub] = useState<string>('');

  // 학년 데이터
  const [searchParams, setSearchParams] =
    useState<GetSchoolSchoolOidGradeApiForm>({
      ...defaultGetSchoolSchoolOidAffiliationApiForm,
      year: yearChanging(dayjs().format('YYYY-MM-DD')),
    });
  const { data: getSchoolSchoolOidGrade } =
    useGetSchoolSchoolOidGrade(searchParams);

  useEffect(() => {
    if (school) {
      // 병설이지만 하나일 때
      if (school.type === 'A' && school.mySchoolSubList?.length === 1) {
        setSchoolSub(school.mySchoolSubList[0] ?? '');
        setSearchParams((prev) => ({
          ...prev,
          schoolOid: Number(school.oid),
          schoolType: school.type,
          schoolSub: school.mySchoolSubList[0] ?? '',
        }));
      }
      // 단설일 때
      else if (school.type !== 'A') {
        setSchoolSub(school.type ?? '');
        setSearchParams((prev) => ({
          ...prev,
          schoolOid: Number(school.oid),
          schoolType: school.type,
          schoolSub: school.type,
        }));
      }
      // 병설인데 2개 이상일 때
      else {
        setSearchParams((prev) => ({
          ...prev,
          schoolOid: Number(school.oid),
          schoolType: school.type,
        }));
      }
    }
  }, [school]);

  useEffect(() => {
    if (!location) return;
    if (location?.state?.schoolSub) setSchoolSub(location.state.schoolSub);
  }, [location]);

  useEffect(() => {
    if (schoolSub !== '')
      setSearchParams((prev) => ({ ...prev, schoolSub: schoolSub }));
  }, [schoolSub]);

  const handleSelectSchoolSub = (sub: string) => setSchoolSub(sub);

  const handleBefore = () => setSchoolSub('');

  const handleNext = (grade: string) =>
    goToNavigation(
      'kio/class-select',
      { grade: grade, schoolSub: schoolSub },
      false,
    );

  const handleNextWorker = (category: string) =>
    goToNavigation(
      'kio/name-select',
      { grade: category, category: category },
      false,
    );

  return (
    <>
      <section className='right_contents_wrap'>
        <div>
          <h2>보건실 문진표 작성하기</h2>
          <div>
            <p className='health-p1'>
              대기하는 동안 학년반 선택 후 문진표를 작성해 주세요.
            </p>
            <p className='health-p2'>
              <span>너무 아프면</span>&nbsp;바로 선생님께 오세요.
            </p>
          </div>
        </div>

        <div className='grade_btns_scroll'>
          <div
            className='grade_btns_wrap'
            // style={{ display: 'flex', justifyContent: 'center' }}
          >
            {schoolSub === ''
              ? school?.mySchoolSubList?.map((item) => (
                  <button
                    onClick={() => {
                      handleSelectSchoolSub(item);
                    }}
                  >
                    {item === 'K'
                      ? '유치원'
                      : item === 'E'
                        ? '초등학교'
                        : item === 'M'
                          ? '중학교'
                          : '고등학교'}
                  </button>
                ))
              : getSchoolSchoolOidGrade?.map((item: string) => (
                  <button onClick={() => handleNext(item)}>{item}학년</button>
                ))}
            {/* <button onClick={() => handleNextWorker('T')}>교원</button>
            <button onClick={() => handleNextWorker('E')}>직원</button> */}
            {/** 병설일 때 1개이거나, 단설일 때 + 병설에서 선택했을 때 */}
            {/* <button className='active'>2학년</button> */}
          </div>
        </div>

        {schoolSub !== '' && school?.type === 'A' && (
          <TotalBtn
            btnText='이전'
            className='line health_check'
            onClick={handleBefore}
          />
        )}

        <div className='right_bottom_wrap'>
          <img
            alt='notice img'
            src={`${import.meta.env.VITE_URL_PATH}/assets/images/healthcheck_img3.png`}
            className='notice_img_icon'
          />
          <p>
            <b>문진표 작성후에는</b>
            <br />내 이름이 불릴 때까지 조용히 기다립니다.
          </p>
        </div>
      </section>
    </>
  );
};

export default GradeSelect;
