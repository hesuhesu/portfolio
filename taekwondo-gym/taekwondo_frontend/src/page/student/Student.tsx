import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import React from 'react';
import Search from './search/Search';

const Student: React.FC = () => {
    const URL = import.meta.env.VITE_URL_PATH;
    const { key } = useLocation();

    return (
        <Routes>
            {/* 수련생 목록 * */}
            <Route key={key} path={'/search'} element={<Search />} />

            <Route
                key={key}
                path={'*'}
                element={<Navigate to={`${URL}/not_found`} />}
            />
        </Routes>
    );
};

export default Student;
