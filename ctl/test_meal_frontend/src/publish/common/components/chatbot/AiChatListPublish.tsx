/**
 * @file AI 챗봇 — 채팅방 목록 퍼블리싱
 * @description 주요 질문 4유형 대화방 + 추가·삭제
 */
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import AiChatBotPublish from './AiChatBotPublish';
import {
  ChatRoomPublishItem,
  getNewChatRoomPreview,
  INITIAL_CHAT_SCENARIO_ROOMS,
} from './chatbotScenarioPublish';
import { chatbotPublishIconUrl } from './chatbotPublishUtils';
import ChatBotHeaderPublish from './ChatBotHeaderPublish';
import ChatDeleteModalPublish from './ChatDeleteModalPublish';
import ChatLoadingSpinnerPublish from './ChatLoadingSpinnerPublish';
import ChatModalPublish from './ChatModalPublish';

interface AiChatListPublishProps {
  onClose: () => void;
}

/** 채팅방 목록 — 유형별 시나리오 진입·추가·삭제 */
const AiChatListPublish = ({ onClose }: AiChatListPublishProps) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const nextIdRef = useRef(INITIAL_CHAT_SCENARIO_ROOMS.length + 1);
  const [portalContainer, setPortalContainer] = useState<HTMLElement | null>(
    null,
  );

  const [chatRooms, setChatRooms] = useState<ChatRoomPublishItem[]>(
    INITIAL_CHAT_SCENARIO_ROOMS,
  );
  const [activeChatId, setActiveChatId] = useState<number | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<ChatRoomPublishItem | null>(
    null,
  );
  const [closeModalOpen, setCloseModalOpen] = useState(false);
  const [isAdding, setIsAdding] = useState(false);

  const activeRoom = chatRooms.find((room) => room.id === activeChatId);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const container = document.createElement('div');
    container.className = 'modal-portal-container';
    wrapper.appendChild(container);
    setPortalContainer(container);

    return () => {
      wrapper.removeChild(container);
    };
  }, [activeChatId]);

  const handleAddChatRoom = () => {
    if (isAdding) return;

    setIsAdding(true);
    window.setTimeout(() => {
      const newId = nextIdRef.current;
      nextIdRef.current += 1;
      const preview = getNewChatRoomPreview();

      setChatRooms((prev) => [
        {
          id: newId,
          name: 'AI 챗봇',
          scenarioType: 'generic',
          ...preview,
        },
        ...prev,
      ]);
      setActiveChatId(newId);
      setIsAdding(false);
    }, 400);
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;

    setChatRooms((prev) =>
      prev.filter((room) => room.id !== deleteTarget.id),
    );
    if (activeChatId === deleteTarget.id) {
      setActiveChatId(null);
    }
    setDeleteTarget(null);
  };

  if (activeChatId !== null && activeRoom) {
    return (
      <AiChatBotPublish
        scenarioType={activeRoom.scenarioType}
        onBack={() => setActiveChatId(null)}
        onClosePanel={onClose}
      />
    );
  }

  return (
    <>
      {portalContainer &&
        closeModalOpen &&
        createPortal(
          <ChatModalPublish
            isOpen
            closeBtnOnClick={() => setCloseModalOpen(false)}
            onConfirm={() => {
              setCloseModalOpen(false);
              onClose();
            }}
          />,
          portalContainer,
        )}
      {portalContainer &&
        deleteTarget &&
        createPortal(
          <ChatDeleteModalPublish
            isOpen
            closeBtnOnClick={() => setDeleteTarget(null)}
            onConfirm={handleConfirmDelete}
          />,
          portalContainer,
        )}

      <div ref={wrapperRef} className='chatbot_wrapper'>
        {isAdding && (
          <div className='chat_spinner_overlay'>
            <ChatLoadingSpinnerPublish />
          </div>
        )}

        <ChatBotHeaderPublish
          showRightBtn
          headerCloseBtn={() => setCloseModalOpen(true)}
        />

        <div className='chatbot_list'>
          {chatRooms.length === 0 ? (
            <div className='chat_before_list'>
              <img
                src={chatbotPublishIconUrl('ico_chat_nodata.svg')}
                alt='채팅 목록 없음'
              />
              <p className='t-center lh-140 pb-50px'>
                채팅중인 목록이 없습니다.
                <br />
                하단의 <span className='point'>새 문의하기</span> 버튼을 통해 AI
                상담을 시작해 주세요.
              </p>
            </div>
          ) : (
            <>
              <div className='chat_list_header'>
                <h3 className='chat_list_title'>채팅방 목록</h3>
                <span className='chat_list_count'>총 {chatRooms.length}개</span>
              </div>

              <div className='chatbot_list_content'>
                <div className='chat_list'>
                  <ul className='chat_list_ul'>
                    {chatRooms.map((room) => (
                      <li
                        key={room.id}
                        className='chat_list_li'
                        onClick={() => setActiveChatId(room.id)}
                      >
                        <div className='chatbot_profile_img' />
                        <div className='list_right_sec'>
                          <div className='right_top'>
                            <span className='chatbot_name'>{room.name}</span>
                            <span className='chatbot_time'>{room.time}</span>
                          </div>
                          <p className='chat_msg'>{room.message}</p>
                        </div>
                        <button
                          type='button'
                          className='list_hover_btn'
                          onClick={(event) => {
                            event.stopPropagation();
                            setDeleteTarget(room);
                          }}
                          aria-label='채팅방 삭제'
                        >
                          <img
                            src={chatbotPublishIconUrl('list_set_icon.svg')}
                            alt='설정'
                          />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </>
          )}
        </div>

        <button
          type='button'
          className='chat_list_btn'
          onClick={handleAddChatRoom}
          disabled={isAdding}
        >
          <span>새 문의하기</span>
          <img
            src={chatbotPublishIconUrl('chat_new_icon.svg')}
            alt='새 문의'
          />
        </button>
      </div>
    </>
  );
};

export default AiChatListPublish;
