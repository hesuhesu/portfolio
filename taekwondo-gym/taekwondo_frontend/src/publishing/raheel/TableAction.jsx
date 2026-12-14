import React from 'react';

function TableAction() {
    return (
        <div className='table_action'>
            <div className="flex align-items-center justify-content-between">
                <div className="flex align-items-center gap-2">
                    <div className="table_action_btn width_127">
                        <span className='color_gray fw-700 line_height d-block'>액셀 양식 받기</span>
                    </div>
                    <div className="table_action_btn width_141">
                        <span className='color_gray fw-700 line_height d-block'>수련생 일괄 등록</span>
                    </div>
                </div>
                <div>
                    <button className="all_btn blue_btn">
                        수련생 등록
                    </button>
                </div>
            </div>
        </div>
    )
}

export default TableAction;