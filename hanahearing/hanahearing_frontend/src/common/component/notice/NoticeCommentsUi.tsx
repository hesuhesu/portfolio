import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { useForm } from 'react-hook-form';
import { useAtomValue } from 'jotai';
import { useLocation } from 'react-router-dom';
import EditorUc from '../editor/EditorUc';
import EditorView from '../editor/EditorView';
import { franchiseIdAtom, jwtInfo } from '../../state';
import { formattedYMDHMS } from '../../utils/formatDay';
import { useGetNoticeComments } from '../../hooks/notice/useGetNoticeComments';
import { usePostNoticeComment } from '../../hooks/notice/usePostNoticeComment';
import { usePatchNoticeComment } from '../../hooks/notice/usePatchNoticeComment';
import { useDeleteNoticeComment } from '../../hooks/notice/useDeleteNoticeComment';
import { useModal } from '../../hooks/useModal';
import { LoadingWrapper } from '../../wrapper/LoadingWrapper';
import { noticeCommentAuthorLabel } from '../../utils/noticeCommentAuthorLabel';
import { useGetFranchise } from '../../../page/franchise/main/hooks/useGetFranchise';
import type { GetNoticesCommentRes } from '../../component/notice/types';

type NoticeCommentsUiProps = {
  /** 공지 전환 시 입력 초기화·목록 조회 키 */
  noticeKey: number;
};

function isRichTextEmpty(html: string): boolean {
  if (!html?.trim()) return true;
  try {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const body = doc.body;
    if (
      body.querySelector(
        'img, video, iframe, picture, svg, table, embed, object',
      )
    ) {
      return false;
    }
    const text = (body.textContent ?? '')
      .replace(/\u00a0/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    return text === '';
  } catch {
    const text = html.replace(/<[^>]+>/g, '').replace(/&nbsp;/gi, ' ');
    return text.trim() === '';
  }
}

/** 본부 화면에서 가맹 댓글 작성자 라벨 옆 센터명 */
function noticeCommentAuthorLineForHq(
  jwtRole: string | undefined,
  row: GetNoticesCommentRes,
  franchiseIdOnComment: number | null | undefined,
  centerNameByFranchiseId: Map<number, string>,
): string {
  const base = noticeCommentAuthorLabel(row);
  if (jwtRole !== '1') return base;
  if (base !== '작성자') return base;
  const fid = franchiseIdOnComment;
  if (fid == null || Number(fid) === 9999) return base;
  const id = Number(fid);
  const center = centerNameByFranchiseId.get(id);
  return center ? `${base}(${center})` : `${base}(가맹점 ${id})`;
}

/** 공지 팝업·공지 상세 등 — 동일 noticesId로 댓글 목록/등록 API 연동 */
export const NoticeCommentsUi: React.FC<NoticeCommentsUiProps> = ({
  noticeKey,
}) => {
  const jwt = useAtomValue(jwtInfo);
  const franchiseId = useAtomValue(franchiseIdAtom);
  const location = useLocation();
  const isHqAnnouncementDetailCommentFilter =
    jwt?.role === '1' &&
    location.pathname.includes('/board/announcement/detail');
  const { handleModal } = useModal();
  const { control, watch, reset, getValues, setValue } = useForm<
    Record<string, string>
  >({
    defaultValues: { content: '' },
  });

  const { data: commentRows = [], isLoading } = useGetNoticeComments(
    noticeKey,
    franchiseId,
  );
  const { mutate: postComment, isPending } = usePostNoticeComment();
  const { mutate: patchComment } = usePatchNoticeComment();
  const { mutate: deleteComment } = useDeleteNoticeComment();
  const [editingCommentId, setEditingCommentId] = useState<number | null>(null);
  /** 본부 공지 상세: 목록에 어떤 가맹 댓글을 보여줄지 (전체 = '') */
  const [hqListFranchiseFilter, setHqListFranchiseFilter] = useState<
    '' | number
  >('');
  /** 본부 공지 상세: 댓글 작성 시 franchiseId (전체 = '' → 등록 시 9999) */
  const [hqComposeFranchiseId, setHqComposeFranchiseId] = useState<'' | number>(
    '',
  );

  const { data: franchiseList = [] } = useGetFranchise();

  const centerNameByFranchiseId = useMemo(() => {
    const m = new Map<number, string>();
    for (const f of franchiseList as {
      franchiseId?: number;
      centerName?: string;
    }[]) {
      if (f?.franchiseId != null && f.centerName) {
        m.set(Number(f.franchiseId), String(f.centerName));
      }
    }
    return m;
  }, [franchiseList]);

  const getHtmlRef = useRef<(() => string) | null>(null);
  const registerHtmlGetter = useCallback((getter: () => string) => {
    getHtmlRef.current = getter;
  }, []);

  const getEditHtmlRef = useRef<(() => string) | null>(null);
  const registerEditHtmlGetter = useCallback((getter: () => string) => {
    getEditHtmlRef.current = getter;
  }, []);

  const readHtml = () => {
    const fromEditor = getHtmlRef.current?.() ?? '';
    const fromWatch = watch('content') ?? '';
    if (!isRichTextEmpty(fromEditor)) return fromEditor;
    if (!isRichTextEmpty(fromWatch)) return fromWatch;
    return fromEditor || fromWatch;
  };

  const readEditHtml = () => {
    if (editingCommentId === null) return '';
    const editKey = `editContent-${editingCommentId}`;
    const fromGetter = getEditHtmlRef.current?.() ?? '';
    const fromWatch = getValues(editKey) ?? '';
    if (!isRichTextEmpty(fromGetter)) return fromGetter;
    if (!isRichTextEmpty(fromWatch)) return fromWatch;
    return fromGetter || fromWatch;
  };

  useEffect(() => {
    reset({ content: '' });
    setEditingCommentId(null);
    setHqListFranchiseFilter('');
    setHqComposeFranchiseId('');
  }, [noticeKey, reset]);

  const visibleRows = commentRows
    .filter((row) => !row.noticesCommentData?.isDeleted)
    .slice()
    .sort(
      (a, b) =>
        a.noticesCommentData.noticesCommentId -
        b.noticesCommentData.noticesCommentId,
    );

  const franchiseFilterOptions = useMemo(() => {
    const rows = franchiseList as {
      franchiseId?: number;
      centerName?: string;
    }[];
    return rows
      .filter(
        (f) =>
          f?.franchiseId != null &&
          Number(f.franchiseId) !== 9999 &&
          (f.centerName?.trim() ?? '') !== '',
      )
      .map((f) => ({
        franchiseId: Number(f.franchiseId),
        centerName: String(f.centerName),
      }))
      .sort((a, b) => a.centerName.localeCompare(b.centerName, 'ko'));
  }, [franchiseList]);

  const displayedRows = useMemo(() => {
    if (!isHqAnnouncementDetailCommentFilter || hqListFranchiseFilter === '') {
      return visibleRows;
    }
    // 본사(9999) 댓글은 어떤 가맹 필터를 골라도 함께 표시
    return visibleRows.filter((row) => {
      const fid = Number(row.noticesCommentData.franchiseId);
      if (fid === 9999) return true;
      return fid === hqListFranchiseFilter;
    });
  }, [visibleRows, isHqAnnouncementDetailCommentFilter, hqListFranchiseFilter]);

  const handleDelete = (noticesCommentId: number) => {
    handleModal({
      isOpen: true,
      title: '공지 댓글 삭제',
      contents: '해당 댓글을 삭제하겠습니까?',
      type: 'warning',
      depth: 2,
      callback: () => {
        deleteComment({
          noticesId: noticeKey,
          noticesCommentId,
        });
      },
    });
  };

  const handleEdit = (noticesCommentId: number, content: string) => {
    setEditingCommentId(noticesCommentId);
    setValue(`editContent-${noticesCommentId}`, content);
  };

  const handleUpdate = () => {
    if (editingCommentId === null) return;
    const editKey = `editContent-${editingCommentId}`;
    if (isRichTextEmpty(readEditHtml())) {
      handleModal({
        isOpen: true,
        title: '오류',
        contents: '내용을 입력해주세요!',
        type: 'error',
        depth: 2,
      });
      return;
    }

    handleModal({
      isOpen: true,
      title: '댓글 수정',
      contents: '댓글을 수정하시겠습니까?',
      type: 'warning',
      depth: 2,
      callback: () => {
        patchComment(
          {
            noticesId: noticeKey,
            noticesCommentId: editingCommentId,
            content: readEditHtml(),
          },
          {
            onSuccess: (res) => {
              if (res?.data?.code === '0000') {
                setEditingCommentId(null);
                setValue(editKey, '');
              }
            },
          },
        );
      },
    });
  };

  const handleCancel = () => {
    handleModal({
      isOpen: true,
      title: '수정 취소',
      contents: '수정을 취소하시겠습니까?',
      type: 'warning',
      depth: 2,
      callback: () => {
        if (editingCommentId !== null) {
          setValue(`editContent-${editingCommentId}`, '');
        }
        setEditingCommentId(null);
      },
    });
  };

  /** 본부: 다른 댓글 기준으로 작성 대상 가맹 선택 (9999 → 전체·등록 시 본사) */
  const applyComposeTargetFromCommentFranchiseId = (
    franchiseIdOnComment: number | null | undefined,
  ) => {
    const n = Number(franchiseIdOnComment);
    if (!Number.isFinite(n)) return;
    if (n === 9999) {
      setHqComposeFranchiseId('');
      return;
    }
    setHqComposeFranchiseId(n);
  };

  const submitRegister = () => {
    const content = readHtml();
    if (isRichTextEmpty(content)) {
      handleModal({
        isOpen: true,
        title: '오류',
        contents: '내용을 입력해주세요!',
        type: 'error',
        depth: 2,
      });
      return;
    }

    const composeTargetFranchise =
      jwt?.role === '1' && isHqAnnouncementDetailCommentFilter
        ? hqComposeFranchiseId === ''
          ? 9999
          : hqComposeFranchiseId
        : jwt?.role === '1'
          ? 9999
          : franchiseId;

    if (composeTargetFranchise == null) {
      handleModal({
        isOpen: true,
        title: '오류',
        contents: '가맹점을 선택해 주세요.',
        type: 'error',
        depth: 2,
      });
      return;
    }

    handleModal({
      isOpen: true,
      title: '공지 댓글 등록',
      contents: '댓글을 등록하시겠습니까?',
      type: 'warning',
      depth: 2,
      callback: () => {
        postComment(
          {
            noticesId: noticeKey,
            franchiseId: composeTargetFranchise,
            content: readHtml(),
          },
          {
            onSuccess: (res) => {
              if (res?.data?.code === '0000') {
                reset({ content: '' });
              }
            },
          },
        );
      },
    });
  };

  return (
    <div className="card mycard mb-0">
      <div className="card-body">
        <div className="d-flex align-items-center flex-wrap gap-2 mb-20px">
          <h3 className="card_heading mb-0">댓글입력</h3>
          {isHqAnnouncementDetailCommentFilter && (
            <select
              className="form-select w-200px flex-shrink-0"
              aria-label="표시할 가맹 댓글"
              value={
                hqListFranchiseFilter === ''
                  ? ''
                  : String(hqListFranchiseFilter)
              }
              onChange={(e) => {
                const raw = e.target.value;
                setHqListFranchiseFilter(raw === '' ? '' : Number(raw));
              }}
            >
              <option value="">전체</option>
              {franchiseFilterOptions.map((o) => (
                <option key={o.franchiseId} value={o.franchiseId}>
                  {o.centerName}
                </option>
              ))}
            </select>
          )}
        </div>
        <LoadingWrapper isLoading={isLoading}>
          <div className="post_list">
            {displayedRows.map((row) => {
              const item = row.noticesCommentData;
              const commentShownAt =
                item.updatedAt != null && String(item.updatedAt).trim() !== ''
                  ? item.updatedAt
                  : item.createdAt;
              const isMine =
                Number(jwt?.userId) === Number(item.authorId) ||
                Number(jwt?.userId) === Number(row.commentAuthorData?.userId);
              const editFieldName = `editContent-${item.noticesCommentId}`;
              return (
                <div className="post_item" key={item.noticesCommentId}>
                  <div className="post_header">
                    <div className="post_user"></div>
                    <div className="post_info">
                      <div>
                        {noticeCommentAuthorLineForHq(
                          jwt?.role,
                          row,
                          item.franchiseId,
                          centerNameByFranchiseId,
                        )}
                      </div>
                      <div className="d-flex align-items-center">
                        {formattedYMDHMS(String(commentShownAt))}{' '}
                        {item.updatedAt != null &&
                          String(item.updatedAt).trim() !== '' && (
                            <button
                              type="button"
                              className="btn btn-light color-2 btn_modify_post"
                            >
                              수정 됨
                            </button>
                          )}
                      </div>
                    </div>
                  </div>
                  <div className="post_body">
                    {editingCommentId === item.noticesCommentId ? (
                      <EditorUc
                        key={`edit-editor-${item.noticesCommentId}`}
                        control={control}
                        name={editFieldName as never}
                        content={watch(editFieldName as never) ?? item.content}
                        height={200}
                        fixedHeightWithScroll={false}
                        resizable={false}
                        className="post_detail"
                        enableImage={true}
                        onRegisterHtmlGetter={registerEditHtmlGetter}
                      />
                    ) : (
                      <EditorView
                        content={item.content}
                        minHeight={40}
                        maxHeight={400}
                        className="post_detail"
                      />
                    )}

                    {(isHqAnnouncementDetailCommentFilter || isMine) && (
                      <div className="d-flex align-items-center justify-content-end mt-2 flex-wrap gap-1">
                        {isHqAnnouncementDetailCommentFilter && (
                          <button
                            type="button"
                            className="btn btn-light color-2 btn_md w-90px"
                            onClick={() =>
                              applyComposeTargetFromCommentFranchiseId(
                                item.franchiseId,
                              )
                            }
                          >
                            댓글작성
                          </button>
                        )}
                        {isMine &&
                          (editingCommentId === item.noticesCommentId ? (
                            <>
                              <button
                                type="button"
                                className="btn btn-success color-2 btn_md w-90px"
                                onClick={handleUpdate}
                              >
                                저장
                              </button>
                              <button
                                type="button"
                                className="btn btn-danger btn_md w-90px ms-5px"
                                onClick={handleCancel}
                              >
                                취소
                              </button>
                            </>
                          ) : (
                            <>
                              <button
                                type="button"
                                className="btn btn-light color-2 btn_md w-90px"
                                onClick={() =>
                                  handleEdit(
                                    item.noticesCommentId,
                                    item.content,
                                  )
                                }
                              >
                                수정
                              </button>
                              <button
                                type="button"
                                className="btn btn-danger btn_md w-90px ms-5px"
                                onClick={() =>
                                  handleDelete(item.noticesCommentId)
                                }
                              >
                                삭제
                              </button>
                            </>
                          ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            <div className="post_item">
              <div className="post_header d-flex align-items-center flex-wrap gap-2">
                <div className="post_user"></div>
                <div className="post_info">
                  <div>나</div>
                </div>
                {isHqAnnouncementDetailCommentFilter && (
                  <select
                    className="form-select w-200px flex-shrink-0"
                    aria-label="댓글 작성 대상 가맹점"
                    value={
                      hqComposeFranchiseId === ''
                        ? ''
                        : String(hqComposeFranchiseId)
                    }
                    onChange={(e) => {
                      const raw = e.target.value;
                      setHqComposeFranchiseId(raw === '' ? '' : Number(raw));
                    }}
                  >
                    <option value="">전체</option>
                    {franchiseFilterOptions.map((o) => (
                      <option key={o.franchiseId} value={o.franchiseId}>
                        {o.centerName}
                      </option>
                    ))}
                  </select>
                )}
              </div>
              <div className="post_body">
                <EditorUc
                  control={control}
                  name={'content'}
                  content={watch('content')}
                  height={200}
                  fixedHeightWithScroll={false}
                  resizable={false}
                  className="post_detail"
                  enableImage={true}
                  onRegisterHtmlGetter={registerHtmlGetter}
                />
              </div>
            </div>
          </div>
        </LoadingWrapper>

        <div className="row mt-20px">
          <div className="col-md-6 col-12">
            <button
              type="button"
              className="btn btn-primary color-2 btn_md w-90px"
              onClick={submitRegister}
              disabled={isPending}
            >
              댓글 등록
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
