import React, { useState } from 'react';
import Select from 'react-select';

interface OptionType {
  value: string | number;
  label: string;
  data?: any;
}

interface AutocompleteInputProps {
  options: OptionType[];
  placeholder?: string;
  onSelect: (selected: OptionType | null) => void;
}

const customStyles = {
  control: (base: any) => ({
    ...base,
    width: '100%',
    height: '46px',
    minHeight: '46px',
    boxShadow: 'none',
    borderColor: '#dcdcdc',
    '&:hover': { borderColor: '#b5b5b5' },
    cursor: 'text',
  }),
  indicatorsContainer: (base: any) => ({ ...base, display: 'none' }),
  placeholder: (base: any) => ({ ...base, color: '#ABABAB' }),
  input: (base: any) => ({ ...base, cursor: 'text' }),
  option: (base: any) => ({ ...base, cursor: 'pointer' }),
};

const AutoCompleteInput: React.FC<AutocompleteInputProps> = ({
  options,
  placeholder = '이름을 입력해주세요.',
  onSelect,
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [value, setValue] = useState<OptionType | null>(null);
  const [inputValue, setInputValue] = useState('');

  const filteredOptions =
    inputValue.trim() === ''
      ? []
      : options.filter((o) =>
          o.label.toLowerCase().includes(inputValue.toLowerCase()),
        );

  return (
    <Select
      className='my_name_auto_input'
      classNamePrefix='my_custom_select'
      options={filteredOptions}
      value={value}
      inputValue={inputValue}
      placeholder={isMenuOpen ? '' : placeholder}
      isClearable
      isSearchable
      styles={customStyles}
      noOptionsMessage={() => null}
      onMenuOpen={() => {
        setIsMenuOpen(true);
        setValue(null);
      }}
      onMenuClose={() => setIsMenuOpen(false)}
      onInputChange={(val, meta) => {
        if (meta.action === 'input-change') setInputValue(val);
      }}
      onChange={(selected) => {
        setValue(selected as OptionType | null);
        onSelect(selected as OptionType | null);
      }}
    />
  );
};

export default AutoCompleteInput;
