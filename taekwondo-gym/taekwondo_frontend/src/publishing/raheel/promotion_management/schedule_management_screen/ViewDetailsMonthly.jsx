import MainMenuPublish from '../../../prior2/common2/MainMenuPublish';
import HeaderPublish from '../../../prior2/common2/HeaderPublish';
import ScheduleManagementScreenCalender from './ScheduleManagementScreenCalender';
import ViewDetailsMonthlyCalendar from './ViewDetailsMonthlyCalendar';
function ViewDetailsMonthly() {
    return (
        <div className="bootstrap_wrapper">
            <MainMenuPublish />
            <div className="main-container">
                <HeaderPublish />
                <div className="body-box">  
                    <ViewDetailsMonthlyCalendar />
                </div>
            </div>
        </div >
    )
}
export default ViewDetailsMonthly;