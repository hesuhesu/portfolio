import { Navigate, Route, Routes, useLocation } from 'react-router-dom';

const Vender = () => {
  const URL = import.meta.env.VITE_URL_PATH ?? '';
  const { key } = useLocation();

  // id 는 현장 id, vendorId 는 거래처 id
  return (
    <Routes>
      {/* 거래처 목록 */}
      {/* <Route key={key} path={'/:id'} element={<Main />} /> */}

      {/* 거래처 상세 */}
      {/* <Route key={key} path={'/detail/:id/:vendorId'} element={<Detail />} /> */}

      {/** 거래처 추가 */}
      {/* <Route key={key} path={'/create/:id'} element={<Create />} /> */}

      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
};

export default Vender;
