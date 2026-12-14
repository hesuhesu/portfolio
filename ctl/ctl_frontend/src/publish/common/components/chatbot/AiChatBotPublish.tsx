/**
 * @file AI 챗봇 — 대화 화면 퍼블리싱
 * @description 질의 유형별 시나리오 메시지 렌더
 */
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ChatScenarioType,
  getChatScenarioMessages,
} from './chatbotScenarioPublish';
import { chatbotPublishIconUrl } from './chatbotPublishUtils';
import ChatBotHeaderPublish from './ChatBotHeaderPublish';
import ChatModalPublish from './ChatModalPublish';
import ChatReceiveMsgPublish from './ChatReceiveMsgPublish';
import ChatSendMsgPublish from './ChatSendMsgPublish';

interface AiChatBotPublishProps {
  scenarioType: ChatScenarioType;
  onBack: () => void;
  onClosePanel: () => void;
}

/** 채팅방 상세(대화) 패널 */
const AiChatBotPublish = ({
  scenarioType,
  onBack,
  onClosePanel,
}: AiChatBotPublishProps) => {
  const [exitModalOpen, setExitModalOpen] = useState(false);
  const [portalContainer, setPortalContainer] = useState<HTMLElement | null>(
    null,
  );
  const [message, setMessage] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const scenarioMessages = getChatScenarioMessages(scenarioType);

  useEffect(() => {
    const wrapper = document.querySelector(
      '.chatbot_publish_modal_panel .chatbot_wrapper',
    );
    if (!wrapper) return;

    const container = document.createElement('div');
    container.className = 'modal-portal-container';
    wrapper.appendChild(container);
    setPortalContainer(container);

    return () => {
      wrapper.removeChild(container);
    };
  }, []);

  const adjustTextareaHeight = () => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    textarea.style.height = '36px';
    textarea.style.height = `${Math.min(textarea.scrollHeight, 120)}px`;
  };

  const handleMessageChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setMessage(event.target.value);
    adjustTextareaHeight();
  };

  return (
    <>
      {portalContainer &&
        exitModalOpen &&
        createPortal(
          <ChatModalPublish
            isOpen
            closeBtnOnClick={() => setExitModalOpen(false)}
            onConfirm={() => {
              setExitModalOpen(false);
              onClosePanel();
            }}
          />,
          portalContainer,
        )}

      <div className='chatbot_wrapper'>
        <ChatBotHeaderPublish
          showLeftBtn
          showRightBtn
          headerBackBtn={onBack}
          headerCloseBtn={() => setExitModalOpen(true)}
        />

        <div className='chatting_msg_wrapper'>
          <div className='chat_date'>
            <p>오늘</p>
          </div>
          {scenarioMessages.map((item, index) =>
            item.type === 'send' ? (
              <ChatSendMsgPublish
                key={`send-${index}`}
                sendText={item.text}
                sendTime={item.time}
              />
            ) : (
              <ChatReceiveMsgPublish
                key={`receive-${index}`}
                receiveText={item.text}
                receiveTime={item.time}
                showSendName={item.showSendName ?? true}
                variant={item.variant}
              />
            ),
          )}
        </div>

        <div className='chat_send_input'>
          <div className='inputbox_wrapper'>
            <textarea
              ref={textareaRef}
              placeholder='검증 결과, 업체 룰, 위험도 등급을 질문해 주세요.'
              value={message}
              onChange={handleMessageChange}
            />
            <div className='btns_wrap'>
              <button type='button' aria-label='전송'>
                <img
                  src={chatbotPublishIconUrl('chat_send_icon.svg')}
                  alt='전송'
                />
              </button>
              <button type='button' aria-label='파일 첨부'>
                <img
                  src={chatbotPublishIconUrl('chat_file_icon.svg')}
                  alt='파일'
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AiChatBotPublish;
