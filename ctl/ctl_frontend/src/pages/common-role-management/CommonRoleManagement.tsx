import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import RoleManagement from './role-management/RoleManagement';
import RoleScoreWeightSetting from './role-score-weight-setting/RoleScoreWeightSetting';
import RiskLevelSetting from './risk-level-setting/RiskLevelSetting';

const CommonRoleManagement = () => {
  const { key } = useLocation();
  return (
    <Routes>
      {/* 공통 룰 관리 - 룰 관리 */}
      <Route
        key={key}
        path={'/role-management/*'}
        element={<RoleManagement />}
      />

      {/* 공통 룰 관리 - 룰별 스코어/가중치 설정 */}
      <Route
        key={key}
        path={'/role-score-weight-setting'}
        element={<RoleScoreWeightSetting />}
      />

      {/* 공통 룰 관리 - 위험도 등급 설정 */}
      <Route
        key={key}
        path={'/risk-level-setting'}
        element={<RiskLevelSetting />}
      />

      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
};

export default CommonRoleManagement;
