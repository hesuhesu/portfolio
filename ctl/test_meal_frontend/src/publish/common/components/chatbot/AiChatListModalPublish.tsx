import { useEffect } from 'react';
import AiChatListPublish from './AiChatListPublish';

interface AiChatListModalPublishProps {
  onClose: () => void;
}

/** AI 챗봇 — 중앙 모달 오버레이 */
const AiChatListModalPublish = ({ onClose }: AiChatListModalPublishProps) => {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <div
      className='chatbot_publish_modal_overlay'
      role='presentation'
      onClick={onClose}
    >
      <div
        className='chatbot_publish_modal_panel'
        role='dialog'
        aria-modal='true'
        aria-label='AI 챗봇'
        onClick={(event) => event.stopPropagation()}
      >
        <AiChatListPublish onClose={onClose} />
      </div>
    </div>
  );
};

export default AiChatListModalPublish;
