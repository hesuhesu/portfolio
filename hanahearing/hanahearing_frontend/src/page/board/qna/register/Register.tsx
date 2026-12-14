import Table from './features/Table';
import Footer from './features/Footer';
import { FormProvider, useForm } from 'react-hook-form';
import { useModal } from '../../../../common/hooks/useModal';
import { defaultPostBoardQnAApiForm, PostBoardQnAApiForm } from '../interface';
import { usePostBoardQnA } from '../hooks/usePostBoardQnA';
import { franchiseIdAtom } from '../../../../common/state';
import { useAtomValue } from 'jotai';
import { useEffect } from 'react';
const Register = () => {
  const { handleModal } = useModal();
  const selectfranchiseId = useAtomValue(franchiseIdAtom);
  const form = useForm<PostBoardQnAApiForm>({
    defaultValues: defaultPostBoardQnAApiForm,
  });
  const { mutate: postBoardResource } = usePostBoardQnA();

  const onSubmit = (data: PostBoardQnAApiForm) => {
    if (data?.title?.trim() === '') {
      handleModal({
        isOpen: true,
        title: '오류',
        contents: '제목을 입력해주세요!',
        type: 'error',
      });
      return;
    }
    if (data?.content?.trim() === '') {
      handleModal({
        isOpen: true,
        title: '오류',
        contents: '내용을 입력해주세요!',
        type: 'error',
      });
      return;
    }
    const { fileList, ...rest } = data;
    const filteredData =
      Array.isArray(fileList) && fileList.length === 0 ? rest : data;

    handleModal({
      isOpen: true,
      title: '1:1문의 등록',
      contents: '해당 내용을 저장하시겠습니까?',
      type: 'warning',
      callback: () => {
        // console.log('등록할 데이터:', filteredData);
        postBoardResource(filteredData);
      },
    });
  };

  useEffect(() => {
    if (selectfranchiseId) {
      form.setValue('franchiseId', selectfranchiseId);
    }
  }, [selectfranchiseId]);
  return (
    <FormProvider {...form}>
      <h3 className="page_title mb-20px">1:1 문의 조회​</h3>
      <div className="card mycard mb-20px">
        <div className="card-body">
          <div className="d-flex align-items-start justify-content-between">
            <h3 className="card_heading">게시물 상세 조회​</h3>
          </div>
          <Table />
          <Footer onSubmit={onSubmit} />
        </div>
      </div>
    </FormProvider>
  );
};

export default Register;
