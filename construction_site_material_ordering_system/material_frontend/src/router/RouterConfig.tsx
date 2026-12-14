import { createBrowserRouter, Navigate } from 'react-router-dom';
import App from '../App';
import RequireAuth from '../common/components/RequireAuth';
import LandingLayout from '../common/layout/desktop/LandingLayout';
import PrivateLayout from '../common/layout/desktop/PrivateLayout';
import PublicLayout from '../common/layout/desktop/PublicLayout';
import MobileLandingLayout from '../common/layout/mobile/MobileLandingLayout';
import MobilePrivateLayout from '../common/layout/mobile/MobilePrivateLayout';
import MobilePublicLayout from '../common/layout/mobile/MobilePublicLayout';
import AccountManagement from '../page/desktop/account-management/AccountManagement';
import CompanyManagement from '../page/desktop/company-management/CompanyManagement';
import Contact from '../page/desktop/contact/Contact';
import Dashboard from '../page/desktop/dashboard/Dashboard';
import KakaoCallback from '../page/desktop/kakao-callback/KaKaoCallback';
import Landing from '../page/desktop/landing/Landing';
import Login from '../page/desktop/login/Login';
import MaterialRegister from '../page/desktop/material-register/MaterialRegister';
import MaterialRequest from '../page/desktop/material-request/MaterialRequest';
import Mypage from '../page/desktop/mypage/Mypage';
import PurchaseRequest from '../page/desktop/purchase-request/PurchaseRequest';
import WorksiteManagement from '../page/desktop/worksite-management/WorksiteManagement';
import NotFound from '../page/NotFound';
import MobileLayoutPublish from '../publish/common/layout/MobileLayoutPublish';
import PrivateLayoutPublish from '../publish/common/layout/PrivateLayoutPublish';
import PublicLayoutPublish from '../publish/common/layout/PublicLayoutPublish';
import LandingPagePublish from '../publish/sources/landing/LandingPagePublish';
import MobilePrivatePublishRouter from '../publish/sources/MobilePrivatePublishRouter';
import PrivatePublishRouter from '../publish/sources/PrivatePublishRouter';
import PublicPublishRouter from '../publish/sources/PublicPublishRouter';

import ExperienceLayout from '../common/layout/desktop/ExperienceLayout';
import MobileExperienceLayout from '../common/layout/mobile/MobileExperienceLayout';
import {
  default as DesktopMobileRedirectGuard,
  default as MobileRedirectGuard,
} from '../common/wrapper/DesktopMobileRedirectGuard';
import ExperienceDashboard from '../page/desktop/experience-dashboard/ExperienceDashboard';
import ExperienceMaterialRegister from '../page/desktop/experience-material-register/ExperienceMaterialRegister';
import ExperienceMaterialRequest from '../page/desktop/experience-material-request/ExperienceMaterialRequest';
import ExperiencePurchaseRequest from '../page/desktop/experience-purchase-request/ExperiencePurchaseRequest';
import ExperienceWorksiteManagement from '../page/desktop/experience-worksite-management/ExperienceWorksiteManagement';
import SearchManagement from '../page/desktop/search-management/SearchManagement';
import Test from '../page/desktop/test/Test';
import MobileContact from '../page/mobile/contact/MobileContact';
import MobileExperienceMaterialRequest from '../page/mobile/experience-material-request/MobileExperienceMaterialRequest';
import MobileExperiencePurchaseRequest from '../page/mobile/experience-purchase-request/MobileExperiencePurchaseRequest';
import MobileExperienceDashboard from '../page/mobile/experience-dashboard/MobileExperienceDashboard';
import MobileExperienceMaterialRegister from '../page/mobile/experience-material-register/MobileExperienceMaterialRegister';
import MobileExperienceWorksiteManagement from '../page/mobile/experience-worksite-management/MobileExperienceWorksiteManagement';
import MobileLanding from '../page/mobile/landing/MobileLanding';
import MobileLogin from '../page/mobile/login/MobileLogin';
import MobileMaterialRegister from '../page/mobile/material-register/MobileMaterialRegister';
import MobileMaterialRequest from '../page/mobile/material-request/MobileMaterialRequest';
import MobileMypage from '../page/mobile/mypage/MobileMypage';
import MobilePurchaseRequest from '../page/mobile/purchase-request/MobilePurchaseRequest';
import MobileSearchManagement from '../page/mobile/search-management/MobileSearchManagement';
import MobileTest from '../page/mobile/test/MobileTest';
import MobileWorksiteManagement from '../page/mobile/worksite-management/MobileWorksiteManagement';

const path = import.meta.env.VITE_URL_PATH ?? '/';

const RouterConfig = createBrowserRouter([
  {
    path: path,
    element: <App />,
    errorElement: <NotFound />,
    children: [
      {
        index: true,
        element: <Navigate to='landing' replace />,
      },
      {
        path: 'publish',
        children: [
          {
            element: <PublicLayoutPublish />,
            children: [{ element: <PublicPublishRouter />, path: 'login/*' }],
          },
          {
            element: <PrivateLayoutPublish />,
            children: [{ element: <PrivatePublishRouter />, path: '*' }],
          },
          {
            element: <MobileLayoutPublish />,
            children: [
              { element: <MobilePrivatePublishRouter />, path: 'm/*' },
            ],
          },
          {
            path: 'landing',
            element: <LandingPagePublish />,
          },
        ],
      },

      //Router 작업 / 모달 안 옮김, 모바일 안함(모바일 페이지 퍼블 따로, LV4, Lv5 로그인 정보일 때만 1024 이하 모바일 페이지로?)

      /** 데스크탑 페이지 */
      // 퍼블릭 데스크탑
      {
        element: (
          <DesktopMobileRedirectGuard>
            <PublicLayout />
          </DesktopMobileRedirectGuard>
        ),
        children: [
          {
            path: 'login/*',
            element: <Login />,
          },
        ],
      },
      // 프라이빗 데스크탑
      {
        element: (
          <DesktopMobileRedirectGuard>
            <RequireAuth>
              <PrivateLayout />
            </RequireAuth>
          </DesktopMobileRedirectGuard>
        ),
        children: [
          {
            path: 'mypage/*',
            element: <Mypage />,
          },
          {
            path: 'material-request/*',
            element: <MaterialRequest />,
          },
          {
            path: 'material-register/*',
            element: <MaterialRegister />,
          },
          {
            path: 'purchase-request/*',
            element: <PurchaseRequest />,
          },
          {
            path: 'account-management/*',
            element: <AccountManagement />,
          },
          {
            path: 'company-management/*',
            element: <CompanyManagement />,
          },
          {
            path: 'worksite-management/*',
            element: <WorksiteManagement />,
          },
          {
            path: 'contact/*',
            element: <Contact />,
          },
          {
            path: 'dashboard/*',
            element: <Dashboard />,
          },
          {
            path: 'search-management/*',
            element: <SearchManagement />,
          },
          {
            path: 'we-oifmewaoimoia-wejfojnaow12310928-lkawelk/*',
            element: <Test />,
          },
        ],
      },
      // 체험하기 데스크탑
      {
        element: (
          <DesktopMobileRedirectGuard>
            <ExperienceLayout />
          </DesktopMobileRedirectGuard>
        ),
        children: [
          {
            path: 'experience-dashboard/*',
            element: <ExperienceDashboard />,
          },
          {
            path: 'experience-material-request/*',
            element: <ExperienceMaterialRequest />,
          },
          {
            path: 'experience-material-register/*',
            element: <ExperienceMaterialRegister />,
          },
          {
            path: 'experience-purchase-request/*',
            element: <ExperiencePurchaseRequest />,
          },
          {
            path: 'experience-worksite-management/*',
            element: <ExperienceWorksiteManagement />,
          },
        ],
      },
      /** 모바일 페이지 */
      // 퍼블릭 모바일
      {
        element: (
          <DesktopMobileRedirectGuard>
            <MobilePublicLayout />
          </DesktopMobileRedirectGuard>
        ),
        children: [
          {
            path: 'm/login/*',
            element: <MobileLogin />,
          },
        ],
      },
      // 프라이빗 모바일
      {
        element: (
          <DesktopMobileRedirectGuard>
            <RequireAuth>
              <MobilePrivateLayout />
            </RequireAuth>
          </DesktopMobileRedirectGuard>
        ),
        children: [
          {
            path: 'm/mypage/*',
            element: <MobileMypage />,
          },
          {
            path: 'm/material-request/*',
            element: <MobileMaterialRequest />,
          },
          {
            path: 'm/material-register/*',
            element: <MobileMaterialRegister />,
          },
          {
            path: 'm/purchase-request/*',
            element: <MobilePurchaseRequest />,
          },
          {
            path: 'm/worksite-management/*',
            element: <MobileWorksiteManagement />,
          },
          {
            path: 'm/contact/*',
            element: <MobileContact />,
          },
          {
            path: 'm/search-management/*',
            element: <MobileSearchManagement />,
          },
          {
            path: 'm/we-oifmewaoimoia-wejfojnaow12310928-lkawelk/*',
            element: <MobileTest />,
          },
        ],
      },
      // 체험하기 모바일
      {
        element: (
          <DesktopMobileRedirectGuard>
            <MobileExperienceLayout />
          </DesktopMobileRedirectGuard>
        ),
        children: [
          {
            path: 'm/experience-dashboard/*',
            element: <MobileExperienceDashboard />,
          },
          {
            path: 'm/experience-material-request/*',
            element: <MobileExperienceMaterialRequest />,
          },
          {
            path: 'm/experience-material-register/*',
            element: <MobileExperienceMaterialRegister />,
          },
          {
            path: 'm/experience-purchase-request/*',
            element: <MobileExperiencePurchaseRequest />,
          },
          {
            path: 'm/experience-worksite-management/*',
            element: <MobileExperienceWorksiteManagement />,
          },
        ],
      },
      // 랜딩 페이지 데스크탑
      {
        element: (
          <DesktopMobileRedirectGuard>
            <MobileRedirectGuard>
              <LandingLayout />
            </MobileRedirectGuard>
          </DesktopMobileRedirectGuard>
        ),
        children: [
          {
            path: 'landing/*',
            element: <Landing />,
          },
        ],
      },
      // 랜딩 페이지 모바일
      {
        element: (
          <DesktopMobileRedirectGuard>
            <MobileLandingLayout />
          </DesktopMobileRedirectGuard>
        ),
        children: [
          {
            path: 'm/landing/*',
            element: <MobileLanding />,
          },
        ],
      },
      {
        path: `${import.meta.env.VITE_URL_PATH ?? '/'}auth/kakao/callback`,
        element: <KakaoCallback />,
      },
    ],
  },
]);

export default RouterConfig;
