import Table from './features/Table';
import Footer from './features/Footer';
import { useState } from 'react';
import {
  defaultPostBoardResourceApiForm,
  PostBoardResourceApiForm,
} from '../interface';
import { FormProvider, useForm } from 'react-hook-form';
import { useModal } from '../../../../common/hooks/useModal';
import { usePostBoardResource } from '../hooks/usePostBoardResource';

const Register = () => {
  const { handleModal } = useModal();
  const form = useForm<PostBoardResourceApiForm>({
    defaultValues: defaultPostBoardResourceApiForm,
  });
  const { mutate: postBoardResource } = usePostBoardResource();

  const onSubmit = (data: PostBoardResourceApiForm) => {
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

    handleModal({
      isOpen: true,
      title: '자료실 등록',
      contents: '해당 내용을 저장하시겠습니까?',
      type: 'warning',
      callback: () => {
        postBoardResource(data);
      },
    });
  };
  return (
    <FormProvider {...form}>
      <h3 className="page_title mb-20px">자료실 등록</h3>
      <div className="card mycard mb-20px">
        <div className="card-body">
          <div className="d-flex align-items-start justify-content-between">
            <h3 className="card_heading">게시물 등록</h3>
          </div>
          <Table />
          <Footer onSubmit={onSubmit} />
        </div>
      </div>
    </FormProvider>
  );
};

export default Register;
