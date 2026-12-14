import { useState } from 'react';
import { MotionExclude, MotionPage } from '../../../common/animation-kit';
import ShippingDocumentUploadPanel from './features/ShippingDocumentUploadPanel';
import { useShippingDocumentOcrSession } from './hooks/useShippingDocumentOcrSession';
import type { ShippingDocumentExtractTab } from './hooks/shippingDocumentOcrBatchUtils';

const ShippingDocumentUpload = () => {
  const [extractTab, setExtractTab] =
    useState<ShippingDocumentExtractTab>('bl');
  const ocrSession = useShippingDocumentOcrSession();

  return (
    <MotionPage>
      <div className='shipdoc-upload-page'>
        <MotionExclude>
          <h3 className='title mb-26px'>선적서류 업로드(OCR)</h3>
        </MotionExclude>

        <ShippingDocumentUploadPanel
          extractTab={extractTab}
          setExtractTab={setExtractTab}
          session={ocrSession}
        />
      </div>
    </MotionPage>
  );
};

export default ShippingDocumentUpload;
