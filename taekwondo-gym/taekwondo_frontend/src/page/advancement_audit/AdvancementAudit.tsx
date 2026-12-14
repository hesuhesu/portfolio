import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import React from 'react';
import OnlineAdvancementAudit from './online_advancement_audit/OnlineAdvancementAudit';
import AuditResultManagement from './audit_result_management/AuditResultManagement';
import AdvancementAuditProgress from './advancement_audit_progress/AdvancementAuditProgress';
import AuditResultLast from './audit_result_last/AuditResultLast';

export const AdvancementAudit: React.FC = () => {
    const URL = import.meta.env.VITE_URL_PATH;
    const { key } = useLocation();

    return (
        <Routes>
            {/* 온라인 승급 심사 * */}
            <Route key={key} path={'/online/advancement/audit'} element={<OnlineAdvancementAudit />} />

            {/* 승급 심사 진행 * */}
            <Route key={key} path={'/advancement/audit/progress'} element={<AdvancementAuditProgress />} />

            {/** 심사 결과 최종 */}
            <Route key={key} path={'/audit/result/last'} element={<AuditResultLast />} />

            {/* 심사 결과 관리 * */}
            <Route key={key} path={'/audit/result/management'} element={<AuditResultManagement />} />

            <Route
                key={key}
                path={'*'}
                element={<Navigate to={`${URL}/not_found`} />}
            />
        </Routes>
    );
};


