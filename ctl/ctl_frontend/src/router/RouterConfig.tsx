import { createBrowserRouter, Navigate } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import App from '../App';
import PrivateLayoutPublish from '../publish/common/layout/PrivateLayoutPublish';
import PublicLayoutPublish from '../publish/common/layout/PublicLayoutPublish';
import PrivatePublishRouter from '../publish/sources/PrivatePublishRouter';
import PublicPublishRouter from '../publish/sources/PublicPublishRouter';
import PublicLayout from '../common/layout/PublicLayout';
import Login from '../pages/login/Login';
import PrivateLayout from '../common/layout/PrivateLayout';
import RequireAuth from '../common/components/RequireAuth';
import NotFound from '../pages/NotFound';
import MainPage from '../pages/mainpage/MainPage';
import DailyReport from '../pages/daily-report/DailyReport';
import ShippingDocumentManagement from '../pages/shipping-document-management/ShippingDocumentManagement';
import Significant from '../pages/significant/Significant';
import WorkProcessStatus from '../pages/work-process-status/WorkProcessStatus';
import ApprovalManagement from '../pages/approval-management/ApprovalManagement';
import UserManagement from '../pages/user-management/UserManagement';
import CommonRoleManagement from '../pages/common-role-management/CommonRoleManagement';
import BusinessManagement from '../pages/business-management/BusinessManagement';
import PrivacyPolicy from '../pages/privacy-policy/PrivacyPolicy';
import TermsOfService from '../pages/terms-of-service/TermsOfService';

/** 쇼케이스만 lazy — animation-kit 오류가 앱 전체를 막지 않도록 분리 */
const AnimationShowcase = lazy(
  () => import('../common/animation-kit/showcase/AnimationShowcase'),
);

const path = import.meta.env.VITE_BASE_URL ?? '/';

const RouterConfig = createBrowserRouter([
  {
    path: path,
    element: <App />,
    errorElement: <NotFound />,
    children: [
      {
        index: true,
        element: <Navigate to='login' replace />,
      },
      {
        path: 'publish',
        children: [
          {
            path: 'animation-showcase',
            element: (
              <Suspense fallback={null}>
                <AnimationShowcase />
              </Suspense>
            ),
          },
          {
            element: <PublicLayoutPublish />,
            children: [{ element: <PublicPublishRouter />, path: 'login/*' }],
          },
          {
            element: <PrivateLayoutPublish />,
            children: [{ element: <PrivatePublishRouter />, path: '*' }],
          },
        ],
      },
      {
        element: <PublicLayout />,
        children: [
          {
            path: 'login/*',
            element: <Login />,
          },
        ],
      },
      {
        element: (
          <RequireAuth>
            <PrivateLayout />
          </RequireAuth>
        ),
        children: [
          {
            path: 'mainpage/*',
            element: <MainPage />,
          },
          {
            path: 'daily-report/*',
            element: <DailyReport />,
          },
          {
            path: 'shipping-document-management/*',
            element: <ShippingDocumentManagement />,
          },
          {
            path: 'significant/*',
            element: <Significant />,
          },
          {
            path: 'work-process-status/*',
            element: <WorkProcessStatus />,
          },
          {
            path: 'approval-management/*',
            element: <ApprovalManagement />,
          },
          {
            path: 'user-management/*',
            element: <UserManagement />,
          },
          {
            path: 'common-role-management/*',
            element: <CommonRoleManagement />,
          },
          {
            path: 'business-management/*',
            element: <BusinessManagement />,
          },
          {
            path: 'privacy-policy',
            element: <PrivacyPolicy />,
          },
          {
            path: 'terms-of-service',
            element: <TermsOfService />,
          },
        ],
      },
    ],
  },
]);

export default RouterConfig;
