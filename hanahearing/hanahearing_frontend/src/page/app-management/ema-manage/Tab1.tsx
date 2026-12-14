import React, { useEffect, useMemo, useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import TabContent from 'react-bootstrap/TabContent';
import { FormProvider, useForm, useFormContext } from 'react-hook-form';
import { useGetEmaQuestionList } from './hooks/useGetEmaQuestionList';
import { useGetEmaQuestionItemList } from './hooks/useGetEmaQuestionItemList';
import { useCreateEmaQuestion } from './hooks/useCreateEmaQuestion';
import { useUpdateEmaQuestion } from './hooks/useUpdateEmaQuestion';
import { usePatchEmaQuestionActive } from './hooks/usePatchEmaQuestionActive';
import { useCreateEmaQuestionItem } from './hooks/useCreateEmaQuestionItem';
import { useUpdateEmaQuestionItem } from './hooks/useUpdateEmaQuestionItem';
import { usePatchEmaQuestionItemActive } from './hooks/usePatchEmaQuestionItemActive';
import {
  defaultGetEmaQuestionListForm,
  EmaQuestionItemResponse,
  EmaQuestionResponse,
  GetEmaQuestionListForm,
} from './interface';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import { useModal } from '../../../common/hooks/useModal';
import { PaginationMain } from '../../../common/component/pagination/PaginationMain';

// ── 문항 페이지네이션 (state 기반) ──
function ItemPagination({
  totalCount,
  pageNo,
  limit,
  onPageChange,
}: {
  totalCount: number;
  pageNo: number;
  limit: number;
  onPageChange: (page: number) => void;
}) {
  const totalPage = totalCount !== 0 ? Math.ceil(totalCount / limit) : 1;
  const pageDisplayCount = 9;
  const half = Math.floor(pageDisplayCount / 2);

  const pages = useMemo(() => {
    let start = pageNo - half;
    let end = pageNo + half;
    if (start < 1) {
      end += 1 - start;
      start = 1;
    }
    if (end > totalPage) {
      start -= end - totalPage;
      end = totalPage;
    }
    if (start < 1) start = 1;
    const arr: number[] = [];
    for (let i = start; i <= end; i++) arr.push(i);
    return arr;
  }, [pageNo, totalPage]);

  return (
    <div className="pagination-container">
      <ul>
        <li
          className={`pg_nav ${pageNo === 1 ? 'disabled' : ''}`}
          onClick={pageNo > 1 ? () => onPageChange(1) : undefined}
        >
          <img
            src={
              process.env.PUBLIC_URL +
              `/assets/icons/pg_first${pageNo === 1 ? '_disabled' : ''}.png`
            }
            alt="First Page"
          />
        </li>
        <li
          className={`pg_nav ${pageNo === 1 ? 'disabled' : ''}`}
          onClick={pageNo > 1 ? () => onPageChange(pageNo - 1) : undefined}
        >
          <img
            src={
              process.env.PUBLIC_URL +
              `/assets/icons/pg_prev${pageNo === 1 ? '_disabled' : ''}.png`
            }
            alt="Previous Page"
          />
        </li>
        {pages.map((p) => (
          <li
            key={p}
            className={p === pageNo ? 'active' : ''}
            onClick={() => onPageChange(p)}
          >
            {p}
          </li>
        ))}
        <li
          className={`pg_nav ${pageNo === totalPage ? 'disabled' : ''}`}
          onClick={
            pageNo < totalPage ? () => onPageChange(pageNo + 1) : undefined
          }
        >
          <img
            src={
              process.env.PUBLIC_URL +
              `/assets/icons/pg_next${pageNo === totalPage ? '_disabled' : ''}.png`
            }
            alt="Next Page"
          />
        </li>
        <li
          className={`pg_nav ${pageNo === totalPage ? 'disabled' : ''}`}
          onClick={
            pageNo < totalPage ? () => onPageChange(totalPage) : undefined
          }
        >
          <img
            src={
              process.env.PUBLIC_URL +
              `/assets/icons/pg_last${pageNo === totalPage ? '_disabled' : ''}.png`
            }
            alt="Last Page"
          />
        </li>
      </ul>
    </div>
  );
}

// ── Filter (검색 폼) ──
function Filter({
  onSubmit,
}: {
  onSubmit: (data: GetEmaQuestionListForm) => void;
}) {
  const { register, setValue, watch, handleSubmit } =
    useFormContext<GetEmaQuestionListForm>();

  const keyword = watch('keyword');

  return (
    <div className="filter_wrap lbl_120">
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="flex-end-between">
          <div className="row w-100">
            <div className="col-md-3 col-12">
              <div className="frm_row">
                <label htmlFor="keyword" className="form-label frm_label">
                  검색어
                </label>
                <input
                  type="text"
                  className="form-control w-200px"
                  placeholder="내용/코드"
                  {...register('keyword')}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleSubmit(onSubmit)();
                    }
                  }}
                />
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="ck_isStartOnly"
                    {...register('isStartOnly')}
                  />
                  <label
                    className="form-check-label text-nowrap"
                    htmlFor="ck_isStartOnly"
                  >
                    시작 질문만 보기
                  </label>
                </div>
                <div className="form-check ps-15px">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="ck_isMultiResponseOnly"
                    {...register('isMultiResponseOnly')}
                  />
                  <label
                    className="form-check-label text-nowrap"
                    htmlFor="ck_isMultiResponseOnly"
                  >
                    복수 응답만 보기
                  </label>
                </div>
                <div className="form-check ps-15px">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="ck_showInactive"
                    {...register('showInactive')}
                  />
                  <label
                    className="form-check-label text-nowrap"
                    htmlFor="ck_showInactive"
                  >
                    비활성화 질문 보기
                  </label>
                </div>
              </div>
            </div>
          </div>
          <div className="d-flex align-items-center justify-content-between">
            <button
              type="submit"
              className="btn btn-success color-2 w-80px btn_sm ms-20px"
            >
              <img
                src={process.env.PUBLIC_URL + '/assets/icons/icon_search.svg'}
                alt=""
              />
              검색
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

// ── Tab1 메인 ──
const Tab1: React.FC = () => {
  const { searchParams, setSearchParams, searchParamsNavigation } =
    useDynamicSearchParams(defaultGetEmaQuestionListForm);

  const form = useForm<GetEmaQuestionListForm>({
    defaultValues: searchParams,
  });

  const limit = form.watch('limit');

  useEffect(() => {
    form.reset(searchParams);
  }, [searchParams, form]);

  useEffect(() => {
    if (limit && limit !== searchParams.limit) {
      setSearchParams((prev) => ({
        ...prev,
        limit,
        pageNo: 1,
      }));
    }
  }, [limit, searchParams.limit, setSearchParams]);

  // ── 질문 목록 ──
  const { data: questionData } = useGetEmaQuestionList(searchParams);

  // ── 선택된 질문 + 문항 목록 ──
  const [selectedQuestion, setSelectedQuestion] =
    useState<EmaQuestionResponse | null>(null);
  const [itemPageNo, setItemPageNo] = useState(1);
  const itemLimit = 10;

  const { data: itemData } = useGetEmaQuestionItemList(
    selectedQuestion?.emaQuestionId ?? null,
    { pageNo: itemPageNo, limit: itemLimit },
  );

  // ── 모달 state ──
  const [showEditModal, setShowEditModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showItemModal, setShowItemModal] = useState(false);
  const [editItem, setEditItem] = useState<EmaQuestionItemResponse | null>(
    null,
  );

  // ── mutation 훅 ──
  const { handleModal } = useModal();
  const createQuestion = useCreateEmaQuestion();
  const updateQuestion = useUpdateEmaQuestion();
  const patchQuestionActive = usePatchEmaQuestionActive();
  const createItem = useCreateEmaQuestionItem();
  const updateItem = useUpdateEmaQuestionItem();
  const patchItemActive = usePatchEmaQuestionItemActive();

  // ── 검색 ──
  const onSubmitSearch = (data: GetEmaQuestionListForm) => {
    searchParamsNavigation(
      'app/ema_manage/tab1',
      { ...data, pageNo: 1 },
      false,
    );
  };

  // ── 질문 행 선택 ──
  const handleSelectQuestion = (question: EmaQuestionResponse) => {
    setSelectedQuestion(question);
    setItemPageNo(1);
  };

  // ── 질문 수정 모달 ──
  const handleOpenEditModal = (question: EmaQuestionResponse) => {
    setSelectedQuestion(question);
    setShowEditModal(true);
  };

  // ── 질문 추가 모달 ──
  const handleOpenAddModal = () => {
    setShowAddModal(true);
  };

  // ── 문항 추가 모달 ──
  const handleOpenAddItemModal = () => {
    setEditItem(null);
    setShowItemModal(true);
  };

  // ── 문항 수정 모달 ──
  const handleOpenEditItemModal = (item: EmaQuestionItemResponse) => {
    setEditItem(item);
    setShowItemModal(true);
  };

  // ── 활성/비활성 확인 ──
  const handleToggleQuestionActive = (question: EmaQuestionResponse) => {
    const nextActive = !question.isActive;
    const actionText = nextActive ? '활성화' : '비활성화';
    handleModal({
      isOpen: true,
      title: `${actionText} 확인`,
      contents: `'${question.code}' 질문을 ${actionText}하시겠습니까?`,
      type: 'warning',
      callback: () => {
        patchQuestionActive.mutate({
          id: question.emaQuestionId,
          isActive: nextActive,
        });
      },
    });
  };

  const handleToggleItemActive = (item: EmaQuestionItemResponse) => {
    const nextActive = !item.isActive;
    const actionText = nextActive ? '활성화' : '비활성화';
    handleModal({
      isOpen: true,
      title: `${actionText} 확인`,
      contents: `'${item.text}' 문항을 ${actionText}하시겠습니까?`,
      type: 'warning',
      callback: () => {
        patchItemActive.mutate({
          id: item.emaQuestionItemId,
          isActive: nextActive,
        });
      },
    });
  };

  return (
    <>
      {/* ── 질문 수정 Modal ── */}
      <Modal
        className="my_modal modal_530"
        size="md"
        show={showEditModal}
        onHide={() => setShowEditModal(false)}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>질문 수정</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="table_heading mb-15px color-000 f-15">질문 정보</div>
          <div className="table_scroll mb-15px">
            <table className="table table-bordered my_table table_detail mw-unset">
              <colgroup>
                <col style={{ width: '140px' }} />
                <col />
              </colgroup>
              <tbody>
                <tr>
                  <th>코드</th>
                  <td className="p-5px">
                    <input
                      type="text"
                      className="form-control"
                      disabled
                      value={selectedQuestion?.code ?? ''}
                    />
                  </td>
                </tr>
                <tr>
                  <th>
                    질문 내용 <span className="required">*</span>
                  </th>
                  <td className="p-5px">
                    <textarea
                      className="form-control border_e9"
                      placeholder="질문내용을 입력해주세요."
                      defaultValue={selectedQuestion?.text ?? ''}
                      id="editQuestionText"
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="form-check ps-0px mb-12px">
            <input
              className="form-check-input"
              type="checkbox"
              id="editIsStart"
              defaultChecked={selectedQuestion?.isStart ?? false}
              disabled={selectedQuestion?.isStart ?? false}
            />
            <label
              className="form-check-label text-nowrap"
              htmlFor="editIsStart"
            >
              시작 질문으로 설정
            </label>
          </div>
          <div className="form-check ps-0px">
            <input
              className="form-check-input"
              type="checkbox"
              id="editIsMultiResponse"
              defaultChecked={selectedQuestion?.isMultiResponse ?? false}
            />
            <label
              className="form-check-label text-nowrap"
              htmlFor="editIsMultiResponse"
            >
              복수 응답 허용
            </label>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <button
            className="btn btn-primary color-3 btn_sm w-60px h-30px"
            onClick={() => {
              const text = (
                document.getElementById(
                  'editQuestionText',
                ) as HTMLTextAreaElement
              )?.value;
              const isStart = (
                document.getElementById('editIsStart') as HTMLInputElement
              )?.checked;
              const isMultiResponse = (
                document.getElementById(
                  'editIsMultiResponse',
                ) as HTMLInputElement
              )?.checked;
              if (!text?.trim()) {
                handleModal({
                  isOpen: true,
                  title: '입력 오류',
                  contents: '질문 내용을 입력해주세요.',
                  type: 'error',
                });
                return;
              }
              updateQuestion.mutate({
                id: selectedQuestion!.emaQuestionId,
                data: {
                  text: text.trim(),
                  isStart,
                  isMultiResponse,
                },
              });
            }}
          >
            저장
          </button>
        </Modal.Footer>
      </Modal>

      {/* ── 질문 추가 Modal ── */}
      <Modal
        className="my_modal modal_530"
        size="md"
        show={showAddModal}
        onHide={() => setShowAddModal(false)}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>질문 추가</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="table_heading mb-15px color-000 f-15">질문 정보</div>
          <div className="table_scroll mb-15px">
            <table className="table table-bordered my_table table_detail mw-unset">
              <colgroup>
                <col style={{ width: '140px' }} />
                <col />
              </colgroup>
              <tbody>
                <tr>
                  <th>코드</th>
                  <td className="p-5px">
                    <input
                      type="text"
                      className="form-control"
                      id="addQuestionCode"
                      placeholder="예: Q10"
                    />
                  </td>
                </tr>
                <tr>
                  <th>
                    질문 내용 <span className="required">*</span>
                  </th>
                  <td className="p-5px">
                    <textarea
                      className="form-control border_e9"
                      placeholder="질문내용을 입력해주세요."
                      id="addQuestionText"
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="form-check ps-0px mb-12px">
            <input
              className="form-check-input"
              type="checkbox"
              id="addIsStart"
            />
            <label
              className="form-check-label text-nowrap"
              htmlFor="addIsStart"
            >
              시작 질문으로 설정
            </label>
          </div>
          <div className="form-check ps-0px">
            <input
              className="form-check-input"
              type="checkbox"
              id="addIsMultiResponse"
            />
            <label
              className="form-check-label text-nowrap"
              htmlFor="addIsMultiResponse"
            >
              복수 응답 허용
            </label>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <button
            className="btn btn-primary color-3 btn_sm w-60px h-30px"
            onClick={() => {
              const code = (
                document.getElementById('addQuestionCode') as HTMLInputElement
              )?.value?.trim();
              const text = (
                document.getElementById(
                  'addQuestionText',
                ) as HTMLTextAreaElement
              )?.value?.trim();
              const isStart = (
                document.getElementById('addIsStart') as HTMLInputElement
              )?.checked;
              const isMultiResponse = (
                document.getElementById(
                  'addIsMultiResponse',
                ) as HTMLInputElement
              )?.checked;
              if (!code || !text) {
                handleModal({
                  isOpen: true,
                  title: '입력 오류',
                  contents: '코드와 질문 내용을 입력해주세요.',
                  type: 'error',
                });
                return;
              }
              createQuestion.mutate({ code, text, isStart, isMultiResponse });
            }}
          >
            저장
          </button>
        </Modal.Footer>
      </Modal>

      {/* ── 문항 추가/수정 Modal ── */}
      <Modal
        className="my_modal modal_530"
        size="md"
        show={showItemModal}
        onHide={() => {
          setShowItemModal(false);
          setEditItem(null);
        }}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>질문 문항 {editItem ? '수정' : '추가'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="table_heading mb-15px color-000 f-15">질문 정보</div>
          <div className="table_scroll">
            <table className="table table-bordered my_table table_detail mw-unset">
              <colgroup>
                <col style={{ width: '140px' }} />
                <col />
              </colgroup>
              <tbody>
                <tr>
                  <th>
                    문항 내용 <span className="required">*</span>
                  </th>
                  <td className="p-5px">
                    <input
                      type="text"
                      className="form-control"
                      id="itemText"
                      defaultValue={editItem?.text ?? ''}
                      placeholder="문항 내용을 입력해주세요."
                    />
                  </td>
                </tr>
                <tr>
                  <th>
                    척도 값 <span className="required">*</span>
                  </th>
                  <td className="p-5px">
                    <input
                      type="number"
                      className="form-control"
                      id="itemValue"
                      defaultValue={editItem?.value ?? 0}
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <button
            className="btn btn-primary color-3 btn_sm w-60px h-30px"
            onClick={() => {
              const text = (
                document.getElementById('itemText') as HTMLInputElement
              )?.value?.trim();
              const value = parseInt(
                (document.getElementById('itemValue') as HTMLInputElement)
                  ?.value ?? '0',
                10,
              );
              if (!text) {
                handleModal({
                  isOpen: true,
                  title: '입력 오류',
                  contents: '문항 내용을 입력해주세요.',
                  type: 'error',
                });
                return;
              }
              if (isNaN(value)) {
                handleModal({
                  isOpen: true,
                  title: '입력 오류',
                  contents: '올바른 척도 값을 입력해주세요.',
                  type: 'error',
                });
                return;
              }
              if (editItem) {
                updateItem.mutate(
                  {
                    id: editItem.emaQuestionItemId,
                    data: { text, value },
                  },
                  {
                    onSuccess: () => {
                      setShowItemModal(false);
                      setEditItem(null);
                    },
                  },
                );
              } else {
                createItem.mutate(
                  {
                    questionId: selectedQuestion!.emaQuestionId,
                    data: { text, value },
                  },
                  {
                    onSuccess: () => {
                      setShowItemModal(false);
                      setEditItem(null);
                    },
                  },
                );
              }
            }}
          >
            저장
          </button>
        </Modal.Footer>
      </Modal>

      {/* ── Filter ── */}
      <FormProvider {...form}>
        <Filter onSubmit={onSubmitSearch} />
      </FormProvider>

      <TabContent>
        {/* ── 질문 목록 ── */}
        <div className="card mycard">
          <div className="card-body">
            <h3 className="card_heading mb-20px">질문 목록</h3>
            <div className="table_scroll mb-20px">
              <table className="table table-bordered my_table">
                <colgroup>
                  <col style={{ width: '120px' }} />
                  <col />
                  <col style={{ width: '160px' }} />
                  <col style={{ width: '160px' }} />
                  <col style={{ width: '160px' }} />
                  <col style={{ width: '200px' }} />
                </colgroup>
                <thead>
                  <tr>
                    <th>코드</th>
                    <th>내용</th>
                    <th>시작질문 여부</th>
                    <th>복수응답 여부</th>
                    <th>상태</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {questionData?.list?.map((question) => (
                    <tr
                      key={question.emaQuestionId}
                      className={
                        selectedQuestion?.emaQuestionId ===
                        question.emaQuestionId
                          ? 'grey'
                          : ''
                      }
                      style={{ cursor: 'pointer' }}
                      onClick={() => handleSelectQuestion(question)}
                    >
                      <td className="text-center">{question.code}</td>
                      <td>{question.text}</td>
                      <td className="text-center">
                        <span
                          className={`ox_circle ${question.isStart ? 'o' : 'x'}`}
                        >
                          {question.isStart ? 'O' : 'X'}
                        </span>
                      </td>
                      <td className="text-center">
                        <span
                          className={`ox_circle ${question.isMultiResponse ? 'o' : 'x'}`}
                        >
                          {question.isMultiResponse ? 'O' : 'X'}
                        </span>
                      </td>
                      <td className="text-center">
                        {question.isActive ? (
                          <span className="pill_status h-30px color-4">
                            활성
                          </span>
                        ) : (
                          <span className="pill_status h-30px color-3">
                            비활성
                          </span>
                        )}
                      </td>
                      <td className="text-center">
                        <div className="flex-center-center gap-8px">
                          <button
                            className="btn btn-light color-2 w-54px btn_xs"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleOpenEditModal(question);
                            }}
                          >
                            수정
                          </button>
                          {question.isActive ? (
                            <button
                              className="btn btn-dark btn_xs"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleToggleQuestionActive(question);
                              }}
                            >
                              비활성화
                            </button>
                          ) : (
                            <button
                              className="btn btn-primary color-3 btn_xs"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleToggleQuestionActive(question);
                              }}
                            >
                              활성화
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                  {(!questionData?.list || questionData.list.length === 0) && (
                    <tr>
                      <td colSpan={6} className="text-center">
                        데이터가 없습니다.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="row mt-20px">
              <div className="col-4"></div>
              <div className="col-4">
                <PaginationMain
                  totalCount={questionData?.totalCount || 0}
                  limit={Number(limit)}
                />
              </div>
              <div className="col-4 d-flex align-items-center justify-content-end">
                <button
                  className="btn btn-light color-3 h-30px w-90px btn_md ms-5px"
                  onClick={handleOpenAddModal}
                >
                  + 질문 추가
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ── 질문 문항 ── */}
        <div className="card mycard mt-20px">
          <div className="card-body">
            <h3 className="card_heading mb-20px">질문 문항</h3>
            {selectedQuestion ? (
              <>
                <div className="q_grey_wrap mb-20px">
                  <span className="q_bold">질문</span>
                  <p>
                    {selectedQuestion.code}: {selectedQuestion.text}
                  </p>
                </div>
                <div className="table_scroll mb-20px">
                  <table className="table table-bordered my_table">
                    <colgroup>
                      <col />
                      <col style={{ width: '160px' }} />
                      <col style={{ width: '160px' }} />
                      <col style={{ width: '200px' }} />
                    </colgroup>
                    <thead>
                      <tr>
                        <th>내용</th>
                        <th>척도</th>
                        <th>상태</th>
                        <th></th>
                      </tr>
                    </thead>
                    <tbody>
                      {itemData?.list?.map((item) => (
                        <tr key={item.emaQuestionItemId}>
                          <td>{item.text}</td>
                          <td className="text-center">{item.value}</td>
                          <td className="text-center">
                            {item.isActive ? (
                              <span className="pill_status h-30px color-4">
                                활성
                              </span>
                            ) : (
                              <span className="pill_status h-30px color-3">
                                비활성
                              </span>
                            )}
                          </td>
                          <td className="text-center">
                            <div className="flex-center-center gap-8px">
                              <button
                                className="btn btn-light color-2 w-54px btn_xs"
                                onClick={() => handleOpenEditItemModal(item)}
                              >
                                수정
                              </button>
                              {item.isActive ? (
                                <button
                                  className="btn btn-dark btn_xs"
                                  onClick={() => handleToggleItemActive(item)}
                                >
                                  비활성화
                                </button>
                              ) : (
                                <button
                                  className="btn btn-primary color-3 btn_xs"
                                  onClick={() => handleToggleItemActive(item)}
                                >
                                  활성화
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                      {(!itemData?.list || itemData.list.length === 0) && (
                        <tr>
                          <td colSpan={4} className="text-center">
                            데이터가 없습니다.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                <div className="row mt-20px">
                  <div className="col-4"></div>
                  <div className="col-4">
                    <ItemPagination
                      totalCount={itemData?.totalCount || 0}
                      pageNo={itemPageNo}
                      limit={itemLimit}
                      onPageChange={setItemPageNo}
                    />
                  </div>
                  <div className="col-4 d-flex align-items-center justify-content-end">
                    <button
                      className="btn btn-light color-3 h-30px w-90px btn_md ms-5px"
                      onClick={handleOpenAddItemModal}
                    >
                      + 문항 추가
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="q_grey_wrap mb-20px">
                <span className="q_bold">질문</span>
                <p>상단 목록에서 질문을 선택하면 문항이 표시됩니다.</p>
              </div>
            )}
          </div>
        </div>
      </TabContent>
    </>
  );
};

export default Tab1;
