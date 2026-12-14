function HeaderPublish({ activeIndex = 0 }) {
    const menuItems = [
        { label: "도장 정보 관리", href: "/#" },
        { label: "수련비 관리", href: "/#" },
        { label: "공지 및 알림", href: "/#" },
        { label: "수련생 문의", href: "/#" }
    ];

    return (
        <div className="header-container">
            <ul className="top_menu">
                {menuItems.map((item, index) => (
                    <li key={index} className={index === activeIndex ? "active" : ""}>
                        <a href={item.href}>{item.label}</a>
                    </li>
                ))}
            </ul>
        </div>
    )
}
export default HeaderPublish;