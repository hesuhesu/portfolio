import { useEffect } from 'react';
import { useAtomValue } from 'jotai';
import { useDynamicSearchParams } from '../../../../common/hooks/useDynamicSearchParams';
import { useModal } from '../../../../common/hooks/useModal';
import { jwtInfo } from '../../../../common/state';
import Filter from './features/Filter';
import List from './features/List';
import { defaultGetSurveyApiForm, GetSurveyApiForm } from '../interface';
import { useGetSurvey } from '../hooks/useGetSurvey';
import { FormProvider, useForm } from 'react-hook-form';

const Management = () => {
  const jwt = useAtomValue(jwtInfo);
  const { handleModal } = useModal();
  const { searchParams, setSearchParams, searchParamsNavigation } =
    useDynamicSearchParams({
      ...defaultGetSurveyApiForm,
      userId: Number(jwt?.userId),
    });
  const { data: getSurvey, error, isLoading } = useGetSurvey(searchParams);

  const form = useForm<GetSurveyApiForm>({
    defaultValues: {
      ...searchParams,
    },
  });

  // 뒤로가기/앞으로가기 등 URL 쿼리 변경 시 설문 기간/설문 이름/진행중 필터를 폼과 동기화
  useEffect(() => {
    form.reset(searchParams);
  }, [searchParams, form]);

  const onSubmit = (data: GetSurveyApiForm) => {
    searchParamsNavigation(
      'board/survey/management_hq',
      { ...data, pageNo: 1 },
      false,
    );
  };

  useEffect(() => {
    if (jwt?.userId) {
      if (searchParams.userId != null) return;
      setSearchParams((prev) => ({
        ...prev,
        userId: Number(jwt.userId),
      }));
    }
  }, [jwt?.userId, searchParams.userId, setSearchParams]);

  // 에러 처리
  useEffect(() => {
    if (error) {
      handleModal({
        isOpen: true,
        type: 'error',
        contents: error instanceof Error ? error.message : '조회 실패',
      });
    }
  }, [error, handleModal]);

  return (
    <FormProvider {...form}>
      <h3 className="page_title mb-20px">설문지 관리</h3>
      <Filter onSubmit={onSubmit} />
      <List
        getSurvey={getSurvey}
        searchParams={searchParams}
        setSearchParams={setSearchParams}
        isLoading={isLoading}
      />
    </FormProvider>
  );
};

export default Management;
