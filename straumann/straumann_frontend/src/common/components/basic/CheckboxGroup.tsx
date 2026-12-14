import React from 'react';

interface CheckboxItem {
  id: number;
  label: string;
  code?: string;
}

interface CheckboxGroupProps {
  items: CheckboxItem[];
  selectedIds?: number[];
  onChange?: (selectedIds: number[]) => void;
}

const CheckBoxGroup: React.FC<CheckboxGroupProps> = ({
  items,
  selectedIds = [],
  onChange,
}) => {
  const handleCheckboxChange = (id: number, checked: boolean) => {
    if (checked) {
      onChange?.([...selectedIds, id]);
    } else {
      onChange?.(selectedIds.filter((selectedId) => selectedId !== id));
    }
  };

  return (
    <>
      {items?.map((item) => (
        <div key={item.id} className='checkbox_group'>
          <input
            type='checkbox'
            className='my_checkbox'
            id={`op${item.id}`}
            checked={selectedIds.includes(item.id)}
            onChange={(e) => handleCheckboxChange(item.id, e.target.checked)}
          />
          <label htmlFor={`op${item.id}`}>{item.label}</label>
        </div>
      ))}
    </>
  );
};

export default CheckBoxGroup;
