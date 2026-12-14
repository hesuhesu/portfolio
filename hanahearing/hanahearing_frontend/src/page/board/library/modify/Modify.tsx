import Table from './features/Table';
import Footer from './features/Footer';
import { useGetBoardResourceResourcesId } from '../hooks/useGetBoardResourceResourcesId';
import { useParams } from 'react-router-dom';
import {
  defaultPutBoardResourceResourcesIdApiForm,
  PutBoardResourceResourcesIdApiForm,
} from '../interface';
import { useModal } from '../../../../common/hooks/useModal';
import { usePutBoardResourceResourcesId } from '../hooks/usePutBoardResourceResourcesId';
import { FormProvider, useForm } from 'react-hook-form';
import { useEffect } from 'react';

const Modify = () => {
  const { handleModal } = useModal();
  const form = useForm<PutBoardResourceResourcesIdApiForm>({
    defaultValues: defaultPutBoardResourceResourcesIdApiForm,
  });
  const { id } = useParams<{ id: string }>();
  const { data: getBoardResourceResourcesId } = useGetBoardResourceResourcesId(
    Number(id),
  );
  const { mutate: putBoardResource } = usePutBoardResourceResourcesId();
  useEffect(() => {
    if (getBoardResourceResourcesId?.boardData) {
      const { title, content } = getBoardResourceResourcesId.boardData;
      form.reset({
        title,
        content,
      });
    }
  }, [getBoardResourceResourcesId]);
  const onSubmit = (data: PutBoardResourceResourcesIdApiForm) => {
    handleModal({
      isOpen: true,
      title: '자료실 수정',
      contents: '해당 내용을 수정하시겠습니까?',
      type: 'warning',
      callback: () => {
        const formData = new FormData();

        formData.append('title', data.title);
        formData.append('content', data.content);

        if (
          Array.isArray(data.deleteFileKeyList) &&
          data.deleteFileKeyList.length > 0
        ) {
          data.deleteFileKeyList.forEach((key) => {
            formData.append('deleteFileKeyList', key);
          });
        }

        if (Array.isArray(data.fileList) && data.fileList.length > 0) {
          data.fileList.forEach((file) => {
            formData.append('fileList', file);
          });
        }
        putBoardResource({ id: Number(id), data: formData });
      },
    });
  };
  return (
    <FormProvider {...form}>
      <h3 className="page_title mb-20px">자료실 수정</h3>
      <div className="card mycard mb-20px">
        <div className="card-body">
          <div className="d-flex align-items-start justify-content-between">
            <h3 className="card_heading">게시물 수정</h3>
          </div>
          <Table getBoardResourceResourcesId={getBoardResourceResourcesId} />
          <Footer id={String(id)} onSubmit={onSubmit} />
        </div>
      </div>
    </FormProvider>
  );
};

export default Modify;
