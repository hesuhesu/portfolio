import type { ReactNode } from 'react';
import {
  EARLY_CONSULT_MOT_KEYS,
  EARLY_CONSULT_MOT_LABELS,
  type EarlyConsultStringMap,
} from './view/earlyConsultBenefitViewModel';

type Props = {
  value: EarlyConsultStringMap;
  onChange: (key: string, next: string) => void;
};

function ynTableRow(
  label: string,
  field: string,
  v: EarlyConsultStringMap,
  onChange: Props['onChange'],
) {
  const cur = v[field]?.trim().toUpperCase();
  return (
    <div className="table_scroll">
      <table className="table table-bordered my_table table_detail mb-0">
        <tbody>
          <tr>
            <td
              className="f-14 fw-bold p-8px align-middle"
              style={{ width: '220px', lineHeight: 1.4 }}
            >
              {label}
            </td>
            <td className="p-8px f-12">
              <div className="d-flex flex-wrap align-items-center gap-12px">
                <label className="mb-0 d-flex align-items-center gap-4px">
                  <input
                    type="radio"
                    className="form-check-input"
                    name={`early-yn-${field}`}
                    checked={cur === 'Y'}
                    onChange={() => onChange(field, 'Y')}
                  />
                  예
                </label>
                <label className="mb-0 d-flex align-items-center gap-4px">
                  <input
                    type="radio"
                    className="form-check-input"
                    name={`early-yn-${field}`}
                    checked={cur === 'N'}
                    onChange={() => onChange(field, 'N')}
                  />
                  아니오
                </label>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

function questionBlock(title: string, body: ReactNode, key: string) {
  return (
    <div key={key} className="table_scroll">
      <table className="table table-bordered my_table table_detail mb-0">
        <tbody>
          <tr>
            <td className="f-14 p-8px" style={{ lineHeight: 1.4 }}>
              {title}
            </td>
          </tr>
          <tr>
            <td className="p-8px f-12">{body}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

// 스텝2 초기상담 문진 — 백엔드 early_consult_json 키와 동일 (청각편익 부록과 동일 테이블·타이포)
export default function EarlyConsultBenefitFormSection({
  value,
  onChange,
}: Props) {
  return (
    <div className="d-flex flex-column gap-12px mb-12px">
      <div className="text-center">
        <div className="f-16 fw-bold">Initial Consultation Questionnaire</div>
        <div className="f-15 fw-bold mt-4px">초기상담 문진표</div>
      </div>

      <div className="table_scroll">
        <table className="table table-bordered my_table table_detail mb-0">
          <tbody>
            <tr>
              <td
                colSpan={4}
                className="f-14 fw-bold p-8px bg-light"
                style={{ lineHeight: 1.4 }}
              >
                ■ 보호자 (선택)
              </td>
            </tr>
            <tr>
              <th className="align-middle p-8px" style={{ width: '120px' }}>
                보호자 연락처
              </th>
              <td className="p-8px">
                <input
                  type="text"
                  className="form-control form-control-sm"
                  value={value.GUARDIAN_PHONE}
                  onChange={(e) => onChange('GUARDIAN_PHONE', e.target.value)}
                />
              </td>
              <th className="align-middle p-8px" style={{ width: '120px' }}>
                보호자 관계
              </th>
              <td className="p-8px">
                <input
                  type="text"
                  className="form-control form-control-sm"
                  value={value.GUARDIAN_RELATION}
                  onChange={(e) =>
                    onChange('GUARDIAN_RELATION', e.target.value)
                  }
                />
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="table_scroll">
        <table className="table table-bordered my_table table_detail mb-0">
          <tbody>
            <tr>
              <td
                colSpan={2}
                className="f-14 fw-bold p-8px bg-light"
                style={{ lineHeight: 1.4 }}
              >
                ■ 방문동기 (해당 항목 체크)
              </td>
            </tr>
            <tr>
              <td colSpan={2} className="p-8px f-12">
                {/* 방문동기: 2열 그리드 (긴 라벨 가림 방지) */}
                <div className="row g-2 g-md-3">
                  {EARLY_CONSULT_MOT_KEYS.map((k) => (
                    <div key={k} className="col-12 col-md-6">
                      <label className="mb-0 d-flex align-items-start gap-8px">
                        <input
                          type="checkbox"
                          className="form-check-input mt-1 flex-shrink-0"
                          checked={value[k]?.trim().toUpperCase() === 'Y'}
                          onChange={(e) =>
                            onChange(k, e.target.checked ? 'Y' : '')
                          }
                        />
                        <span className="text-break">
                          {EARLY_CONSULT_MOT_LABELS[k]}
                        </span>
                      </label>
                    </div>
                  ))}
                </div>
              </td>
            </tr>
            <tr>
              <th className="align-middle p-8px" style={{ width: '140px' }}>
                기타 상세 (기타 체크 시)
              </th>
              <td className="p-8px">
                <input
                  type="text"
                  className="form-control form-control-sm"
                  value={value.MOT_ETC_TEXT}
                  onChange={(e) => onChange('MOT_ETC_TEXT', e.target.value)}
                />
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {ynTableRow('■ 청각장애 등록 여부', 'DISABILITY_REG', value, onChange)}
      {ynTableRow('■ 보청기 사용 경험 여부', 'HA_EXPERIENCE', value, onChange)}
      {ynTableRow('■ 귀울림(이명) 증상 여부', 'TINNITUS', value, onChange)}

      {questionBlock(
        '1. 언제부터 귀가 잘 안 들린다고 느끼셨습니까?',
        <div className="d-flex flex-wrap gap-10px">
          {(
            [
              ['6M', '최근 6개월 이내'],
              ['2Y', '6개월 ~ 2년'],
              ['OVER2Y', '2년 이상'],
              ['UNKNOWN', '잘 모르겠음'],
            ] as const
          ).map(([code, lab]) => (
            <label
              key={code}
              className="mb-0 d-flex align-items-center gap-4px"
            >
              <input
                type="radio"
                className="form-check-input"
                name="early-q1"
                checked={value.Q1_ONSET?.trim() === code}
                onChange={() => onChange('Q1_ONSET', code)}
              />
              {lab}
            </label>
          ))}
        </div>,
        'early-q1',
      )}

      {questionBlock(
        '2. 어느 쪽 귀가 더 불편하십니까?',
        <div className="d-flex flex-wrap gap-10px">
          {(
            [
              ['R', '오른쪽'],
              ['L', '왼쪽'],
              ['BOTH', '비슷함'],
            ] as const
          ).map(([code, lab]) => (
            <label
              key={code}
              className="mb-0 d-flex align-items-center gap-4px"
            >
              <input
                type="radio"
                className="form-check-input"
                name="early-q2"
                checked={value.Q2_SIDE?.trim() === code}
                onChange={() => onChange('Q2_SIDE', code)}
              />
              {lab}
            </label>
          ))}
        </div>,
        'early-q2',
      )}

      {questionBlock(
        '3. 귀 수술, 중이염 등 귀 치료를 받은 적이 있습니까?',
        <div className="d-flex flex-wrap gap-10px">
          <label className="mb-0 d-flex align-items-center gap-4px">
            <input
              type="radio"
              className="form-check-input"
              name="early-q3"
              checked={value.Q3_TREATMENT?.trim().toUpperCase() === 'Y'}
              onChange={() => onChange('Q3_TREATMENT', 'Y')}
            />
            예
          </label>
          <label className="mb-0 d-flex align-items-center gap-4px">
            <input
              type="radio"
              className="form-check-input"
              name="early-q3"
              checked={value.Q3_TREATMENT?.trim().toUpperCase() === 'N'}
              onChange={() => onChange('Q3_TREATMENT', 'N')}
            />
            아니오
          </label>
        </div>,
        'early-q3',
      )}

      {questionBlock(
        '4. 보청기를 착용한다면 어느 귀를 우선 고려하고 싶으십니까?',
        <div className="d-flex flex-wrap gap-10px">
          {(
            [
              ['R', '오른쪽'],
              ['L', '왼쪽'],
              ['BOTH', '양측'],
              ['CONSULT', '상담 후 결정'],
            ] as const
          ).map(([code, lab]) => (
            <label
              key={code}
              className="mb-0 d-flex align-items-center gap-4px"
            >
              <input
                type="radio"
                className="form-check-input"
                name="early-q4"
                checked={value.Q4_PRIORITY?.trim() === code}
                onChange={() => onChange('Q4_PRIORITY', code)}
              />
              {lab}
            </label>
          ))}
        </div>,
        'early-q4',
      )}

      {questionBlock(
        '5. 보청기 구입을 원하신다면 어느 정도 가격대를 생각하고 계십니까? (개당)',
        <div className="d-flex flex-column gap-4px">
          {(
            [
              ['ECO', '1. 실속형 100만원 미만'],
              ['STD', '2. 중급형 100~150만원'],
              ['PREM', '3. 고급형 150~200만원'],
              ['LUX', '4. 프리미엄형 200~250만원'],
            ] as const
          ).map(([code, lab]) => (
            <label
              key={code}
              className="mb-0 d-flex align-items-center gap-4px"
            >
              <input
                type="radio"
                className="form-check-input"
                name="early-q5"
                checked={value.Q5_PRICE?.trim() === code}
                onChange={() => onChange('Q5_PRICE', code)}
              />
              {lab}
            </label>
          ))}
        </div>,
        'early-q5',
      )}

      {questionBlock(
        '6. 하나케어 앱(APP) 사용이 가능하십니까? (스마트폰 활용)',
        <div className="d-flex flex-wrap gap-10px">
          {(
            [
              ['SELF', '본인 가능'],
              ['GUARDIAN', '보호자 가능'],
              ['HELP', '도움 필요 (불가)'],
            ] as const
          ).map(([code, lab]) => (
            <label
              key={code}
              className="mb-0 d-flex align-items-center gap-4px"
            >
              <input
                type="radio"
                className="form-check-input"
                name="early-q6"
                checked={value.Q6_APP?.trim() === code}
                onChange={() => onChange('Q6_APP', code)}
              />
              {lab}
            </label>
          ))}
        </div>,
        'early-q6',
      )}
    </div>
  );
}
