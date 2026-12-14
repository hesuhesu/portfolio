import { PostV1MySelectForm } from '../../../../interface/master_management';

const url = import.meta.env.VITE_URL_PATH;

const Header = ({ postV1MySelect }: { postV1MySelect: PostV1MySelectForm }) => {
    return <>
        <div className="blue_top">
            <div className="content_wrapper_top">
                <div className="title">
                    <img src={`${url}/assets/icons/jodo_img_circle.png`} alt="" />
                    안녕하세요, {postV1MySelect?.info?.G_MASTER_LAST_NM}{postV1MySelect?.info?.G_MASTER_FRST_NM}님
                </div>
                <ul>
                    <li>
                        <img src={`${url}/assets/icons/icon_b1.png`} alt="" />
                        <div>대표 관리자<span>{postV1MySelect?.info?.G_MASTER_LAST_NM}{postV1MySelect?.info?.G_MASTER_FRST_NM}</span></div>
                    </li>
                    <li>
                        <img src={`${url}/assets/icons/icon_b2.png`} alt="" />
                        <div>휴대폰<span>{postV1MySelect?.info?.G_MASTER_TELNO}</span></div>
                    </li>
                    <li>
                        <img src={`${url}/assets/icons/icon_b3.png`} alt="" />
                        <div>로그인 이메일<span>{postV1MySelect?.info?.G_MASTER_EML}</span></div>
                    </li>
                </ul>
            </div>
        </div>
    </>
}

export default Header;