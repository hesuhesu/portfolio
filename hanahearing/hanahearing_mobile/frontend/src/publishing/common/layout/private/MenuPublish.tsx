const MenuPublish = () => {
  return (
    <nav className="menu_nav" aria-label="주요 메뉴">
      <button className="menu_btn menu1 active">
        <img
          alt="홈 아이콘"
          src={`${import.meta.env.BASE_URL}assets/icons/menu1-active.svg`}
        />
        <span className="menu_text">홈</span>
      </button>
      <button className="menu_btn menu2">
        <img
          alt="케어 여정 아이콘"
          src={`${import.meta.env.BASE_URL}assets/icons/menu2.svg`}
        />
        <span className="menu_text">케어 여정</span>
      </button>
      <button className="menu_btn menu3">
        <img
          alt="청력·보청기 아이콘"
          src={`${import.meta.env.BASE_URL}assets/icons/menu3.svg`}
        />
        <span className="menu_text">청력·보청기</span>
      </button>
    </nav>
  );
};

export default MenuPublish;
