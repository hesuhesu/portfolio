import { useAtomValue } from 'jotai';
import { useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useLocation } from 'react-router-dom';
import useGoToNavigation from '../../../common/hooks/useGoToNavigation';
import { useModal } from '../../../common/hooks/useModal';
import { kioSchoolInfo } from '../../../common/state';
import { useGetAdminMedicalSurvey } from '../../../hooks/kio/useGetAdminMedicalSurvey';
import { usePostMedicalSurvey } from '../../../hooks/kio/usePostMedicalSurvey';
import {
  defaultPostMedicalSurveyApiForm,
  PostMedicalSurveyApiForm,
} from '../../../interface/medical-survey';
import Page1 from './features/Page1';
import Page2 from './features/Page2';

const Questionnaire = () => {
  const school = useAtomValue(kioSchoolInfo);
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  const location = useLocation();
  const [page, setPage] = useState(1);

  const { data: getAdminMedicalSurvey } = useGetAdminMedicalSurvey(
    school?.oid ?? null,
    1,
  );
  const { mutate: postMedicalSurvey } = usePostMedicalSurvey();

  const form = useForm<PostMedicalSurveyApiForm>({
    defaultValues: defaultPostMedicalSurveyApiForm,
  });

  const handleBefore = () => {
    if (page === 2) {
      setPage(1);
      return;
    }
    goToNavigation(
      'kio/name-select',
      {
        grade: location?.state?.grade,
        className: location?.state?.className,
        schoolSub: location?.state?.schoolSub,
        category: location?.state?.category,
      },
      false,
    );
  };

  const handleNext = (data: PostMedicalSurveyApiForm) => {
    let hasError = false;
    let errorMessage = '';

    // 문항 모두 null 체크 (기본 필수)
    if (
      data.no1Answer === '' ||
      data.no2Answer === '' ||
      data.no3Answer === ''
    ) {
      hasError = true;
      errorMessage = '1~3 문항들을 작성해 주세요.';
    }

    // q1: 5 선택 시 q1Detail1 필수
    // if (data.no1Answer === '기타' && data.q1Detail1.trim() === '') {
    //   hasError = true;
    //   errorMessage = '기타 어디가 아픈지 작성해주세요.';
    // }

    if (hasError) {
      handleModal({
        isOpen: true,
        title: '작성 오류',
        contents: errorMessage,
        type: 'alert',
      });
      return; // 제출 중단
    }

    if (
      getAdminMedicalSurvey?.no4UseYn === 'N' &&
      getAdminMedicalSurvey?.no5UseYn === 'N' &&
      getAdminMedicalSurvey?.no6UseYn === 'N'
    ) {
      handleModal({
        isOpen: true,
        title: '문진표 제출',
        contents: '문진표를 제출하시겠습니까?',
        type: 'select',
        depth: 1,
        callback: () => {
          postMedicalSurvey(
            {
              ...data,
              no1Answer:
                data.no1Answer === '기타' ? data.q1Detail1 : data.no1Answer,
              patientOid: location?.state?.oid,
              patientType: location?.state?.category ? 'W' : 'S',
            },
            {},
          );
        },
      });
      return;
    }
    setPage(2);
  };

  const onSubmit = (data: PostMedicalSurveyApiForm) => {
    let hasError = false;
    let errorMessage = '';

    // if (
    //   getAdminMedicalSurvey.no6UseYn === 'Y' &&
    //   (data.no6Answer === '' || data.no6Answer == null)
    // ) {
    //   hasError = true;
    //   errorMessage = `${
    //     getAdminMedicalSurvey?.no4UseYn === 'N' &&
    //     getAdminMedicalSurvey?.no5UseYn === 'N'
    //       ? '4'
    //       : getAdminMedicalSurvey?.no4UseYn === 'N' ||
    //           getAdminMedicalSurvey?.no5UseYn === 'N'
    //         ? '5'
    //         : '6'
    //   }번 문항을 작성해 주세요.`;
    // }

    if (getAdminMedicalSurvey.no5UseYn === 'Y' && data.no5Answer === '') {
      hasError = true;
      errorMessage = `${getAdminMedicalSurvey?.no4UseYn === 'N' ? '4' : '5'}번 문항을 작성해 주세요.`;
    }

    if (getAdminMedicalSurvey.no4UseYn === 'Y' && data.no4Answer === '') {
      hasError = true;
      errorMessage = '4번 문항을 작성해 주세요.';
    }

    // 문항 모두 null 체크 (기본 필수)
    if (
      data.no1Answer === '' ||
      data.no2Answer === '' ||
      data.no3Answer === ''
    ) {
      hasError = true;
      errorMessage = '1~3 문항들을 작성해 주세요.';
    }

    // q1: 5 선택 시 q1Detail1 필수
    // if (data.no1Answer === '기타' && data.q1Detail1.trim() === '') {
    //   hasError = true;
    //   errorMessage = '기타 어디가 아픈지 작성해주세요.';
    // }

    if (hasError) {
      handleModal({
        isOpen: true,
        title: '작성 오류',
        contents: errorMessage,
        type: 'alert',
      });
      return; // 제출 중단
    }

    handleModal({
      isOpen: true,
      title: '문진표 제출',
      contents: '문진표를 제출하시겠습니까?',
      type: 'select',
      depth: 1,
      callback: () => {
        postMedicalSurvey(
          {
            ...data,
            no1Answer:
              data.no1Answer === '기타' ? data.q1Detail1 : data.no1Answer,
            patientOid: location?.state?.oid,
            patientType: location?.state?.category ? 'W' : 'S',
          },
          {},
        );
      },
    });
  };

  return (
    <FormProvider {...form}>
      {page === 1 && (
        <Page1
          handleBefore={handleBefore}
          handleNext={handleNext}
          name={location?.state?.name}
          getAdminMedicalSurvey={getAdminMedicalSurvey}
        />
      )}
      {page === 2 && (
        <Page2
          onSubmit={onSubmit}
          handleBefore={handleBefore}
          name={location?.state?.name}
          getAdminMedicalSurvey={getAdminMedicalSurvey}
        />
      )}
    </FormProvider>
  );
};

export default Questionnaire;
