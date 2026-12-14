
import MainMenuPublish from '../../../prior2/common2/MainMenuPublish';
import HeaderPublish from '../../../prior2/common2/HeaderPublish';
import ScheduleManagementScreenCalender from './ScheduleManagementScreenCalender';
function PromotionScheduleManagementScreen() {
    return (
        <div className="bootstrap_wrapper">
            <MainMenuPublish />
            <div className="main-container">
                <HeaderPublish />
                <div className="body-box">
                    <ScheduleManagementScreenCalender />
                </div>
            </div>
        </div >
    )
}
export default PromotionScheduleManagementScreen;