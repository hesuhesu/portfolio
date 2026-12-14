import dayjs from 'dayjs';
import { useAtomValue } from 'jotai';
import { useEffect, useMemo, useRef } from 'react';
import TotalBtn from '../../../../common/components/button/TotalBtn';
import { jwtInfo } from '../../../../common/state';
import { canShowVendorSearchResults } from '../../../../common/utils/vendorSelect';
import { GetContractApiForm } from '../../../../interfaces/계약';
import EmptyTr from '../../../../common/components/EmptyTr';
import { useModal } from '../../../../common/hooks/useModal';
import { formatComma } from '../../../../common/utils/formatComma';
import { useGetContract } from '../../../../hooks/계약/useGetContract';
import {
  GetContractFormList,
  GetContractTotalForm,
} from '../../../../interfaces/계약';
import ContractDetailModal from '../mod/ContractDetailModal';

const List = ({
  getContract,
  getContractTotal,
  searchParams,
}: {
  getContract: ReturnType<typeof useGetContract>;
  getContractTotal: GetContractTotalForm;
  searchParams: GetContractApiForm;
}) => {
  const jwt = useAtomValue(jwtInfo);
  const canShowResults = canShowVendorSearchResults(
    searchParams.code,
    jwt?.role,
  );
  const displayContractTotal = canShowResults ? getContractTotal : undefined;

  const { handleModal } = useModal();

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } = getContract;

  const list = useMemo(() => {
    if (!canShowResults) return [];

    const raw =
      (data?.pages.flatMap(
        (page) => page?.data?.result?.list ?? [],
      ) as GetContractFormList[]) ?? [];

    return raw;
  }, [data, canShowResults]);

  const observerRef = useRef<IntersectionObserver | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);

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
        root: null, // viewport 기준
        threshold: 0, // 조금만 보여도
        rootMargin: '100px 0px', // 거의 바닥일 때
      },
    );

    observerRef.current.observe(bottomRef.current);

    return () => observerRef.current?.disconnect();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  const handleContractDetailModal = (item: GetContractFormList) => {
    handleModal({
      isOpen: true,
      title: '계약 확인',
      className: 'm_lg',
      contents: <ContractDetailModal depth={1} data={item} />,
      type: '',
      depth: 1,
    });
  };

  return (
    <>
      <section className='main_contents'>
        <div className='sub_title_sec'>
          <h5 className='sub_title'>목록</h5>
          <p className='total mb-10px'>
            검색기록{' '}
            <b className='point'>
              {canShowResults
                ? (data?.pages?.[0]?.data?.result?.totalCount ?? 0)
                : 0}
            </b>
            건
          </p>
        </div>

        <div className='table_container'>
          <div className='table_wrap mh100-300px web'>
            <table className='my_table'>
              <colgroup>
                <col />
                <col />
                <col />
                <col />
                <col />
                <col />
                <col />
                <col />
              </colgroup>
              <thead>
                <tr>
                  <th>계약일자</th>
                  <th>등록일시</th>
                  <th>패키지 종류</th>
                  <th>
                    <div className='th_flex'>
                      계약 금액{' '}
                      <span className='mini_t'>(세금계산서 발행액)</span>
                    </div>
                  </th>
                  <th>출고 가능금액</th>
                  <th>총 사용금액</th>
                  <th>남은 잔액</th>
                  <th>계약 확인 </th>
                </tr>
              </thead>
              <tbody>
                {list?.length > 0 ? (
                  list.map((item) => (
                    <tr className='pointer' key={item.code}>
                      <td>
                        {item.contractDate
                          ? dayjs(item.contractDate).format('YYYY.MM.DD')
                          : '-'}
                      </td>
                      <td>
                        {item.createdAt
                          ? dayjs(item.createdAt).format('YYYY.MM.DD HH:mm:ss')
                          : '-'}
                      </td>
                      <td>
                        {Number(item.kindOfPackage) === 1
                          ? '뉴 패키지'
                          : '총액 패키지'}
                      </td>
                      <td className='t-right'>
                        {item.contractAmount
                          ? formatComma(item.contractAmount)
                          : '-'}
                      </td>
                      <td className='t-right'>
                        {item.availableAmount
                          ? formatComma(item.availableAmount)
                          : '-'}
                      </td>
                      <td className='t-right'>
                        {item.usedAmount ? formatComma(item.usedAmount) : '-'}
                      </td>
                      <td className='t-right'>
                        {item.remainingAmount
                          ? formatComma(item.remainingAmount)
                          : '-'}
                      </td>
                      <td className='pd-0px'>
                        <TotalBtn
                          btnText='확인'
                          className='color1 w-48px h-28px f-14px m-auto'
                          onClick={() => handleContractDetailModal(item)}
                          disabled={!item.url || !item.originalImageName}
                        />
                      </td>
                    </tr>
                  ))
                ) : (
                  <EmptyTr colSpan={8} />
                )}
              </tbody>
              {/* <tfoot>
                <tr>
                  <th colSpan={2}></th>
                  <th className='t-right'>
                    {' '}
                    {displayContractTotal?.totalContractAmount
                      ? formatComma(getContractTotal.totalContractAmount)
                      : '-'}
                  </th>
                  <th className='t-right'>
                    {displayContractTotal?.totalAvailableAmount
                      ? formatComma(getContractTotal.totalAvailableAmount)
                      : '-'}
                  </th>
                  <th className='t-right'>
                    {displayContractTotal?.totalUsedAmount
                      ? formatComma(getContractTotal.totalUsedAmount)
                      : '-'}
                  </th>
                  <th className='t-right'>
                    {displayContractTotal?.totalRemainingAmount
                      ? formatComma(getContractTotal.totalRemainingAmount)
                      : '-'}
                  </th>
                  <th></th>
                </tr>
              </tfoot> */}
            </table>
            <div className='table_footer_fixed'>
              <table className='my_table'>
                <tfoot>
                  <tr>
                    <th colSpan={3}></th>
                    <th className='t-right'>
                      {displayContractTotal?.totalContractAmount
                        ? formatComma(
                            String(getContractTotal.totalContractAmount),
                          )
                        : '-'}
                    </th>
                    <th className='t-right'>
                      {displayContractTotal?.totalAvailableAmount
                        ? formatComma(
                            String(getContractTotal.totalAvailableAmount),
                          )
                        : '-'}
                    </th>
                    <th className='t-right'>
                      {displayContractTotal?.totalUsedAmount
                        ? formatComma(String(getContractTotal.totalUsedAmount))
                        : '-'}
                    </th>
                    <th className='t-right'>
                      {displayContractTotal?.totalRemainingAmount
                        ? formatComma(
                            String(getContractTotal.totalRemainingAmount),
                          )
                        : '-'}
                    </th>
                    <th></th>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        </div>

        {/* Mobile Table */}
        {/** 모바일 쪽 최하단 totalCount 고정되게 수정해야 함 */}
        <table className='my_table col_table mo_table line_bottom'>
          <colgroup>
            <col style={{ width: '100px' }} />
          </colgroup>
          {list?.map((item) => (
            <tbody key={item.code}>
              <tr>
                <th>계약일자 </th>
                <td>
                  {item.contractDate
                    ? dayjs(item.contractDate).format('YYYY.MM.DD')
                    : '-'}
                </td>
              </tr>
              <tr>
                <th>등록일시 </th>
                <td>
                  {item.createdAt
                    ? dayjs(item.createdAt).format('YYYY.MM.DD HH:mm:ss')
                    : '-'}
                </td>
              </tr>
              <tr>
                <th>패키지 종류</th>
                <td>
                  {Number(item.kindOfPackage) === 1
                    ? '뉴 패키지'
                    : '총액 패키지'}
                </td>
              </tr>
              <tr>
                <th className='ptb-0px'>
                  <div className='th_flex3'>
                    계약 금액{' '}
                    <span className='mini_t'>(세금계산서 발행액)</span>
                  </div>
                </th>
                <td>
                  {item.contractAmount ? formatComma(item.contractAmount) : '-'}
                </td>
              </tr>
              <tr>
                <th>출고 가능금액</th>
                <td>
                  {item.availableAmount
                    ? formatComma(item.availableAmount)
                    : '-'}
                </td>
              </tr>

              <tr>
                <th>총 사용금액</th>
                <td>{item.usedAmount ? formatComma(item.usedAmount) : '-'}</td>
              </tr>
              <tr>
                <th>남은 잔액</th>
                <td>
                  {item.remainingAmount
                    ? formatComma(item.remainingAmount)
                    : '-'}
                </td>
              </tr>
              <tr>
                <th>계약 확인</th>
                <td>
                  <TotalBtn
                    btnText='확인'
                    className='color1 w-48px h-28px f-14px'
                    onClick={() => handleContractDetailModal(item)}
                    disabled={!item.url || !item.originalImageName}
                  />
                </td>
              </tr>
            </tbody>
          ))}

          <tfoot>
            <tr>
              <th colSpan={2} className='th2'>
                총 합계
              </th>
            </tr>
            <tr>
              <th>계약 금액</th>
              <td>
                {displayContractTotal?.totalContractAmount
                  ? formatComma(String(getContractTotal.totalContractAmount))
                  : '-'}
              </td>
            </tr>
            <tr>
              <th>출고 가능금액</th>
              <td>
                {displayContractTotal?.totalAvailableAmount
                  ? formatComma(String(getContractTotal.totalAvailableAmount))
                  : '-'}
              </td>
            </tr>
            <tr>
              <th>총 사용금액</th>
              <td>
                {displayContractTotal?.totalUsedAmount
                  ? formatComma(String(getContractTotal.totalUsedAmount))
                  : '-'}
              </td>
            </tr>
            <tr>
              <th>남은 잔액</th>
              <td>
                {displayContractTotal?.totalRemainingAmount
                  ? formatComma(String(getContractTotal.totalRemainingAmount))
                  : '-'}
              </td>
            </tr>
          </tfoot>
        </table>
      </section>
    </>
  );
};

export default List;
