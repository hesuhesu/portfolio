import React, { useState } from 'react';
import Select from 'react-select';

interface OptionType {
  value: string;
  label: string;
}

interface AutocompleteInputProps {
  options: OptionType[];
  placeholder?: string;
  onSelect?: (selected: OptionType | null) => void;
}

const AutoCompleteInputPublish: React.FC<AutocompleteInputProps> = ({
  options,
  placeholder = '이름을 입력해주세요.',
  onSelect,
}) => {
  const [selectedOption, setSelectedOption] = useState<OptionType | null>(null);

  const handleChange = (selected: OptionType | null) => {
    setSelectedOption(selected);
    onSelect?.(selected);
  };

  // 커스텀 스타일
  const customStyles = {
    control: (base: any) => ({
      ...base,
      // width: '230px',
      width: '100%',
      height: '46px',
      minHeight: '46px',
      '&:after': {
        display: 'none',
      },
      cursor: 'text',
    }),
    indicatorsContainer: (base: any) => ({
      ...base,
      display: 'none',
    }),
    placeholder: (base: any) => ({
      ...base,
      color: '#ABABAB !important',
    }),
    input: (base: any) => ({
      ...base,
      cursor: 'text',
    }),
    option: (base: any) => ({
      ...base,
      cursor: 'pointer',
    }),
  };

  return (
    <Select
      className='my_name_auto_input'
      classNamePrefix='my_custom_select'
      value={selectedOption}
      onChange={handleChange}
      options={options}
      placeholder={placeholder}
      isSearchable={true}
      isClearable={true}
      noOptionsMessage={() => '검색 결과가 없습니다.'}
      styles={customStyles}
    />
  );
};

export default AutoCompleteInputPublish;
