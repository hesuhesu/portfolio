import { useAtomValue } from 'jotai';
import { useDynamicSearchParams } from '../../../../common/hooks/useDynamicSearchParams';
import { jwtInfo } from '../../../../common/state';
import Filter from './features/Filter';
import List from './features/List';
import { defaultGetSurveyApiForm, GetSurveyApiForm } from '../interface';
import { useGetSurvey } from '../hooks/useGetSurvey';
import { FormProvider, useForm } from 'react-hook-form';
import { useEffect } from 'react';

const Management = () => {
  const jwt = useAtomValue(jwtInfo);
  const { searchParams, setSearchParams, searchParamsNavigation } =
    useDynamicSearchParams({
      ...defaultGetSurveyApiForm,
    });
  const { data: getSurvey } = useGetSurvey(searchParams);

  const onSubmit = (data: GetSurveyApiForm) => {
    console.log('data: ', data);
    searchParamsNavigation(
      'board/survey/management',
      { ...data, pageNo: 1 },
      false,
    );
  };

  const form = useForm<GetSurveyApiForm>({
    defaultValues: {
      ...searchParams,
    },
  });

  // 뒤로가기/앞으로가기 등 URL 쿼리 변경 시 설문 기간/설문 이름/진행중 필터를 폼과 동기화
  useEffect(() => {
    form.reset(searchParams);
  }, [searchParams, form]);

  useEffect(() => {
    if (jwt?.userId) {
      if (searchParams.userId != null) return;
      setSearchParams((prev) => ({
        ...prev,
        userId: Number(jwt.userId),
      }));
    }
  }, [jwt?.userId, searchParams.userId, setSearchParams]);

  return (
    <FormProvider {...form}>
      <h3 className="page_title mb-20px">설문지 관리</h3>
      <Filter onSubmit={onSubmit} />
      <List
        getSurvey={getSurvey}
        searchParams={searchParams}
        setSearchParams={setSearchParams}
      />
    </FormProvider>
  );
};

export default Management;
