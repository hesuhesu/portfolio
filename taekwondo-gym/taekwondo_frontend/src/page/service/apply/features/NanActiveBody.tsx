import icon_1 from "../../../../images/features/Icon_1.png";
import icon_2 from "../../../../images/features/icon_2.svg";
import Icon_3 from '../../../../images/features/Icon_3.png';
import { PostV1GymServiceInfoForm } from "../../../../interface/stamp_subscribe_service_management";
import { useModal } from "../../../../common/hooks/useModal";
import ServiceApplyModal from "../mod/ServiceApplyModal";
import { useTranslation } from 'react-i18next';

const NanActiveBody = ({ postV1GymServiceInfo }: { postV1GymServiceInfo: PostV1GymServiceInfoForm }) => {

    const { t } = useTranslation();

    const { handleModal } = useModal();

    const handleServiceApply = () => {
        handleModal({
            isOpen: true,
            noHeader: true,
            modalSize: 'md',
            className: 'pm_deletion_popup promotion_examination_popup service_cancellation_popup_and_toast',
            contents: <ServiceApplyModal />,
            type: ''
        })
    }

    return <>
        <div className="padding_30_20">
            <div className="row ">
                <div className="col-lg-6 col-md-12">
                    <div className="card service_card p-0 service_card_size">
                        <div className="card-header card_grey_background card-header-size p-0 d-flex align-items-center">
                            <h3 className="card_heading mb-0">{t('serviceStatus')}</h3>
                        </div>
                        <div className="card-body">
                            <div className="text-center p-4 mt-2 d-flex flex-column align-items-center justify-content-center">
                                <img src={icon_1} alt="icon" className="img-fluid mb-3" />
                                <h5 className="grey_heading_20 mt-2">
                                    {t('noActiveService')}
                                </h5>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-6 col-md-12">
                    <div className="card service_card p-0 service_card_size">
                        <div className="card-header card_grey_background card-header-size p-0 d-flex align-items-center">
                            <h3 className="card_heading mb-0">{t('certificateIssueInfo')}</h3>
                        </div>
                        <div className="card-body">
                            <div className="text-center p-4 mt-2 d-flex flex-column align-items-center justify-content-center">
                                <img src={icon_1} alt="icon" className="img-fluid mb-3" />
                                <h5 className="grey_heading_20 mt-2">
                                    {t('noActiveService')}
                                </h5>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {postV1GymServiceInfo?.GYM_SRVC_STTS === 'B' ?
                <div className="col-md-12 pt-20">
                    <div className="card card-waiting-img">
                        <div className="card-body">
                            <div className="img-waiting">
                                <img src={Icon_3} alt="Icon 3" className="p-center" />
                                <h3 className="black_heading_22 mt-3 text-center">
                                    {t('serviceApprovalPending')}
                                </h3>
                            </div>
                        </div>
                    </div>
                </div>
                :
                <div className="row pt-30">
                    <div className=" col-md-12">
                        <h2 className="black_heading_22 mb-3">{t('freeServiceInfo')}</h2>
                        <span className="service_hr"></span>
                        <div className="row align-items-center">
                            <div className="col-md-2 col-3 d-flex justify-content-center">
                                <img src={icon_2} alt="" className="img-fluid" />
                            </div>
                            <div className="col-md-10 col-9 ps-0">
                                <p className="service_paragraph pt-30 mb-0">
                                    {t('freeServiceInfo2')}
                                </p>
                                <p className="service_paragraph pt-30 mb-0">
                                    {t('freeServiceInfo3')}&nbsp;
                                </p>
                                <p className="service_paragraph pb-30  mb-0">
                                    <span className="sp-1">{t('freeServiceInfo4')}</span> {t('freeServiceInfo5')}&nbsp;
                                    <span className="sp-1">{t('freeServiceInfo6')}</span> {t('freeServiceInfo7')}&nbsp;
                                    <span className="sp-1">{t('freeServiceInfo8')}</span> {t('freeServiceInfo9')}&nbsp;
                                    <span className="sp-1">{t('freeServiceInfo10')}</span> {t('freeServiceInfo11')}
                                </p>
                            </div>
                        </div>
                        <span className="service_hr"></span>
                        <div className="text-center service-btn">
                            <button className="btn apply-service-btn-primary p-center" onClick={handleServiceApply}>
                                {t('applyFreeTrial')}
                            </button>
                        </div>
                    </div>
                </div>
            }
            <div className="mb-5"></div>
        </div></>
}

export default NanActiveBody;