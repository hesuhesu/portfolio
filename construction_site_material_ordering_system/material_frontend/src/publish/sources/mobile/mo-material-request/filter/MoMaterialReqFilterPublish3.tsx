import { useEffect, useState } from 'react';
import ModalBtnPublish from '../../../../common/components/button/ModalBtnPublish';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const MoMaterialReqFilterPublish3 = ({ isOpen, onClose }: Props) => {
  const [selectedBtns, setSelectedBtns] = useState<string[]>([]);

  // 모달이 열릴 때 body 스크롤 막기
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }

    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  const handleBtnClick = (btn: string) => {
    setSelectedBtns((prev) => {
      if (prev.includes(btn)) {
        return prev.filter((b) => b !== btn);
      } else {
        return [...prev, btn];
      }
    });
  };

  if (!isOpen) return null;

  return (
    <>
      <div className='mo_filter_wrap'>
        <div className='mo_filter'>
          <header className='mo_filter-header'>
            <h3>검색</h3>
            <button className='filter_closed' onClick={onClose}>
              <img
                alt='closed icon'
                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/modal_closed.svg`}
                className='closed button'
              />
            </button>
          </header>
          <main className='mo_filter-main'>
            <div className='sc_input_wrap mb-24px'>
              <input
                type='text'
                className='my_input search_input'
                placeholder='검색어를 입력해주세요.'
              />
              <button className='search-btn-icon' />
            </div>
            <div className='mo_search_btns_wrap mb-24px'>
              <button
                className={`search_filter_btn ${selectedBtns.includes('btn1') ? 'active' : ''}`}
                onClick={() => handleBtnClick('btn1')}
              >
                품목
              </button>
              <button
                className={`search_filter_btn ${selectedBtns.includes('btn2') ? 'active' : ''}`}
                onClick={() => handleBtnClick('btn2')}
              >
                요청자
              </button>
              <button
                className={`search_filter_btn ${selectedBtns.includes('btn3') ? 'active' : ''}`}
                onClick={() => handleBtnClick('btn3')}
              >
                수량
              </button>
              <button
                className={`search_filter_btn ${selectedBtns.includes('btn4') ? 'active' : ''}`}
                onClick={() => handleBtnClick('btn4')}
              >
                금액
              </button>
            </div>
            <ModalBtnPublish
              btnText='확인'
              className='color1 mb-12px'
              onClick={onClose}
            />
            <ModalBtnPublish btnText='초기화' className='line reset' />
          </main>
        </div>
      </div>
    </>
  );
};

export default MoMaterialReqFilterPublish3;
