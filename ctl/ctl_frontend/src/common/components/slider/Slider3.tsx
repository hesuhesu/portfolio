import * as SliderPrimitive from '@radix-ui/react-slider';

interface SliderProps {
  value: number;
  min?: number;
  max?: number;
  step?: number;
  onValueChange?: (value: number[]) => void;
  onValueCommit?: (value: number[]) => void; // 추가
}

export default function Slider3({
  value,
  min = 0,
  max = 5,
  step = 0.1,
  onValueChange,
  onValueCommit,
}: SliderProps) {
  return (
    <SliderPrimitive.Root
      value={[value]}
      min={min}
      max={max}
      step={step}
      onValueChange={onValueChange}
      onValueCommit={onValueCommit}
      style={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        userSelect: 'none',
        touchAction: 'none',
        width: '100%',
        height: 18,
      }}
    >
      <SliderPrimitive.Track
        style={{
          position: 'relative',
          flexGrow: 1,
          height: 9,
          borderRadius: 9999,
          backgroundColor: '#A7F3D0',
        }}
      >
        <SliderPrimitive.Range
          style={{
            position: 'absolute',
            height: '100%',
            borderRadius: 9999,
            backgroundColor: '#A7F3D0',
          }}
        />
      </SliderPrimitive.Track>
      <SliderPrimitive.Thumb
        style={{
          display: 'block',
          width: 18,
          height: 18,
          borderRadius: '50%',
          backgroundColor: '#059669',
          border: 'none',
          cursor: 'grab',
          outline: 'none',
        }}
      />
    </SliderPrimitive.Root>
  );
}
