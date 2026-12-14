/**
 * @file 국소 enter 제외 래퍼
 * @description 감싼 영역 안의 FadeIn·Reveal·Stagger·MotionEnter enter 만 생략
 *              MotionOutlet(페이지 전환) 은 영향 없음
 *
 * @example
 * // 국소: FadeIn 등만 제외
 * <MotionExclude><h3>고정 제목</h3></MotionExclude>
 * <FadeIn><Card /></FadeIn>
 *
 * @example
 * // 페이지 Outlet enter 제외 (본문 애니메이션 없이 전부 고정)
 * export default MotionExclude.page(FooPage);
 *
 * @example
 * // 제목만 고정 + 나머지 자동 enter — MotionPage 사용 권장
 * <MotionPage>
 *   <MotionExclude><h3>고정</h3></MotionExclude>
 *   <MainContent />
 * </MotionPage>
 */
import {
  createContext,
  useContext,
  useLayoutEffect,
  type ComponentType,
  type ReactNode,
} from 'react';
import { motionPageExcludeStore } from '../motionPageExcludeStore';

/** FadeIn·Reveal·MotionEnter 등 하위 enter 생략 판별용 */
export const MotionExcludeContext = createContext(false);

export const useMotionExcluded = (): boolean =>
  useContext(MotionExcludeContext);

type MotionExcludeProps = {
  children: ReactNode;
  className?: string;
};

/** 국소 enter 제외 — MotionOutlet 페이지 전환과 무관 */
const MotionExclude = ({ children, className = '' }: MotionExcludeProps) => {
  return (
    <MotionExcludeContext.Provider value={true}>
      <div className={`motion-kit-exclude${className ? ` ${className}` : ''}`}>
        {children}
      </div>
    </MotionExcludeContext.Provider>
  );
};

/**
 * 페이지 Outlet enter 만 제외 — 컴포넌트 트리는 그대로, context 는 건드리지 않음
 * @description 제목 등은 바로 표시하고 본문만 MotionEnter 로 등장시킬 때 사용
 */
MotionExclude.page = <P extends object>(Component: ComponentType<P>) => {
  const Wrapped = (props: P) => {
    // ShippingDocumentManagement 등 내부 Routes — MotionOutlet 이 leaf 까지 못 보므로 등록
    useLayoutEffect(() => {
      motionPageExcludeStore.register();
      return () => motionPageExcludeStore.unregister();
    }, []);

    return <Component {...props} />;
  };

  Wrapped.motionKitExclude = true;
  Wrapped.displayName = `MotionExclude.page(${Component.displayName || Component.name || 'Page'})`;

  return Wrapped;
};

export default MotionExclude;
