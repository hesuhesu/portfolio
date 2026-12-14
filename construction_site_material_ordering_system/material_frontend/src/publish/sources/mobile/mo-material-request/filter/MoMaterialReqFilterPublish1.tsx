import { useEffect, useState } from 'react';
import ModalBtnPublish from '../../../../common/components/button/ModalBtnPublish';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const MoMaterialReqFilterPublish1 = ({ isOpen, onClose }: Props) => {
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
            <h3>요청팀</h3>
            <button className='filter_closed' onClick={onClose}>
              <img
                alt='closed icon'
                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/modal_closed.svg`}
                className='closed button'
              />
            </button>
          </header>
          <main className='mo_filter-main'>
            <div className='flex_row_center_wrap g-8px mb-24px'>
              <button
                className={`filter_btn ${selectedBtns.includes('btn1') ? 'active' : ''}`}
                onClick={() => handleBtnClick('btn1')}
              >
                A팀
              </button>
              <button
                className={`filter_btn ${selectedBtns.includes('btn2') ? 'active' : ''}`}
                onClick={() => handleBtnClick('btn2')}
              >
                B팀
              </button>
              <button
                className={`filter_btn ${selectedBtns.includes('btn3') ? 'active' : ''}`}
                onClick={() => handleBtnClick('btn3')}
              >
                C팀
              </button>
              <button
                className={`filter_btn ${selectedBtns.includes('btn4') ? 'active' : ''}`}
                onClick={() => handleBtnClick('btn4')}
              >
                D팀
              </button>
              <button
                className={`filter_btn ${selectedBtns.includes('btn5') ? 'active' : ''}`}
                onClick={() => handleBtnClick('btn5')}
              >
                AAAAAAAA팀
              </button>
              <button
                className={`filter_btn ${selectedBtns.includes('btn6') ? 'active' : ''}`}
                onClick={() => handleBtnClick('btn6')}
              >
                AAAA팀
              </button>
            </div>
            <ModalBtnPublish
              btnText='확인'
              className='color1'
              onClick={onClose}
            />
          </main>
        </div>
      </div>
    </>
  );
};

export default MoMaterialReqFilterPublish1;
