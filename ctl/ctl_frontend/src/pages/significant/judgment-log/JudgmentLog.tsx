import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Main from './main/Main';
import Detail from './detail/Detail';

const JudgmentLog = () => {
  const { key } = useLocation();
  return (
    <Routes>
      {/* 특이사항 - 판단로그 - 메인 */}
      <Route key={key} path={'/'} element={<Main />} />

      {/* 특이사항 - 판단로그 - 상세 */}
      <Route key={key} path={'/detail/:id'} element={<Detail />} />

      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
};

export default JudgmentLog;
