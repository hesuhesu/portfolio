import React, { useEffect, useRef, useState } from 'react';

interface TableFilterPopupPublish1Props {
  isOpen: boolean;
  onClose: () => void;
  position: { top: number; left: number };
}

const TableFilterPopupPublish1: React.FC<TableFilterPopupPublish1Props> = ({
  isOpen,
  onClose,
  position,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const popupRef = useRef<HTMLDivElement>(null);

  // 드래그 시작
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    if (popupRef.current) {
      const rect = popupRef.current.getBoundingClientRect();
      setDragOffset({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    }
  };

  // 드래그 중
  const handleMouseMove = (e: MouseEvent) => {
    if (isDragging && popupRef.current) {
      const newX = e.clientX - dragOffset.x;
      const newY = e.clientY - dragOffset.y;

      popupRef.current.style.left = `${newX}px`;
      popupRef.current.style.top = `${newY}px`;
    }
  };

  // 드래그 종료
  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, dragOffset]);

  if (!isOpen) return null;

  return (
    <div
      className='table_filter_wrap'
      style={{
        position: 'fixed',
        top: position.top,
        left: position.left,
      }}
      ref={popupRef}
      onMouseDown={handleMouseDown}
    >
      <header className='filter_header'>
        <div className='filter_icon' />
        <button className='closed' onClick={onClose} />
      </header>
      <main className='filter_contents'>
        <div className='sc_input_wrap mb-16px'>
          <input
            type='text'
            className='my_input search_input'
            placeholder='검색어'
          />
          <button className='search-btn-icon' />
        </div>
        <label htmlFor='total_check' className='checkbox_wrap mb-20px'>
          <input type='checkbox' id='total_check' className='my_checkbox' />
          <b>전체</b>
        </label>

        <ul className='filter_check_list_wrap'>
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map((item) => (
            <li key={item}>
              <label htmlFor={`ck${item + 1}`} className='checkbox_wrap'>
                <input
                  type='checkbox'
                  id={`ck${item + 1}`}
                  className='my_checkbox'
                />
                <span>내용{item + 1}</span>
              </label>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
};

export default TableFilterPopupPublish1;
