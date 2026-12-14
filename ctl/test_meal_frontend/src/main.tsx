import ReactDOM from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import RouterConfig from './router/RouterConfig';
import './assets/fonts/pretendard.css';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement,
);

root.render(<RouterProvider router={RouterConfig} />);
