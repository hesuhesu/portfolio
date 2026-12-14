import { useEffect, useMemo, useRef, useState } from 'react';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import {
  GetCommunityQnaOidForm,
  GetCommunityQnaOidFormReplyFiles,
} from '../../../../interface/community';
import { jwtInfo } from '../../../../common/state';
import { useAtomValue } from 'jotai';
import { usePostCommunityComIdReply } from '../../../../hooks/community/usePostCommunityComIdReply';
import { usePutCommunityReplyOid } from '../../../../hooks/community/usePutCommunityReplyOid';
import { useDeleteCommunityReplyOid } from '../../../../hooks/community/useDeleteCommunityReplyOid';
import dayjs from 'dayjs';
import { useModal } from '../../../../common/hooks/useModal';
import WriterInformationModal from '../../mod/WriterInformationModal';

const Reply = ({
  getCommunityQnaOid,
}: {
  getCommunityQnaOid: GetCommunityQnaOidForm;
}) => {
  const jwt = useAtomValue(jwtInfo);
  const { handleModal } = useModal();

  const [mode, setMode] = useState<'create-root' | 'create-reply' | 'edit'>(
    'create-root',
  );

  const [editingOid, setEditingOid] = useState<number | null>(null);
  const [parentOid, setParentOid] = useState<number | null>(null);

  const [content, setContent] = useState('');
  const [secretYn, setSecretYn] = useState(false);

  // State for file management
  const [existingFiles, setExistingFiles] = useState<
    GetCommunityQnaOidFormReplyFiles[]
  >([]);
  const [addedFiles, setAddedFiles] = useState<File[]>([]);
  const [deleteFileOids, setDeleteFileOids] = useState<number[]>([]);

  // File input ref
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { mutateAsync: postCommunityComIdReplyAsync } =
    usePostCommunityComIdReply(2, 'getCommunityQnaOid');
  const { mutateAsync: putCommunityReplyOidAsync } = usePutCommunityReplyOid(
    2,
    'getCommunityQnaOid',
  );
  // 댓글 삭제
  const { mutate: deleteCommunityReplyOid } = useDeleteCommunityReplyOid(
    2,
    'getCommunityQnaOid',
  );
  const [showReplies, setShowReplies] = useState<Record<number, boolean>>({});

  // Combined files array for display
  const combinedFiles = useMemo(() => {
    return [
      ...existingFiles.map((file) => ({
        name: file.originName || file.fname || 'Unknown file',
        isExisting: true,
        oid: file.oid,
      })),
      ...addedFiles.map((file) => ({
        name: file.name,
        isExisting: false,
        oid: null,
      })),
    ];
  }, [existingFiles, addedFiles]);

  // Add new files with 5-file limit
  const handleAddFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;

    const totalCount = existingFiles.length + addedFiles.length;
    const remainingSlots = 5 - totalCount;

    if (remainingSlots <= 0) {
      handleModal({
        isOpen: true,
        title: '파일 개수 제한',
        contents: '댓글 첨부파일은 최대 5개까지만 업로드할 수 있습니다.',
        type: 'alert',
      });
      return;
    }

    const allowCount = Math.min(remainingSlots, e.target.files.length);
    const newFiles = Array.from(e.target.files).slice(0, allowCount);
    setAddedFiles((prev) => [...prev, ...newFiles]);
    e.target.value = ''; // Reset input

    // 일부 파일만 추가된 경우 안내
    if (e.target.files.length > allowCount) {
      handleModal({
        isOpen: true,
        title: '파일 개수 제한',
        contents: `최대 5개까지만 첨부 가능합니다. ${allowCount}개의 파일만 추가되었습니다.`,
        type: 'alert',
      });
    }
  };

  // Delete file (existing or new)
  const handleDeleteFile = (index: number) => {
    // Is it an existing file?
    if (index < existingFiles.length) {
      const fileToDelete = existingFiles[index];
      setDeleteFileOids((prev) => [...prev, fileToDelete.oid]);
      setExistingFiles((prev) => prev.filter((_, i) => i !== index));
    } else {
      // New file (not yet uploaded)
      const addedIndex = index - existingFiles.length;
      setAddedFiles((prev) => prev.filter((_, i) => i !== addedIndex));
    }
  };

  const toggleReply = (oid: number) => {
    setShowReplies((prev) => ({ ...prev, [oid]: !prev[oid] }));
  };

  // parent 댓글만 추출
  const parentReplies = useMemo(() => {
    return getCommunityQnaOid?.replies ?? [];
  }, [getCommunityQnaOid]);

  useEffect(() => {
    if (!parentReplies) return;

    const initial: Record<number, boolean> = {};

    parentReplies.forEach((parent) => {
      parent.childReplies?.forEach((child) => {
        initial[child.oid] = true;
      });
    });

    setShowReplies(initial);
  }, [parentReplies]);

  const handleRootMode = () => {
    setMode('create-root');
    setParentOid(null);
    setEditingOid(null);
    setContent('');
    setSecretYn(false);
    // Clear file state
    setExistingFiles([]);
    setAddedFiles([]);
    setDeleteFileOids([]);
  };

  const handleReplyMode = (parentReplyOid: number) => {
    setMode('create-reply');
    setParentOid(parentReplyOid);
    setEditingOid(null);
    setContent('');
    setSecretYn(false);
    // Clear file state
    setExistingFiles([]);
    setAddedFiles([]);
    setDeleteFileOids([]);
  };

  const handleEditMode = (reply: any) => {
    setMode('edit');
    setEditingOid(reply.oid);
    setParentOid(reply.parentReplyOid ?? null);
    setContent(reply.reply);
    setSecretYn(reply.secretYn === 1);

    // Load existing files from reply
    const files: GetCommunityQnaOidFormReplyFiles[] = reply.files || [];
    setExistingFiles(files);
    setAddedFiles([]);
    setDeleteFileOids([]);
  };

  const handleDelete = (oid: number) => {
    handleModal({
      isOpen: true,
      title: '댓글 삭제',
      contents: '해당 댓글을 삭제하시겠습니까?',
      type: 'select',
      callback: () => {
        deleteCommunityReplyOid(oid);
      },
    });
  };

  const isReplyMutationOk = (res: unknown) => {
    const r = res as { status?: number; data?: { code?: string } };
    return String(r?.data?.code) === '0000' && r?.status === 200;
  };

  const handleSubmit = async () => {
    if (mode === 'edit' && editingOid) {
      const res = await putCommunityReplyOidAsync({
        oid: editingOid,
        reply: content,
        secretYn: secretYn ? 1 : 0,
        files: addedFiles,
        deleteFileOids: deleteFileOids,
      });
      if (isReplyMutationOk(res)) handleRootMode();
      return;
    }

    const res = await postCommunityComIdReplyAsync({
      comId: Number(getCommunityQnaOid.oid),
      parentReplyOid: parentOid,
      reply: content,
      secretYn: secretYn ? 1 : 0,
      files: addedFiles,
    });
    if (isReplyMutationOk(res)) handleRootMode();
  };

  const wrapperRef = useRef<HTMLDivElement>(null);

  // --- ★ click-outside handler to reset mode ★ ---
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(e.target as Node)
      ) {
        handleRootMode();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const base64ToBlob = (base64: string, mime: string) => {
    const byteString = atob(base64);
    const ab = new ArrayBuffer(byteString.length);
    const ia = new Uint8Array(ab);

    for (let i = 0; i < byteString.length; i++) {
      ia[i] = byteString.charCodeAt(i);
    }

    return new Blob([ab], { type: mime });
  };
  const downloadBase64File = (
    base64: string,
    fileName: string,
    mimeType: string,
  ) => {
    const blob = base64ToBlob(base64, mimeType);
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();

    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const isImageFile = (fileName: string) => {
    return /\.(png|jpe?g|gif|webp|bmp|svg)$/i.test(fileName);
  };
  const downloadDisplayName = (file: { originName?: string; fname: string }) =>
    file.originName?.trim() || file.fname;
  const createPreviewUrl = (base64: string, mimeType: string) => {
    const blob = base64ToBlob(base64, mimeType);
    return URL.createObjectURL(blob);
  };

  useEffect(() => {
    return () => {
      const images = document.querySelectorAll(
        '.comment_image_preview img',
      ) as NodeListOf<HTMLImageElement>;

      images.forEach((img) => {
        if (img.src.startsWith('blob:')) {
          URL.revokeObjectURL(img.src);
        }
      });
    };
  }, []);

  const [writerInformationModal, setWriterInformationModal] = useState<
    number | null
  >(null);

  return (
    <>
      {writerInformationModal && (
        <WriterInformationModal
          oid={writerInformationModal}
          isOpen={true}
          onClose={() => setWriterInformationModal(null)}
        />
      )}
      <section className='page_contents_wrap mb-25px'>
        <h3 className='title mb-25px'>댓글</h3>
        <div className='board_comment_list_wrap'>
          <ul className='comment_list'>
            {parentReplies?.map((reply) => (
              <li key={reply.oid}>
                {/* ===== 부모 댓글 ===== */}
                <div className='comment_header'>
                  <div className='writer_info'>
                    <span
                      className={
                        jwt?.role?.toUpperCase() === 'OWNER' ? 'pointer' : ''
                      }
                      onClick={() => {
                        if (jwt?.role?.toUpperCase() === 'OWNER') {
                          setWriterInformationModal(reply.registMemoid);
                        }
                      }}
                    >
                      {reply.name}
                    </span>
                    <span>
                      <b>
                        {reply.registDt
                          ? dayjs(reply.registDt).format('YYYY.MM.DD')
                          : '-'}
                      </b>{' '}
                      {reply.registDt
                        ? dayjs(reply.registDt).format('HH:mm')
                        : '-'}
                    </span>

                    {(jwt?.role.toUpperCase() === 'OWNER' ||
                      reply?.isMine === true) && (
                      <div className='edit_btns_wrap'>
                        <button onClick={() => handleEditMode(reply)}>
                          수정
                        </button>
                        <button onClick={() => handleDelete(reply.oid)}>
                          삭제
                        </button>
                      </div>
                    )}
                  </div>

                  <button
                    className='reply_btn color2'
                    onClick={() => handleReplyMode(reply.oid)}
                  >
                    답글
                  </button>
                </div>

                <div className='comment_body'>
                  <p className={reply.secretYn === 1 ? 'locked' : ''}>
                    {reply.secretYn === 1 && reply.canView === false
                      ? '비밀댓글입니다.'
                      : reply.reply}
                  </p>

                  {reply.files?.some((file) => isImageFile(file.fname)) && (
                    <div className='comment_image_preview mt-15px'>
                      {reply.files
                        .filter((file) => isImageFile(file.fname))
                        .map((file, idx) => {
                          const previewUrl = createPreviewUrl(
                            String(file.file),
                            isImageFile(file.fname)
                              ? 'image/png'
                              : 'application/octet-stream',
                          );

                          return (
                            <img
                              key={idx}
                              src={previewUrl}
                              alt={file.originName}
                              style={{
                                maxWidth: '200px',
                                maxHeight: '200px',
                                objectFit: 'contain',
                                marginRight: '10px',
                                borderRadius: '4px',
                                cursor: 'pointer',
                              }}
                              title={file.originName}
                              onClick={() =>
                                downloadBase64File(
                                  String(file.file),
                                  downloadDisplayName(file),
                                  isImageFile(file.fname)
                                    ? 'image/png'
                                    : 'application/octet-stream',
                                )
                              }
                            />
                          );
                        })}
                    </div>
                  )}
                  {reply.files &&
                    reply.files.length > 0 &&
                    !(reply.secretYn === 1 && reply.canView === false) && (
                      <div className='comment_file_sec'>
                        <span>첨부파일</span>
                        <ul className='comment_file_list'>
                          {reply.files.map((file, idx) => (
                            <li key={idx}>
                              {/* <a
                                href={`${import.meta.env.VITE_API_URL}/api/file/download/${file.oid}`}
                                target='_blank'
                                rel='noopener noreferrer'
                                style={{
                                  textDecoration: 'underline',
                                  cursor: 'pointer',
                                }}
                              >
                                {file.originName}
                              </a> */}
                              <button
                                type='button'
                                className={
                                  isImageFile(file.fname) ? 'color-18afba' : ''
                                }
                                style={{
                                  background: 'none',
                                  border: 'none',
                                  padding: 0,
                                  cursor: 'pointer',
                                  textDecoration: 'underline',
                                }}
                                onClick={() =>
                                  downloadBase64File(
                                    String(file.file), // base64
                                    downloadDisplayName(file),
                                    isImageFile(file.fname)
                                      ? 'image/png'
                                      : 'application/octet-stream', // ex) image/png, application/pdf
                                  )
                                }
                              >
                                {file.originName}
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  {reply.childReplies?.length == 0 && <hr></hr>}
                </div>

                {/* ===== 대댓글 렌더링 ===== */}
                {reply.childReplies?.length > 0 && (
                  <ul className='reply_sec'>
                    {reply.childReplies?.map((child) => (
                      <li className='reply_list'>
                        <div className='comment_header'>
                          <div className='writer_info'>
                            <span
                              className={
                                jwt?.role?.toUpperCase() === 'OWNER'
                                  ? 'pointer'
                                  : ''
                              }
                              onClick={() => {
                                if (jwt?.role?.toUpperCase() === 'OWNER') {
                                  setWriterInformationModal(child.registMemoid);
                                }
                              }}
                            >
                              {child.name}
                            </span>
                            <span>
                              <b>
                                {child.registDt
                                  ? dayjs(child.registDt).format('YYYY.MM.DD')
                                  : '-'}
                              </b>{' '}
                              {child.registDt
                                ? dayjs(child.registDt).format('HH:mm')
                                : '-'}
                            </span>

                            {(jwt?.role.toUpperCase() === 'OWNER' ||
                              child?.isMine === true) && (
                              <div className='edit_btns_wrap'>
                                <button onClick={() => handleEditMode(child)}>
                                  수정
                                </button>
                                <button onClick={() => handleDelete(child.oid)}>
                                  삭제
                                </button>
                              </div>
                            )}
                          </div>

                          {/* 대댓글 show/hide 버튼 */}
                          <button
                            className='reply_show'
                            onClick={() => toggleReply(child.oid)}
                          />
                        </div>

                        {showReplies[child.oid] && (
                          <div className='comment_body mt-15px'>
                            <p className={child.secretYn === 1 ? 'locked' : ''}>
                              {child.secretYn === 1 && child.canView === false
                                ? '비밀댓글입니다.'
                                : child.reply}
                            </p>
                            {child.files?.some((file) =>
                              isImageFile(file.fname),
                            ) && (
                              <div className='comment_image_preview mt-15px'>
                                {child.files
                                  .filter((file) => isImageFile(file.fname))
                                  .map((file, idx) => {
                                    const previewUrl = createPreviewUrl(
                                      String(file.file),
                                      isImageFile(file.fname)
                                        ? 'image/png'
                                        : 'application/octet-stream',
                                    );

                                    return (
                                      <img
                                        key={idx}
                                        src={previewUrl}
                                        alt={file.originName}
                                        style={{
                                          maxWidth: '200px',
                                          maxHeight: '200px',
                                          objectFit: 'contain',
                                          marginRight: '10px',
                                          borderRadius: '4px',
                                          cursor: 'pointer',
                                        }}
                                        title={file.originName}
                                        onClick={() =>
                                          downloadBase64File(
                                            String(file.file),
                                            downloadDisplayName(file),
                                            isImageFile(file.fname)
                                              ? 'image/png'
                                              : 'application/octet-stream',
                                          )
                                        }
                                      />
                                    );
                                  })}
                              </div>
                            )}

                            {child.files &&
                              child.files.length > 0 &&
                              !(
                                child.secretYn === 1 && child.canView === false
                              ) && (
                                <div className='comment_file_sec'>
                                  <span>첨부파일</span>
                                  <ul className='comment_file_list'>
                                    {child.files.map((file, idx) => (
                                      <li key={idx}>
                                        <button
                                          type='button'
                                          className={
                                            isImageFile(file.fname)
                                              ? 'color-18afba'
                                              : ''
                                          }
                                          style={{
                                            background: 'none',
                                            border: 'none',
                                            padding: 0,
                                            cursor: 'pointer',
                                            textDecoration: 'underline',
                                          }}
                                          onClick={() =>
                                            downloadBase64File(
                                              String(file.file), // base64
                                              downloadDisplayName(file),
                                              isImageFile(file.fname)
                                                ? 'image/png'
                                                : 'application/octet-stream', // ex) image/png, application/pdf
                                            )
                                          }
                                        >
                                          {file.originName}
                                        </button>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
                {reply.childReplies?.length > 0 && <hr></hr>}
              </li>
            ))}
          </ul>
          {/** 작성 영역 */}
          <div className='comment_write_sec'>
            <div className='textarea_wrap'>
              <span className='ft-18px mb-10px'>
                {mode === 'create-root'
                  ? '댓글 작성'
                  : mode === 'create-reply'
                    ? `대댓글 작성`
                    : '댓글 수정'}{' '}
              </span>
              <textarea
                className='my_textarea'
                placeholder='게시글 작성 시 상대방을 배려하는 댓글 부탁드려요^^'
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
              <div className='checkbox_group mt-15px mb-20px'>
                <input
                  type='checkbox'
                  className='my_checkbox'
                  id='op1'
                  checked={secretYn}
                  onChange={(e) => setSecretYn(e.target.checked)}
                />
                <label htmlFor='op1' className='login_label f-666'>
                  비밀댓글
                </label>
              </div>
              {/* File list display */}
              <div className='comment_file_sec2'>
                <span>첨부파일 (최대 5개)</span>
                <ul className='comment_file_list'>
                  {combinedFiles.length === 0 ? (
                    <li
                      style={{ color: '#999', textDecoration: 'none' }}
                      onClick={() => fileInputRef.current?.click()}
                    >
                      첨부된 파일이 없습니다.
                    </li>
                  ) : (
                    combinedFiles.map((file, index) => (
                      <li key={index}>
                        <div className='add_text'>
                          {file.name}
                          <button
                            type='button'
                            className='delete_icon'
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteFile(index);
                            }}
                            aria-label='파일 삭제'
                          />
                        </div>
                      </li>
                    ))
                  )}
                </ul>
              </div>
              {/* Action buttons */}
              <div className='flex_row_between_center mt-10px'>
                <div className='flex_row g-10px'>
                  {/* Hidden file input */}
                  <input
                    type='file'
                    multiple
                    ref={fileInputRef}
                    style={{ display: 'none' }}
                    onChange={handleAddFile}
                    accept='*/*'
                  />

                  {/* File attach button */}
                  <TotalBtn
                    btnText='파일첨부'
                    className='color2 w-92px h-44px'
                    onClick={() => fileInputRef.current?.click()}
                  />
                </div>
                {/* Submit button */}
                <div className='flex_end'>
                  {mode !== 'create-root' && (
                    <TotalBtn
                      btnText={'답글 등록으로 변경'}
                      className='line w-160px h-44px'
                      onClick={handleRootMode}
                    />
                  )}
                  <TotalBtn
                    btnText={
                      mode === 'create-reply'
                        ? '대댓글 등록'
                        : mode === 'edit'
                          ? '수정'
                          : '등록'
                    }
                    className='color1 color1_2 w-110px h-44px ml-10px'
                    onClick={handleSubmit}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Reply;
