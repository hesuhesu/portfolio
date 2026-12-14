import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import ClassSelect from './class-select/ClassSelect';
import NameSelect from './name-select/NameSelect';
import GradeSelect from './grade-select/GradeSelect';
import Questionnaire from './questionnaire/Questionnaire';
import Login from './login/Login';

const HealthCheck = () => {
  const URL = import.meta.env.VITE_URL_PATH ?? '';
  const { key } = useLocation();

  return (
    <Routes>
      {/** 로그인 */}
      <Route key={key} path={'/'} element={<Login />} />

      {/** 학년 선택 */}
      <Route key={key} path={'/grade-select'} element={<GradeSelect />} />

      {/** 반 선택 */}
      <Route key={key} path={'/class-select'} element={<ClassSelect />} />

      {/** 이름 선택 */}
      <Route key={key} path={'/name-select'} element={<NameSelect />} />

      {/** 문진표 */}
      <Route key={key} path={'/questionnaire'} element={<Questionnaire />} />

      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
};

export default HealthCheck;
