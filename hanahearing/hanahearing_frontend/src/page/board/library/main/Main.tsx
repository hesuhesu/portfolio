import { FormProvider, useForm } from 'react-hook-form';
import { useDynamicSearchParams } from '../../../../common/hooks/useDynamicSearchParams';
import { usePostBoardResourceList } from '../hooks/usePostBoardResourceList';
import {
  defaultPostBoardResourceListApiForm,
  PostBoardResourceListApiForm,
} from '../interface';
import Filter from './features/Filter';
import List from './features/List';
import { useEffect } from 'react';

const Main = () => {
  const { searchParams, setSearchParams, searchParamsNavigation } =
    useDynamicSearchParams(defaultPostBoardResourceListApiForm);
  const { data: postBoardResourceList } =
    usePostBoardResourceList(searchParams);
  const form = useForm<PostBoardResourceListApiForm>({
    defaultValues: searchParams,
  });

  const onSubmit = (data: PostBoardResourceListApiForm) => {
    searchParamsNavigation('board/library/main', { ...data, pageNo: 1 }, false);
  };

  useEffect(() => {
    form.reset(searchParams);
  }, [searchParams, form]);

  return (
    <FormProvider {...form}>
      <h3 className="page_title mb-20px">자료실</h3>
      <Filter onSubmit={onSubmit} />
      <List
        postBoardResoureList={postBoardResourceList}
        searchParams={searchParams}
        setSearchParams={setSearchParams}
      />
    </FormProvider>
  );
};

export default Main;
