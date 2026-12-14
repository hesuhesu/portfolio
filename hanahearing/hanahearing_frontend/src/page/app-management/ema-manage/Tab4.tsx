import React, { useMemo, useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import TabContent from 'react-bootstrap/TabContent';
import { useGetEmaStatConfigs } from './hooks/useGetEmaStatConfigs';
import { useUpdateEmaStatConfig } from './hooks/useUpdateEmaStatConfig';
import { useGetEmaQuestionList } from './hooks/useGetEmaQuestionList';
import { useGetEmaQuestionItemList } from './hooks/useGetEmaQuestionItemList';
import { useModal } from '../../../common/hooks/useModal';
import {
  defaultGetEmaQuestionListForm,
  EmaQuestionResponse,
  EmaStatConfigResponse,
  GetEmaQuestionListForm,
} from './interface';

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

// ── Tab4 메인 ──
const Tab4: React.FC = () => {
  const { data: statConfigs } = useGetEmaStatConfigs();
  const updateStatConfig = useUpdateEmaStatConfig();
  const { handleModal } = useModal();

  // ── 모달 state ──
  const [showModal, setShowModal] = useState(false);
  const [editingConfig, setEditingConfig] =
    useState<EmaStatConfigResponse | null>(null);
  const [modalStatType, setModalStatType] = useState<'AVG' | 'COUNT'>('AVG');
  const [modalGroupQuestionId, setModalGroupQuestionId] = useState<
    number | null
  >(null);
  const [modalGroupQuestionText, setModalGroupQuestionText] = useState('');
  const [modalTargetQuestionId, setModalTargetQuestionId] = useState<
    number | null
  >(null);
  const [modalTargetQuestionText, setModalTargetQuestionText] = useState('');
  const [focusedQuestion, setFocusedQuestion] =
    useState<EmaQuestionResponse | null>(null);

  // ── 모달 질문 목록 ──
  const [questionPageNo, setQuestionPageNo] = useState(1);
  const questionLimit = 10;

  const questionParams: GetEmaQuestionListForm = {
    keyword: '',
    isStartOnly: false,
    isMultiResponseOnly: false,
    showInactive: false,
    pageNo: questionPageNo,
    limit: questionLimit,
  };
  const { data: questionData } = useGetEmaQuestionList(questionParams);

  // ── 포커스된 질문의 문항 목록 ──
  const { data: focusedItemData } = useGetEmaQuestionItemList(
    focusedQuestion?.emaQuestionId ?? null,
    { pageNo: 1, limit: 100 },
  );

  // ── 수정 모달 열기 ──
  const handleOpenEditModal = (config: EmaStatConfigResponse) => {
    setEditingConfig(config);
    setModalStatType(config.statType);
    setModalGroupQuestionId(config.groupQuestionId);
    setModalGroupQuestionText(
      `${config.groupQuestionCode}: ${config.groupQuestionText}`,
    );
    setModalTargetQuestionId(config.targetQuestionId);
    setModalTargetQuestionText(
      config.targetQuestionId
        ? `${config.targetQuestionCode}: ${config.targetQuestionText}`
        : '',
    );
    setQuestionPageNo(1);
    setFocusedQuestion(null);
    setShowModal(true);
  };

  // ── 타입 변경 ──
  const handleStatTypeChange = (type: 'AVG' | 'COUNT') => {
    setModalStatType(type);
    if (type === 'COUNT') {
      setModalTargetQuestionId(null);
      setModalTargetQuestionText('');
    }
  };

  // ── 질문 행 클릭 (포커스) ──
  const handleQuestionFocus = (question: EmaQuestionResponse) => {
    setFocusedQuestion(question);
  };

  // ── 기준 질문 선택 버튼 ──
  const handleSelectGroupQuestion = () => {
    if (!focusedQuestion) return;
    setModalGroupQuestionId(focusedQuestion.emaQuestionId);
    setModalGroupQuestionText(
      `${focusedQuestion.code}: ${focusedQuestion.text}`,
    );
  };

  // ── 척도 질문 선택 버튼 ──
  const handleSelectTargetQuestion = () => {
    if (!focusedQuestion) return;
    if (focusedQuestion.emaQuestionId === modalGroupQuestionId) {
      handleModal({
        isOpen: true,
        title: '선택 불가',
        contents: '기준 질문과 척도 질문은 다른 질문이어야 합니다.',
        type: 'alert',
        depth: 2,
      });
      return;
    }
    setModalTargetQuestionId(focusedQuestion.emaQuestionId);
    setModalTargetQuestionText(
      `${focusedQuestion.code}: ${focusedQuestion.text}`,
    );
  };

  // ── 저장 ──
  const handleSave = () => {
    if (!editingConfig) return;

    if (!modalGroupQuestionId) {
      handleModal({
        isOpen: true,
        title: '입력 오류',
        contents: '기준 질문을 선택해주세요.',
        type: 'error',
      });
      return;
    }

    if (modalStatType === 'AVG' && !modalTargetQuestionId) {
      handleModal({
        isOpen: true,
        title: '입력 오류',
        contents: '평균 타입은 척도 질문이 필수입니다.',
        type: 'error',
      });
      return;
    }

    updateStatConfig.mutate(
      {
        statConfigId: editingConfig.statConfigId,
        data: {
          statName: editingConfig.statName,
          statType: modalStatType,
          groupQuestionId: modalGroupQuestionId,
          targetQuestionId:
            modalStatType === 'COUNT' ? null : modalTargetQuestionId,
        },
      },
      { onSuccess: () => setShowModal(false) },
    );
  };

  return (
    <>
      {/* ── 월간 리포트 설정 Modal ── */}
      <Modal
        className="my_modal modal_860"
        size="md"
        show={showModal}
        onHide={() => setShowModal(false)}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>월간 리포트 설정</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="table_scroll mb-20px">
            <table className="table table-bordered my_table table_detail mw-unset">
              <colgroup>
                <col style={{ width: '140px' }} />
                <col />
              </colgroup>
              <tbody>
                {/* ── 타입 ── */}
                <tr>
                  <th>
                    타입 <span className="required">*</span>
                  </th>
                  <td className="py-15px">
                    <div className="d-flex flex-row align-items-center gap-15px">
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="radio"
                          id="statTypeAVG"
                          checked={modalStatType === 'AVG'}
                          onChange={() => handleStatTypeChange('AVG')}
                        />
                        <label
                          className="form-check-label text-nowrap"
                          htmlFor="statTypeAVG"
                        >
                          평균
                        </label>
                      </div>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="radio"
                          id="statTypeCOUNT"
                          checked={modalStatType === 'COUNT'}
                          onChange={() => handleStatTypeChange('COUNT')}
                        />
                        <label
                          className="form-check-label text-nowrap"
                          htmlFor="statTypeCOUNT"
                        >
                          순위
                        </label>
                      </div>
                    </div>
                    <p className="t-red mb-0px mt-10px">
                      * 평균: 기준 질문의 문항을 기준으로 선택된 척도의 평균값을
                      표시합니다.
                      <br />* 순위: 기준 질문의 문항 응답 수를 표시합니다. 척도
                      질문을 사용하지 않습니다.
                    </p>
                  </td>
                </tr>

                {/* ── 질문 목록 ── */}
                <tr>
                  <th>
                    질문 <span className="required">*</span>
                  </th>
                  <td className="py-10px">
                    <p className="mb-10px t-grey">
                      표에서 질문을 선택한 후 하단 버튼으로 기준/척도 질문을
                      지정하세요.
                    </p>
                    <div className="table_scroll mb-20px">
                      <table className="table table-bordered my_table">
                        <colgroup>
                          <col style={{ width: '60px' }} />
                          <col />
                          <col style={{ width: '100px' }} />
                          <col style={{ width: '100px' }} />
                          <col style={{ width: '100px' }} />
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
                          {questionData?.list?.map((q) => {
                            const isGroupSelected =
                              q.emaQuestionId === modalGroupQuestionId;
                            const isTargetSelected =
                              q.emaQuestionId === modalTargetQuestionId;
                            const isFocused =
                              focusedQuestion?.emaQuestionId ===
                              q.emaQuestionId;
                            return (
                              <tr
                                key={q.emaQuestionId}
                                className={
                                  isFocused
                                    ? 'grey'
                                    : isGroupSelected || isTargetSelected
                                      ? 'color-2'
                                      : ''
                                }
                                style={{ cursor: 'pointer' }}
                                onClick={() => handleQuestionFocus(q)}
                              >
                                <td className="text-center">{q.code}</td>
                                <td className="line-height-140 py-10px">
                                  {q.text}
                                  {isGroupSelected && (
                                    <span className="pill_status h-22px color-2 ms-8px">
                                      기준
                                    </span>
                                  )}
                                  {isTargetSelected && (
                                    <span className="pill_status h-22px color-7 ms-8px">
                                      척도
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
                          {(!questionData?.list ||
                            questionData.list.length === 0) && (
                            <tr>
                              <td colSpan={5} className="text-center">
                                데이터가 없습니다.
                              </td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>

                    <StatePagination
                      totalCount={questionData?.totalCount || 0}
                      pageNo={questionPageNo}
                      limit={questionLimit}
                      onPageChange={setQuestionPageNo}
                    />
                  </td>
                </tr>

                {/* ── 문항 (포커스된 질문의 문항) ── */}
                {focusedItemData?.list && focusedItemData.list.length > 0 && (
                  <tr>
                    <th>문항</th>
                    <td className="py-10px">
                      <div className="d-flex flex-row align-items-center flex-wrap gap-8px maxh-68px scroller">
                        {focusedItemData.list.map((item) => (
                          <div key={item.emaQuestionItemId} className="q_item">
                            {item.value}: {item.text}
                          </div>
                        ))}
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* ── 기준/척도 질문 선택 버튼 ── */}
          <div className="d-flex align-items-center justify-content-end">
            <button
              className={`btn h-30px btn_md ms-5px ${!focusedQuestion ? 'disabled' : 'btn-success color-2'}`}
              disabled={!focusedQuestion}
              onClick={handleSelectGroupQuestion}
            >
              기준 질문 선택
            </button>
            <button
              className={`btn h-30px btn_md ms-5px ${!focusedQuestion || modalStatType === 'COUNT' ? 'disabled' : 'btn-primary'}`}
              disabled={!focusedQuestion || modalStatType === 'COUNT'}
              onClick={handleSelectTargetQuestion}
            >
              척도 질문 선택
            </button>
          </div>

          {/* ── 선택된 질문 표시 ── */}
          <div className="table_scroll mt-20px">
            <table className="table table-bordered my_table table_detail mw-unset">
              <colgroup>
                <col style={{ width: '140px' }} />
                <col />
              </colgroup>
              <tbody>
                <tr>
                  <th>선택된 기준 질문</th>
                  <td className="p-5px">
                    <input
                      type="text"
                      className="form-control"
                      disabled
                      value={modalGroupQuestionText}
                      placeholder="기준 질문을 선택해주세요."
                    />
                  </td>
                </tr>
                <tr>
                  <th>선택된 척도 질문</th>
                  <td className="p-5px">
                    <input
                      type="text"
                      className="form-control"
                      disabled
                      value={modalTargetQuestionText}
                      placeholder={
                        modalStatType === 'COUNT'
                          ? '순위 타입은 척도 질문을 사용하지 않습니다.'
                          : '척도 질문을 선택해주세요.'
                      }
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
            onClick={handleSave}
          >
            저장
          </button>
        </Modal.Footer>
      </Modal>

      {/* ── 메인 목록 ── */}
      <TabContent>
        <div className="card mycard">
          <div className="card-body">
            <h3 className="card_heading mb-20px">월간 리포트 설정 목록</h3>
            <div className="table_scroll">
              <table className="table table-bordered my_table">
                <colgroup>
                  <col style={{ width: '25%' }} />
                  <col style={{ width: '25%' }} />
                  <col style={{ width: '25%' }} />
                  <col style={{ width: '12.5%' }} />
                  <col style={{ width: '12.5%' }} />
                </colgroup>
                <thead>
                  <tr>
                    <th>항목</th>
                    <th>기준 질문</th>
                    <th>척도 질문</th>
                    <th>타입</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {statConfigs?.map((config) => (
                    <tr key={config.statConfigId}>
                      <td>{config.statName}</td>
                      <td>
                        <input
                          type="text"
                          className="form-control"
                          disabled
                          value={`${config.groupQuestionCode}: ${config.groupQuestionText}`}
                        />
                      </td>
                      <td>
                        <input
                          type="text"
                          className="form-control"
                          disabled
                          value={
                            config.targetQuestionId
                              ? `${config.targetQuestionCode}: ${config.targetQuestionText}`
                              : '-'
                          }
                        />
                      </td>
                      <td className="text-center">
                        {config.statType === 'AVG' ? (
                          <span className="pill_status h-30px color-4">
                            평균
                          </span>
                        ) : (
                          <span className="pill_status h-30px color-3">
                            순위
                          </span>
                        )}
                      </td>
                      <td className="text-center">
                        <button
                          className="btn btn-light color-2 w-54px btn_xs m-auto"
                          onClick={() => handleOpenEditModal(config)}
                        >
                          수정
                        </button>
                      </td>
                    </tr>
                  ))}
                  {(!statConfigs || statConfigs.length === 0) && (
                    <tr>
                      <td colSpan={5} className="text-center">
                        데이터가 없습니다.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </TabContent>
    </>
  );
};

export default Tab4;
