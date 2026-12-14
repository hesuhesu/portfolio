import ReactDOM from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import './assets/fonts/pretendard.css';
import RouterConfig from './router/RouterConfig';

async function enableMocking() {
  if (import.meta.env.VITE_USE_MOCK !== 'true') {
    console.log('Mocking is disabled. Running with real API.');
    return;
  }
  /** 만약 mock 을 사용할거면 src/mocks/worker.ts 를 남기고 사용할 것 */

  // const { startMockWorker } = await import('./mocks/worker');
  // await startMockWorker();
}

async function startApp() {
  await enableMocking(); // 👈 먼저 실행

  const root = ReactDOM.createRoot(
    document.getElementById('root') as HTMLElement,
  );

  root.render(<RouterProvider router={RouterConfig} />);
}

startApp();
