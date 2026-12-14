import { useAtomValue } from 'jotai';
import { useState } from 'react';
import { scInfo } from '../../../../common/state';
import DraggableWrapper from '../../../../common/wrapper/DraggableWrapper';
import { GetCommcodeForm } from '../../../../interface/commcode';
import { setY } from '../../../../common/utils/setY';

const Select3 = ({
  onClose,
  position,
  data,
  onSelect,
}: {
  onClose: () => void;
  position: { x: number; y: number };
  data: Partial<any>;
  onSelect: (
    rowMid: number,
    updatedFields: Partial<any>,
    selectNumber: number,
    pos: { x: number; y: number },
  ) => void;
}) => {
  const sc = useAtomValue(scInfo);

  const [keyword, setKeyword] = useState<string>('');
  const [searchResults, setSearchResults] = useState<string>('');

  const [pos, setPos] = useState<{ x: number; y: number }>({
    x: position.x,
    y: setY(position.y, 315),
  });

  const handleClickItem = (item: GetCommcodeForm) => {
    if (data?.mid !== undefined) {
      onSelect(
        data.mid,
        { selectSymptom: item.codeValue, selectSymptomCategoryCode: item.code },
        3,
        {
          x: pos.x,
          y: pos.y,
        },
      );
    }
    onClose();
  };

  return (
    <>
      <DraggableWrapper
        position={pos}
        onPositionChange={setPos}
        style={{ width: 410 }}
        cancel='input, button' // ✅ input, button 클릭 시 드래그 안됨
      >
        <div className='popup_wrap ver3 fade-in-1'>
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

            <button className='popup_closed' onClick={onClose}>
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
