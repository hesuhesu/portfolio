import { chatbotPublishIconUrl } from './chatbotPublishUtils';

interface ChatBotHeaderPublishProps {
  showRightBtn?: boolean;
  showLeftBtn?: boolean;
  headerCloseBtn?: () => void;
  headerBackBtn?: () => void;
}

/** 챗봇 패널 상단 헤더 */
const ChatBotHeaderPublish = ({
  showRightBtn = false,
  showLeftBtn = false,
  headerCloseBtn,
  headerBackBtn,
}: ChatBotHeaderPublishProps) => {
  return (
    <div className='chatbot_header'>
      <div className='header_content_wrapper'>
        {showLeftBtn && (
          <button
            type='button'
            className='chat_btn_left'
            onClick={headerBackBtn}
            aria-label='목록으로'
          >
            <img
              src={chatbotPublishIconUrl('ico_prev.svg')}
              alt='뒤로'
              height={20}
            />
          </button>
        )}
        <div className='header_name_wrap'>
          <div className='header_icon' />
          <h2>AI 챗봇</h2>
        </div>
        {showRightBtn && (
          <button
            type='button'
            className='chat_btn_right'
            onClick={headerCloseBtn}
            aria-label='닫기'
          >
            <img
              src={chatbotPublishIconUrl('chatbot-chat-closed.svg')}
              alt='닫기'
            />
          </button>
        )}
      </div>
    </div>
  );
};

export default ChatBotHeaderPublish;
