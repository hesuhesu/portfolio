import Audiogram from './Audiogram';
import SmsSend from './features/SmsSend';
import Picture from './features/Picture';
import { GetCustomerCustomerIdForm } from '../left/default/interface';
import EarPicture from './features/EarPicture';

export default function DetailRight({
  getCustomerCustomerId,
  editMode,
}: {
  getCustomerCustomerId: GetCustomerCustomerIdForm;
  editMode: boolean;
}) {
  return (
    <>
      <div
        className="custinq_sidebar"
        style={{
          opacity: editMode ? 0.5 : 1,
          pointerEvents: editMode ? 'none' : 'auto',
          userSelect: editMode ? 'none' : 'auto', // 드래그 방지
        }}
      >
        <Audiogram editMode={editMode} />
        <EarPicture data={getCustomerCustomerId} editMode={editMode} />
        <Picture data={getCustomerCustomerId} editMode={editMode} />
        <SmsSend data={getCustomerCustomerId} />
      </div>
    </>
  );
}
