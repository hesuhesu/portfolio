import { HexColorPicker } from 'react-colorful';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

interface HexColorPickerProps {
  defaultColor?: string;
  onChange?: (color: string) => void;
  onClose?: () => void;
}

const CustomHexColorPicker: React.FC<HexColorPickerProps> = ({
  defaultColor = '#aabbcc',
  onChange,
  onClose,
}) => {

  const { t } = useTranslation();
  
  const pickerRef = useRef<HTMLDivElement>(null);
  const [inputColor, setInputColor] = useState(defaultColor);

  const handleColorChange = (newColor: string) => {
    setInputColor(newColor);
    onChange?.(newColor);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/^#/, ''); // # 제거
    // 유효한 0~6자리 16진수인지 확인
    if (/^[0-9a-fA-F]{0,6}$/.test(rawValue)) {
      const formatted = `#${rawValue}`;
      setInputColor(formatted);
      if (rawValue.length === 6) {
        onChange?.(formatted);
      }
    }
  };

  useEffect(() => {
    setInputColor(defaultColor);
  }, [defaultColor]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (pickerRef.current && !pickerRef.current.contains(event.target as Node)) {
        onClose?.();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [onClose]);

  return (
    <div style={{ position: 'relative', display: 'inline-block' }}>
      <div
        ref={pickerRef}
        style={{
          position: 'absolute',
          top: 20,
          left: 320,
          zIndex: 10,
          backgroundColor: '#fff',
          padding: '8px',
          border: '1px solid #ddd',
          borderRadius: '6px',
          boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
          width: '218px',
        }}
      >
        <HexColorPicker color={inputColor} onChange={handleColorChange} />
        <input
          type="text"
          value={inputColor}
          onChange={handleInputChange}
          placeholder="#RRGGBB"
          style={{
            width: '100%',
            marginTop: '8px',
            padding: '4px',
            fontSize: '14px',
            border: '1px solid #ccc',
            borderRadius: '4px',
          }}
        />
        <div style={{ textAlign: 'right', marginTop: '8px' }}>
          <button onClick={onClose} style={{ padding: '4px 8px', cursor: 'pointer' }}>
            {t('closeButt')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CustomHexColorPicker;
