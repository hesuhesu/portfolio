import useGoToNavigation from "../../../common/hooks/useGoToNavigation";
import { useTranslation } from 'react-i18next';

const url = import.meta.env.VITE_URL_PATH;

const CreateSuccess = () => {

    const { t } = useTranslation();

    const { goToNavigation } = useGoToNavigation();

    const handleServiceApply = () => goToNavigation('service/apply', {}, true);

    return (
        <div className="body-box">
            <div className="result_wrapper">
                <div>
                    <img src={`${url}/assets/icons/check.png`} alt="" style={{ width: '88px', height: '88px', objectFit: 'cover' }} />
                    <h1>{t('gymInfoRegistered')}</h1>
                    <p></p>
                    <button className="btn btn-primary" onClick={handleServiceApply}>{t('goToServiceApplication')}</button>
                </div>
            </div>
        </div >
    )
}

export default CreateSuccess;