function DashboardScreenTable({ c }) {
  return (
    <div className="dashboard_screen_table_main">
      <div className="dashboard_screen_table_left">
        <div className="dashboard_screen_heading pb24">
          <h2 className="color_blue">출석률 상위 TOP5</h2>
        </div>
        <div className="dashboard_screen_table">
          <table className="table align-middle text-center mb-0">
            <thead className="table-light table_head">
              <tr className="thead_tr">
                <th>순위</th>
                <th>이름</th>
                <th>횟수</th>
              </tr>
            </thead>
            <tbody className="table_body">
              <tr>
                <td>{c?.length > 0 ? '1위' : '-'}</td>
                <td>{c?.length > 0 ? c?.[0]?.GYM_USER_NAME : '-'}</td>
                <td>{c?.length > 0 ? c?.[0]?.ATT_COUNT + ' 회' : '-'}</td>
              </tr>
              <tr>
                <td>{c?.length > 1 ? '2위' : '-'}</td>
                <td>{c?.length > 1 ? c?.[1]?.GYM_USER_NAME : '-'}</td>
                <td>{c?.length > 1 ? c?.[1]?.ATT_COUNT + ' 회' : '-'}</td>
              </tr>
              <tr>
                <td>{c?.length > 2 ? '3위' : '-'}</td>
                <td>{c?.length > 2 ? c?.[2]?.GYM_USER_NAME : '-'}</td>
                <td>{c?.length > 2 ? c?.[2]?.ATT_COUNT + ' 회' : '-'}</td>
              </tr>
              <tr>
                <td>{c?.length > 3 ? '4위' : '-'}</td>
                <td>{c?.length > 3 ? c?.[3]?.GYM_USER_NAME : '-'}</td>
                <td>{c?.length > 3 ? c?.[3]?.ATT_COUNT + ' 회' : '-'}</td>
              </tr>
              <tr>
                <td>{c?.length > 4 ? '5위' : '-'}</td>
                <td>{c?.length > 4 ? c?.[4]?.GYM_USER_NAME : '-'}</td>
                <td>{c?.length > 4 ? c?.[4]?.ATT_COUNT + ' 회' : '-'}</td>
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
            <thead className="table-light table_head">
              <tr className="thead_tr">
                <th>순위</th>
                <th>이름</th>
                <th>횟수</th>
              </tr>
            </thead>
            <tbody className="table_body">
              <tr>
                <td>{c?.length > 0 ? c?.length + '위' : '-'}</td>
                <td>
                  {c?.length > 0 ? c?.[c?.length - 1]?.GYM_USER_NAME : '-'}
                </td>
                <td>
                  {c?.length > 0 ? c?.[c?.length - 1]?.ATT_COUNT + ' 회' : '-'}
                </td>
              </tr>
              <tr>
                <td>{c?.length > 1 ? c?.length - 1 + '위' : '-'}</td>
                <td>
                  {c?.length > 1 ? c?.[c?.length - 2]?.GYM_USER_NAME : '-'}
                </td>
                <td>
                  {c?.length > 1 ? c?.[c?.length - 2]?.ATT_COUNT + ' 회' : '-'}
                </td>
              </tr>
              <tr>
                <td>{c?.length > 2 ? c?.length - 2 + '위' : '-'}</td>
                <td>
                  {c?.length > 2 ? c?.[c?.length - 3]?.GYM_USER_NAME : '-'}
                </td>
                <td>
                  {c?.length > 2 ? c?.[c?.length - 3]?.ATT_COUNT + ' 회' : '-'}
                </td>
              </tr>
              <tr>
                <td>{c?.length > 3 ? c?.length - 3 + '위' : '-'}</td>
                <td>
                  {c?.length > 3 ? c?.[c?.length - 4]?.GYM_USER_NAME : '-'}
                </td>
                <td>
                  {c?.length > 3 ? c?.[c?.length - 4]?.ATT_COUNT + ' 회' : '-'}
                </td>
              </tr>
              <tr>
                <td>{c?.length > 4 ? c?.length - 4 + '위' : '-'}</td>
                <td>
                  {c?.length > 4 ? c?.[c?.length - 5]?.GYM_USER_NAME : '-'}
                </td>
                <td>
                  {c?.length > 4 ? c?.[c?.length - 5]?.ATT_COUNT + ' 회' : '-'}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default DashboardScreenTable;
