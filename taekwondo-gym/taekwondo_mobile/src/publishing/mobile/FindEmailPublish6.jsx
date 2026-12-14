import '../../login.css';
import { useState } from 'react';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';

function FindEmailPublish6() {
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
                        <div className="findid_error">
                            <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/search_icon.png`} />
                            인증하신 휴대폰 번호로 가입된<br />
                            T-NECT 계정이 없습니다.
                        </div>
                    </div>
                    <button className="btn btn-primary h-46px w-100 mt-70px">확인</button>
                </Tab>
                <Tab eventKey="reset_password" title="비밀번호 재설정">
                </Tab>
            </Tabs>
        </div>
    )
}

export default FindEmailPublish6;