import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Main from './main/Main';

const Survey = () => {
  const URL = import.meta.env.VITE_URL_PATH ?? '';
  const { key } = useLocation();

  return (
    <Routes>
      {/** 학년 선택 (메인 )*/}
      <Route key={key} path={'/:id'} element={<Main />} />

      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
};

export default Survey;
