import { useAtomValue } from 'jotai';
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import TotalBtn from '../../../common/components/basic/TotalBtn';
import useGoToNavigation from '../../../common/hooks/useGoToNavigation';
import { kioSchoolInfo, schoolInfo } from '../../../common/state';
import { useGetAdminMedicalSurvey } from '../../../hooks/kio/useGetAdminMedicalSurvey';
import { usePostMedicalSurvey } from '../../../hooks/kio/usePostMedicalSurvey';
import { useGetSchoolSchoolOidStudent } from '../../../hooks/kio/useGetSchoolSchoolOidStudent';
import { useGetSchoolSchoolOidWorker } from '../../../hooks/kio/useGetSchoolSchoolOidWorker';
import { defaultPostMedicalSurveyApiForm } from '../../../interface/medical-survey';
import {
  defaultGetSchoolSchoolOidStudentApiForm,
  defaultGetSchoolSchoolOidWorkerApiForm,
  GetSchoolSchoolOidStudentApiForm,
  GetSchoolSchoolOidStudentForm,
  GetSchoolSchoolOidWorkerApiForm,
  GetSchoolSchoolOidWorkerForm,
} from '../../../interface/school';
import useHealthCheck from '../hooks/useFunction';
import { yearChanging } from '../../../common/utils/yearChanging';
import dayjs from 'dayjs';

const NameSelect = () => {
  const { handleHome } = useHealthCheck();
  const location = useLocation();

  const school = useAtomValue(kioSchoolInfo);

  const { goToNavigation } = useGoToNavigation();

  // 학생
  const [studentParams, setStudentParams] =
    useState<GetSchoolSchoolOidStudentApiForm>({
      ...defaultGetSchoolSchoolOidStudentApiForm,
      year: yearChanging(dayjs().format('YYYY-MM-DD')),
    });
  // 교직원
  const [workerParams, setWorkerParams] =
    useState<GetSchoolSchoolOidWorkerApiForm>({
      ...defaultGetSchoolSchoolOidWorkerApiForm,
      year: yearChanging(dayjs().format('YYYY-MM-DD')),
    });

  const { data: getSchoolSchoolOidStudent } =
    useGetSchoolSchoolOidStudent(studentParams);
  const { data: getSchoolSchoolOidWorker } =
    useGetSchoolSchoolOidWorker(workerParams);
  const { data: getAdminMedicalSurveyForm } = useGetAdminMedicalSurvey(
    Number(school?.oid),
    1,
  );
  const { mutate: postMedicalSurvey } = usePostMedicalSurvey();

  // location 전달 값 반영
  useEffect(() => {
    if (location) {
      // 교직원 카테고리가 있을 때
      if (location?.state?.category) {
        setWorkerParams((prev) => ({
          ...prev,
          category: location.state.category,
        }));
      } else {
        setStudentParams((prev) => ({
          ...prev,
          grade: location.state.grade,
          className: location.state.className,
          schoolSub: location.state.schoolSub,
          schoolOid: Number(school?.oid),
        }));
      }
    }
  }, [location]);

  // 선택 학교
  useEffect(() => {
    if (school) {
      setStudentParams((prev) => ({
        ...prev,
        schoolOid: Number(school.oid),
        schoolType: school.type,
      }));
      setWorkerParams((prev) => ({
        ...prev,
        schoolOid: Number(school.oid),
      }));
    }
  }, [school]);

  const handleNext = (oid: number, name: string) => {
    if (!location?.state?.grade) return;

    if (
      getAdminMedicalSurveyForm?.usingDetail?.[location.state.schoolSub]
        ?.map(
          (detail: { [key: number]: 'Y' | 'N' }) =>
            detail[Number(location.state.grade)],
        )
        ?.includes('N') &&
      !location?.state?.category
    ) {
      postMedicalSurvey({
        ...defaultPostMedicalSurveyApiForm,
        patientType: 'S',
        patientOid: oid,
        no1Answer: '',
        no2Answer: '',
        no3Answer: '',
      });
      return;
    }

    goToNavigation(
      'kio/questionnaire',
      {
        oid: oid,
        grade: location?.state?.grade,
        className: location?.state?.className,
        schoolSub: location.state.schoolSub,
        category: location?.state?.category,
        name: name,
      },
      false,
    );
  };

  const handleBefore = () => {
    // 교직원 카테고리가 있을 때
    if (location?.state?.category) {
      goToNavigation('kio', {}, false);
    } else {
      goToNavigation(
        'kio/class-select',
        {
          grade: location?.state?.grade,
          schoolSub: location?.state?.schoolSub,
        },
        false,
      );
    }
  };

  return (
    <>
      <section className='right_contents_wrap'>
        <h4 className='sub-title'>이름을 선택해주세요.</h4>
        <button className='home_btn' onClick={handleHome}></button>
        <div className='grade_btns_scroll'>
          <div className='grade_btns_wrap name_list'>
            {
              location?.state?.category
                ? getSchoolSchoolOidWorker?.map(
                    (item: GetSchoolSchoolOidWorkerForm) => (
                      <button onClick={() => handleNext(item.oid, item.name)}>
                        {item.name
                          ? item.name.length > 7
                            ? item.name.slice(0, 7) + '...'
                            : item.name
                          : ''}
                      </button>
                    ),
                  )
                : getSchoolSchoolOidStudent?.map(
                    (item: GetSchoolSchoolOidStudentForm) => (
                      <button onClick={() => handleNext(item.oid, item.name)}>
                        {item.name
                          ? item.name.length > 7
                            ? item.name.slice(0, 7) + '...'
                            : item.name
                          : ''}
                      </button>
                    ),
                  )
              //
            }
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

export default NameSelect;
