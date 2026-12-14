import React, { useEffect, useMemo, useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import TabContent from 'react-bootstrap/TabContent';
import { FormProvider, useForm, useFormContext } from 'react-hook-form';
import { useGetEmaQuestionList } from './hooks/useGetEmaQuestionList';
import { useGetEmaQuestionItemList } from './hooks/useGetEmaQuestionItemList';
import { useGetEmaBranchRuleList } from './hooks/useGetEmaBranchRuleList';
import { useCreateEmaBranchRule } from './hooks/useCreateEmaBranchRule';
import { useUpdateEmaBranchRule } from './hooks/useUpdateEmaBranchRule';
import { useDeleteEmaBranchRule } from './hooks/useDeleteEmaBranchRule';
import {
  defaultGetEmaQuestionListForm,
  EmaBranchRuleResponse,
  EmaQuestionResponse,
  GetEmaQuestionListForm,
} from './interface';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import { useModal } from '../../../common/hooks/useModal';
import { PaginationMain } from '../../../common/component/pagination/PaginationMain';

// ── StatePagination (state 기반, 모달 내부 질문 목록용) ──
function StatePagination({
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
  const { register, handleSubmit } = useFormContext<GetEmaQuestionListForm>();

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

// ── Tab2 메인 ──
const Tab2: React.FC = () => {
  // ── 검색 (Tab1과 동일 패턴) ──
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
      setSearchParams((prev) => ({ ...prev, limit, pageNo: 1 }));
    }
  }, [limit, searchParams.limit, setSearchParams]);

  // ── 질문 목록 ──
  const { data: questionData } = useGetEmaQuestionList(searchParams);

  // ── 선택된 질문 ──
  const [selectedQuestion, setSelectedQuestion] =
    useState<EmaQuestionResponse | null>(null);

  // ── 분기 규칙 목록 ──
  const { data: branchRules } = useGetEmaBranchRuleList(
    selectedQuestion?.emaQuestionId ?? null,
  );

  // ── mutation 훅 ──
  const { handleModal } = useModal();
  const createBranchRule = useCreateEmaBranchRule();
  const updateBranchRule = useUpdateEmaBranchRule();
  const deleteBranchRule = useDeleteEmaBranchRule();

  // ── 규칙 추가/수정 모달 state ──
  const [showRuleModal, setShowRuleModal] = useState(false);
  const [editingRule, setEditingRule] = useState<EmaBranchRuleResponse | null>(
    null,
  );
  const [modalIsDefault, setModalIsDefault] = useState(false);
  const [modalIsEndSurvey, setModalIsEndSurvey] = useState(true);
  const [modalNextQuestionId, setModalNextQuestionId] = useState<number | null>(
    null,
  );
  const [modalConditionType, setModalConditionType] = useState('ANY');
  const [modalPriority, setModalPriority] = useState('');
  const [modalConditionItemIds, setModalConditionItemIds] = useState<number[]>(
    [],
  );
  const [modalQuestionPageNo, setModalQuestionPageNo] = useState(1);
  const modalQuestionLimit = 10;

  // 모달: 전체 질문 목록 (이동할 질문 선택용)
  const { data: modalQuestionData } = useGetEmaQuestionList({
    keyword: '',
    isStartOnly: false,
    isMultiResponseOnly: false,
    showInactive: false,
    pageNo: modalQuestionPageNo,
    limit: modalQuestionLimit,
  });

  // 모달: 선택된 질문의 전체 문항 (조건 문항 체크용)
  const { data: modalItemData } = useGetEmaQuestionItemList(
    selectedQuestion?.emaQuestionId ?? null,
    { pageNo: 1, limit: 100 },
  );

  // 기본 규칙 존재 여부
  const hasExistingDefault = branchRules?.some((r) => r.isDefault) ?? false;

  // ── 검색 handler ──
  const onSubmitSearch = (data: GetEmaQuestionListForm) => {
    searchParamsNavigation(
      'app/ema_manage/tab2',
      { ...data, pageNo: 1 },
      false,
    );
  };

  // ── 질문 행 선택 ──
  const handleSelectQuestion = (question: EmaQuestionResponse) => {
    setSelectedQuestion(question);
  };

  // ── 규칙 추가 모달 열기 ──
  const handleOpenAddRuleModal = () => {
    setEditingRule(null);
    setModalIsDefault(false);
    setModalIsEndSurvey(true);
    setModalNextQuestionId(null);
    setModalConditionType('ANY');
    setModalPriority('');
    setModalConditionItemIds([]);
    setModalQuestionPageNo(1);
    setShowRuleModal(true);
  };

  // ── 규칙 수정 모달 열기 ──
  const handleOpenEditRuleModal = (rule: EmaBranchRuleResponse) => {
    setEditingRule(rule);
    setModalIsDefault(rule.isDefault);
    setModalIsEndSurvey(rule.nextEmaQuestionId === null);
    setModalNextQuestionId(rule.nextEmaQuestionId);
    setModalConditionType(rule.conditionType || 'ANY');
    setModalPriority(String(rule.priority || ''));
    setModalConditionItemIds([...rule.conditionItemIds]);
    setModalQuestionPageNo(1);
    setShowRuleModal(true);
  };

  // ── 규칙 삭제 ──
  const handleDeleteBranchRule = (rule: EmaBranchRuleResponse) => {
    const warningText = rule.isDefault
      ? '기본 규칙을 삭제하면 해당 질문에 기본 규칙이 없어집니다. 삭제하시겠습니까?'
      : '이 분기 규칙을 삭제하시겠습니까?';
    handleModal({
      isOpen: true,
      title: '삭제 확인',
      contents: warningText,
      type: 'warning',
      callback: () => {
        deleteBranchRule.mutate(rule.emaQuestionBranchId);
      },
    });
  };

  // ── 조건 문항 토글 ──
  const handleToggleConditionItem = (itemId: number) => {
    setModalConditionItemIds((prev) =>
      prev.includes(itemId)
        ? prev.filter((id) => id !== itemId)
        : [...prev, itemId],
    );
  };

  // ── 규칙 저장 ──
  const handleSaveRule = () => {
    const isDefault = modalIsDefault;
    const nextEmaQuestionId = modalIsEndSurvey ? null : modalNextQuestionId;

    if (!isDefault) {
      if (!nextEmaQuestionId && !modalIsEndSurvey) {
        handleModal({
          isOpen: true,
          title: '입력 오류',
          contents: '이동할 질문을 선택해주세요.',
          type: 'error',
        });
        return;
      }
      const priority = parseInt(modalPriority, 10);
      if (isNaN(priority) || priority < 1) {
        handleModal({
          isOpen: true,
          title: '입력 오류',
          contents: '우선 순위를 1 이상으로 입력해주세요.',
          type: 'error',
        });
        return;
      }
      if (modalConditionItemIds.length === 0) {
        handleModal({
          isOpen: true,
          title: '입력 오류',
          contents: '최소 1개 이상의 조건 문항을 선택해주세요.',
          type: 'error',
        });
        return;
      }
    }

    const data = {
      isDefault,
      nextEmaQuestionId,
      conditionType: isDefault ? 'ANY' : modalConditionType,
      priority: isDefault ? 0 : parseInt(modalPriority, 10),
      conditionItemIds: isDefault ? [] : modalConditionItemIds,
    };

    if (editingRule) {
      updateBranchRule.mutate(
        { branchId: editingRule.emaQuestionBranchId, data },
        { onSuccess: () => setShowRuleModal(false) },
      );
    } else {
      createBranchRule.mutate(
        { questionId: selectedQuestion!.emaQuestionId, data },
        { onSuccess: () => setShowRuleModal(false) },
      );
    }
  };

  return (
    <>
      {/* ── 규칙 추가/수정 Modal ── */}
      <Modal
        className="my_modal modal_860"
        size="md"
        show={showRuleModal}
        onHide={() => setShowRuleModal(false)}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>규칙 {editingRule ? '수정' : '추가'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="q_grey_wrap mb-15px">
            <span className="q_bold">질문</span>
            <p>
              {selectedQuestion?.code}: {selectedQuestion?.text}
            </p>
          </div>
          <div className="form-check ps-0px mb-12px">
            <input
              className="form-check-input"
              type="checkbox"
              id="modalIsDefault"
              checked={modalIsDefault}
              disabled={hasExistingDefault && !editingRule?.isDefault}
              onChange={(e) => setModalIsDefault(e.target.checked)}
            />
            <label
              className="form-check-label text-nowrap"
              htmlFor="modalIsDefault"
            >
              기본 규칙으로 설정
            </label>
          </div>

          {hasExistingDefault && !editingRule?.isDefault && (
            <p className="t-red mb-15px">* 이미 기본 규칙이 있습니다.</p>
          )}

          <div className="table_scroll mt-15px">
            <table className="table table-bordered my_table table_detail mw-unset">
              <colgroup>
                <col style={{ width: '140px' }} />
                <col />
              </colgroup>
              <tbody>
                <tr>
                  <th>
                    이동할 질문 <span className="required">*</span>
                  </th>
                  <td className="py-20px">
                    <div className="form-check mb-15px">
                      <input
                        className="form-check-input"
                        type="radio"
                        name="modalNextQuestion"
                        id="modalEndSurvey"
                        checked={modalIsEndSurvey}
                        onChange={() => {
                          setModalIsEndSurvey(true);
                          setModalNextQuestionId(null);
                        }}
                      />
                      <label
                        className="form-check-label text-nowrap"
                        htmlFor="modalEndSurvey"
                      >
                        현재 질문 응답 후 청취기록 종료
                      </label>
                    </div>
                    <div
                      className={`form-check ${!modalIsEndSurvey ? 'mb-15px' : ''}`}
                    >
                      <input
                        className="form-check-input"
                        type="radio"
                        name="modalNextQuestion"
                        id="modalSelectQuestion"
                        checked={!modalIsEndSurvey}
                        onChange={() => setModalIsEndSurvey(false)}
                      />
                      <label
                        className="form-check-label text-nowrap"
                        htmlFor="modalSelectQuestion"
                      >
                        이동할 질문 선택
                      </label>
                    </div>

                    {!modalIsEndSurvey && (
                      <div className="table_scroll">
                        <table className="table table-bordered my_table mb-15px">
                          <colgroup>
                            <col style={{ width: '60px' }} />
                            <col />
                            <col style={{ width: '100px' }} />
                            <col style={{ width: '100px' }} />
                            <col style={{ width: '100px' }} />
                          </colgroup>
                          <thead>
                            <tr>
                              <th></th>
                              <th>내용</th>
                              <th>시작질문 여부</th>
                              <th>복수응답 여부</th>
                              <th>상태</th>
                            </tr>
                          </thead>
                          <tbody>
                            {modalQuestionData?.list?.map((q) => {
                              const isSelf =
                                q.emaQuestionId ===
                                selectedQuestion?.emaQuestionId;
                              const isNotSelectable =
                                !q.hasDefaultRule || !q.hasQuestionItems;
                              const isDisabled = isSelf || isNotSelectable;
                              return (
                                <tr
                                  key={q.emaQuestionId}
                                  className={
                                    isDisabled
                                      ? 'color-3'
                                      : modalNextQuestionId === q.emaQuestionId
                                        ? 'grey'
                                        : ''
                                  }
                                  style={{
                                    cursor: isDisabled
                                      ? 'not-allowed'
                                      : 'pointer',
                                  }}
                                  onClick={() => {
                                    if (isSelf) {
                                      handleModal({
                                        isOpen: true,
                                        title: '선택 불가',
                                        contents:
                                          '이동할 질문은 현재 질문과 다른 질문이어야 합니다.',
                                        type: 'alert',
                                        depth: 2,
                                      });
                                      return;
                                    }
                                    if (!q.hasDefaultRule) {
                                      handleModal({
                                        isOpen: true,
                                        title: '선택 불가',
                                        contents:
                                          '기본 규칙이 없는 질문은 이동할 질문으로 지정할 수 없습니다.',
                                        type: 'alert',
                                        depth: 2,
                                      });
                                      return;
                                    }
                                    if (!q.hasQuestionItems) {
                                      handleModal({
                                        isOpen: true,
                                        title: '선택 불가',
                                        contents:
                                          '문항이 없는 질문은 이동할 질문으로 지정할 수 없습니다.',
                                        type: 'alert',
                                        depth: 2,
                                      });
                                      return;
                                    }
                                    setModalNextQuestionId(q.emaQuestionId);
                                  }}
                                >
                                  <td className="text-center">
                                    <input
                                      type="radio"
                                      name="modalNextQuestionSelect"
                                      checked={
                                        !isDisabled &&
                                        modalNextQuestionId === q.emaQuestionId
                                      }
                                      onChange={() => {
                                        if (isSelf) {
                                          handleModal({
                                            isOpen: true,
                                            title: '선택 불가',
                                            contents:
                                              '이동할 질문은 현재 질문과 다른 질문이어야 합니다.',
                                            type: 'alert',
                                            depth: 2,
                                          });
                                          return;
                                        }
                                        if (!q.hasDefaultRule) {
                                          handleModal({
                                            isOpen: true,
                                            title: '선택 불가',
                                            contents:
                                              '기본 규칙이 없는 질문은 이동할 질문으로 지정할 수 없습니다.',
                                            type: 'alert',
                                            depth: 2,
                                          });
                                          return;
                                        }
                                        if (!q.hasQuestionItems) {
                                          handleModal({
                                            isOpen: true,
                                            title: '선택 불가',
                                            contents:
                                              '문항이 없는 질문은 이동할 질문으로 지정할 수 없습니다.',
                                            type: 'alert',
                                            depth: 2,
                                          });
                                          return;
                                        }
                                        setModalNextQuestionId(q.emaQuestionId);
                                      }}
                                    />
                                  </td>
                                  <td className="line-height-140 py-10px">
                                    {q.text}
                                    {!q.hasDefaultRule && (
                                      <span className="pill_status h-26px color-3 ms-5px">
                                        기본규칙 없음
                                      </span>
                                    )}
                                    {!q.hasQuestionItems && (
                                      <span className="pill_status h-26px color-3 ms-5px">
                                        문항 없음
                                      </span>
                                    )}
                                  </td>
                                  <td className="text-center">
                                    <span
                                      className={`ox_circle ${q.isStart ? 'o' : 'x'}`}
                                    >
                                      {q.isStart ? 'O' : 'X'}
                                    </span>
                                  </td>
                                  <td className="text-center">
                                    <span
                                      className={`ox_circle ${q.isMultiResponse ? 'o' : 'x'}`}
                                    >
                                      {q.isMultiResponse ? 'O' : 'X'}
                                    </span>
                                  </td>
                                  <td className="text-center">
                                    {q.isActive ? (
                                      <span className="pill_status h-30px color-4">
                                        활성
                                      </span>
                                    ) : (
                                      <span className="pill_status h-30px color-3">
                                        비활성
                                      </span>
                                    )}
                                  </td>
                                </tr>
                              );
                            })}
                            {(!modalQuestionData?.list ||
                              modalQuestionData.list.length === 0) && (
                              <tr>
                                <td colSpan={6} className="text-center">
                                  데이터가 없습니다.
                                </td>
                              </tr>
                            )}
                          </tbody>
                        </table>
                        <div>
                          <StatePagination
                            totalCount={modalQuestionData?.totalCount || 0}
                            pageNo={modalQuestionPageNo}
                            limit={modalQuestionLimit}
                            onPageChange={setModalQuestionPageNo}
                          />
                        </div>
                      </div>
                    )}
                  </td>
                </tr>
                <tr>
                  <th>
                    조건 타입 <span className="required">*</span>
                  </th>
                  <td>
                    <div className="d-flex flex-row align-items-center gap-15px">
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="radio"
                          name="modalConditionType"
                          id="modalTypeANY"
                          checked={modalConditionType === 'ANY'}
                          disabled={modalIsDefault}
                          onChange={() => setModalConditionType('ANY')}
                        />
                        <label
                          className="form-check-label text-nowrap"
                          htmlFor="modalTypeANY"
                        >
                          일부선택
                        </label>
                      </div>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="radio"
                          name="modalConditionType"
                          id="modalTypeALL"
                          checked={modalConditionType === 'ALL'}
                          disabled={modalIsDefault}
                          onChange={() => setModalConditionType('ALL')}
                        />
                        <label
                          className="form-check-label text-nowrap"
                          htmlFor="modalTypeALL"
                        >
                          전부선택
                        </label>
                      </div>
                    </div>
                  </td>
                </tr>
                <tr>
                  <th>
                    우선 순위 <span className="required">*</span>
                  </th>
                  <td className="py-7px">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="1부터 입력 가능"
                      value={modalPriority}
                      disabled={modalIsDefault}
                      onChange={(e) => setModalPriority(e.target.value)}
                    />
                    <p className="t-red mb-0px mt-10px">
                      * 우선 순위 값이 낮을 수록 조건이 우선적으로 검토됩니다.
                      <br />* 우선 순위가 동일한 규칙이 있을 경우 정상 동작하지
                      않을 수 있습니다.
                    </p>
                  </td>
                </tr>
                <tr>
                  <th>
                    조건 문항 <span className="required">*</span>
                  </th>
                  <td className="py-10px">
                    <div className="grid_2 gap-12px maxh-143px scroller">
                      {modalItemData?.list?.map((item) => (
                        <div
                          key={item.emaQuestionItemId}
                          className="form-check ps-0px"
                        >
                          <input
                            className="form-check-input"
                            type="checkbox"
                            id={`modalCondItem_${item.emaQuestionItemId}`}
                            checked={modalConditionItemIds.includes(
                              item.emaQuestionItemId,
                            )}
                            disabled={modalIsDefault}
                            onChange={() =>
                              handleToggleConditionItem(item.emaQuestionItemId)
                            }
                          />
                          <label
                            className="form-check-label text-nowrap"
                            htmlFor={`modalCondItem_${item.emaQuestionItemId}`}
                          >
                            {item.value}: {item.text}
                          </label>
                        </div>
                      ))}
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <button
            className="btn btn-primary color-3 btn_sm w-60px h-30px"
            onClick={handleSaveRule}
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
                </colgroup>
                <thead>
                  <tr>
                    <th>코드</th>
                    <th>내용</th>
                    <th>시작질문 여부</th>
                    <th>복수응답 여부</th>
                    <th>상태</th>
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
                      <td>
                        {question.text}
                        {!question.hasDefaultRule && (
                          <div
                            className="guide_tooltip_icon inline-flex ms-8px"
                            data-tooltip-id="table-tooltip"
                            data-tooltip-content="기본 규칙이 설정되지 않았습니다."
                          >
                            !
                          </div>
                        )}
                      </td>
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
              <div className="col-4"></div>
            </div>
          </div>
        </div>

        {/* ── 분기 규칙 ── */}
        <div className="card mycard mt-20px">
          <div className="card-body">
            <h3 className="card_heading mb-20px">분기 규칙</h3>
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
                      <col style={{ width: '120px' }} />
                      <col />
                      <col style={{ width: '160px' }} />
                      <col style={{ width: '160px' }} />
                      <col style={{ width: '160px' }} />
                      <col style={{ width: '200px' }} />
                    </colgroup>
                    <thead>
                      <tr>
                        <th>기본 규칙</th>
                        <th>조건 문항</th>
                        <th>조건 타입</th>
                        <th>우선 순위</th>
                        <th>이동할 질문</th>
                        <th></th>
                      </tr>
                    </thead>
                    <tbody>
                      {branchRules?.map((rule) => (
                        <tr key={rule.emaQuestionBranchId}>
                          <td className="text-center">
                            {rule.isDefault ? (
                              <span className="pill_status h-30px color-4">
                                기본
                              </span>
                            ) : (
                              <span className="pill_status h-30px color-1">
                                조건부
                              </span>
                            )}
                          </td>
                          <td>
                            <div className="d-flex flex-row align-items-center flex-wrap gap-8px">
                              {rule.conditionItems?.map((item) => (
                                <div key={item.id} className="q_item">
                                  {item.value}: {item.text}
                                </div>
                              ))}
                              {(!rule.conditionItems ||
                                rule.conditionItems.length === 0) &&
                                '-'}
                            </div>
                          </td>
                          <td className="text-center">
                            {rule.isDefault ? (
                              '-'
                            ) : rule.conditionType === 'ALL' ? (
                              <span className="pill_status h-30px color-7">
                                전부선택
                              </span>
                            ) : (
                              <span className="pill_status h-30px color-6">
                                일부선택
                              </span>
                            )}
                          </td>
                          <td className="text-center">
                            {rule.isDefault ? '-' : rule.priority}
                          </td>
                          <td className="text-center">
                            {rule.nextQuestionCode ? (
                              <span
                                data-tooltip-id="table-tooltip"
                                data-tooltip-content={
                                  rule.nextQuestionText || ''
                                }
                                // title={rule.nextQuestionText || ''}
                                style={{ cursor: 'help' }}
                              >
                                → {rule.nextQuestionCode}
                              </span>
                            ) : (
                              '→ 종료'
                            )}
                          </td>
                          <td className="text-center">
                            <div className="flex-center-center gap-8px">
                              <button
                                className="btn btn-light color-2 w-54px btn_xs"
                                onClick={() => handleOpenEditRuleModal(rule)}
                              >
                                수정
                              </button>
                              <button
                                className="btn btn-danger w-54px btn_xs"
                                onClick={() => handleDeleteBranchRule(rule)}
                              >
                                삭제
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                      {(!branchRules || branchRules.length === 0) && (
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
                  <div className="col-4"></div>
                  <div className="col-4 d-flex align-items-center justify-content-end">
                    <button
                      className="btn btn-light color-3 h-30px w-90px btn_md ms-5px"
                      onClick={handleOpenAddRuleModal}
                    >
                      + 규칙 추가
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="q_grey_wrap mb-20px">
                <span className="q_bold">질문</span>
                <p>상단 목록에서 질문을 선택하면 분기 규칙이 표시됩니다.</p>
              </div>
            )}
          </div>
        </div>
      </TabContent>
    </>
  );
};

export default Tab2;
