import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import React from 'react';
import AdvancementSystemManagement from './advancement_system_management/AdvancementSystemManagement';
import AdvancementTargetList from './advancement_target_list/AdvancementTargetList';
import AdvancementScheduleManagement from './advancement_schedule_management/AdvancementScheduleManagement';
import AuditStandardManagement from './audit_standard_management/AuditStandardManagement';

const AdvancementManagement: React.FC = () => {
    const URL = import.meta.env.VITE_URL_PATH;
    const { key } = useLocation();

    return (
        <Routes>
            {/* 승급 체계 관리 * */}
            <Route key={key} path={'/advancement/system/management'} element={<AdvancementSystemManagement />} />

            {/** 심사 기준 관리 */}
            <Route key={key} path={'/audit/standard/management'} element={<AuditStandardManagement />} />

            {/** 승급 일정 관리 */}
            <Route key={key} path={'/advancement/schedule/management'} element={<AdvancementScheduleManagement />} />

            {/** 승급 대상 리스트 */}
            <Route key={key} path={'/advancement/target/list'} element={<AdvancementTargetList />} />

            <Route
                key={key}
                path={'*'}
                element={<Navigate to={`${URL}/not_found`} />}
            />
        </Routes>
    );
};

export default AdvancementManagement;
