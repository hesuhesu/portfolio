import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Main from './main/Main';
import Detail from './detail/Detail';
import Register from './register/Register';
import Modify from './modify/Modify';

const CompanyInstructions = () => {
  const { key } = useLocation();
  return (
    <Routes>
      {/* 특이사항 - 업체 지시사항 - 메인 */}
      <Route key={key} path={'/'} element={<Main />} />

      {/* 특이사항 - 업체 지시사항 - 상세 */}
      <Route key={key} path={'/detail/:id'} element={<Detail />} />

      {/* 특이사항 - 업체 지시사항 - 등록 */}
      <Route key={key} path={'/register'} element={<Register />} />

      {/* 특이사항 - 업체 지시사항 - 수정 */}
      <Route key={key} path={'/modify/:id'} element={<Modify />} />

      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
};

export default CompanyInstructions;
