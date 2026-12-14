import Select, { Props as SelectProps, StylesConfig } from 'react-select';

type Option = {
    value: string;
    label: string;
};

interface CustomSelectProps extends Partial<SelectProps<Option, false>> {
    options: Option[];
    className?: string;
    menuItemCount?: number; // 드롭다운에서 보이는 최대 항목 수
}

const defaultStyles: StylesConfig<Option, false> = {
    menu: (provided) => ({
        ...provided,
        zIndex: 9999,
    }),
};

const CustomSelect = ({
    options,
    className,
    menuItemCount = 5,
    styles,
    ...rest
}: CustomSelectProps) => {
    const customStyles: StylesConfig<Option, false> = {
        ...defaultStyles,
        ...styles,
        menuList: (provided) => ({
            ...provided,
            maxHeight: `${menuItemCount * 40}px`, // 1줄당 약 40px 기준
            overflowY: 'auto',
        }),
    };

    return (
        <Select
            options={options}
            className={className}
            styles={customStyles}
            isSearchable
            {...rest}
        />
    );
};

export default CustomSelect;
