import HeaderPublish from "../prior2/common2/HeaderPublish";
import { useState } from "react";
import MainMenuPublish2 from '../prior2/common2/MainMenuPublish2';
function ListCandidatesPublish8() {
    const [isActive, setIsActive] = useState(true);
    return (
        <div className="bootstrap_wrapper">
            <MainMenuPublish2 />
            <div className="main-container">
                <HeaderPublish />
                <div className="body-box">
                    <div className="content_wrapper_middle left x1100px">
                        <div className="filter_chk_top">
                            <div className="filter_options">

                            </div>
                            <button className="btn btn-primary w-92px h-46px">심사완료</button>
                        </div>

                        <div className="list_top">
                            <div className="d-flex gap-10px">
                                <div role="group" className="btn-group list_type">
                                    <button type="button" className={`btn btn-light ${isActive == true ? 'active' : ''} type_grid`} onClick={() => setIsActive(true)}></button>
                                    <button type="button" className={`btn btn-light ${isActive == false ? 'active' : ''} type_list`} onClick={() => setIsActive(false)}></button>
                                </div>
                                <select className="form-select w-118px h-38px">
                                    <option disabled selected>정렬 선택</option>
                                </select>
                            </div>
                        </div>

                        <div className="list_section">
                            <div className="list_section_top">
                                <div className="list_section_title"><span>심사 인원 수</span><div>36<span>명</span></div></div>
                                <div className="d-flex gap-10px">
                                    <button className="btn btn-light w-144px">심사 대상자 추가하기</button>
                                    <button className="btn btn-light w-108px">일괄 합격 처리</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div >
    )
}

export default ListCandidatesPublish8;