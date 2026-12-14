import { useEffect } from 'react';
import type { CustomerMiddleConsultationType } from '../../../../../../page/customer/detail/middle/interface';
import {
  CONSULTATION_TYPE1_OPTIONS,
  getConsultationType2Options,
  isConsultationType2Enabled,
  isConsultationType2ValidForType1,
} from '../../../../../../page/customer/detail/middle/utils/consultationTypeOptions';
import type { AICallPageDraftState } from '../interface';
import { AiCallConsultationCarpReportSection } from './AiCallConsultationCarpReportSection';
import { HearingAidTokens } from './HearingAidTokens';

/** 상담 타입 페이지 폼 행. */
export const ConsultationFormRows = ({
  state,
  patchConsultation,
  onOpenHearingAid,
  onRemoveHearingAid,
  franchiseName,
  managerName,
  alertDepth,
  carpFormSyncKey,
  carpReportTab,
  onCarpReportTabChange,
}: {
  state: AICallPageDraftState;
  patchConsultation: (partial: Partial<CustomerMiddleConsultationType>) => void;
  onOpenHearingAid: () => void;
  onRemoveHearingAid: (idx: number) => void;
  franchiseName: string;
  managerName: string;
  alertDepth: number;
  carpFormSyncKey: string;
  carpReportTab: 'carp' | 'report';
  onCarpReportTabChange: (tab: 'carp' | 'report') => void;
}) => {
  const selectedHearingAidList = state.reserveDraft.hearingAidInfoList ?? [];
  const type1 = state.consultationDraft.type1 ?? '';
  const type2 = state.consultationDraft.type2 ?? '';
  const type2Enabled = isConsultationType2Enabled(type1);
  const type2Options = getConsultationType2Options(type1);

  // 고객 상세 상담(Consultation.tsx)과 동일: type1에 맞지 않는 type2 초기화
  useEffect(() => {
    if (!isConsultationType2ValidForType1(type1, type2)) {
      patchConsultation({ type2: '' });
    }
  }, [type1, type2, patchConsultation]);

  return (
    <>
      <tr>
        <th>상담 일시</th>
        <td className="p-4px">
          <input
            type="datetime-local"
            className="form-control"
            value={state.consultationDraft.consultationDate ?? ''}
            onChange={(e) =>
              patchConsultation({ consultationDate: e.target.value })
            }
          />
        </td>
      </tr>
      <tr>
        <th>보청기 정보</th>
        <td className="p-4px">
          <HearingAidTokens
            items={selectedHearingAidList}
            onRemove={onRemoveHearingAid}
            onSelectClick={onOpenHearingAid}
          />
        </td>
      </tr>
      <tr>
        <th>상담 분류</th>
        <td className="p-4px">
          <div className="frm_row gap-10px">
            <select
              className="form-select"
              value={type1}
              onChange={(e) => patchConsultation({ type1: e.target.value })}
            >
              <option value="">선택</option>
              {CONSULTATION_TYPE1_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
            <select
              className="form-select"
              value={type2}
              disabled={!type2Enabled}
              onChange={(e) => patchConsultation({ type2: e.target.value })}
            >
              <option value="">선택</option>
              {type2Options.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
        </td>
      </tr>
      <tr>
        <th>제목</th>
        <td className="p-4px">
          <input
            type="text"
            className="form-control"
            value={state.consultationDraft.title ?? ''}
            onChange={(e) => patchConsultation({ title: e.target.value })}
          />
        </td>
      </tr>
      <tr>
        <th className="align-top text-nowrap">CARP · 내부공유메모</th>
        <td className="p-4px">
          <AiCallConsultationCarpReportSection
            state={state}
            patchConsultation={patchConsultation}
            franchiseName={franchiseName}
            managerName={managerName}
            alertDepth={alertDepth}
            formSyncKey={carpFormSyncKey}
            carpReportTab={carpReportTab}
            onCarpReportTabChange={onCarpReportTabChange}
          />
        </td>
      </tr>
    </>
  );
};
