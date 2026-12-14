import HeaderPublish from "../prior2/common2/HeaderPublish";
import MainMenuPublish from "../prior2/common2/MainMenuPublish"; 
import TableAction from "./TableAction";
import TableHeader from "./TableHeader"; 
import TableList from "./TableList"; 



function TraineeList() {
 

    return (
        <div className="bootstrap_wrapper">
            <MainMenuPublish />
            <div className="main-container">
                <HeaderPublish />
                <div className="body-box"> 
                    <div className="trainee_list_main">
                        <TableHeader /> 
                        <TableAction />
                        <TableList /> 
                    </div>
                </div>
            </div>
        </div>
    )
}

export default TraineeList;