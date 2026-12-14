import React, { useEffect, useMemo, useRef, useState } from 'react';
import ModalBtn from '../basic/ModalBtn';

const EMPTY_VALUE = '__EMPTY__' as const;

interface TableFilterProps {
  isOpen: boolean;
  position: { top: number; left: number };
  columnKey: keyof any; // 일단 안 쓰는 중
  columnLabel?: string;
  values: (string | number)[];
  selectedValues: (string | number)[];
  onChange: (values: (string | number)[]) => void;
  onClose: () => void;
}
const FilterSlideBar: React.FC<TableFilterProps> = ({
  isOpen,
  onClose,
  position,
  columnKey,
  columnLabel,
  values,
  selectedValues,
  onChange,
}) => {
  // 크기 조절 상태
  const [width, setWidth] = useState(300);
  const [left, setLeft] = useState(position.left);
  const [isResizing, setIsResizing] = useState<'left' | 'right' | null>(null);

  const [keyword, setKeyword] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [adjustedPosition, setAdjustedPosition] = useState(position);

  const [draftValues, setDraftValues] = useState<(string | number)[]>([]);
  const dragOffset = useRef({ x: 0, y: 0 });
  const actionRef = useRef<null | 'drag' | 'resize-left' | 'resize-right'>(
    null,
  );

  const popupRef = useRef<HTMLDivElement>(null);

  const visibleValues = values;

  const filteredValues = useMemo(() => {
    if (!keyword.trim()) return visibleValues;

    return visibleValues.filter((value) =>
      String(value).toLowerCase().includes(keyword.toLowerCase()),
    );
  }, [visibleValues, keyword]);

  // useEffect(() => {
  //   const trimmed = keyword.trim().toLowerCase();

  //   // 검색어 없음 → 전체 선택 복구 (숨김 제외)
  //   if (!trimmed) {
  //     onChange(visibleValues);
  //     return;
  //   }

  //   // 검색어 있음 → 검색 결과만 선택
  //   const matched = visibleValues.filter((v) =>
  //     String(v).toLowerCase().includes(trimmed),
  //   );

  //   onChange(matched);
  // }, [keyword, visibleValues]);

  useEffect(() => {
    if (!isOpen) return;
    setDraftValues(selectedValues);
    setKeyword('');
  }, [isOpen, columnKey]);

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

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      if (!popupRef.current || !actionRef.current) return;

      const rect = popupRef.current.getBoundingClientRect();

      // ✅ DRAG
      if (actionRef.current === 'drag') {
        const newLeft = e.clientX - dragOffset.current.x;
        const newTop = e.clientY - dragOffset.current.y;

        popupRef.current.style.left = `${newLeft}px`;
        popupRef.current.style.top = `${newTop}px`;
      }

      // ✅ RIGHT RESIZE
      if (actionRef.current === 'resize-right') {
        const newWidth = e.clientX - rect.left;

        if (newWidth >= 300 && newWidth <= 750) {
          setWidth(newWidth);
        }
      }

      // ✅ LEFT RESIZE
      if (actionRef.current === 'resize-left') {
        const diff = e.clientX - rect.left;
        const newWidth = rect.width - diff;
        const newLeft = rect.left + diff;

        if (newWidth >= 300 && newWidth <= 750) {
          setWidth(newWidth);
          setLeft(newLeft);
        }
      }
    };

    const handleUp = () => {
      actionRef.current = null;
    };

    document.addEventListener('mousemove', handleMove);
    document.addEventListener('mouseup', handleUp);

    return () => {
      document.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseup', handleUp);
    };
  }, []);
  useEffect(() => {
    if (!isOpen || !popupRef.current) return;

    const rect = popupRef.current.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    let newLeft = position.left;
    let newTop = position.top;

    // 👉 오른쪽이 잘리는 경우
    if (rect.right > viewportWidth) {
      newLeft = Math.max(8, viewportWidth - rect.width - 8);
    }

    // 👉 왼쪽이 잘리는 경우 (안전 처리)
    if (newLeft < 0) {
      newLeft = 8;
    }

    // 👉 아래가 잘리는 경우 (선택)
    if (rect.bottom > viewportHeight) {
      newTop = Math.max(8, viewportHeight - rect.height - 8);
    }

    setAdjustedPosition({ top: newTop, left: newLeft });
  }, [isOpen, position]);

  // 드래그 중
  const handleMouseMove = (e: MouseEvent) => {
    if (isDragging && popupRef.current) {
      const newX = e.clientX - dragOffset.current.x;
      const newY = e.clientY - dragOffset.current.y;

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

  // const handleItemToggle = (value: string | number, checked: boolean) => {
  //   if (checked) {
  //     onChange([...selectedValues, value]);
  //   } else {
  //     onChange(selectedValues.filter((v) => v !== value));
  //   }
  // };
  const handleItemToggle = (value: string | number, checked: boolean) => {
    if (checked) {
      setDraftValues((prev) => [...prev, value]);
    } else {
      setDraftValues((prev) => prev.filter((v) => v !== value));
    }
  };

  // 숫자 포맷팅
  const formatDisplayValue = (value: string | number) => {
    if (value === EMPTY_VALUE) return '값 없음';

    const str = String(value).trim();

    if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}/.test(value)) {
      return str; // 날짜는 그대로 표시
    }
    // 숫자 형태인지 검사 (정수 / 소수 포함)
    if (!isNaN(Number(str)) && str !== '') {
      return Number(str).toLocaleString();
    }

    return maskValue(str);
  };

  const maskValue = (text: string) => {
    if (!text) return '';

    return text.length > 10 ? text.slice(0, 10) + '..' : text;
  };

  if (!isOpen) return null;

  const isAllChecked =
    filteredValues.length > 0 &&
    filteredValues.every((v) => draftValues.includes(v));

  const handleDragStart = (e: React.MouseEvent) => {
    if (!popupRef.current) return;

    // resize 중이면 drag 시작 금지
    if (actionRef.current) return;

    actionRef.current = 'drag';

    const rect = popupRef.current.getBoundingClientRect();

    dragOffset.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  // resizing logic
  const handleResizeStart = (
    e: React.MouseEvent,
    direction: 'left' | 'right',
  ) => {
    e.stopPropagation();

    if (actionRef.current) return;

    actionRef.current = direction === 'left' ? 'resize-left' : 'resize-right';
  };

  return (
    <>
      {/* <div className='mo_filter_wrap'>
        <div className='mo_filter'>
          <header className='mo_filter-header'>
            <h3>상태</h3>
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
                요청
              </button>
              <button
                className={`filter_btn ${selectedBtns.includes('btn2') ? 'active' : ''}`}
                onClick={() => handleBtnClick('btn2')}
              >
                반려
              </button>
              <button
                className={`filter_btn ${selectedBtns.includes('btn3') ? 'active' : ''}`}
                onClick={() => handleBtnClick('btn3')}
              >
                요청취소
              </button>
              <button
                className={`filter_btn ${selectedBtns.includes('btn4') ? 'active' : ''}`}
                onClick={() => handleBtnClick('btn4')}
              >
                지급완료
              </button>
            </div>
            <ModalBtn btnText='확인' className='color1' onClick={onClose} />
          </main>
        </div>
      </div> */}

      <div className='mo_filter_wrap' onClick={onClose}>
        <div className='mo_filter' onClick={(e) => e.stopPropagation()}>
          <header className='mo_filter-header'>
            <h3>{columnLabel}</h3>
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
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
              />
              <button className='search-btn-icon' />
            </div>
            <label htmlFor='total_check' className='checkbox_wrap mb-20px'>
              <input
                type='checkbox'
                className='my_checkbox'
                id='total_check'
                // onChange={(e) => {
                //   if (e.target.checked) {
                //     onChange(values); // ⭐ 진짜 전체 선택
                //   } else {
                //     onChange([]); // ⭐ 완전 해제 (0건)
                //   }
                // }}
                checked={isAllChecked}
                onChange={(e) => {
                  if (e.target.checked) {
                    setDraftValues((prev) =>
                      Array.from(new Set([...prev, ...filteredValues])),
                    );
                  } else {
                    setDraftValues((prev) =>
                      prev.filter((v) => !filteredValues.includes(v)),
                    );
                  }
                }}
              />
              <b>전체</b>
            </label>
            <div className='mo_search_btns_wrap mb-24px'>
              {/* <button
                className={`search_filter_btn ${categoryOption === 'true' ? 'active' : ''}`}
              >
                품목
              </button>
              <button
                className={`search_filter_btn ${requesterOption === 'true' ? 'active' : ''}`}
                onClick={() => selectOption('requesterOption')}
              >
                요청자
              </button>
              <button
                className={`search_filter_btn ${quantityOption === 'true' ? 'active' : ''}`}
                onClick={() => selectOption('quantityOption')}
              >
                수량
              </button>
              <button
                className={`search_filter_btn ${amountOption === 'true' ? 'active' : ''}`}
                onClick={() => selectOption('amountOption')}
              >
                금액
              </button> */}
              {filteredValues.map((value) => {
                const checked = draftValues.includes(value);

                return (
                  <button
                    className={`filter_btn ${checked ? 'active' : ''}`}
                    key={value}
                    onClick={(e) => handleItemToggle(value, !checked)}
                  >
                    <span>
                      {value === EMPTY_VALUE
                        ? '값 없음'
                        : formatDisplayValue(value)}
                    </span>
                  </button>
                );
              })}
            </div>
            <div className='flex_row g-8px justify-end'>
              {' '}
              <ModalBtn
                btnText='취소'
                className='line'
                onClick={() => {
                  setDraftValues(selectedValues);
                  onClose();
                }}
              />
              <ModalBtn
                btnText='적용'
                className='color1'
                disabled={draftValues.length === 0}
                onClick={() => {
                  const applied = draftValues.filter((v) =>
                    filteredValues.includes(v),
                  );

                  onChange(applied);
                  onClose();
                }}
              />
            </div>
          </main>
        </div>
      </div>
    </>
  );
};

export default FilterSlideBar;
