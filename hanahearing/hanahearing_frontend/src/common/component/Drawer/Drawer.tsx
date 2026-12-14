import { useAtomValue } from 'jotai';
import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLocation } from 'react-router-dom';
import { useModal } from '../../../common/hooks/useModal';
import { franchiseIdAtom, jwtInfo } from '../../../common/state';
import Announcement from './announcement/Announcement';
import Call from './call/Call';
import Customer from './customer/Customer';
import { AICallModalInner } from './modal/AICallModalInner';
import { usePendingListQuery } from './modal/aiCall/hooks/usePendingListQuery';

const Drawer = ({ showDrawer }: { showDrawer: boolean }) => {
  const location = useLocation();
  const jwt = useAtomValue(jwtInfo);
  const franchiseId = useAtomValue(franchiseIdAtom);
  const { handleModal } = useModal();
  const [showCall, setShowCall] = useState(false);
  const [showAnnouncement, setShowAnnouncement] = useState(false);
  const [showCustomer, setShowCustomer] = useState(false);

  const canUseAiCallSidebar = jwt?.role !== '1' && jwt?.role !== '4';

  /** 우측 AI 버튼: 선택 가맹점 pending 있을 때만 표시. 모달과 동일 queryKey로 캐시 공유. */
  const pendingListForSidebar = usePendingListQuery({
    franchiseId,
    enabled: Boolean(
      showDrawer && canUseAiCallSidebar && jwt && franchiseId != null,
    ),
  });

  const showAiCallSidebarButton = useMemo(
    () => canUseAiCallSidebar && (pendingListForSidebar.data?.length ?? 0) > 0,
    [canUseAiCallSidebar, pendingListForSidebar.data],
  );

  /** ✅ Drawer 전체 닫기 */
  const closeAll = () => {
    setShowCall(false);
    setShowAnnouncement(false);
    setShowCustomer(false);
  };

  /** ✅ ESC로 Drawer 닫기 */
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.code === 'Escape') {
        closeAll();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  /** ✅ Drawer가 아예 안 보일 때 */
  useEffect(() => {
    if (!showDrawer) {
      closeAll();
    }
  }, [showDrawer]);

  /** ✅ 라우터 이동 시 닫기 */
  useEffect(() => {
    closeAll();
  }, [location.pathname]);

  // AI 전화 예약 등록 모달 오픈
  const openAICallModal = () => {
    handleModal({
      isOpen: true,
      type: '',
      title: 'AI 전화 예약 등록',
      // 기본은 예약용 좁은 모달. 상담 페이지는 AICallModalInner에서 patchModal로 넓힘.
      className: 'my_modal modal_bill w-498px',
      modalSize: 'md',
      contents: <AICallModalInner modalDepth={1} />,
    });
  };

  return createPortal(
    <div style={{ display: showDrawer ? 'block' : 'none' }}>
      {jwt?.role !== '1' && jwt?.role !== '4' && (
        <button
          className="btn btn-default btn1 sidebtn p-0"
          onClick={() => setShowCall((prev) => !prev)}
        >
          <img
            className="m-0"
            src={process.env.PUBLIC_URL + '/assets/icons/sidebtn_top.png'}
            alt=""
          />
        </button>
      )}
      {jwt?.role !== '4' && (
        <button
          className="btn btn-default btn2 sidebtn p-0"
          onClick={() => setShowAnnouncement((prev) => !prev)}
        >
          <img
            className="m-0"
            src={process.env.PUBLIC_URL + '/assets/icons/sidebtn_blue.png'}
            alt=""
          />
        </button>
      )}
      {jwt?.role !== '1' && jwt?.role !== '4' && (
        <button
          className="btn btn-default btn3 sidebtn p-0"
          onClick={() => setShowCustomer((prev) => !prev)}
          style={{ marginRight: '4px' }}
        >
          <img
            className="m-0"
            src={process.env.PUBLIC_URL + '/assets/icons/search_img.svg'}
            alt=""
          />
        </button>
      )}

      {/* AI 전화 예약 등록: pending 건이 있을 때만 노출(5초마다 갱신) */}
      {showAiCallSidebarButton && (
        <button
          type="button"
          className="btn_aicall sidebtn"
          onClick={openAICallModal}
        >
          <img
            className="m-0"
            src={process.env.PUBLIC_URL + '/assets/icons/icon_maximize.svg'}
            alt=""
          />
          <span>
            AI 전화
            <br />
            예약 등록
          </span>
        </button>
      )}

      {jwt?.role !== '1' && <Call toggle={{ showCall, setShowCall }} />}
      <Announcement toggle={{ showAnnouncement, setShowAnnouncement }} />
      {jwt?.role !== '1' && (
        <Customer toggle={{ showCustomer, setShowCustomer }} />
      )}
    </div>,
    document.body,
  );
};

export default Drawer;
