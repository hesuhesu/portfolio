import React, { useEffect, useRef, useState } from 'react';

interface TableFilterPopupPublish1Props {
  isOpen: boolean;
  onClose: () => void;
  position: { top: number; left: number };
}

const TableFilterPopupPublish2: React.FC<TableFilterPopupPublish1Props> = ({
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
        <input type='text' className='my_input' />
      </main>
    </div>
  );
};

export default TableFilterPopupPublish2;
