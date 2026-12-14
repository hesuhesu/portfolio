function DashboardScreenTable() {
    return (
        <div className="dashboard_screen_table_main">
            <div className="dashboard_screen_table_left">
                <div className="dashboard_screen_heading pb24">
                    <h2 className="color_blue">출석률 상위 TOP5</h2>
                </div>
                <div className="dashboard_screen_table">
                    <table className="table align-middle text-center mb-0">
                        <thead className='table-light table_head'>
                            <tr className='thead_tr'>
                                <th>순위</th>
                                <th>이름</th>
                                <th>횟수</th>
                            </tr>
                        </thead>
                        <tbody className='table_body'>
                            <tr>
                                <td>1위</td>
                                <td>김재진</td>
                                <td>74 회</td>
                            </tr>
                            <tr>
                                <td>2위</td>
                                <td>최진수</td>
                                <td>66 회</td>
                            </tr>
                             <tr>
                                <td>1위</td>
                                <td>김재진</td>
                                <td>74 회</td>
                            </tr>  
                            <tr>
                                <td>2위</td>
                                <td>최진수</td>
                                <td>66 회</td>
                            </tr>
                            <tr>
                                <td>2위</td>
                                <td>최진수</td>
                                <td>66 회</td>
                            </tr>   
                        </tbody> 
                    </table>
                </div>
            </div>
            <div className="dashboard_screen_table_right">
                <div className="dashboard_screen_heading pb24">
                    <h2 className="color_red">출석률 하위 TOP5</h2>
                </div>
                 <div className="dashboard_screen_table">
                    <table className="table align-middle text-center mb-0">
                        <thead className='table-light table_head'>
                            <tr className='thead_tr'>
                                <th>순위</th>
                                <th>이름</th>
                                <th>횟수</th>
                            </tr>
                        </thead>
                        <tbody className='table_body'>
                            <tr>
                                <td>160위</td>
                                <td>김재진</td>
                                <td>5 회</td>
                            </tr>
                            <tr>
                                <td>159위</td>
                                <td>최진수</td>
                                <td>6 회</td>
                            </tr>
                             <tr>
                                <td>158위</td>
                                <td>김재진</td>
                                <td>8 회</td>
                            </tr>  
                            <tr>
                                <td>157위</td>
                                <td>최진수</td>
                                <td>10 회</td>
                            </tr>
                            <tr>
                                <td>156위</td>
                                <td>최진수</td>
                                <td>12 회</td>
                            </tr>   
                        </tbody> 
                    </table>
                </div>
            </div>
        </div>
    )
}

export default DashboardScreenTable;