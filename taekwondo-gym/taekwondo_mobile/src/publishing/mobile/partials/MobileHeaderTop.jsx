

import '../../../login.css'; 

function MobileHeaderTop() { 

    return (
        <>
            <div className="mobile_header_top"> 
                <div className='mob_time'>
                    <strong>9:41</strong>
                </div> 
                <div className='mob_wifi_battery_group'>
                    <ul>
                        <li>
                            <div className='mob_wifi_battery_icon'>
                                <img
                                    alt=""
                                    src={`${import.meta.env.VITE_URL_PATH}/assets/icons/signal_icon.svg`}
                                />
                            </div>
                        </li>
                        <li>
                            <div className='mob_wifi_battery_icon'>
                                <img
                                    alt=""
                                    src={`${import.meta.env.VITE_URL_PATH}/assets/icons/wifi_icon.svg`}
                                />
                            </div>
                        </li>
                        <li>
                            <div className='mob_wifi_battery_icon'>
                                <img
                                    alt=""
                                    src={`${import.meta.env.VITE_URL_PATH}/assets/icons/battery_icon.svg`}
                                />
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
        </>
    );
}

export default MobileHeaderTop;