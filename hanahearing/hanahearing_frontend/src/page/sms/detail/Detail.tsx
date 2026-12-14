import Filter from './features/Filter';
import SmsSavedSentenceList from './features/SmsSavedSentenceList';
import {
  defaultPostSmsTemplatesListFranchiseIdApiForm,
  PostSmsTemplatesListFranchiseIdApiForm,
} from '../interface/index';
import { usePostSmsTemplatesListFranchiseId } from './hooks/usePostSmsTemplatesListFranchiseId';
import { useGetFranchiseUserIdFranchise } from '../../franchise/main/hooks/useGetFranchiseUserIdFranchise';
import { franchiseIdAtom, jwtInfo } from '../../../common/state';
import { useAtomValue } from 'jotai';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import { useEffect, useRef } from 'react';
import { FormProvider, useForm } from 'react-hook-form';

const Detail = () => {
  const jwt = useAtomValue(jwtInfo);
  const franchiseId = useAtomValue(franchiseIdAtom);
  const { data: getFranchiseUserIdFranchise } = useGetFranchiseUserIdFranchise(
    Number(jwt?.userId),
  );
  const { searchParams, setSearchParams, searchParamsNavigation } =
    useDynamicSearchParams({
      ...defaultPostSmsTemplatesListFranchiseIdApiForm,
      // 헤더 선택 가맹과 동일하게 맞춤 (목록[0]만 쓰면 모달·관리 건수 불일치)
      franchiseId:
        franchiseId ??
        Number(getFranchiseUserIdFranchise?.[0]?.franchiseId) ??
        null,
      smsType: 'R',
    });

  const form = useForm<PostSmsTemplatesListFranchiseIdApiForm>({
    defaultValues: searchParams,
  });

  const { data: postSmsTemplatesListFranchiseId } =
    usePostSmsTemplatesListFranchiseId(searchParams);
  const lastAtomFranchiseRef = useRef<number | null>(null);

  // URL 쿼리(searchParams)가 바뀌면 폼도 동기화하여 뒤로가기 시 검색 조건 복원
  useEffect(() => {
    form.reset(searchParams);
  }, [searchParams, form]);

  // 헤더 센터 변경·최초 로드 시 URL franchiseId 동기화
  useEffect(() => {
    if (!franchiseId) return;
    if (lastAtomFranchiseRef.current === franchiseId) return;
    lastAtomFranchiseRef.current = franchiseId;
    setSearchParams((prev) => ({ ...prev, franchiseId }));
  }, [franchiseId, setSearchParams]);

  useEffect(() => {
    onSubmit({ ...form.watch(), smsType: form.watch('smsType') });
  }, [form.watch('smsType')]);

  const onSubmit = (data: PostSmsTemplatesListFranchiseIdApiForm) => {
    searchParamsNavigation('sms/detail', data, false);
  };

  return (
    <FormProvider {...form}>
      <h3 className="page_title mb-20px">저장문구 관리</h3>

      <Filter onSubmit={onSubmit} />
      <SmsSavedSentenceList
        searchParams={searchParams}
        postSmsTemplatesListFranchiseId={postSmsTemplatesListFranchiseId}
      />
    </FormProvider>
  );
};

export default Detail;
