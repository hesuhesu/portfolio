import ChatLoadingSpinnerPublish from './ChatLoadingSpinnerPublish';

interface ChatReceiveMsgPublishProps {
  showSendName?: boolean;
  isLoading?: boolean;
  receiveText?: string;
  receiveTime?: string;
  /** 범위 외 거부 답변 등 강조 버블 */
  variant?: 'default' | 'refusal';
}

/** AI 수신 메시지 버블 */
const ChatReceiveMsgPublish = ({
  showSendName = true,
  isLoading = false,
  receiveText = '',
  receiveTime = '',
  variant = 'default',
}: ChatReceiveMsgPublishProps) => (
  <div className='msg_wrap'>
    {showSendName && (
      <div className='receive_name_wrapper'>
        <div className='receiver_profile_img' />
        <span className='receiver_name'>AI 챗봇</span>
      </div>
    )}
    {isLoading ? (
      <ChatLoadingSpinnerPublish />
    ) : (
      <div className='msg_wrapper'>
        <div
          className={`receive_msg ${variant === 'refusal' ? 'receive_msg--refusal' : ''}`}
        >
          <p className='msg_text'>{receiveText}</p>
        </div>
        <span className='msg_time'>{receiveTime}</span>
      </div>
    )}
  </div>
);

export default ChatReceiveMsgPublish;
