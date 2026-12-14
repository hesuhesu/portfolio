import React from 'react';
import HeaderPublish from "./HeaderPublish"
import MainMenuPublish from "./MainMenuPublish"

function LayoutPublish({ children }) {
    return (
        <div className="bootstrap_wrapper">
            <MainMenuPublish />
            <div className="main-container">
                <HeaderPublish />
                <div className="body-box">{children}</div>
                {/* <div className="footer-container"></div> */}
            </div>
        </div>
    )
}
export default LayoutPublish;