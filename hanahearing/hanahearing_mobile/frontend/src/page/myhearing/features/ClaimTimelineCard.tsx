type ClaimCardStatus = 'pending' | 'active' | 'done';

interface ClaimCard {
  id: number;
  date?: string;
  status: ClaimCardStatus;
  title: string;
  subtitle: string;
}

interface Props {
  card: ClaimCard;
  isLast: boolean;
}

const STATUS_LABEL: Record<ClaimCardStatus, string> = {
  pending: '미진행',
  active: '진행 중',
  done: '완료',
};

const ClaimCardIcon = ({ status }: { status: ClaimCardStatus }) => {
  if (status === 'done') {
    return (
      <div className="claim_icon claim_icon--done">
        <svg
          width="11"
          height="9"
          viewBox="0 0 11 9"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0.833008 4.16634L4.38856 7.49967L9.99967 0.833008"
            stroke="white"
            strokeWidth="1.66667"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    );
  }
  if (status === 'active') {
    return <div className="claim_icon claim_icon--active" />;
  }
  return <div className="claim_icon claim_icon--pending" />;
};

const ClaimTimelineCard = ({ card, isLast }: Props) => {
  return (
    <div className="claim_row">
      <div className="claim_icon_col">
        <ClaimCardIcon status={card.status} />
        {!isLast && (
          <div className={`claim_connector claim_connector--${card.status}`} />
        )}
      </div>

      <div className={`claim_wrap${isLast ? ' claim_wrap--last' : ''}`}>
        <div className="claim_header">
          <span className="claim_date">{card.date ?? '예정'}</span>
          <span className={`claim_badge claim_badge--${card.status}`}>
            {STATUS_LABEL[card.status]}
          </span>
        </div>
        <h4 className={`claim_title claim_title--${card.status}`}>
          {card.title}
        </h4>
        <p className="claim_subtitle">{card.subtitle}</p>
      </div>
    </div>
  );
};

export default ClaimTimelineCard;
