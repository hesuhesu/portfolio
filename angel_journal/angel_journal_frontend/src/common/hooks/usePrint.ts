// hooks/usePrint.ts
import { useRef } from 'react';
import { useReactToPrint } from 'react-to-print';

interface UsePrintOptions {
  documentTitle?: string;
  onAfterPrint?: () => void;
  pageStyle?: string;
}

/**
 * @description 사용법
 * const { printRef, handlePrint } = usePrint();
 * <div ref={printRef} className="print-area">인쇄할 내용</div> -> print-area
 *
 * <button onClick={handlePrint}>인쇄</button>
 */

export const usePrint = ({
  documentTitle = '',
  onAfterPrint = () => undefined,
  pageStyle,
}: UsePrintOptions = {}) => {
  const printRef = useRef<HTMLDivElement>(null);

  const handlePrint = useReactToPrint({
    contentRef: printRef,
    documentTitle,
    onAfterPrint,
    pageStyle,
  });

  return {
    printRef,
    handlePrint,
  };
};
