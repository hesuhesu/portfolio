import { GetQAIdForm, PostCommentApiForm } from '../../interface';
import { useFormContext } from 'react-hook-form';
import { formattedYMDHMS } from '../../../../../common/utils/formatDay';
import React, { useState } from 'react';
import { useAtomValue } from 'jotai';
import { jwtInfo } from '../../../../../common/state';
import { useModal } from '../../../../../common/hooks/useModal';
import { useDeleteQnACommentId } from '../../hooks/useDeleteQnACommentId';
import { usePutQnACommentId } from '../../hooks/usePutQnACommentId';
import InputTextUc from '../../../../../common/component/fields/text/InputTextUc';
import { ItemButtonA } from '../../../../insurance/detail/ItemButtonA';

type CommentProps = {
  franchiseId: Number | null;
  getQnAId: GetQAIdForm;
  onSubmit: (data: PostCommentApiForm) => void;
};

const Comments = ({ franchiseId, getQnAId, onSubmit }: CommentProps) => {
  const jwt = useAtomValue(jwtInfo);
  const { handleModal } = useModal();
  const { register, getValues, watch, setValue, control } = useFormContext();
  const { handleSubmit } = useFormContext<PostCommentApiForm>();
  const { mutate: deleteQnACommentId } = useDeleteQnACommentId();
  const { mutate: putQnACommentId } = usePutQnACommentId();
  const [editingCommentId, setEditingCommentId] = useState<number | null>(null);
  // Convert string to array of numbers
  //const idArray = obj.franchiseIds.split(',').map(Number);

  // Check if 44 exists
  //const exists = idArray.includes(idToCheck);

  const handleDelete = (id: number) => {
    handleModal({
      isOpen: true,
      title: '문의 댓글 삭제',
      contents: '해당 댓글을 삭제하겠습니까?',
      type: 'warning',
      callback: () => {
        deleteQnACommentId(id);
      },
    });
  };

  const handleEdit = (id: number, content: string) => {
    setEditingCommentId(id);
    setValue(`editContent-${id}`, content);
  };

  const handleUpdate = () => {
    if (editingCommentId !== null) {
      const updatedContent = getValues(`editContent-${editingCommentId}`);

      handleModal({
        isOpen: true,
        title: '댓글 수정',
        contents: '댓글을 수정하시겠습니까?',
        type: 'warning',
        callback: () => {
          putQnACommentId({
            id: editingCommentId,
            data: {
              franchiseId: franchiseId,
              inquiryId: getQnAId.boardData.inquiryId,
              content: updatedContent,
            },
          });
          setEditingCommentId(null);
          setValue('editContent', '');
        },
      });
    }
  };
  const handleCancel = () => {
    handleModal({
      isOpen: true,
      title: '수정 취소',
      contents: '수정을 취소하시겠습니까?',
      type: 'warning',
      callback: () => {
        setEditingCommentId(null);
        setValue('editContent', '');
      },
    });
  };

  return (
    <>
      <div className="card mycard mb-20px">
        <div className="card-body">
          <h3 className="card_heading mb-20px">댓글 목록</h3>
          <div className="post_list">
            {getQnAId?.commentList
              ?.slice()
              .sort((a, b) => a.inquiryCommentId - b.inquiryCommentId)
              .map((item, key) => (
                <div className="post_item" key={key}>
                  <div className="post_header">
                    <div className="post_user"></div>
                    <div className="post_info">
                      <div>
                        {jwt?.role === '1'
                          ? '관리자'
                          : Number(jwt?.userId) === item.authorId
                            ? '작성자'
                            : '관리자'}
                      </div>
                      <div className="d-flex align-items-center">
                        {formattedYMDHMS(item.createdAt)}{' '}
                        {item.isUpdated && (
                          <button className="btn btn-light color-2 btn_modify_post">
                            수정 됨
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="post_body">
                    {/* <div className="post_detail"> */}
                    {editingCommentId === item.inquiryCommentId ? (
                      <textarea
                        className="form-control post_detail"
                        rows={5}
                        {...register(
                          `editContent-${item.inquiryCommentId}` as const,
                        )}
                        defaultValue={item.content}
                      />
                    ) : (
                      <div className="post_detail">
                        {item.content.split('\n').map((line, index) => (
                          <React.Fragment key={index}>
                            {line}
                            <br />
                          </React.Fragment>
                        ))}
                      </div>
                    )}

                    {Number(jwt?.userId) === item.authorId && (
                      <div className="d-flex align-items-center justify-content-end mt-2">
                        {editingCommentId === item.inquiryCommentId ? (
                          <>
                            <button
                              className="btn btn-success color-2 btn_md w-90px"
                              onClick={handleUpdate}
                            >
                              저장
                            </button>
                            <button
                              className="btn btn-danger btn_md w-90px ms-5px"
                              onClick={handleCancel}
                            >
                              취소
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              className="btn btn-light color-2 btn_md w-90px"
                              onClick={() =>
                                handleEdit(item.inquiryCommentId, item.content)
                              }
                            >
                              수정
                            </button>
                            <button
                              className="btn btn-danger btn_md w-90px ms-5px"
                              onClick={() =>
                                handleDelete(item.inquiryCommentId)
                              }
                            >
                              삭제
                            </button>
                          </>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            <div className="post_item">
              <div className="post_header">
                <div className="post_user"></div>
                <div className="post_info">
                  <div>나</div>
                  {/* <div className="d-flex align-items-center">
                    2024.12.16 09:31:20
                  </div> */}
                </div>
              </div>
              <div className="post_body">
                <textarea
                  className="form-control post_detail"
                  rows={5}
                  {...register('content')}
                ></textarea>
              </div>
            </div>
          </div>

          <div className="row mt-20px">
            <div className="col-md-6 col-12">
              <button
                className="btn btn-primary color-2 btn_md w-90px"
                onClick={handleSubmit(onSubmit)}
              >
                댓글 등록
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Comments;
