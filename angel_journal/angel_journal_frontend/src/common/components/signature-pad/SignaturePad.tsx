import { useRef, useEffect, useState } from 'react';
import SignatureCanvas from 'react-signature-canvas';

// npm install react-signature-canvas canvas2svg

type SignaturePadProps = {
  onChange: (data: string) => void; // PNG/JPG면 dataURL, SVG면 SVG 문자열
};

const SignaturePad = ({ onChange }: SignaturePadProps) => {
  const sigCanvas = useRef<SignatureCanvas>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  // -------------------- 부모 크기 감지 --------------------
  useEffect(() => {
    if (!containerRef.current) return;

    const resizeObserver = new ResizeObserver(() => {
      const rect = containerRef.current!.getBoundingClientRect();
      setSize({ width: rect.width, height: rect.height });
    });

    resizeObserver.observe(containerRef.current);

    return () => resizeObserver.disconnect();
  }, []);

  // -------------------- 저장 --------------------
  const handleChange = () => {
    if (!sigCanvas.current) return;

    const canvas = sigCanvas.current.getCanvas();
    onChange(canvas.toDataURL('image/png'));
  };

  const clear = () => sigCanvas.current?.clear();

  return (
    <div
      ref={containerRef}
      style={{
        width: '100%',
        height: '100%',
      }}
    >
      <SignatureCanvas
        ref={sigCanvas}
        penColor='black'
        minWidth={3}
        maxWidth={5}
        canvasProps={{
          width: size.width,
          height: size.height,
          style: { width: '100%', height: '100%' },
        }}
        onEnd={handleChange}
        onBegin={handleChange}
      />
      <div style={{ marginTop: 8 }}>
        <button onClick={clear}>지우기</button>
        <button onClick={handleChange}>저장</button>
      </div>
    </div>
  );
};

export default SignaturePad;
