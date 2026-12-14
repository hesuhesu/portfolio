import { PropsWithChildren } from 'react';

/**
 * @file 인증 가드 (스캐폴드)
 * @description hooks/내정보 연동 전 — children 그대로 통과
 * @see api:gen 후 useGetMy · menuPermissions 연동 시 test_meal_frontend RequireAuth 참고
 */
const RequireAuth = ({ children }: PropsWithChildren) => children;

export default RequireAuth;
