import ClaimTimelineCard from './ClaimTimelineCard';

type ClaimCardStatus = 'pending' | 'active' | 'done';

interface ClaimCard {
  id: number;
  date?: string;
  status: ClaimCardStatus;
  title: string;
  subtitle: string;
}

interface Props {
  cards: ClaimCard[];
}

const ClaimTimeline = ({ cards }: Props) => {
  return (
    <div className="claim_timeline">
      {cards.map((card, idx) => (
        <ClaimTimelineCard
          key={card.id}
          card={card}
          isLast={idx === cards.length - 1}
        />
      ))}
    </div>
  );
};

export default ClaimTimeline;
