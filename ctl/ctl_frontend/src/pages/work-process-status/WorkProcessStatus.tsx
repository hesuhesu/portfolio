import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Main from './main/Main';
import Detail from './detail/Detail';
import FinalResults from './final-results/FinalResults';

const WorkProcessStatus = () => {
  const { key } = useLocation();
  return (
    <Routes>
      {/* 업무 진행 현황 - 메인 */}
      <Route key={key} path={'/'} element={<Main />} />

      {/* 업무 진행 현황 - 상세 */}
      <Route key={key} path={'/detail/:id'} element={<Detail />} />

      {/* 업무 진행 현황 - 최종 결과지 (step6) */}
      <Route key={key} path={'/final-results/*'} element={<FinalResults />} />

      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
};

export default WorkProcessStatus;
