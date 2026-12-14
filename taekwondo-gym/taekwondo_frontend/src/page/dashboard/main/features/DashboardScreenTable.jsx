import { useTranslation } from 'react-i18next';

function DashboardScreenTable({ c }) {

  const { t, i18n } = useTranslation();

  function getOrdinal(n) {
    const s=["th","st","nd","rd"], v=n%100;
    return s[(v-20)%10] || s[v] || s[0];
  }

  return (
    <div className="dashboard_screen_table_main">
      <div className="dashboard_screen_table_left">
        <div className="dashboard_screen_heading pb24">
          <h2 className="color_blue"> {t('top5AttRate')} </h2>
        </div>
        <div className="dashboard_screen_table">
          <table className="table align-middle text-center mb-0">
            <thead className="table-light table_head">
              <tr className="thead_tr">
                <th> {t('rank')} </th>
                {/* 성, 이름 으로 바뀌면 어떻게 처리할지 정해야한다. */}
                <th> {t('firstNameLabel')} </th>
                <th> {t('count')} </th>
              </tr>
            </thead>
            <tbody className="table_body">
              {Array.from({ length: 5 }).map((_, index) => (
                <tr key={index}>
                  <td>{c?.length > index ? t('ranking', {count : index + 1, ordinal: i18n.language === "en" ? getOrdinal(index + 1) : ""}) : '-'}</td>
                  <td>{c?.length > index ? c[index]?.GYM_USER_NAME : '-'}</td>
                  <td>{c?.length > index ? `${c[index]?.ATT_COUNT} ${t('days')}` : '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="dashboard_screen_table_right">
        <div className="dashboard_screen_heading pb24">
          <h2 className="color_red"> {t('bottom5AttRate')} </h2>
        </div>
        <div className="dashboard_screen_table">
          <table className="table align-middle text-center mb-0">
            <thead className="table-light table_head">
              <tr className="thead_tr">
                <th> {t('rank')} </th>
                <th> {t('firstNameLabel')} </th>
                <th> {t('count')} </th>
              </tr>
            </thead>
            <tbody className="table_body">
              {Array.from({ length: 5 }).map((_, index) => {
                const rankIndex = c?.length - 1 - index;
                return (
                  <tr key={index}>
                    <td>{c?.length > index ? t("ranking", { count: c?.length - index, ordinal: i18n.language === "en" ? getOrdinal(c?.length - index) : "" }) : '-'}</td>
                    <td>{c?.length > index ? c?.[rankIndex]?.GYM_USER_NAME : '-'}</td>
                    <td>{c?.length > index ? `${c?.[rankIndex]?.ATT_COUNT} ${t("days")}` : '-'}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default DashboardScreenTable;
