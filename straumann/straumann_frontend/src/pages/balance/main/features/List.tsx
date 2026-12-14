import { useQueryClient } from '@tanstack/react-query';
import dayjs from 'dayjs';
import { useAtomValue } from 'jotai';
import { useEffect, useMemo, useRef } from 'react';
import TotalBtn from '../../../../common/components/button/TotalBtn';
import EmptyTr from '../../../../common/components/EmptyTr';
import { useModal } from '../../../../common/hooks/useModal';
import { jwtInfo } from '../../../../common/state';
import { canShowVendorSearchResults } from '../../../../common/utils/vendorSelect';
import { GetVendorBalanceApiForm } from '../../../../interfaces/거래잔액확인';
import { formatNumberComma } from '../../../../common/utils/formatNumberComma';
import { useGetVendorBalance } from '../../../../hooks/거래잔액확인/useGetVendorBalance';
import { GetVendorBalanceFormList } from '../../../../interfaces/거래잔액확인';
import { useDeleteVendorBalance } from '../../../../hooks/거래잔액확인/useDeleteVendorBalance';
import { useDeleteVendorBalanceIdentifyKey } from '../../../../hooks/거래잔액확인/useDeleteVendorBalanceIdentifyKey';
import { canAdminMutate } from '../../../../common/utils/role';

/** 업로드 배치 식별 키 존재 여부 */
const hasIdentifyKey = (identifyKey: string | null | undefined) =>
  identifyKey != null && String(identifyKey).trim() !== '';

const List = ({
  getVendorBalance,
  searchParams,
}: {
  getVendorBalance: ReturnType<typeof useGetVendorBalance>;
  searchParams: GetVendorBalanceApiForm;
}) => {
  const jwt = useAtomValue(jwtInfo);
  const { handleModal } = useModal();
  const queryClient = useQueryClient();
  const canShowResults = canShowVendorSearchResults(
    searchParams.code,
    jwt?.role,
  );
  const isAdmin = canAdminMutate(jwt?.role);

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } =
    getVendorBalance;
  const { mutateAsync: deleteVendorBalance, isPending: isDeleting } =
    useDeleteVendorBalance();
  const {
    mutateAsync: deleteVendorBalanceIdentifyKey,
    isPending: isDeletingByKey,
  } = useDeleteVendorBalanceIdentifyKey();

  const list = useMemo(() => {
    if (!canShowResults) return [];

    const raw =
      (data?.pages.flatMap(
        (page) => page?.data?.result?.list ?? [],
      ) as GetVendorBalanceFormList[]) ?? [];

    return raw;
  }, [data, canShowResults]);

  const observerRef = useRef<IntersectionObserver | null>(null);
  const pcBottomRef = useRef<HTMLDivElement | null>(null);
  const moBottomRef = useRef<HTMLDivElement | null>(null);

  const totalCount = canShowResults
    ? (data?.pages?.[0]?.data?.result?.totalCount ?? 0)
    : 0;

  const isDeletePending = isDeleting || isDeletingByKey;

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

  const showDeleteSuccess = () => {
    handleModal({
      isOpen: true,
      contents: '잔액 내역이 삭제되었습니다.',
      type: 'alert',
      depth: 1,
    });
  };

  const showDeleteError = (message?: string) => {
    handleModal({
      isOpen: true,
      contents: message ?? '잔액 내역 삭제에 실패하였습니다.',
      type: 'alert',
      depth: 1,
    });
  };

  /** id 단건 삭제 — 이전 데이터·배치 삭제 거부(아니오) 시 */
  const executeSingleDelete = async (id: number) => {
    try {
      const res = await deleteVendorBalance({ id });

      if (String(res?.data?.code) !== '0000' || res?.status !== 200) {
        showDeleteError(res?.data?.message);
        return;
      }

      await queryClient.invalidateQueries({
        queryKey: ['getVendorBalance'],
      });
      showDeleteSuccess();
    } catch {
      showDeleteError();
    }
  };

  /** identifyKey 기준 업로드 배치 삭제 */
  const executeIdentifyKeyDelete = async (identifyKey: string) => {
    try {
      const res = await deleteVendorBalanceIdentifyKey({ identifyKey });

      if (String(res?.data?.code) !== '0000' || res?.status !== 200) {
        showDeleteError(res?.data?.message);
        return;
      }

      await queryClient.invalidateQueries({
        queryKey: ['getVendorBalance'],
      });
      showDeleteSuccess();
    } catch {
      showDeleteError();
    }
  };

  /** identifyKey 유무에 따라 1단·2단 확인 모달 분기 */
  const handleRowDelete = (item: GetVendorBalanceFormList) => {
    if (!hasIdentifyKey(item.identifyKey)) {
      handleModal({
        isOpen: true,
        contents:
          '해당 행은 구분자가 없는 과거 데이터입니다.\n단일 삭제하시겠습니까?',
        type: 'select',
        depth: 1,
        callback: () => executeSingleDelete(item.id),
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
          callback: () => executeIdentifyKeyDelete(item.identifyKey!),
          closeAction2: () => executeSingleDelete(item.id),
        });
      },
    });
  };

  const renderDeleteButton = (item: GetVendorBalanceFormList) =>
    isAdmin ? (
      <TotalBtn
        className='grey1 w-48px h-28px f-14px m-auto'
        btnText='삭제'
        onClick={() => handleRowDelete(item)}
        disabled={isDeletePending}
      />
    ) : null;

  return (
    <>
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

        <div className='table_wrap web'>
          <table className='my_table minw-1000px'>
            <colgroup>
              <col style={{ width: '100px' }} />
              <col style={{ width: 'auto' }} />
              <col />
              <col />
              <col />
              <col />
              <col />
              <col />
              <col style={{ width: '160px' }} />
              {isAdmin && <col style={{ width: '70px' }} />}
            </colgroup>
            <thead className='h-80px'>
              <tr>
                <th rowSpan={2}>
                  기준일
                  <br />
                  (전일기준)
                </th>
                <th rowSpan={2}>전체잔액</th>
                <th colSpan={6}>구간별 잔액</th>
                <th rowSpan={2}>등록일시</th>
                {isAdmin && <th rowSpan={2}>삭제</th>}
              </tr>
              <tr>
                <th
                  data-tooltip-id='table-tooltip'
                  data-tooltip-content='주문일 기준 3개월이내 구간 금액'
                >
                  90일이내
                </th>
                <th
                  data-tooltip-id='table-tooltip'
                  data-tooltip-content='주문일 기준 3개월 금액'
                >
                  91일 ~ 120일
                </th>
                <th
                  data-tooltip-id='table-tooltip'
                  data-tooltip-content='주문일 기준 4개월 금액'
                >
                  121일 ~ 150일
                </th>
                <th
                  data-tooltip-id='table-tooltip'
                  data-tooltip-content='주문일 기준 5개월 금액'
                >
                  151일 ~ 180일
                </th>
                <th
                  data-tooltip-id='table-tooltip'
                  data-tooltip-content='주문일 기준 6개월 금액'
                >
                  181일 ~ 210일
                </th>
                <th
                  data-tooltip-id='table-tooltip'
                  data-tooltip-content='주문일 기준 7개월 이상 구간 금액'
                >
                  211일
                </th>
              </tr>
            </thead>
            <tbody>
              {list?.length > 0 ? (
                list?.map((item) => (
                  <tr key={item.id}>
                    <td>
                      {item.baseDate
                        ? dayjs(item.baseDate).format('YYYY.MM.DD')
                        : '-'}
                    </td>
                    <td className='t-right'>
                      {item.totalBalance
                        ? formatNumberComma(item.totalBalance)
                        : '-'}
                    </td>
                    <td className='t-right'>
                      {item.withIn90Days
                        ? formatNumberComma(item.withIn90Days)
                        : '-'}
                    </td>
                    <td className='t-right'>
                      {item.days91_120Balance
                        ? formatNumberComma(item.days91_120Balance)
                        : '-'}
                    </td>
                    <td className='t-right'>
                      {item.days121_150Balance
                        ? formatNumberComma(item.days121_150Balance)
                        : '-'}
                    </td>
                    <td className='t-right'>
                      {item.days151_180Balance
                        ? formatNumberComma(item.days151_180Balance)
                        : '-'}
                    </td>
                    <td className='t-right'>
                      {item.days181_210Balance
                        ? formatNumberComma(item.days181_210Balance)
                        : '-'}
                    </td>
                    <td className='t-right'>
                      {item.over211DaysBalance
                        ? formatNumberComma(item.over211DaysBalance)
                        : '-'}
                    </td>
                    <td>
                      {item.createdAt
                        ? dayjs(item.createdAt).format('YYYY.MM.DD HH:mm:ss')
                        : '-'}
                    </td>
                    {isAdmin && <td>{renderDeleteButton(item)}</td>}
                  </tr>
                ))
              ) : (
                <EmptyTr colSpan={isAdmin ? 10 : 9} />
              )}
            </tbody>
          </table>
          <div ref={pcBottomRef} style={{ height: 1 }} />
        </div>

        <table className='my_table col_table mo_table'>
          <colgroup>
            <col style={{ width: '100px' }} />
          </colgroup>
          {list?.length > 0 ? (
            list?.map((item) => (
              <tbody key={item.id}>
                <tr>
                  <th>
                    <div className='th_flex2'>
                      기준일<span className='mini_t'>(전일기준)</span>
                    </div>
                  </th>
                  <td>
                    {item.baseDate
                      ? dayjs(item.baseDate).format('YYYY.MM.DD')
                      : '-'}
                  </td>
                </tr>

                <tr>
                  <th>전체 잔액</th>
                  <td>
                    {item.totalBalance
                      ? formatNumberComma(item.totalBalance)
                      : '-'}
                  </td>
                </tr>
                <tr>
                  <th className='th2' colSpan={2}>
                    구간별 잔액
                  </th>
                </tr>
                <tr>
                  <th>90일 이내</th>
                  <td>
                    {item.withIn90Days
                      ? formatNumberComma(item.withIn90Days)
                      : '-'}
                  </td>
                </tr>
                <tr>
                  <th>91일~120일</th>
                  <td>
                    {item.days91_120Balance
                      ? formatNumberComma(item.days91_120Balance)
                      : '-'}
                  </td>
                </tr>
                <tr>
                  <th>121일~150일</th>
                  <td>
                    {item.days121_150Balance
                      ? formatNumberComma(item.days121_150Balance)
                      : '-'}
                  </td>
                </tr>
                <tr>
                  <th>151일~180일</th>
                  <td>
                    {item.days151_180Balance
                      ? formatNumberComma(item.days151_180Balance)
                      : '-'}
                  </td>
                </tr>
                <tr>
                  <th>181일~210일</th>
                  <td>
                    {item.days181_210Balance
                      ? formatNumberComma(item.days181_210Balance)
                      : '-'}
                  </td>
                </tr>
                <tr>
                  <th>211일 이상</th>
                  <td>
                    {item.over211DaysBalance
                      ? formatNumberComma(item.over211DaysBalance)
                      : '-'}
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
        <div ref={moBottomRef} style={{ height: 1 }} />
      </section>
    </>
  );
};

export default List;
