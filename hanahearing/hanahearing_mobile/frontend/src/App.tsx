import { Outlet } from 'react-router-dom';
import { AppToastProvider } from '@/common/hooks/useAppToast';
import { FileDownloadProvider } from '@/common/hooks/useFileDownloadFeedback';
import CacheBustLocationSync from '@/common/navigation/CacheBustLocationSync';
import './styles/index.scss';

function App() {
  return (
    <AppToastProvider>
      <FileDownloadProvider>
        <CacheBustLocationSync />
        <Outlet />
      </FileDownloadProvider>
    </AppToastProvider>
  );
}

export default App;
