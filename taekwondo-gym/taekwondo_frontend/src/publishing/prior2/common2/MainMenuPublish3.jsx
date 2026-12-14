import { useEffect, useRef } from 'react';

function MainMenuPublish3({ isOpen, setIsOpen }, ref) {
  const outside = useRef(null);

  useEffect(() => {
    console.log('isOpen=' + isOpen);
    let el = document.getElementById('main-container');
    let page = document.getElementById('page_container');
    if (!isOpen) {
      // el?.setAttribute("class", "main-container full");
      page?.setAttribute('class', 'bootstrap_wrapper full');
      console.log('Here.1');
    } else {
      // el?.setAttribute("class", "main-container");
      page?.setAttribute('class', 'bootstrap_wrapper');
      console.log('Here.2');
    }
  }, [isOpen]);

  return (
    <div className="nav-container">
      <div className="nav-top-box">
        <div>
          <div
            className="prof_dp"
            style={{
              backgroundImage: `url(${import.meta.env.VITE_URL_PATH}/assets/icons/prof_dp.png)`,
            }}
          ></div>
          <div className="prof_info">
            <div className="line1">Hana David P...</div>
            <div className="line2">마이페이지</div>
          </div>
        </div>
        {/* <button className="btn btn-default btn_menu_toggle p-0"><img src={"/assets/icons/icon_btn_menuclose.png"} alt="" /></button> */}
      </div>
      <div className="nav-infobox sm">
        <img
          className="m-auto"
          src={`${import.meta.env.VITE_URL_PATH}/assets/icons/tk_icon_sm.png`}
          alt=""
        />
      </div>
      <div className="nav-infobox md nopermission">
        <div>도장 관리에서 도장정보를<br />
          등록해 주세요.</div>
      </div>
      <div className="nav-list">
        <ul className="md">
          <li className="active">
            <a className="menu1g" href="javascript:void(0)">
              도장 관리
            </a>
            <ul>
              <li>
                <a href="javascript:void(0)">도장 정보 관리</a>
              </li>
              <li className="inactive">
                <a href="javascript:void(0)">수련비 관리</a>
              </li>
              <li className="inactive">
                <a href="javascript:void(0)">공지</a>
              </li>
              <li className="inactive">
                <a href="javascript:void(0)">수련생 문의</a>
              </li>
            </ul>
          </li>
          <li className="inactive">
            <a className="menu1f" href="javascript:void(0)">
              서비스 관리
            </a>
          </li>
        </ul>
        <ul className="sm">
          <li className="active">
            <a className="menu1a" href="javascript:void(0)"></a>
          </li>
          <li>
            <a className="menu1b" href="javascript:void(0)"></a>
          </li>
          <li>
            <a className="menu1c" href="javascript:void(0)"></a>
          </li>
          <li>
            <a className="menu1d" href="javascript:void(0)"></a>
          </li>
          <li>
            <a className="menu1g" href="javascript:void(0)"></a>
          </li>
          <li>
            <a className="menu1e" href="javascript:void(0)"></a>
          </li>
          <li>
            <a className="menu1f" href="javascript:void(0)"></a>
          </li>
        </ul>
      </div>
      <div className="btm_logout">
        <a href="javascript:void(0);">
          <img
            className="me-10px"
            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_logout.png`}
            alt=""
          />
          <span>로그아웃</span>
        </a>
      </div>
    </div>
  );
}
export default MainMenuPublish3;
