import { Modal } from 'react-bootstrap';
import { useModal } from '../../../../../../../common/hooks/useModal';
import EarlyConsultBenefitFormSection from './EarlyConsultBenefitFormSection';
import useKAphabBenefitProfileState, {
  type KAphabBenefitProfileModalMode,
} from './hooks/useKAphabBenefitProfileState';
import {
  K_APHAB_BENEFIT_CHOICE_CHARS,
  K_APHAB_BENEFIT_PROFILE_QUESTION_ROWS,
  woKeyForQuestion,
  wKeyForQuestion,
} from './view/kAphabBenefitProfileViewModel';

/** 보기 글자(가~사): 선택된 칸만 동그라미+글자, 나머지는 일반 텍스트 */
function KAphabBenefitChoiceHeaderCell({
  ch,
  selected,
}: {
  ch: string;
  selected: boolean;
}) {
  if (selected) {
    return (
      <td
        className="p-4px text-center align-middle"
        style={{ lineHeight: 1.2 }}
      >
        <span
          className="d-inline-flex align-items-center justify-content-center border border-dark text-dark fw-bold"
          style={{
            width: 26,
            height: 26,
            borderRadius: '50%',
            fontSize: 13,
          }}
        >
          {ch}
        </span>
      </td>
    );
  }
  return (
    <td className="p-4px text-center align-middle" style={{ lineHeight: 1.2 }}>
      {ch}
    </td>
  );
}

// 스텝8(초기상담+미사용 Wo)·스텝11(사용 W) K-APHAB 청각편익 입력 모달
export default function KAphabBenefitProfileModalInner({
  customerId,
  mode = 'step8',
}: {
  customerId: number;
  mode?: KAphabBenefitProfileModalMode;
}) {
  const { resetModal } = useModal();
  const {
    isLoading,
    isLoadError,
    loadErrorMessage,
    isPending,
    answers,
    early,
    canSubmit,
    infoName,
    infoGender,
    infoBirth,
    infoDate,
    setAnswer,
    setEarlyField,
    submit,
  } = useKAphabBenefitProfileState(customerId, mode);

  return (
    <>
      <Modal.Body>
        {isLoading ? (
          <p className="color-555 mb-0">불러오는 중…</p>
        ) : isLoadError ? (
          <p className="text-danger mb-0">{loadErrorMessage}</p>
        ) : (
          <>
            <div className="table_scroll mb-20px">
              <table className="table table-bordered my_table table_detail mb-0">
                <tbody>
                  <tr>
                    <th style={{ width: '110px' }}>성명</th>
                    <td style={{ width: '250px' }}>{infoName}</td>
                    <th style={{ width: '110px' }}>성별</th>
                    <td>{infoGender}</td>
                  </tr>
                  <tr>
                    <th>생년월일</th>
                    <td>{infoBirth}</td>
                    <th>날짜</th>
                    <td>{infoDate}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {mode === 'step8' ? (
              <EarlyConsultBenefitFormSection
                value={early}
                onChange={setEarlyField}
              />
            ) : null}

            <div className="text-center mb-12px">
              <div className="f-16 fw-bold">
                Appendix 1. Korean Version of Abbreviated Profile of Hearing Aid
                Benefit
              </div>
            </div>

            <div
              className="mb-12px color-222 f-13"
              style={{ lineHeight: 1.45 }}
            >
              {mode === 'step8' ? (
                <>
                  초기상담 문진을 작성한 뒤, 각 문항에서{' '}
                  <strong>보청기 미사용 시</strong> 경험에 가장 가까운 빈도 보기
                  (가~사) 하나를 선택해 주세요.
                </>
              ) : (
                <>
                  표 맨 위 <strong>보청기 미사용 시</strong> 행에는 스텝8에서
                  고른 값이 동그라미로만 보이며 바꿀 수 없습니다.{' '}
                  <strong>보청기 사용 시</strong> 행은 보기(가~사) 글자만
                  표시됩니다. 맨 아래 <strong>선택</strong> 행에서{' '}
                  <strong>보청기 사용 시</strong>에 해당하는 보기를 골라 주세요.
                </>
              )}
            </div>

            <div className="d-flex flex-column gap-12px">
              {K_APHAB_BENEFIT_PROFILE_QUESTION_ROWS.map((row) => {
                const woKey = woKeyForQuestion(row.no);
                const wKey = wKeyForQuestion(row.no);
                const woDisabled = mode === 'step11';

                // 스텝11: 한 표에 3행(미사용 시 동그라미·사용 시 글자만·선택 라디오)
                if (mode === 'step11') {
                  return (
                    <div key={row.no} className="table_scroll">
                      <table className="table table-bordered my_table table_detail mb-0">
                        <tbody>
                          <tr>
                            <td
                              colSpan={8}
                              className="f-14 p-8px"
                              style={{ lineHeight: 1.4 }}
                            >
                              {row.no}. {row.text}
                            </td>
                          </tr>
                        </tbody>
                      </table>
                      <table className="table table-bordered my_table table_detail mb-0 mt-8px">
                        <tbody>
                          <tr className="f-12 text-center">
                            <th
                              className="align-middle p-4px"
                              style={{ width: '120px' }}
                            >
                              보청기 미사용 시
                            </th>
                            {K_APHAB_BENEFIT_CHOICE_CHARS.map((ch) => (
                              <KAphabBenefitChoiceHeaderCell
                                key={`wo-h-${row.no}-${ch}`}
                                ch={ch}
                                selected={answers[woKey] === ch}
                              />
                            ))}
                          </tr>
                          <tr className="f-12 text-center">
                            <th
                              className="align-middle p-4px"
                              style={{ width: '120px' }}
                            >
                              보청기 사용 시
                            </th>
                            {K_APHAB_BENEFIT_CHOICE_CHARS.map((ch) => (
                              <td
                                key={`w-h-${row.no}-${ch}`}
                                className="p-4px text-center align-middle"
                              >
                                {ch}
                              </td>
                            ))}
                          </tr>
                          <tr>
                            <td className="text-center p-4px bg-light f-12">
                              선택
                            </td>
                            {K_APHAB_BENEFIT_CHOICE_CHARS.map((ch) => (
                              <td
                                key={`w-${row.no}-${ch}`}
                                className="text-center p-0 align-middle position-relative"
                                style={{ minHeight: 44, minWidth: 40 }}
                              >
                                <label className="position-absolute top-0 start-0 end-0 bottom-0 d-flex align-items-center justify-content-center mb-0 cursor-pointer">
                                  <input
                                    type="radio"
                                    className="form-check-input m-0"
                                    name={`kaphab-benefit-${row.no}-w`}
                                    checked={answers[wKey] === ch}
                                    onChange={() => setAnswer(wKey, ch)}
                                  />
                                </label>
                              </td>
                            ))}
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  );
                }

                return (
                  <div key={row.no} className="table_scroll">
                    <table className="table table-bordered my_table table_detail mb-0">
                      <tbody>
                        <tr>
                          <td
                            colSpan={8}
                            className="f-14 p-8px"
                            style={{ lineHeight: 1.4 }}
                          >
                            {row.no}. {row.text}
                          </td>
                        </tr>
                        <tr className="f-12 text-center">
                          <th
                            className="align-middle p-4px"
                            style={{ width: '120px' }}
                          >
                            보청기 미사용 시
                          </th>
                          {K_APHAB_BENEFIT_CHOICE_CHARS.map((ch) => (
                            <td
                              key={`wo-h-${ch}`}
                              className="p-4px text-center align-middle"
                            >
                              {ch}
                            </td>
                          ))}
                        </tr>
                        <tr>
                          <td className="text-center p-4px bg-light">선택</td>
                          {K_APHAB_BENEFIT_CHOICE_CHARS.map((ch) => (
                            <td
                              key={`wo-${ch}`}
                              className="text-center p-0 align-middle position-relative"
                              style={{ minHeight: 44, minWidth: 40 }}
                            >
                              {/* 라디오는 작아서 셀 전체를 label로 덮어 선택 영역 확대 */}
                              <label
                                className={`position-absolute top-0 start-0 end-0 bottom-0 d-flex align-items-center justify-content-center mb-0 ${
                                  woDisabled
                                    ? 'cursor-default'
                                    : 'cursor-pointer'
                                }`}
                              >
                                <input
                                  type="radio"
                                  className="form-check-input m-0"
                                  name={`kaphab-benefit-${row.no}-wo`}
                                  checked={answers[woKey] === ch}
                                  disabled={woDisabled}
                                  onChange={() => setAnswer(woKey, ch)}
                                />
                              </label>
                            </td>
                          ))}
                        </tr>
                      </tbody>
                    </table>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </Modal.Body>
      <Modal.Footer className="justify-content-end">
        <button
          type="button"
          className="btn btn-primary"
          disabled={isPending || isLoading || isLoadError || !canSubmit}
          onClick={() => submit(() => resetModal(1))}
        >
          저장
        </button>
      </Modal.Footer>
    </>
  );
}
