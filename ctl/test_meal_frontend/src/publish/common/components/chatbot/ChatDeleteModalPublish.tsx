import { chatbotPublishIconUrl } from './chatbotPublishUtils';

interface ChatDeleteModalPublishProps {
  isOpen: boolean;
  closeBtnOnClick?: () => void;
  onConfirm?: () => void;
}

/** 채팅방 삭제 확인 모달 */
const ChatDeleteModalPublish = ({
  isOpen,
  closeBtnOnClick,
  onConfirm,
}: ChatDeleteModalPublishProps) => {
  if (!isOpen) return null;

  return (
    <div className='chatbot_modal_wrapper'>
      <div className='modal_content'>
        <button
          type='button'
          className='modal_closebtn'
          onClick={closeBtnOnClick}
          aria-label='닫기'
        >
          <img
            src={chatbotPublishIconUrl('chatbot-chat-closed.svg')}
            alt='닫기'
          />
        </button>
        <p>AI 챗봇 대화방을 삭제하시겠습니까?</p>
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

export default ChatDeleteModalPublish;
