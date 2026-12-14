import CustomerAppLinkedBadge from './CustomerAppLinkedBadge';
import './customer-app-linked-badge.css';

/** 고객명 + 앱 연동 배지(앱코드 있을 때만) */
const CustomerNameWithAppBadge = ({
  name,
  hasMoAppCode,
}: {
  name: string;
  hasMoAppCode?: boolean | null;
}) => (
  <span className="customer-name-with-app-badge">
    <span>{name}</span>
    {hasMoAppCode ? <CustomerAppLinkedBadge /> : null}
  </span>
);

export default CustomerNameWithAppBadge;
