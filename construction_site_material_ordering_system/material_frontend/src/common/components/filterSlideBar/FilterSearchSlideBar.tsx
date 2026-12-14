import React, { useEffect } from 'react';
import ModalBtn from '../basic/ModalBtn';

const EMPTY_VALUE = '__EMPTY__' as const;

const FilterData = {
  product: '품목',
  requester: '요청자',
  quantity: '수량',
  price: '금액',
};

const FilterPurchaseData = {
  product: '품목',
  requester: '요청자',
  quantity: '수량',
  amount: '금액',
};

interface TableFilterProps {
  isOpen: boolean;
  onClose: () => void;
  condition: string[];
  setCondition: React.Dispatch<React.SetStateAction<string[]>>;
  keyword: string;
  setKeyword: React.Dispatch<React.SetStateAction<string>>;
  type: 'purchase' | 'material';
}
const FilterSearchSlideBar: React.FC<TableFilterProps> = ({
  isOpen,
  onClose,
  condition,
  setCondition,
  keyword,
  setKeyword,
  type,
}) => {
  // 크기 조절 상태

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
    if (condition.length === 0) {
      setKeyword('');
    }
  }, [condition]);

  // const handleItemToggle = (value: string | number, checked: boolean) => {
  //   if (checked) {
  //     onChange([...selectedValues, value]);
  //   } else {
  //     onChange(selectedValues.filter((v) => v !== value));
  //   }
  // };
  const handleItemMaterialToggle = (
    key: keyof typeof FilterData,
    checked: boolean,
  ) => {
    if (checked) {
      setCondition((prev) => [...prev, key]);
    } else {
      setCondition((prev) => prev.filter((v) => v !== key));
    }
  };

  const handleItemPurchaseToggle = (
    key: keyof typeof FilterPurchaseData,
    checked: boolean,
  ) => {
    if (checked) {
      setCondition((prev) => [...prev, key]);
    } else {
      setCondition((prev) => prev.filter((v) => v !== key));
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <div className='mo_filter_wrap' onClick={onClose}>
        <div className='mo_filter' onClick={(e) => e.stopPropagation()}>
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
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                disabled={condition.length === 0}
              />
              <button className='search-btn-icon' />
            </div>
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
              {type === 'material'
                ? Object.entries(FilterData).map(([key, label]) => {
                    const checked = condition.includes(
                      key as keyof typeof FilterData,
                    );

                    return (
                      <button
                        className={`search_filter_btn ${checked ? 'active' : ''}`}
                        key={key}
                        onClick={() =>
                          handleItemMaterialToggle(
                            key as keyof typeof FilterData,
                            !checked,
                          )
                        }
                      >
                        {label}
                      </button>
                    );
                  })
                : Object.entries(FilterPurchaseData).map(([key, label]) => {
                    const checked = condition.includes(
                      key as keyof typeof FilterPurchaseData,
                    );
                    return (
                      <button
                        className={`search_filter_btn ${checked ? 'active' : ''}`}
                        key={key}
                        onClick={() =>
                          handleItemPurchaseToggle(
                            key as keyof typeof FilterPurchaseData,
                            !checked,
                          )
                        }
                      >
                        {label}
                      </button>
                    );
                  })}
            </div>

            <ModalBtn
              btnText='확인'
              className='color1 mb-10px'
              // disabled={condition.length === 0}
              onClick={() => {
                onClose();
              }}
            />
            <ModalBtn
              btnText='초기화'
              className='line reset'
              onClick={() => {
                setKeyword('');
                setCondition([]);
              }}
            />
          </main>
        </div>
      </div>
    </>
  );
};

export default FilterSearchSlideBar;
