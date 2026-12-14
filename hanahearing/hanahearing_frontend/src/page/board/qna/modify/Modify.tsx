import Table from './features/Table';
import Footer from './features/Footer';
import { useGetQnAId } from '../hooks/useGetQnAId';
import { useParams } from 'react-router-dom';
import { defaultPutQnAApiForm, PutQnAApiForm } from '../interface';
import { useModal } from '../../../../common/hooks/useModal';
import { usePutQnAId } from '../hooks/usePutQnAId';
import { FormProvider, useForm } from 'react-hook-form';
import { franchiseIdAtom } from '../../../../common/state';
import { useEffect } from 'react';
import { useAtomValue } from 'jotai';
const Modify = () => {
  const { handleModal } = useModal();
  const franchiseId = useAtomValue(franchiseIdAtom);
  const form = useForm<PutQnAApiForm>({
    defaultValues: defaultPutQnAApiForm,
  });
  const { id } = useParams<{ id: string }>();
  const { data: getQnAId } = useGetQnAId(Number(id));
  const { mutate: putBoardResource } = usePutQnAId();
  useEffect(() => {
    if (getQnAId?.boardData) {
      const { title, content, franchiseId } = getQnAId.boardData;
      form.reset({
        franchiseId,
        title,
        content,
      });
    }
  }, [getQnAId, form]);

  const onSubmit = (data: PutQnAApiForm) => {
    handleModal({
      isOpen: true,
      title: '1:1문의 수정',
      contents: '해당 내용을 수정하시겠습니까?',
      type: 'warning',
      callback: () => {
        const formData = new FormData();

        // formData.append('franchiseId', data.franchiseId.toString());
        // formData.append('title', data.title);
        // formData.append('content', data.content);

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

        const formDataObj = Object.fromEntries(formData.entries());
        putBoardResource({
          id: Number(id),
          data: { ...data, ...formDataObj, franchiseId },
        });
      },
    });
  };
  useEffect(() => {
    if (franchiseId) {
      form.setValue('franchiseId', franchiseId);
    }
  }, [franchiseId]);
  return (
    <FormProvider {...form}>
      <h3 className="page_title mb-20px">1:1문의 수정</h3>
      <div className="card mycard mb-20px">
        <div className="card-body">
          <div className="d-flex align-items-start justify-content-between">
            <h3 className="card_heading">게시물 수정</h3>
          </div>
          <Table getQnAId={getQnAId} />
          <Footer id={String(id)} onSubmit={onSubmit} />
        </div>
      </div>
    </FormProvider>
  );
};

export default Modify;
