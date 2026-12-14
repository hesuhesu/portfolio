import './customer-app-linked-badge.css';

const APP_LINKED_ICON = `${process.env.PUBLIC_URL}/assets/icons/ico_phone.svg`;

/** 고객 목록 — 모바일 앱코드 발급 고객 아이콘 배지 */
const CustomerAppLinkedBadge = () => (
  <span
    className="customer-app-linked-badge"
    title="앱 연동사용자"
    aria-label="앱 연동사용자"
  >
    <img
      className="customer-app-linked-badge__icon"
      src={APP_LINKED_ICON}
      alt=""
      aria-hidden
    />
  </span>
);

export default CustomerAppLinkedBadge;
