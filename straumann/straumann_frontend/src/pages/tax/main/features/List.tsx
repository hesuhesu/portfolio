import { useQueryClient } from '@tanstack/react-query';
import dayjs from 'dayjs';
import html2canvas from 'html2canvas';
import { useAtomValue, useSetAtom } from 'jotai';
import { jwtInfo } from '../../../../common/state';
import { canShowVendorSearchResults } from '../../../../common/utils/vendorSelect';
import jsPDF from 'jspdf';
import { useEffect, useMemo, useRef, useState } from 'react';
import TotalBtn from '../../../../common/components/button/TotalBtn';
import EmptyTr from '../../../../common/components/EmptyTr';
import SvgTemplate from '../../../../common/components/svg-template/SvgTemplate';
import { useModal } from '../../../../common/hooks/useModal';
import { globalLoadingAtom } from '../../../../common/state';
import { formatComma } from '../../../../common/utils/formatComma';
import { useGetVendorCommonDetail } from '../../../../hooks/기타거래처관련/useGetVendorCommonDetail';
import { useDeleteTax } from '../../../../hooks/세금계산서/useDeleteTax';
import { useDeleteTaxIdentifyKey } from '../../../../hooks/세금계산서/useDeleteTaxIdentifyKey';
import { useGetTax } from '../../../../hooks/세금계산서/useGetTax';
import {
  GetTaxApiForm,
  GetTaxFormList,
} from '../../../../interfaces/세금계산서';
import TaxInvoiceDetailModal from '../mod/TaxInvoiceDetailModal';
import { canAdminMutate } from '../../../../common/utils/role';

/** 업로드 배치 식별 키 존재 여부 */
const hasIdentifyKey = (identifyKey: string | null | undefined) =>
  identifyKey != null && String(identifyKey).trim() !== '';

const List = ({
  getTax,
  searchParams,
}: {
  getTax: ReturnType<typeof useGetTax>;
  searchParams: GetTaxApiForm;
}) => {
  const setLoading = useSetAtom(globalLoadingAtom);
  const { handleModal } = useModal();
  const queryClient = useQueryClient();

  const prevUrlRef = useRef<string | null>(null);
  const pdfRef = useRef<HTMLDivElement | null>(null);
  const generatingRef = useRef<boolean>(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [previewData, setPreviewData] = useState<GetTaxFormList | null>(null);
  const [selectData, setSelectData] = useState<GetTaxFormList | null>(null);

  const jwt = useAtomValue(jwtInfo);
  const isAdmin = canAdminMutate(jwt?.role);
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } = getTax;
  const { mutateAsync: deleteTax, isPending: isDeleting } = useDeleteTax();
  const { mutateAsync: deleteTaxIdentifyKey, isPending: isDeletingByKey } =
    useDeleteTaxIdentifyKey();

  const { data: getVendorCommonDetail } = useGetVendorCommonDetail({
    code: previewData?.code ? previewData.code : '',
  });

  const canShowResults = canShowVendorSearchResults(
    searchParams.code,
    jwt?.role,
  );

  const list = useMemo(() => {
    if (!canShowResults) return [];

    const raw =
      (data?.pages.flatMap(
        (page) => page?.data?.result?.list ?? [],
      ) as GetTaxFormList[]) ?? [];

    return raw;
  }, [data, canShowResults]);

  const totalCount = canShowResults
    ? (data?.pages?.[0]?.data?.result?.totalCount ?? 0)
    : 0;

  const observerRef = useRef<IntersectionObserver | null>(null);
  const pcBottomRef = useRef<HTMLDivElement | null>(null);
  const moBottomRef = useRef<HTMLDivElement | null>(null);

  const isDeletePending = isDeleting || isDeletingByKey;

  const clearPreviewIfDeleted = (
    item: GetTaxFormList,
    options?: { byIdentifyKey?: boolean },
  ) => {
    if (!selectData) return;

    const shouldClear = options?.byIdentifyKey
      ? hasIdentifyKey(item.identifyKey) &&
        selectData.identifyKey === item.identifyKey
      : selectData.id === item.id;

    if (!shouldClear) return;

    if (prevUrlRef.current) {
      URL.revokeObjectURL(prevUrlRef.current);
      prevUrlRef.current = null;
    }
    setPreview(null);
    setPreviewData(null);
    setSelectData(null);
    generatingRef.current = false;
  };

  const showDeleteSuccess = () => {
    handleModal({
      isOpen: true,
      contents: '세금계산서 내역이 삭제되었습니다.',
      type: 'alert',
      depth: 1,
    });
  };

  const showDeleteError = (message?: string) => {
    handleModal({
      isOpen: true,
      contents: message ?? '세금계산서 내역 삭제에 실패하였습니다.',
      type: 'alert',
      depth: 1,
    });
  };

  /** id 단건 삭제 — 이전 데이터·배치 삭제 거부(아니오) 시 */
  const executeSingleDelete = async (item: GetTaxFormList) => {
    try {
      const res = await deleteTax({ id: item.id });

      if (String(res?.data?.code) !== '0000' || res?.status !== 200) {
        showDeleteError(res?.data?.message);
        return;
      }

      clearPreviewIfDeleted(item);
      await queryClient.invalidateQueries({ queryKey: ['getTax'] });
      showDeleteSuccess();
    } catch {
      showDeleteError();
    }
  };

  /** identifyKey 기준 업로드 배치 삭제 — DELETE /api/tax/identify-key */
  const executeIdentifyKeyDelete = async (item: GetTaxFormList) => {
    if (!item.identifyKey) return;

    try {
      const res = await deleteTaxIdentifyKey({ identifyKey: item.identifyKey });

      if (String(res?.data?.code) !== '0000' || res?.status !== 200) {
        showDeleteError(res?.data?.message);
        return;
      }

      clearPreviewIfDeleted(item, { byIdentifyKey: true });
      await queryClient.invalidateQueries({ queryKey: ['getTax'] });
      showDeleteSuccess();
    } catch {
      showDeleteError();
    }
  };

  /** identifyKey 유무에 따라 1단·2단 확인 모달 분기 */
  const handleRowDelete = (item: GetTaxFormList) => {
    if (!hasIdentifyKey(item.identifyKey)) {
      handleModal({
        isOpen: true,
        contents:
          '해당 행은 구분자가 없는 과거 데이터입니다.\n단일 삭제하시겠습니까?',
        type: 'select',
        depth: 1,
        callback: () => executeSingleDelete(item),
      });
      return;
    }

    handleModal({
      isOpen: true,
      contents: '해당 데이터를 삭제하시겠습니까?',
      type: 'select',
      depth: 1,
      callback: () => {
        handleModal({
          isOpen: true,
          contents: '업로드 시 데이터들을 모두 삭제하시겠습니까?',
          type: 'select',
          depth: 2,
          btnText: '예',
          btnText2: '아니오',
          callback: () => executeIdentifyKeyDelete(item),
          closeAction2: () => executeSingleDelete(item),
        });
      },
    });
  };

  const renderDeleteButton = (item: GetTaxFormList) => {
    if (!isAdmin) return null;

    return (
      <TotalBtn
        className='grey1 w-48px h-28px f-14px'
        btnText='삭제'
        onClick={(e) => {
          e.stopPropagation();
          handleRowDelete(item);
        }}
        disabled={isDeletePending}
      />
    );
  };

  useEffect(() => {
    const pcEl = pcBottomRef.current;
    const moEl = moBottomRef.current;

    const isMobile = window.innerWidth <= 768;

    const target = isMobile ? moEl : pcEl;

    if (!target) return;

    if (observerRef.current) {
      observerRef.current.disconnect();
    }

    observerRef.current = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    });

    observerRef.current.observe(target);

    return () => observerRef.current?.disconnect();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  useEffect(() => {
    return () => {
      if (prevUrlRef.current) {
        URL.revokeObjectURL(prevUrlRef.current);
      }
    };
  }, []);

  const prevCodeRef = useRef<string | null>(null);

  useEffect(() => {
    const currentCode = searchParams?.code ?? null;

    if (prevCodeRef.current !== currentCode) {
      if (prevUrlRef.current) {
        URL.revokeObjectURL(prevUrlRef.current);
        prevUrlRef.current = null;
      }

      setPreview(null);
      setPreviewData(null);
      setSelectData(null);
      generatingRef.current = false;

      prevCodeRef.current = currentCode;
    }
  }, [searchParams?.code]);

  useEffect(() => {
    if (!previewData) return;
    if (!getVendorCommonDetail) return;
    if (generatingRef.current) return;

    const handleGeneratePdf = async () => {
      generatingRef.current = true;

      try {
        if (!pdfRef.current) return;

        const start = Date.now();
        setLoading(true);

        await new Promise((r) => requestAnimationFrame(r));

        const canvas = await html2canvas(pdfRef.current, {
          scale: 1,
          useCORS: true,
          logging: false,
        });

        const imgData = canvas.toDataURL('image/jpeg', 0.7);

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
        setPreview(url);

        const elapsed = Date.now() - start;
        const delay = Math.max(300 - elapsed, 0);

        setTimeout(() => setLoading(false), delay);
      } finally {
        generatingRef.current = false;
      }
    };

    handleGeneratePdf();
  }, [previewData, getVendorCommonDetail, setLoading]);

  const handleDetailView = (item: GetTaxFormList) => {
    handleModal({
      isOpen: true,
      contents: <TaxInvoiceDetailModal data={item} depth={1} />,
      type: '',
      depth: 1,
    });
  };

  const handlePreview = async (item: GetTaxFormList) => {
    try {
      setPreviewData({
        id: item.id,
        code: item.code,
        identifyKey: item.identifyKey,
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
      <section className='main_contents'>
        <div className='sub_title_sec'>
          <div className='flex_row_between'>
            <div>
              <h5 className='sub_title'>목록</h5>
              <p className='total mb-10px'>
                검색기록 <b className='point'>{totalCount}</b>건
              </p>
            </div>
          </div>

          <p className='total mb-10px mo'>
            검색기록 <b className='point'>{totalCount}</b>건
          </p>
        </div>

        <div className='flex_row g-20px web'>
          <div className='table_wrap w-fit minw-550px'>
            <table className='my_table minw-550px maxw-750px'>
              <colgroup>
                <col style={{ width: '110px' }} />
                <col style={{ width: '140px' }} />
                <col style={{ width: '140px' }} />
                <col style={{ width: '130px' }} />
                <col style={{ width: 'auto' }} />
                {isAdmin && <col style={{ width: '70px' }} />}
              </colgroup>
              <thead>
                <tr>
                  <th>작성일자</th>
                  <th>합계금액</th>
                  <th>공급가액</th>
                  <th>세액</th>
                  <th>등록일시</th>
                  {isAdmin && <th className='w-48px'>삭제</th>}
                </tr>
              </thead>
              <tbody>
                {list?.length > 0 ? (
                  list?.map((item) => (
                    <tr
                      className={`pointer preview ${item.id === selectData?.id ? 'active' : ''}`}
                      key={item.id}
                      onClick={() => {
                        if (item.id === selectData?.id) return;
                        handlePreview(item);
                      }}
                    >
                      <td>
                        {item.invoiceDate
                          ? dayjs(item.invoiceDate).format('YYYY.MM.DD')
                          : '-'}
                      </td>
                      <td className='t-right'>
                        {item.docAmount ? formatComma(item.docAmount) : '-'}
                      </td>
                      <td className='t-right'>
                        {item.baseAmount ? formatComma(item.baseAmount) : '-'}
                      </td>
                      <td className='t-right'>
                        {item.taxAmount ? formatComma(item.taxAmount) : '-'}
                      </td>
                      <td>
                        {item.createdAt
                          ? dayjs(item.createdAt).format('YYYY.MM.DD HH:mm:ss')
                          : '-'}
                      </td>
                      {isAdmin && (
                        <td className='w-48px'>{renderDeleteButton(item)}</td>
                      )}
                    </tr>
                  ))
                ) : (
                  <EmptyTr colSpan={isAdmin ? 6 : 5} />
                )}
              </tbody>
            </table>
            <div ref={pcBottomRef} style={{ height: '1px' }} />
          </div>

          <div className='viewer_wrap no_data web flex-1'>
            {preview ? (
              <iframe
                id='pdf-preview-frame'
                src={preview}
                style={{
                  width: '100%',
                  height: '700px',
                  border: '1px solid #ddd',
                  borderRadius: '8px',
                }}
                title='PDF 미리보기'
              />
            ) : (
              <p className='no_data_text'>
                세금계산서 내역을 선택하면
                <br />
                미리보기 화면이 표시됩니다.
              </p>
            )}
          </div>
        </div>

        <table className='my_table col_table mo_table'>
          <colgroup>
            <col style={{ width: '100px' }} />
          </colgroup>
          {list?.length > 0 ? (
            list?.map((item) => (
              <tbody key={item.id}>
                <tr>
                  <th>작성일자</th>
                  <td>
                    {item.invoiceDate
                      ? dayjs(item.invoiceDate).format('YYYY.MM.DD')
                      : '-'}
                  </td>
                </tr>
                <tr>
                  <th>합계금액</th>
                  <td>{item.docAmount ? formatComma(item.docAmount) : '-'}</td>
                </tr>
                <tr>
                  <th>공급가액</th>
                  <td>
                    {item.baseAmount ? formatComma(item.baseAmount) : '-'}
                  </td>
                </tr>
                <tr>
                  <th>세액</th>
                  <td>{item.taxAmount ? formatComma(item.taxAmount) : '-'}</td>
                </tr>

                <tr>
                  <th>상세보기</th>
                  <td>
                    <TotalBtn
                      btnText='상세보기'
                      className='color1 w-72px h-28px f-14px'
                      onClick={() => handleDetailView(item)}
                    />
                  </td>
                </tr>
                <tr>
                  <th>등록일시</th>
                  <td>
                    {item.createdAt
                      ? dayjs(item.createdAt).format('YYYY.MM.DD HH:mm:ss')
                      : '-'}
                  </td>
                </tr>
                {isAdmin && (
                  <tr>
                    <th>삭제</th>
                    <td>{renderDeleteButton(item)}</td>
                  </tr>
                )}
              </tbody>
            ))
          ) : (
            <EmptyTr colSpan={2} />
          )}
        </table>
        <div ref={moBottomRef} style={{ height: '1px' }} />
      </section>
    </>
  );
};

export default List;
