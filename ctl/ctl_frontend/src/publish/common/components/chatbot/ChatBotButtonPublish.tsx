import { chatbotPublishIconUrl } from './chatbotPublishUtils';

interface ChatBotButtonPublishProps {
  isActive?: boolean;
  chatIconClick?: () => void;
}

/** 우측 하단 고정 AI 챗봇 플로팅 버튼 */
const ChatBotButtonPublish = ({
  isActive = false,
  chatIconClick,
}: ChatBotButtonPublishProps) => {
  return (
    <div className='chatbot_btn_wrap'>
      <button
        type='button'
        className={`chatbot_icon_new ${isActive ? 'active' : ''}`}
        onClick={chatIconClick}
        aria-label={isActive ? 'AI 챗봇 닫기' : 'AI 챗봇 열기'}
      >
        <img
          src={chatbotPublishIconUrl('chatbot-icon-new.svg')}
          alt='AI 챗봇'
        />
      </button>
    </div>
  );
};

export default ChatBotButtonPublish;
