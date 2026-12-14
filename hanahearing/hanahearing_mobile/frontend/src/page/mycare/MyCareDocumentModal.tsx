import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { toAppPath } from '@/common/utils/routePath';
import MyCareDocumentPreviewModal from './features/MyCareDocumentPreviewModal';
import { MYCARE_DOCUMENT_PATHS } from './mycareDocumentPaths';
import type { MyCareDocumentItem } from './model/mycareDocumentTypes';

type DocumentModalLocationState = {
  document?: MyCareDocumentItem;
};

/** 서류 미리보기 전용 라우트 — 목록에서 state로 진입 */
function MyCareDocumentModal() {
  const navigate = useNavigate();
  const location = useLocation();
  const document =
    (location.state as DocumentModalLocationState | null)?.document ?? null;

  useEffect(() => {
    if (!document) {
      navigate(toAppPath(MYCARE_DOCUMENT_PATHS.hub), { replace: true });
    }
  }, [document, navigate]);

  const handleClose = () => {
    if (window.history.length > 1) {
      navigate(-1);
      return;
    }
    navigate(toAppPath(MYCARE_DOCUMENT_PATHS.hub));
  };

  return (
    <MyCareDocumentPreviewModal
      isOpen={Boolean(document)}
      document={document}
      onClose={handleClose}
    />
  );
}

export default MyCareDocumentModal;
