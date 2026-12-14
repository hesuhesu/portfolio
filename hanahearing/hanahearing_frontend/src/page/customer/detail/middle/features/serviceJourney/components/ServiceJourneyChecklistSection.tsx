import { Fragment } from 'react';
import ServiceJourneyChecklistAttachmentBlock from '../ServiceJourneyChecklistAttachmentBlock';
import ServiceJourneyChecklistItemRow from '../ServiceJourneyChecklistItemRow';
import type { ServiceJourneyChecklistItemVm } from '../hooks/useServiceJourneyStepAccordionLogic';

type ServiceJourneyChecklistSectionProps = {
  items: ServiceJourneyChecklistItemVm[];
  stepNo: number;
  canEditAttachments: boolean;
  isAttachmentPending: boolean;
  onDeleteAttachment: (attachmentId: number) => void;
};

// 체크리스트 목록/FILE_MIN_COUNT 첨부 블록 렌더 책임을 분리한다.
export default function ServiceJourneyChecklistSection({
  items,
  stepNo,
  canEditAttachments,
  isAttachmentPending,
  onDeleteAttachment,
}: ServiceJourneyChecklistSectionProps) {
  if (items.length === 0) {
    return (
      <ul className="checklist_wrap">
        <li className="checklist_li">
          <span className="color-555">항목 없음</span>
        </li>
      </ul>
    );
  }

  return (
    <>
      {items.map((itemVm) => (
        <Fragment key={itemVm.item.journeyStepItemId}>
          {/* 단일 체크 행: 라벨/체크/보기 버튼/점수 */}
          <ServiceJourneyChecklistItemRow
            item={itemVm.item}
            stepNo={stepNo}
            isDisabled={!itemVm.checklistToggleEnabled}
            canOpenKaphabModal={itemVm.kaphabModalEnabled}
            onOpenKaphabModal={itemVm.onOpenKaphabModal}
            showPreviewButton={itemVm.showPreviewButton}
            previewButtonLabel={itemVm.previewButtonLabel}
            previewButtonClassName={itemVm.previewButtonClassName}
            previewEnabled={itemVm.previewEnabled}
            previewDisabledReason={itemVm.previewDisabledReason}
            onOpenPreview={itemVm.onOpenPreview}
            onToggleChecklist={itemVm.onToggleChecklist}
          />
          {itemVm.isFileRule ? (
            <ServiceJourneyChecklistAttachmentBlock
              fileInputId={itemVm.fileInputId}
              itemAttachments={itemVm.itemAttachments}
              canEditAttachments={canEditAttachments}
              isAttachmentPending={isAttachmentPending}
              onPickFile={itemVm.onPickFile}
              onDeleteAttachment={onDeleteAttachment}
            />
          ) : null}
        </Fragment>
      ))}
    </>
  );
}
