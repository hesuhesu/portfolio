import useGoToNavigation from "../hooks/useGoToNavigation";
import { menuGroups } from "../utils/menuGroups";

import type { Location } from "react-router-dom";

const Header = ({ location }: { location: Location }) => {
    const { goToNavigation } = useGoToNavigation();

    const matchedGroup = menuGroups.find((group) => group.match(location.pathname));
    const menuItems = matchedGroup?.items ?? [];

    return (
        <div className="header-container">
            <ul className="top_menu">
                {menuItems.map((item, index) => {
                    // 현재 pathname과 href 비교 (절대 경로 기준으로 비교)
                    const isActive = location.pathname === `/${item.href}`;

                    return (
                        <li
                            key={`${item.href}-${index}`}
                            className={isActive ? "active" : ""}
                        >
                            <a onClick={() => goToNavigation(item.href, {}, false)}>
                                {item.label}
                            </a>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
};

export default Header;
