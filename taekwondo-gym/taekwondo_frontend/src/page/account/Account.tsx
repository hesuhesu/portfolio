import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import React from 'react';
import Main from './main/Main';

const Account: React.FC = () => {
    const URL = import.meta.env.VITE_URL_PATH;
    const { key } = useLocation();

    return (
        <Routes>
            {/* 메인 * */}
            <Route key={key} path={'/'} element={<Main />} />

            <Route
                key={key}
                path={'*'}
                element={<Navigate to={`${URL}/not_found`} />}
            />
        </Routes>
    );
};

export default Account;
