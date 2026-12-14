import { useSetAtom } from 'jotai';
import { jwtInfo, siteInfo, siteListInfo } from '../state';

export const useResetData = () => {
  const setJwt = useSetAtom(jwtInfo);
  const setSite = useSetAtom(siteInfo);
  const setSiteList = useSetAtom(siteListInfo);

  const resetData = () => {
    localStorage.removeItem('material_accessToken');
    localStorage.removeItem('site');

    localStorage.removeItem('dummyMaterialRegister');
    localStorage.removeItem('dummyMaterialRequest');
    localStorage.removeItem('dummyPurchaseRequest');

    localStorage.removeItem('cmos_exp_mode');
    localStorage.removeItem('cmos_exp_worksite_v1');
    localStorage.removeItem('cmos_exp_dashboard_v1');
    localStorage.removeItem('cmos_exp_purchase_v1');
    localStorage.removeItem('cmos_exp_material_request_v1');
    localStorage.removeItem('cmos_exp_material_register_v1');

    // localStorage.removeItem('toast'); -> 필요 시 로그아웃에 적용
    setJwt(null);
    setSite(null);
    setSiteList([]);
  };

  return { resetData };
};
