import '../../login.css';
import { useState } from 'react';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';

function FindEmailPublish2() {
    const [key, setKey] = useState('find_email');

    return (
        <div className="container_540px">
            <div className="container container_mob">
                <div className="w-100">
                    <div className="mob_top_nav">
                        <div className="nav_holder"><button className="btn btn-default p-0"><img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/mob_top_nav_left.png`} alt="" /></button></div>
                        <div className="title_top_nav">이메일 찾기</div>
                        <div className="nav_holder"></div>
                    </div>
                </div>
            </div>
            <Tabs
                id="tabs_line"
                activeKey={key}
                onSelect={(k) => setKey(k)}
                className="mb-3"
            >
                <Tab eventKey="find_email" title="이메일 찾기" className="pt-90px">
                    <div className="findid_content">
                        <div className="frmlogin_row findemail_row">
                            <label>휴대전화 인증</label>
                            <div className="d-flex align-items-center">
                                <input placeholder="-  없이 번호만 입력 해 주세요" type="text" className="form-control form-control-m" value={"01012345678"} />
                                <button className="btn btn-primary w-90px h-40px ms-5px">인증 하기</button>
                            </div>
                        </div>
                    </div>
                    <button className="btn btn-primary h-46px w-100 mt-70px" disabled>이메일 찾기</button>
                </Tab>
                <Tab eventKey="reset_password" title="비밀번호 재설정">
                </Tab>
            </Tabs>
        </div>
    )
}

export default FindEmailPublish2;