import { useLocation } from 'react-router-dom';
import {
  isManager,
  isSalesStaff,
  isVendor,
} from '../../../common/utils/role';
import Customer from './features/Customer';
import SalesManager from './features/SalesManager';

const RegisterPassword = () => {
  // 영업 스태프(2/4/5)·통합관리자(1) → SalesManager, 고객(3) → Customer
  const location = useLocation();
  const role = location.state?.result?.role;

  return (
    <>
      {isManager(role) || isSalesStaff(role) ? (
        <SalesManager />
      ) : isVendor(role) ? (
        <Customer />
      ) : null}
    </>
  );
};

export default RegisterPassword;
