import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import React from 'react';
import OnlineAdvancementAudit from '';
import AdvancementSystemManagement from './advancement_system_management/AdvancementSystemManagement';


const AdvancementManagement: React.FC = () => {
    const URL = import.meta.env.VITE_URL_PATH;
    const { key } = useLocation();

    return (
        <Routes>
            {/* 온라인 승급 심사 * */}
            <Route key={key} path={'/online/advancement/audit'} element={<OnlineAdvancementAudit />} />

            {/* 심사 결과 관리 * */}
            <Route key={key} path={'/advancement/system/management'} element={<AdvancementSystemManagement />} />

            <Route
                key={key}
                path={'*'}
                element={<Navigate to={`${URL}/not_found`} />}
            />
        </Routes>
    );
};

export default AdvancementManagement;
