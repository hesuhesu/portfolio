import * as SliderPrimitive from '@radix-ui/react-slider';

interface SliderProps {
  value?: number[]; // 추가
  min?: number;
  max?: number;
  step?: number;
  onValueChange?: (value: number[]) => void;
  disabled?: boolean;
}

export default function Slider1({
  value,
  min = 0,
  max = 100,
  step = 1,
  onValueChange,
  disabled,
}: SliderProps) {
  return (
    <SliderPrimitive.Root
      value={value}
      min={min}
      max={max}
      step={step}
      onValueChange={onValueChange}
      disabled={disabled}
      style={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        userSelect: 'none',
        touchAction: 'none',
        width: '100%',
        height: 15,
      }}
    >
      <SliderPrimitive.Track
        style={{
          position: 'relative',
          flexGrow: 1,
          height: 9,
          borderRadius: 9999,
          backgroundColor: '#E8E9EE',
        }}
      >
        <SliderPrimitive.Range
          style={{
            position: 'absolute',
            height: '100%',
            borderRadius: 9999,
            backgroundColor: '#E8E9EE',
            willChange: 'width',
          }}
        />
      </SliderPrimitive.Track>
      <SliderPrimitive.Thumb
        style={{
          display: 'block',
          width: 15,
          height: 15,
          borderRadius: '50%',
          backgroundColor: '#56C79C',
          border: 'none',
          cursor: 'grab',
          outline: 'none',
          willChange: 'transform',
        }}
      />
    </SliderPrimitive.Root>
  );
}
