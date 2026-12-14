import html2canvas from 'html2canvas';
import { useSetAtom } from 'jotai';
import jsPDF from 'jspdf';
import { useEffect, useRef, useState } from 'react';
import TotalBtn from '../../../../common/components/button/TotalBtn';
import SvgTemplate from '../../../../common/components/svg-template/SvgTemplate';
import { useModal } from '../../../../common/hooks/useModal';
import { globalLoadingAtom } from '../../../../common/state';
import { useGetVendorCommonDetail } from '../../../../hooks/기타거래처관련/useGetVendorCommonDetail';
import { GetTaxFormList } from '../../../../interfaces/세금계산서';

const TaxInvoiceDetailModal = ({
  depth,
  data,
}: {
  depth: number;
  data: GetTaxFormList;
}) => {
  const setLoading = useSetAtom(globalLoadingAtom);
  const { resetModal } = useModal();

  const prevUrlRef = useRef<string | null>(null);
  const pdfRef = useRef<HTMLDivElement | null>(null);
  const generatingRef = useRef<boolean>(false);
  const [previewPdf, setPreviewPdf] = useState<string | null>(null);
  const [previewImg, setPreviewImg] = useState<string | null>(null);
  const [previewData, setPreviewData] = useState<GetTaxFormList | null>(null);
  const [selectData, setSelectData] = useState<GetTaxFormList | null>(null);

  const { data: getVendorCommonDetail } = useGetVendorCommonDetail({
    code: data?.code ? data.code : '',
  });

  const handleClose = () => resetModal(depth);

  useEffect(() => {
    if (!data) return;
    handlePreview(data);
  }, [data]);

  useEffect(() => {
    return () => {
      if (prevUrlRef.current) {
        URL.revokeObjectURL(prevUrlRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!previewData) return;
    if (!getVendorCommonDetail) return; // 🔥 이게 핵심
    if (generatingRef.current) return;

    const handleGeneratePdf = async () => {
      generatingRef.current = true;

      try {
        if (!pdfRef.current) return;

        const start = Date.now();
        setLoading(true);

        // 👉 React 렌더 완료 + API 반영 보장
        await new Promise((r) => requestAnimationFrame(r));

        const canvas = await html2canvas(pdfRef.current, {
          scale: 1.5,
          useCORS: true,
        });

        // ✅ 이미지 미리보기용
        const imgData = canvas.toDataURL('image/jpeg', 0.9);
        setPreviewImg(imgData);

        // ✅ PDF 생성용
        const pdf = new jsPDF({
          unit: 'mm',
          format: 'a4',
        });

        pdf.addImage(imgData, 'JPEG', 0, 0, 210, 297);

        const pdfBlob = pdf.output('blob');
        const url = URL.createObjectURL(pdfBlob);

        if (prevUrlRef.current) {
          URL.revokeObjectURL(prevUrlRef.current);
        }

        prevUrlRef.current = url;
        setPreviewPdf(url);

        const elapsed = Date.now() - start;
        const delay = Math.max(300 - elapsed, 0);

        setTimeout(() => setLoading(false), delay);
      } finally {
        generatingRef.current = false;
      }
    };

    handleGeneratePdf();
  }, [previewData, getVendorCommonDetail]);

  const handlePreview = async (item: GetTaxFormList) => {
    try {
      setPreviewData({
        id: item.id,
        code: item.code,
        invoiceDate: item.invoiceDate,
        docAmount: item.docAmount,
        baseAmount: item.baseAmount,
        taxAmount: item.taxAmount,
        createdAt: item.createdAt,
      });
      setSelectData(item);
    } catch (error) {}
  };

  return (
    <>
      {' '}
      <div
        style={{
          position: 'absolute',
          left: '-9999px',
          top: 0,
        }}
        ref={pdfRef}
      >
        {previewData && (
          <SvgTemplate
            data={previewData}
            getVendorCommonDetail={getVendorCommonDetail}
          />
        )}
      </div>
      <section className='modal_body'>
        <div className='viewer_wrap'>
          {previewImg ? (
            // <iframe
            //   id='pdf-preview-frame'
            //   src={preview}
            //   style={{
            //     width: '100%',
            //     height: '700px',
            //     border: '1px solid #ddd',
            //     borderRadius: '8px',
            //   }}
            //   title='PDF 미리보기'
            // />
            <>
              <img
                src={previewImg}
                alt='PDF Preview'
                style={{ width: '100%' }}
              />
            </>
          ) : (
            <p
              className='mtb-250px'
              style={{
                textAlign: 'center',
                backgroundColor: '#41b086',
                color: '#fff',
                padding: '20px',
                borderRadius: '8px',
              }}
            >
              세금계산서 내역을 불러오고 있습니다
              <br />
              잠시만 기다려주세요
            </p>
          )}
        </div>
      </section>
      <footer className='modal_footer'>
        <div className='flex_end'>
          {previewPdf && (
            <TotalBtn
              btnText='PDF 다운로드'
              className='color2 f-14px w-100px h-28px mr-8px'
              onClick={() => {
                if (previewPdf) {
                  window.open(previewPdf);
                }
              }}
            />
          )}
          <TotalBtn
            btnText='확인'
            className='color1 f-14px w-48px h-28px'
            onClick={handleClose}
          />
        </div>
      </footer>
    </>
  );
};

export default TaxInvoiceDetailModal;
