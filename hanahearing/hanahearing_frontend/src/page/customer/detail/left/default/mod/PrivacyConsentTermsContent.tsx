import { ReactNode } from 'react';
import { AgreeChoice } from '../utils/privacyConsentPdf';

type SectionKey = 'require' | 'optional1' | 'optional2';

interface Props {
  idPrefix: string;
  requireAgree: AgreeChoice;
  optional1Agree: AgreeChoice;
  optional2Agree: AgreeChoice;
  /** true면 필수동의 체크 변경 불가 (수정 모드) */
  requireLocked?: boolean;
  onSectionChange: (section: SectionKey, value: AgreeChoice) => void;
  /** 최초 동의 시 서명 영역 — 없으면 서명 카드 미표시 */
  signatureSlot?: ReactNode;
}

/** 동의함/동의하지 않음 한 줄 — locked 시 pointer-events만 차단(disabled CSS 회피) */
function AgreeChoiceRow({
  label,
  agreeId,
  disagreeId,
  value,
  locked,
  onChange,
}: {
  label: string;
  agreeId: string;
  disagreeId: string;
  value: AgreeChoice;
  locked?: boolean;
  onChange: (value: AgreeChoice) => void;
}) {
  const lockStyle = locked ? { pointerEvents: 'none' as const } : undefined;

  return (
    <div className="privacy_check_wrap">
      <span>{label}</span>
      <div className="form-check my_privacy_form_check" style={lockStyle}>
        <input
          className="form-check-input"
          type="checkbox"
          id={agreeId}
          checked={value === 'agree'}
          readOnly={locked}
          tabIndex={locked ? -1 : undefined}
          onChange={() => {
            if (!locked && value !== 'agree') onChange('agree');
          }}
        />
        <label className="form-check-label" htmlFor={agreeId}>
          동의함
        </label>
      </div>
      <div className="form-check my_privacy_form_check" style={lockStyle}>
        <input
          className="form-check-input"
          type="checkbox"
          id={disagreeId}
          checked={value === 'disagree'}
          readOnly={locked}
          tabIndex={locked ? -1 : undefined}
          onChange={() => {
            if (!locked && value !== 'disagree') onChange('disagree');
          }}
        />
        <label className="form-check-label" htmlFor={disagreeId}>
          동의하지 않음
        </label>
      </div>
    </div>
  );
}

/** 개인정보 수집동의 약관 본문(섹션 1~6) — create/edit 공용 정본 */
export default function PrivacyConsentTermsContent({
  idPrefix,
  requireAgree,
  optional1Agree,
  optional2Agree,
  requireLocked = false,
  onSectionChange,
  signatureSlot,
}: Props) {
  return (
    <div className="privacy_agree_content">
      <div className="privacy_card_wrap">
        <h3>1. 개인정보 수집 및 활용에 대한 동의 (필수) </h3>
        <p>
          센터는 보청기 상담 및 구매, 사후 관리 등 서비스 제공을 위하여 다음과
          같이 고객님의 개인정보를 수집 및 활용합니다.
          <br />
          아래의 개인정보는 서비스 제공에 필수적이므로 동의를 거부하실 경우
          서비스 이용이 제한될 수 있습니다.
        </p>
        <h3>[개인정보 수집 및 활용 내역]</h3>
        <div className="table_scroll my_privacy_table">
          <table className="table table-bordered my_table">
            <colgroup>
              <col style={{ width: '130px' }} />
              <col style={{ width: '270px' }} />
              <col style={{ width: '270px' }} />
              <col style={{ width: '270px' }} />
            </colgroup>
            <thead>
              <tr>
                <th>구분</th>
                <th>수집/활용 목적</th>
                <th>수집 항목</th>
                <th>보유 및 이용 기간</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td
                  rowSpan={4}
                  className="text-center"
                  style={{ verticalAlign: 'middle' }}
                >
                  필수
                </td>
                <td>
                  <h5>1. 보청기 상담 및 구매 계약 이행</h5>
                  <p>
                    - 고객 상담 기록 및 예약 관리
                    <br />- 제품 구매 계약 체결 및 진행
                    <br />- 결제 및 청구, 증빙 자료 발행
                    <br />- 제품 배송 및 설치
                    <br />- 청능재활의 정확성 및 서비스 품질 향상을 위한 상담
                    내용 기록(음성 녹음 포함)
                  </p>
                </td>
                <td>
                  성명, 생년월일, 성별, 연락처(휴대폰, 유선), 주소, 결제
                  정보(카드사명, 카드번호 일부, 계좌번호), 구매 제품 정보, 구매
                  일자, 상담 기록, 음성 녹음 데이터(청능재활의 정확성 및 서비스
                  품질 향상을 위해 내부적으로 활용됩니다, 보관 기간 종료 후
                  안전하게 파기됩니다.)
                </td>
                <td>
                  서비스 제공 및 구매 계약 종료 후 관련 법령(상법, 국세기본법
                  등)에 따라 5년간 보관 또는 법정 보관 기간
                </td>
              </tr>
              <tr>
                <td>
                  <h5>2. 보청기 적합 및 사후 관리</h5>
                  <p>
                    - 보청기 착용 관련 전문 상담
                    <br />- 청력 검사 및 보청기 적합
                    <br />- 제품 수리 및 유지 보수
                    <br />- 정기적인 관리 서비스 제공
                  </p>
                </td>
                <td>
                  청력 검사 데이터, 피팅 데이터, 보청기 설정 정보, 서비스 이력,
                  A/S 내역, 상담 기록
                </td>
                <td>
                  서비스 제공 및 구매 계약 종료 후 관련 법령(상법, 국세기본법
                  등)에 따라 5년간 보관 또는 법정 보관 기간
                </td>
              </tr>
              <tr>
                <td>
                  <h5>3. 고객 불편 처리 및 분쟁 해결</h5>
                  <p>
                    - 고객 불만 사항 접수 및 처리
                    <br />- 분쟁 조정 및 해결
                  </p>
                </td>
                <td>성명, 연락처, 상담 기록, 불만/분쟁 내용</td>
                <td>
                  불만 및 분쟁 처리 완료 시점으로부터 3년간 보관 또는 법정 보관
                  기간
                </td>
              </tr>
              <tr>
                <td>
                  <h5>4. 본사(주식회사 오디스랩)와 정보 공유 및 시스템 활용</h5>
                  <p>
                    - 원활한 제품 공급 및 서비스 연계
                    <br />
                    - 통합 시스템(ANOS 프로그램) 운영 및 관리
                    <br />- 가맹 센터 전반의 서비스 품질 관리 및 개선 지원
                  </p>
                </td>
                <td>
                  성명, 연락처, 구매 제품 정보, 구매 일자, 서비스 이력,
                  청력/피팅 데이터 등 센터 관리 시스템에 입력된 모든 정보
                </td>
                <td>
                  서비스 제공 및 구매 계약 종료 후 관련 법령(상법, 국세기본법
                  등)에 따라 5년간 보관 또는 법정 보관 기간
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="agree_question_wrap">
          <h3>
            위와 같이 귀하의 개인정보를 수집 및 활용하는 것에 동의하십니까?
          </h3>
          <AgreeChoiceRow
            label="(필수)"
            agreeId={`${idPrefix}-requireAgree`}
            disagreeId={`${idPrefix}-requireDisagree`}
            value={requireAgree}
            locked={requireLocked}
            onChange={(v) => onSectionChange('require', v)}
          />
        </div>
      </div>

      <div className="divider_modal my_privacy_divider" />

      <div className="privacy_card_wrap">
        <h3>2. 개인정보 수집 및 활용에 대한 동의 (선택)</h3>
        <p>
          센터는 고객님께 더욱 유익하고 편리한 서비스를 제공하기 위하여 다음과
          같이 고객님의 개인정보를 수집 및 활용할 수 있습니다.
          <br />
          아래의 개인정보는 선택 사항이므로 동의하지 않으셔도 서비스 이용에는
          제한이 없습니다.
        </p>
        <h3>[개인정보 수집 및 활용 내역]</h3>
        <div className="table_scroll my_privacy_table">
          <table className="table table-bordered my_table">
            <colgroup>
              <col style={{ width: '130px' }} />
              <col style={{ width: '270px' }} />
              <col style={{ width: '270px' }} />
              <col style={{ width: '270px' }} />
            </colgroup>
            <thead>
              <tr>
                <th>구분</th>
                <th>수집/활용 목적</th>
                <th>수집 항목</th>
                <th>보유 및 이용 기간</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td
                  rowSpan={2}
                  className="text-center"
                  style={{ verticalAlign: 'middle' }}
                >
                  선택
                </td>
                <td>
                  <h5>1. 마케팅 및 프로모션 활용</h5>
                  <p>
                    - 신제품 및 서비스 정보 안내
                    <br />- 이벤트 및 할인 혜택 정보 제공
                    <br />- 고객 맞춤형 마케팅 제안
                  </p>
                </td>
                <td>성명, 연락처(휴대폰), 구매 이력, 서비스 이용 형태</td>
                <td>
                  동의 철회 시 또는 수집일로부터 3년간
                  <br />
                  (단, 고객 요청 시 즉시 파기)
                </td>
              </tr>
              <tr>
                <td>
                  <h5>2. 통계 및 연구 목적 활용</h5>
                  <p>
                    - 서비스 개선을 위한 통계 분석
                    <br />- 사용자 경향 연구 및 신규 서비스 개발
                  </p>
                </td>
                <td>
                  청력 검사 데이터, 피팅 데이터, 구매 이력, 서비스 이력, 음성
                  녹음 데이터 (단, 개인을 식별할 수 없는&nbsp;
                  <b>비식별화 또는 통계 처리</b>된 형태로만 내부 활용됩니다.)
                </td>
                <td>
                  동의 철회 시 또는 수집일로부터 5년간
                  <br />
                  (단, 고객 요청 시 즉시 파기)
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="agree_question_wrap">
          <h3>
            위와 같이 귀하의 개인정보를 수집 및 활용하는 것에 동의하십니까?
          </h3>
          <AgreeChoiceRow
            label="(선택)"
            agreeId={`${idPrefix}-optional1Agree`}
            disagreeId={`${idPrefix}-optional1Disagree`}
            value={optional1Agree}
            onChange={(v) => onSectionChange('optional1', v)}
          />
        </div>
      </div>

      <div className="divider_modal my_privacy_divider" />

      <div className="privacy_card_wrap">
        <h3>3. 개인정보 제3자 제공 동의 (선택)</h3>
        <p>
          센터는 고객님의 개인정보를 다음과 같이 제3자에게 제공할 수 있습니다.
          <br />
          아래의 개인정보는 선택 사항이므로 동의하지 않으셔도 서비스 이용에는
          제한이 없습니다.
        </p>
        <h3>[개인정보 제3자 제공 내역]</h3>
        <div className="table_scroll my_privacy_table">
          <table className="table table-bordered my_table">
            <colgroup>
              <col style={{ width: '130px' }} />
              <col style={{ width: '270px' }} />
              <col style={{ width: '270px' }} />
              <col style={{ width: '270px' }} />
            </colgroup>
            <thead>
              <tr>
                <th>구분</th>
                <th>제공 목적</th>
                <th>제공 항목</th>
                <th>보유 및 이용 기간</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td
                  rowSpan={2}
                  className="text-center"
                  style={{ verticalAlign: 'middle' }}
                >
                  선택
                </td>
                <td>
                  - 제품 주문 및 공급
                  <br />- 시스템 운영 및 관리
                  <br />- 통합 서비스 품질 관리 및 개선
                  <br />- 통계 및 연구 (비식별화/통계 처리)
                </td>
                <td>
                  성명, 연락처, 구매 제품 정보, 구매 일자, 서비스 이력,
                  청력/피팅 데이터 등 센터 관리 시스템에 입력된 모든 정보
                </td>
                <td>
                  서비스 제공 및 구매 계약 종료 후 관련 법령에 따라 5년간 보관
                  또는 법정 보관 기간
                </td>
              </tr>
              <tr>
                <td>
                  <b>- 고객 이전 및 연계 서비스 제공</b>
                  <br />
                  (고객 요청 시에 한하며, 비식별화 또는 통계 처리된 정보 제공)
                </td>
                <td>
                  <b>성명, 연락처, 구매 제품 정보, 서비스 이력</b>
                  <br />
                  (단, 고객 요청 시에 한하며, 개인을 식별할 수 없는&nbsp;
                  <b>비식별화 또는 통계 처리</b>된 형태로만 제공됩니다.)
                </td>
                <td>
                  고객 요청 및 정보 제공 시까지
                  <br />
                  (단, 고객 요청 시 즉시 파기)
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="agree_question_wrap">
          <h3>
            위와 같이 귀하의 개인정보를 제3자에게 제공하는 것에 동의하십니까?
          </h3>
          <AgreeChoiceRow
            label="(선택)"
            agreeId={`${idPrefix}-optional2Agree`}
            disagreeId={`${idPrefix}-optional2Disagree`}
            value={optional2Agree}
            onChange={(v) => onSectionChange('optional2', v)}
          />
        </div>
      </div>

      <div className="divider_modal my_privacy_divider" />

      <div className="privacy_card_wrap">
        <h3>4. 개인정보 처리 위탁 안내</h3>
        <p>
          센터는 서비스 제공을 위하여 다음과 같이 개인정보 처리 업무를 외부
          전문기관에 위탁하고 있습니다.
        </p>
        <div className="table_scroll my_privacy_table">
          <table className="table table-bordered my_table">
            <colgroup>
              <col style={{ width: '200px' }} />
              <col />
            </colgroup>
            <thead>
              <tr>
                <th>수탁업체</th>
                <th>위탁 업무 내용</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="text-center">
                  주식회사 오디스랩
                  <br />
                  (본사)
                </td>
                <td>
                  ANOS 프로그램 개발 및 유지보수, 시스템 운영, 데이터 관리 및
                  보관
                </td>
              </tr>
              <tr>
                <td className="text-center">[택배사명]</td>
                <td>제품 배송</td>
              </tr>
              <tr>
                <td className="text-center">[결제 PG사명]</td>
                <td>결제 처리</td>
              </tr>
              <tr>
                <td className="text-center">[CRM 솔루션 제공업체명]</td>
                <td>고객 관리 솔루션 제공</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="divider_modal my_privacy_divider" />

      <div className="privacy_card_wrap">
        <h3>5. 개인정보 동의 거부권 및 불이익</h3>
        <p>
          고객님은 상기 개인정보 수집 및 활용, 제3자 제공에 대한 동의를 거부할
          권리가 있습니다.
          <br />
          다만, 필수 항목에 대한 동의를 거부하실 경우 서비스 제공에 필수적인
          업무를 수행할 수 없어 관련 서비스 이용이 불가능하거나 제한될 수
          있습니다.
          <br />
          선택 항목에 대한 동의를 거부하시더라도 서비스 이용에는 불이익이
          없습니다.
        </p>
      </div>

      <div className="divider_modal my_privacy_divider" />

      <div className="privacy_card_wrap">
        <h3>6. 개인정보 열람, 정정, 동의 철회, 삭제 요청</h3>
        <p>
          고객님은 언제든지 자신의 개인정보를 열람, 정정하거나 수집 및 활용
          동의를 철회, 삭제를 요청할 수 있습니다.
          <br />
          이에 대한 자세한 절차는 [센터 연락처/문의 채널]을 통해 문의하여
          주십시오.
        </p>
      </div>

      {signatureSlot != null && (
        <>
          <div className="divider_modal my_privacy_divider" />
          <div className="privacy_card_wrap">{signatureSlot}</div>
        </>
      )}
    </div>
  );
}
