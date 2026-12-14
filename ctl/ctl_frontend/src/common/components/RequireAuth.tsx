/**
 * @file 인증·메뉴 권한 가드
 * @description menuPermissions role 0(조회 불가) 페이지 진입 차단 — GET /api/my 단일 구독·jwt 동기화
 * @see utils/getBlockReason.ts — getMenuAccessBlockReason
 * @see utils/menuPermissionUtils.ts — resolveFirstAccessibleMenuPath
 * @see hooks/내정보/useGetMy.ts
 */
import { useSetAtom } from 'jotai';
import { PropsWithChildren, useEffect, useMemo, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useGetMy } from '../../hooks/내정보/useGetMy';
import useGoToNavigation from '../hooks/useGoToNavigation';
import { useModal } from '../hooks/useModal';
import { jwtInfo } from '../state';
import { parseJwtToken } from '../utils/authCheck';
import { getMenuAccessBlockReason } from '../utils/getBlockReason';
import { resolveFirstAccessibleMenuPath } from '../utils/menuPermissionUtils';

import { ACCESS_TOKEN_KEY } from '../utils/authToken';

const RequireAuth = ({ children }: PropsWithChildren) => {
  const location = useLocation();
  const setJwt = useSetAtom(jwtInfo);
  const { data: me, isFetched } = useGetMy();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  const isPermissionReady = isFetched;
  const permissions = me?.menuPermissions;

  // GET /api/my role 우선 · 없으면 JWT claim — 시스템 role 가드와 GNB 동일 기준
  const systemRole = useMemo(() => {
    if (me?.role) return me.role;
    const token = localStorage.getItem(ACCESS_TOKEN_KEY);
    if (!token) return undefined;
    return parseJwtToken(token)?.role;
  }, [me?.role]);

  // jwtInfo — Menu·페이지 권한 hook 공용 (getMy 단일 fetch)
  useEffect(() => {
    if (!me) return;
    setJwt(me);
  }, [me, setJwt]);

  const blockReason = useMemo(() => {
    if (!isPermissionReady) return null;
    return getMenuAccessBlockReason(permissions, location.pathname, systemRole);
  }, [isPermissionReady, permissions, location.pathname, systemRole]);

  const openedRef = useRef(false);

  useEffect(() => {
    openedRef.current = false;
  }, [location.pathname]);

  useEffect(() => {
    if (!blockReason) {
      openedRef.current = false;
      return;
    }
    if (openedRef.current) return;

    openedRef.current = true;
    const fallbackPath = resolveFirstAccessibleMenuPath(
      permissions,
      systemRole,
    );

    handleModal({
      isOpen: true,
      title: '알림',
      contents: blockReason,
      closeAction: () => {
        goToNavigation(fallbackPath, {}, true);
      },
      type: 'alert',
      depth: 9,
    });
  }, [blockReason, handleModal, goToNavigation, permissions, systemRole]);

  if (!isPermissionReady || blockReason) {
    return null;
  }

  return children;
};

export default RequireAuth;
