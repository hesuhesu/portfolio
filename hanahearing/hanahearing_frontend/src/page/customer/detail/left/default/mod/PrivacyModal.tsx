import { GetCustomerCustomerIdForm } from '../interface';
import PrivacyConsentModalInner from './PrivacyConsentModalInner';

/** 최초 개인정보 동의(서명) — PrivacyConsentModalInner create 모드 진입점 */
const PrivacyModal = ({
  item,
  depth,
}: {
  item: GetCustomerCustomerIdForm;
  depth: number;
}) => {
  return <PrivacyConsentModalInner mode="create" item={item} depth={depth} />;
};

export default PrivacyModal;
