import { useQueryClient } from '@tanstack/react-query';
import dayjs from 'dayjs';
import { useAtomValue } from 'jotai';
import { useEffect, useMemo, useRef } from 'react';
import { useFormContext } from 'react-hook-form';
import { jwtInfo } from '../../../../common/state';
import { canShowVendorSearchResults } from '../../../../common/utils/vendorSelect';
import TotalBtn from '../../../../common/components/button/TotalBtn';
import EmptyTr from '../../../../common/components/EmptyTr';
import { useFileDownload } from '../../../../common/hooks/useFileDownload';
import { useModal } from '../../../../common/hooks/useModal';
import { formatComma } from '../../../../common/utils/formatComma';
import { useGetVendorTransaction } from '../../../../hooks/거래관련/useGetVendorTransaction';
import {
  defaultGetVendorTransactionExcelApiForm,
  GetVendorTransactionApiForm,
  GetVendorTransactionFormList,
} from '../../../../interfaces/거래관련';
import { useDeleteVendorTransaction } from '../../../../hooks/거래관련/useDeleteVendorTransaction';
import { useDeleteVendorTransactionIdentifyKey } from '../../../../hooks/거래관련/useDeleteVendorTransactionIdentifyKey';
import { canAdminMutate } from '../../../../common/utils/role';

/** transactionType + id 복합 키 — 목록 행 식별 */
const getTransactionSelectionKey = (item: GetVendorTransactionFormList) =>
  `${item.transactionType ?? ''}:${item.id ?? ''}`;

const isSelectableTransaction = (item: GetVendorTransactionFormList) =>
  item.id != null && !!item.transactionType;

/** 업로드 배치 식별 키 존재 여부 */
const hasIdentifyKey = (identifyKey: string | null | undefined) =>
  identifyKey != null && String(identifyKey).trim() !== '';

const List = ({
  getVendorTransaction,
  searchParams,
}: {
  getVendorTransaction: ReturnType<typeof useGetVendorTransaction>;
  searchParams: GetVendorTransactionApiForm;
}) => {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } =
    getVendorTransaction;

  const { mutate: excelDownload } = useFileDownload({
    api: 'getVendorTransactionExcelApi',
    name: '거래 내역 조회 엑셀',
    format: 'xlsx',
  });
  const { mutate: pdfDownload } = useFileDownload({
    api: 'getVendorTransactionPdfApi',
    name: '거래 내역 조회 PDF',
    format: 'pdf',
  });
  const { mutateAsync: deleteVendorTransaction, isPending: isDeleting } =
    useDeleteVendorTransaction();
  const {
    mutateAsync: deleteVendorTransactionIdentifyKey,
    isPending: isDeletingByKey,
  } = useDeleteVendorTransactionIdentifyKey();
  const { handleModal } = useModal();
  const queryClient = useQueryClient();
  const jwt = useAtomValue(jwtInfo);
  const { watch } = useFormContext<GetVendorTransactionApiForm>();
  const isAdmin = canAdminMutate(jwt?.role);

  const canShowResults = canShowVendorSearchResults(
    searchParams.code,
    jwt?.role,
  );

  const list = useMemo(() => {
    if (!canShowResults) return [];

    const raw =
      (data?.pages.flatMap(
        (page) => page?.data?.result?.list ?? [],
      ) as GetVendorTransactionFormList[]) ?? [];

    return raw;
  }, [data, canShowResults]);

  const totalCount = canShowResults
    ? (data?.pages?.[0]?.data?.result?.totalCount ?? 0)
    : 0;

  const observerRef = useRef<IntersectionObserver | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  const isDeletePending = isDeleting || isDeletingByKey;

  useEffect(() => {
    if (!bottomRef.current) return;

    if (observerRef.current) {
      observerRef.current.disconnect();
    }

    observerRef.current = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      {
        root: null,
        threshold: 0,
        rootMargin: '100px 0px',
      },
    );

    observerRef.current.observe(bottomRef.current);

    return () => observerRef.current?.disconnect();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  const showDeleteSuccess = () => {
    handleModal({
      isOpen: true,
      contents: '거래 내역이 삭제되었습니다.',
      type: 'alert',
      depth: 1,
    });
  };

  const showDeleteError = (message?: string) => {
    handleModal({
      isOpen: true,
      contents: message ?? '거래 내역 삭제에 실패하였습니다.',
      type: 'alert',
      depth: 1,
    });
  };

  /** id + transactionType 단건 삭제 */
  const executeSingleDelete = async (item: GetVendorTransactionFormList) => {
    if (!isSelectableTransaction(item)) return;

    try {
      const res = await deleteVendorTransaction({
        id: item.id,
        transactionType: item.transactionType,
      });

      if (String(res?.data?.code) !== '0000' || res?.status !== 200) {
        showDeleteError(res?.data?.message);
        return;
      }

      await queryClient.invalidateQueries({
        queryKey: ['getVendorTransaction'],
      });
      showDeleteSuccess();
    } catch {
      showDeleteError();
    }
  };

  /** identifyKey + transactionType 기준 업로드 배치 삭제 */
  const executeIdentifyKeyDelete = async (
    item: GetVendorTransactionFormList,
  ) => {
    if (!item.transactionType || !item.identifyKey) return;

    try {
      const res = await deleteVendorTransactionIdentifyKey({
        transactionType: item.transactionType,
        identifyKey: item.identifyKey,
      });

      if (String(res?.data?.code) !== '0000' || res?.status !== 200) {
        showDeleteError(res?.data?.message);
        return;
      }

      await queryClient.invalidateQueries({
        queryKey: ['getVendorTransaction'],
      });
      showDeleteSuccess();
    } catch {
      showDeleteError();
    }
  };

  /** identifyKey 유무에 따라 1단·2단 확인 모달 분기 */
  const handleRowDelete = (item: GetVendorTransactionFormList) => {
    if (!isSelectableTransaction(item)) return;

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

  const renderDeleteButton = (item: GetVendorTransactionFormList) => {
    if (!isAdmin || !isSelectableTransaction(item)) return null;

    return (
      <TotalBtn
        className='grey1 w-48px h-28px f-14px'
        btnText='삭제'
        onClick={(e) => {
          e?.stopPropagation?.();
          handleRowDelete(item);
        }}
        disabled={isDeletePending}
      />
    );
  };

  const handleExcelDownload = async () => {
    const currentValues = watch();
    excelDownload({
      ...defaultGetVendorTransactionExcelApiForm,
      startYear: currentValues.startYear,
      startMonth: Number(currentValues.startMonth),
      endYear: currentValues.endYear,
      endMonth: Number(currentValues.endMonth),
      code: currentValues.code ?? undefined,
    });
  };

  const handlePdfDownload = async () => {
    const currentValues = watch();
    pdfDownload({
      ...defaultGetVendorTransactionExcelApiForm,
      startYear: currentValues.startYear,
      startMonth: Number(currentValues.startMonth),
      endYear: currentValues.endYear,
      endMonth: Number(currentValues.endMonth),
      code: currentValues.code ?? undefined,
    });
  };

  return (
    <>
      <section className='main_contents'>
        <div className='flex_row_between'>
          <div>
            <h5 className='sub_title'>목록</h5>
            <p className='total mb-10px'>
              검색기록 <b className='point'>{totalCount}</b>건
            </p>
          </div>
          <div className='flex_row_center g-8px'>
            <TotalBtn
              className='grey2 excel'
              btnText='엑셀 다운로드'
              onClick={handleExcelDownload}
            />
            <TotalBtn
              className='grey2 pdf'
              btnText='PDF 출력'
              onClick={handlePdfDownload}
            />
          </div>
        </div>

        <div className='table_wrap'>
          <table className='my_table web minw-1590px'>
            <colgroup>
              <col style={{ width: '10%' }} />
              <col />
              <col />
              <col />
              <col />
              <col />
              <col />
              <col />
              <col style={{ width: '10%' }} />
              {isAdmin && <col style={{ width: '70px' }} />}
            </colgroup>
            <thead className='h-80px'>
              <tr>
                <th rowSpan={2}>Calendar Day</th>
                <th rowSpan={2}>Material</th>
                <th>Invoiced Amount</th>
                <th>Invoiced Quantity</th>
                <th>Price per Unit(incl, Tax)</th>
                <th>Initial Balance</th>
                <th>Payment</th>
                <th>Current Balance</th>
                <th rowSpan={2}>등록일시</th>
                {isAdmin && (
                  <th rowSpan={2} className='w-70px'>
                    삭제
                  </th>
                )}
              </tr>
              <tr>
                <th>KRW</th>
                <th>PC</th>
                <th>KRW/PC</th>
                <th>KRW</th>
                <th>KRW</th>
                <th>KRW</th>
              </tr>
            </thead>
            <tbody>
              {list?.length > 0 ? (
                list.map((item, index) => {
                  const selectionKey = getTransactionSelectionKey(item);

                  return (
                    <tr key={`${selectionKey}-${index}`}>
                      <td>
                        {item.calendarDay
                          ? dayjs(item.calendarDay).format('YYYY.MM.DD')
                          : ''}
                      </td>
                      <td className='t-left'>
                        {item.material ? item.material : '-'}
                      </td>
                      <td className='t-right'>
                        {!Number.isNaN(Number(item.invoicedAmount))
                          ? formatComma(Number(item.invoicedAmount))
                          : '-'}
                      </td>
                      <td className='t-right'>
                        {!Number.isNaN(Number(item.invoicedQuantity))
                          ? formatComma(Number(item.invoicedQuantity))
                          : '-'}
                      </td>
                      <td className='t-right'>
                        {!Number.isNaN(Number(item.pricePerUnit))
                          ? formatComma(Number(item.pricePerUnit))
                          : '-'}
                      </td>
                      <td className='t-right'>
                        {!Number.isNaN(Number(item.initialBalance))
                          ? formatComma(Number(item.initialBalance))
                          : '-'}
                      </td>
                      <td className='t-right'>
                        {!Number.isNaN(Number(item.payment))
                          ? formatComma(Number(item.payment))
                          : '-'}
                      </td>
                      <td className='t-right'>
                        {!Number.isNaN(Number(item.currentBalance))
                          ? formatComma(Number(item.currentBalance))
                          : '-'}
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
                  );
                })
              ) : (
                <EmptyTr colSpan={isAdmin ? 10 : 9} />
              )}
            </tbody>
          </table>
          <div ref={bottomRef} style={{ height: 1 }} />
        </div>
      </section>
    </>
  );
};

export default List;
