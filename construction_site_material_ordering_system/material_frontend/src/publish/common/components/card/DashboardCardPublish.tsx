const DashboardCardPublish = ({
  color = 'grey',
  mark = false,
  cardTitle,
  cardIconClass,
  count,
  unit,
}: {
  color?: 'grey' | 'orange';
  mark?: boolean;
  cardTitle?: string;
  cardIconClass?: string;
  count?: string;
  unit?: string;
}) => {
  return (
    <article className={`dash_card ${color} ${mark ? 'mark' : ''}`}>
      <p className='card_title'>{cardTitle}</p>
      <div className='flex_row_between_center'>
        <div className={`card_icon ${cardIconClass}`} />
        <span className='card_count'>
          <b>{count}</b>
          {unit}
        </span>
      </div>
    </article>
  );
};

export default DashboardCardPublish;
