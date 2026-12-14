import { useNavigate, useParams } from 'react-router-dom';
import { useGetQnAId } from '../hooks/useGetQnAId';
import Table from './features/Table';
import Footer from './features/Footer';
import Comments from './features/Comments';
import { LoadingWrapper } from '../../../../common/wrapper/LoadingWrapper';
import { FormProvider, useForm } from 'react-hook-form';
import { defaultPostCommentApiForm, PostCommentApiForm } from '../interface';
import { useModal } from '../../../../common/hooks/useModal';
import { franchiseIdAtom, jwtInfo } from '../../../../common/state';
import { useAtomValue } from 'jotai';
import { postBoardQnACommentApi } from '../../../../api/board/qna';
import { usePostQnAComment } from '../hooks/usePostQnAComment';
import { useEffect, useState } from 'react';

const Detail = () => {
  const jwt = useAtomValue(jwtInfo);
  const navigate = useNavigate();
  const { handleModal } = useModal();
  const franchiseId = useAtomValue(franchiseIdAtom);
  const { id } = useParams<{ id: string }>();
  const { data: getQnAId, isLoading, isFetching } = useGetQnAId(Number(id));
  const inquiryId = id;
  const form = useForm<PostCommentApiForm>({
    defaultValues: defaultPostCommentApiForm,
  });
  const { setValue } = form;
  const { mutate: putBoardComment } = usePostQnAComment(Number(id));
  const [checkingPermission, setCheckingPermission] = useState(true);

  useEffect(() => {
    if (!isLoading && !isFetching && getQnAId) {
      if (
        jwt?.role === '3' &&
        Number(jwt.userId) !== getQnAId.boardData.authorId
      ) {
        handleModal({
          isOpen: true,
          title: '권한 없음',
          contents: '권한이 없습니다.',
          type: 'error',
          closeAction: () => {
            navigate(process.env.PUBLIC_URL + '/board/qna/main');
          },
        });
        return;
      }
      setCheckingPermission(false);
    }
  }, [getQnAId]);

  if (checkingPermission || !getQnAId)
    return (
      <LoadingWrapper isLoading={checkingPermission || !getQnAId}>
        <></>
      </LoadingWrapper>
    );

  const onSubmit = (data: PostCommentApiForm) => {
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
      title: '1:1문의 댓글 등록',
      contents: '댓글을 등록하시겠습니까?',
      type: 'warning',
      callback: () => {
        putBoardComment(
          {
            ...data,
            franchiseId,
            inquiryId,
          },
          {
            onSuccess: () => setValue('content', ''),
          },
        );
      },
    });
  };

  return (
    <>
      {/* <LoadingWrapper isLoading={isLoading || isFetching}> */}
      <h3 className="page_title mb-20px">1:1 문의</h3>
      <div className="card mycard mb-20px">
        <div className="card-body">
          <div className="d-flex align-items-start justify-content-between">
            <h3 className="card_heading">게시물 상세 조회</h3>
          </div>
          <Table getQnAId={getQnAId} />
          <Footer id={String(id)} />
        </div>
      </div>
      <FormProvider {...form}>
        <Comments
          franchiseId={franchiseId}
          getQnAId={getQnAId}
          onSubmit={onSubmit}
        />
      </FormProvider>
      {/* </LoadingWrapper> */}
    </>
  );
};

export default Detail;
