import dayjs from 'dayjs';
import { useAtomValue } from 'jotai';
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import TotalBtn from '../../../common/components/basic/TotalBtn';
import useGoToNavigation from '../../../common/hooks/useGoToNavigation';
import { kioSchoolInfo } from '../../../common/state';
import { yearChanging } from '../../../common/utils/yearChanging';
import { useGetSchoolSchoolOidClass } from '../../../hooks/kio/useGetSchoolSchoolOidClass';
import {
  defaultGetSchoolSchoolOidClassApiForm,
  GetSchoolSchoolOidClassApiForm,
} from '../../../interface/school';
import useHealthCheck from '../hooks/useFunction';

const ClassSelect = () => {
  const location = useLocation();
  const school = useAtomValue(kioSchoolInfo);

  const { handleHome } = useHealthCheck();
  const { goToNavigation } = useGoToNavigation();

  const [searchParams, setSearchParams] =
    useState<GetSchoolSchoolOidClassApiForm>({
      ...defaultGetSchoolSchoolOidClassApiForm,
      year: yearChanging(dayjs().format('YYYY-MM-DD')),
    });
  const { data: getSchoolSchoolOidClass } =
    useGetSchoolSchoolOidClass(searchParams);

  // location 전달 값 반영
  useEffect(() => {
    if (location?.state?.schoolSub) {
      setSearchParams((prev) => ({
        ...prev,
        schoolSub: location.state.schoolSub,
        grade: location.state.grade,
      }));
    }
  }, [location]);

  // school 전역 변수 반영
  useEffect(() => {
    if (school)
      setSearchParams((prev) => ({
        ...prev,
        schoolOid: Number(school.oid),
        schoolType: school.type,
      }));
  }, [school]);

  const handleNext = (className: string) =>
    goToNavigation(
      'kio/name-select',
      {
        grade: location?.state?.grade,
        className: className,
        schoolSub: location?.state?.schoolSub,
      },
      false,
    );

  const handleBefore = () =>
    goToNavigation(
      'kio/grade-select',
      {
        grade: location?.state?.grade,
        schoolSub: location?.state?.schoolSub,
      },
      false,
    );

  return (
    <>
      <section className='right_contents_wrap'>
        <h4 className='sub-title'>반을 선택해주세요.</h4>
        <button className='home_btn' onClick={handleHome}></button>
        <div className='grade_btns_scroll'>
          <div className='grade_btns_wrap'>
            {/* <button className='active'>2반</button> */}
            {getSchoolSchoolOidClass?.map((item: string) => (
              <button
                key={item}
                onClick={() => {
                  handleNext(item);
                }}
              >
                {item}반
              </button>
            ))}
          </div>
        </div>

        <TotalBtn
          btnText='이전'
          className='line health_check'
          onClick={handleBefore}
        />
      </section>
    </>
  );
};

export default ClassSelect;
