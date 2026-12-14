interface ChatSendMsgPublishProps {
  sendText?: string;
  sendTime?: string;
}

/** 사용자 발신 메시지 버블 */
const ChatSendMsgPublish = ({
  sendText = '',
  sendTime = '',
}: ChatSendMsgPublishProps) => (
  <div className='msg_wrap send_msg_wrapper'>
    <div className='send_msg'>
      <p className='msg_text'>{sendText}</p>
    </div>
    <span className='msg_time'>{sendTime}</span>
  </div>
);

export default ChatSendMsgPublish;
