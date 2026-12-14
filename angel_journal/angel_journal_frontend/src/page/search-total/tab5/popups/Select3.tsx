import { useAtomValue } from 'jotai';
import { useState } from 'react';
import { scInfo } from '../../../../common/state';
import DraggableWrapper from '../../../../common/wrapper/DraggableWrapper';
import { GetCommcodeForm } from '../../../../interface/commcode';

const Select3 = ({
  onClose,
  position,
  setCodeType,
}: {
  onClose: ({
    mode,
    pos,
  }: {
    mode: number;
    pos: { x: number; y: number };
  }) => void;
  position: { x: number; y: number };
  setCodeType: React.Dispatch<React.SetStateAction<string>>;
}) => {
  const sc = useAtomValue(scInfo);

  const [keyword, setKeyword] = useState<string>('');
  const [searchResults, setSearchResults] = useState<string>('');

  const clampPosition = (pos: { x: number; y: number }) => {
    const POPUP_WIDTH = 350;
    const POPUP_HEIGHT = 400; // 대략값 (스크롤 영역 포함해서 넉넉하게)

    const padding = 8;

    const maxX = window.innerWidth - POPUP_WIDTH - padding;
    const maxY = window.innerHeight - POPUP_HEIGHT - padding;

    return {
      x: Math.max(padding, Math.min(pos.x, maxX)),
      y: Math.max(padding, Math.min(pos.y, maxY)),
    };
  };

  const [pos, setPos] = useState(() => clampPosition(position));

  const handleClickItem = (item: GetCommcodeForm) => {
    setCodeType(item.code);
    onClose({ mode: 2, pos: { x: pos.x, y: pos.y } });
  };

  return (
    <>
      <DraggableWrapper
        position={pos}
        onPositionChange={setPos}
        style={{ width: 410 }}
        cancel='input, button' // ✅ input, button 클릭 시 드래그 안됨
      >
        <div className='popup_wrap ver3'>
          <header className='popup_header'>
            <div className='input_btn_group popup_input_group'>
              <input
                type='text'
                className='my_input'
                placeholder='검색할 증상을 입력해주세요.'
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    setSearchResults(keyword); // 엔터 눌렀을 때 검색
                  }
                }}
              />
              {/* <button
                className='input_btn color2'
                onClick={() => setSearchResults(keyword)}
              >
                검색
              </button> */}
            </div>

            <button
              className='popup_closed'
              onClick={() => onClose({ mode: 1, pos: { x: pos.x, y: pos.y } })}
            >
              <img
                alt='closed icon'
                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/popup_closed-icon2.svg`}
                className=''
              />
            </button>
          </header>
          <main className='popup_body'>
            <div className='popup-scroll-container'>
              <div className='grid-container2'>
                {/* <button className='item active'>
                  <div className='body'>외상</div>
                </button> */}
                {sc?.map((item) => {
                  if (keyword === '') {
                  } else if (!item?.codeValue?.includes(keyword)) return null;

                  if (
                    item.code === 'A' ||
                    item.code === 'H' ||
                    item.code === 'G'
                  ) {
                    return (
                      <button
                        // className={`item ${item === select && 'active'}`}
                        className='item'
                        onClick={() => handleClickItem(item)}
                      >
                        <div className='body'>{item.codeValue}</div>
                      </button>
                    );
                  } else if (item.code === 'J') {
                    return (
                      <button
                        className='item'
                        onClick={() => handleClickItem(item)}
                      >
                        <div className='tooth'>{item.codeValue}</div>
                      </button>
                    );
                  }
                  return (
                    <button
                      className='item'
                      onClick={() => handleClickItem(item)}
                    >
                      <div>{item.codeValue}</div>
                    </button>
                  );
                })}
              </div>
            </div>
          </main>
        </div>
      </DraggableWrapper>
    </>
  );
};

export default Select3;
