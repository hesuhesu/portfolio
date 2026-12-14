import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import JudgmentLog from './judgment-log/JudgmentLog';
import CompanyInstructions from './company-instructions/CompanyInstructions';

const Significant = () => {
  const { key } = useLocation();
  return (
    <Routes>
      {/* 특이사항 - 판단로그 */}
      <Route key={key} path={'/judgment-log/*'} element={<JudgmentLog />} />

      {/* 특이사항 - 업체 지시사항*/}
      <Route
        key={key}
        path={'/company-instructions/*'}
        element={<CompanyInstructions />}
      />

      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
};

export default Significant;
