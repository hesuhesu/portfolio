import ReactDOM from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import RouterConfig from './router/RouterConfig';
import { registerAppRouter } from './common/utils/appRouter';
import './assets/fonts/pretendard.css';

registerAppRouter(RouterConfig);

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement,
);

root.render(<RouterProvider router={RouterConfig} />);
