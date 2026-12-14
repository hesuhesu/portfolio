import ReactDOM from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import './assets/fonts/pretendard.css';
import RouterConfig from './router/RouterConfig';
// import 'bootstrap/dist/css/bootstrap.min.css';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement,
);

root.render(<RouterProvider router={RouterConfig} />);
