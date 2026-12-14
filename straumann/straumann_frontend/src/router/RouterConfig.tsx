import { createBrowserRouter, Navigate } from 'react-router-dom';
import App from '../App';
import RequireAuth from '../common/components/RequireAuth';
import PrivateLayout from '../common/layout/PrivateLayout';
import PublicLayout from '../common/layout/PublicLayout';
import Admin from '../pages/admin/Admin';
import Balance from '../pages/balance/Balance';
import Banner from '../pages/banner/Banner';
import Board from '../pages/board/Board';
import ContractManagement from '../pages/contract_management/ContractManagement';
import ContractSearch from '../pages/contract_search/ContractSearch';
import Dashboard from '../pages/dashboard/Dashboard';
import Login from '../pages/login/Login';
import NotFound from '../pages/NotFound';
import Tax from '../pages/tax/Tax';
import Transaction from '../pages/transaction/Transaction';
import UserAccount from '../pages/user_account/UserAccount';
import UserConnection from '../pages/user_connection/UserConnection';
import PrivateLayoutPublish from '../publish/common/layout/PrivateLayoutPublish';
import PublicLayoutPublish from '../publish/common/layout/PublicLayoutPublish';
import PrivatePublishRouter from '../publish/sources/PrivatePublishRouter';
import PublicPublishRouter from '../publish/sources/PublicPublishRouter';

const path = import.meta.env.VITE_URL_PATH ?? '/';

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
            element: <PublicLayoutPublish />,
            children: [{ element: <PublicPublishRouter />, path: 'login/*' }],
          },
          {
            element: <PrivateLayoutPublish />,
            children: [{ element: <PrivatePublishRouter />, path: '*' }],
          },
        ],
      },
      // 공개 레이아웃
      {
        element: <PublicLayout />,
        children: [
          {
            path: 'login/*',
            element: <Login />,
          },
          {
            path: 'admin',
            element: <Admin />,
          },
        ],
      },
      // 검증 레이아웃
      {
        element: (
          <RequireAuth>
            <PrivateLayout />
          </RequireAuth>
        ),
        children: [
          {
            path: 'dashboard/*',
            element: <Dashboard />,
          },
          {
            path: 'balance/*',
            element: <Balance />,
          },
          {
            path: 'transaction/*',
            element: <Transaction />,
          },
          {
            path: 'tax/*',
            element: <Tax />,
          },
          {
            path: 'contract/search/*',
            element: <ContractSearch />,
          },
          {
            path: 'contract/management/*',
            element: <ContractManagement />,
          },
          {
            path: 'board/*',
            element: <Board />,
          },
          {
            path: 'user/account/*',
            element: <UserAccount />,
          },
          {
            path: 'user/connection/*',
            element: <UserConnection />,
          },
          {
            path: 'banner/*',
            element: <Banner />,
          },
        ],
      },
    ],
  },
]);

export default RouterConfig;
