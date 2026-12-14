import { useAtomValue } from 'jotai';
import { useEffect, useMemo, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useDynamicSearchParams } from '../../../../common/hooks/useDynamicSearchParams';
import useGoToNavigation from '../../../../common/hooks/useGoToNavigation';
import { useModal } from '../../../../common/hooks/useModal';
import { useRole } from '../../../../common/hooks/useRole';
import { siteInfo } from '../../../../common/state';
import { useExperienceGetPurchase } from '../../../desktop/experience-purchase-request/_local/purchaseExperienceHooks';
import {
  defaultGetPurchaseSearchApiForm,
  GetPurchaseApiForm,
} from '../../../../interface/purchase';
import List from './features/List';
import MaterialRequestModal from './mod/MaterialRequestModal';

const Main = () => {
  const site = useAtomValue(siteInfo);
  const { role } = useRole();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  const [totalAmount, setTotalAmount] = useState<number>(0);

  const { searchParams, searchParamsNavigation } = useDynamicSearchParams(
    { ...defaultGetPurchaseSearchApiForm },
    ['pageNo', 'siteIds'],
  );
  const apiParams = useMemo<GetPurchaseApiForm>(() => {
    return {
      ...searchParams,
      siteIds: site ? [Number(site.siteId)] : [],
    };
  }, [searchParams, site]);

  const form = useForm<GetPurchaseApiForm>({
    defaultValues: apiParams,
  });

  // const effectiveSearchParams = {
  //   ...searchParams,
  //   siteIds: [Number(site?.siteId)],
  // };

  const getPurchase = useExperienceGetPurchase(apiParams);

  const [isScrolled, setIsScrolled] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      // 스크롤 위치가 0이면 최상단, 그 이상이면 스크롤된 상태
      setIsScrolled(window.scrollY > 0);
    };

    // 스크롤 이벤트 리스너 등록
    window.addEventListener('scroll', handleScroll);

    // 컴포넌트 언마운트 시 이벤트 리스너 제거
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const [isMenuActive, setIsMenuActive] = useState<boolean>(false);
  const toggleMenu = () => {
    setIsMenuActive(!isMenuActive);
  };
  const closeMenu = () => {
    setIsMenuActive(false);
  };

  const [isAnyModalOpen, setIsAnyModalOpen] = useState<boolean>(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);
  // DOM에서 모달과 사이드바 감지
  useEffect(() => {
    const checkForModalsAndSidebar = () => {
      // 모달 감지
      const modals = document.querySelectorAll('.modal_wrap, .modal_contents');
      const hasModal = modals.length > 0;
      setIsAnyModalOpen(hasModal);

      // 사이드바 감지
      const sidebar = document.querySelector('.menu-sidebar.open');
      const sidebarIsOpen =
        sidebar &&
        (sidebar.classList.contains('open') ||
          window.getComputedStyle(sidebar).display !== 'none' ||
          sidebar.getAttribute('data-open') === 'true');
      setIsSidebarOpen(!!sidebarIsOpen);
    };

    // MutationObserver로 DOM 변화 감지
    const observer = new MutationObserver(checkForModalsAndSidebar);
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['class', 'style', 'data-modal', 'data-open'],
    });

    // 초기 체크
    checkForModalsAndSidebar();

    return () => observer.disconnect();
  }, []);

  // 모달이나 사이드바가 열려있을 때 메인 버튼 숨김
  const shouldHideMainButton = isAnyModalOpen || isSidebarOpen;

  // 자재 구매 요청 모달
  const handleRegisterModal = () => {
    setIsMenuActive(false);
    handleModal({
      isOpen: true,
      title: '자재 구매요청',
      className: 'm_sm',
      contents: <MaterialRequestModal />,
      type: '',
      depth: 1,
    });
  };

  const handleGoToMaterialRequest = () => {
    goToNavigation('m/experience-material-request', {}, false);
  };

  return (
    <FormProvider {...form}>
      {/* 버튼 터치 시 배경 오버레이 */}
      {isMenuActive && (
        <div
          className='btn-overlay'
          onClick={closeMenu}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.4)',
            zIndex: 9903, // 높은 z-index로 페이지 내용 위에 표시
          }}
        />
      )}

      {/* 모바일 우측 하단 고정 버튼 */}
      {!shouldHideMainButton && (
        <div style={{ position: 'relative', zIndex: 9904 }}>
          <button
            className={`request_btn color1 ${isScrolled ? 'scroll' : ''} ${isMenuActive ? 'active' : ''}`}
            onClick={toggleMenu}
          >
            <span>자재요청</span>
          </button>

          {/* 수정 필요 - 각 버튼 클릭 시 모달 */}
          {isMenuActive && (
            <div className='request_btn_act_wrap'>
              {/* 수정 필요 - 지급요청 모달로 수정 필요 / 구매요청 페이지에서도 지급요청이 가능한 건지? */}
              <button onClick={handleGoToMaterialRequest} disabled={role === 2}>
                지급요청
              </button>
              <button
                onClick={handleRegisterModal}
                disabled={role === 2 || role === 5}
              >
                구매요청
              </button>
            </div>
          )}
        </div>
      )}

      <List
        setTotalAmount={setTotalAmount}
        searchParams={searchParams}
        getPurchase={getPurchase}
        searchParamsNavigation={searchParamsNavigation}
      />
    </FormProvider>
  );
};

export default Main;
