import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Tab1 from './tab1/Tab1';
import Tab2 from './tab2/Tab2';

const MobileExperienceMaterialRegister = () => {
  const URL = import.meta.env.VITE_URL_PATH ?? '';
  const { key } = useLocation();

  return (
    <Routes>
      <Route key={key} path={'/tab-1'} element={<Tab1 />} />
      <Route key={key} path={'/tab-2'} element={<Tab2 />} />
      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
};

export default MobileExperienceMaterialRegister;
