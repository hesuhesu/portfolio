import { useAtomValue } from 'jotai';
import { ConsultationFloatingRecordingWidget } from './ConsultationFloatingRecordingWidget';
import { consultationRecordingUiAtom } from '../state/consultationRecordingUiAtom';
import { consultationRecordingSession } from '../utils/consultationRecordingSession';

/** App 레벨 PiP — 라우트·탭 이동 후에도 녹음 UI 유지 */
export function ConsultationRecordingPipHost() {
  const ui = useAtomValue(consultationRecordingUiAtom);

  if (!ui.visible) {
    return null;
  }

  return (
    <ConsultationFloatingRecordingWidget
      visible={ui.visible}
      isActive={ui.isActive}
      isConnecting={ui.isConnecting}
      elapsedSec={ui.elapsedSec}
      customerName={ui.customerName}
      audioBarLevels={ui.audioBarLevels}
      onToggle={() => consultationRecordingSession.requestToggle()}
    />
  );
}
