import useGoToNavigation from "../../../common/hooks/useGoToNavigation";
import { useTranslation } from 'react-i18next';

const url = import.meta.env.VITE_URL_PATH;

const Start = () => {

    const { t } = useTranslation();
    
    const { goToNavigation } = useGoToNavigation();
    const handleCreate = () => goToNavigation('register_stamp/create', {}, false);

    return (
        <div className="body-box">
                    <div className="welcome_wrapper">
                        <div>
                            <img className="welcome_img" src={`${url}/assets/images/welcome.png`} alt="" />
                            <div className="welcome_title">{t('startComment1')}<br />
                                {t('startComment2')}</div>
                            <div className="welcome_caption">{t('startComment3')}<br />
                                {t('startComment4')}
                            </div>
                            <button className="btn btn-primary btn_start m-auto" onClick={handleCreate}>{t('startComment5')}</button>
                            <div className="welcome_notice">
                                <img src={`${url}/assets/icons/icon_alert.png`} alt="" />
                                <div>{t('startComment6')}</div>
                            </div>
                        </div>
                    </div>
                </div>
    )
}

export default Start;