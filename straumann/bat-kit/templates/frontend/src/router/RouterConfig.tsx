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
import NotFound from '../pages/NotFound';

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
        element: <PrivateLayout />,
        children: [],
      },
    ],
  },
]);

export default RouterConfig;
