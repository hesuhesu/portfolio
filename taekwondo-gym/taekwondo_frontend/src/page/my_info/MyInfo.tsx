import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import React from 'react';
import Main from './main/Main';
import Admin from './admin/Admin';

const MyInfo: React.FC = () => {
    const URL = import.meta.env.VITE_URL_PATH;
    const { key } = useLocation();

    return (
        <Routes>
            {/* 메인 * */}
            <Route key={key} path={'/'} element={<Main />} />

            {/** 관리자 / 사범 */}
            <Route key={key} path={'/admin'} element={<Admin />} />

            <Route
                key={key}
                path={'*'}
                element={<Navigate to={`${URL}/not_found`} />}
            />
        </Routes>
    );
};

export default MyInfo;
