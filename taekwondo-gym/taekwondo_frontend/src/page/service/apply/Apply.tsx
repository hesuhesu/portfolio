import { useAtom, useAtomValue } from "jotai";
import { gymInfo, jwtInfo } from "../../../common/state";
import { usePostV1GymServiceInfo } from "../../../hooks/stamp_subscribe_service_register/usePostV1GymServiceInfo";
import "./css/features.css";
import ActiveBody from "./features/ActiveBody";
import NanActiveBody from "./features/NanActiveBody";
import { useEffect, useState } from "react";
import { useTranslation } from 'react-i18next';

const Apply = () => {

  const { t } = useTranslation();

  const jwt = useAtomValue(jwtInfo);
  const gym = useAtomValue(gymInfo);
  const { data: postV1GymServiceInfo } = usePostV1GymServiceInfo({ g_master_id: jwt?.sub ?? null, gym_id: gym?.gymId ?? null });
  const [showModal, setShowModal] = useState<boolean>(false);

  // 예: /service/apply 페이지의 useEffect
  useEffect(() => {
    sessionStorage.removeItem('redirected_to_service_apply');
  }, []);

  return (
    <>
      <div className="body-box">
        <div className="container-fluid px-0">
          <div className="w-100">
            <div className="service_header d-flex align-items-center">
              <div className="row align-items-center w-100">
                <div className="col-md-8">
                  <h2 className="service_header_title mb-0">{postV1GymServiceInfo?.GYM_SRVC_STTS === 'C' || postV1GymServiceInfo?.GYM_SRVC_STTS === 'D' ? t('serviceApplications') : t('applyGymService')}</h2>
                </div>
                {/* <div className="col-md-4">
                            <button className="btn service-btn-light fr">서비스 신청 내역</button>
                          </div> */}
              </div>
            </div>
            {postV1GymServiceInfo?.GYM_SRVC_STTS === 'C' || postV1GymServiceInfo?.GYM_SRVC_STTS === 'D' ?
              <ActiveBody postV1GymServiceInfo={postV1GymServiceInfo} /> :
              <NanActiveBody postV1GymServiceInfo={postV1GymServiceInfo} />}
          </div>
        </div>
      </div>
      {/* Modal (manual) */}
      {showModal && (
        <div className="custom-modal-overlay">
          <div className="custom-modal">
            <div className="modal-header">
              <button className="btn-close" onClick={() => setShowModal(false)}>
                {' '}
                &times;
              </button>
            </div>
            <div className="modal-body text-center">
              <h3 className="service-alert-heading pt-20">
                {t('freeTrialEnding')}
              </h3>
              <p className="service-alert-text pt-30">
                {t('billingNotice')}
              </p>
              <div className="d-flex align-items-center justify-content-center pt-20 pb-20">
                <button className="all_btn light_blue_btn width_64 height_46" onClick={() => setShowModal(false)}>{t('closeButt')}</button>
                <button className="all_btn blue_btn width_115 height_46 ml10">
                  {t('goToPayment')}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>

  );
};

export default Apply;
