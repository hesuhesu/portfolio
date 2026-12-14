import { chatbotPublishIconUrl } from './chatbotPublishUtils';

interface ChatModalPublishProps {
  isOpen?: boolean;
  closeBtnOnClick?: () => void;
  onConfirm?: () => void;
}

/** 챗봇 패널 내부 확인 모달 (종료 등) */
const ChatModalPublish = ({
  isOpen,
  closeBtnOnClick,
  onConfirm,
}: ChatModalPublishProps) => {
  if (!isOpen) return null;

  return (
    <div className='chatbot_modal_wrapper'>
      <div className='modal_content'>
        <button
          type='button'
          className='modal_closebtn'
          onClick={closeBtnOnClick}
          aria-label='모달 닫기'
        >
          <img
            src={chatbotPublishIconUrl('chatbot-chat-closed.svg')}
            alt='닫기'
          />
        </button>
        <p>AI 챗봇 상담을 종료하시겠습니까?</p>
        <div className='modal_btn_wrap'>
          <button
            type='button'
            className='cancel_btn color2'
            onClick={closeBtnOnClick}
          >
            취소
          </button>
          <button type='button' className='confirm_btn color1' onClick={onConfirm}>
            확인
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatModalPublish;
