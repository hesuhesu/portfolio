import dayjs from 'dayjs';
import { useEffect, useMemo, useRef } from 'react';
import TotalBtn from '../../../../../common/components/button/TotalBtn';
import EmptyTr from '../../../../../common/components/EmptyTr';
import { useModal } from '../../../../../common/hooks/useModal';
import { useGetAdmAccount } from '../../../../../hooks/adm/useGetAdmAccount';
import { usePostAdmAccount } from '../../../../../hooks/adm/usePostAdmAccount';
import {
  GetAdmAccountApiForm,
  GetAdmAccountFormList,
} from '../../../../../interface/adm';
import { formatNumberComma } from '../../../../../common/utils/formatNumberComma';

const List = ({
  getAdmAccount,
  searchParams,
  selectedIds,
  setSelectedIds,
}: {
  getAdmAccount: ReturnType<typeof useGetAdmAccount>;
  searchParams: GetAdmAccountApiForm;
  selectedIds: string[];
  setSelectedIds: React.Dispatch<React.SetStateAction<string[]>>;
}) => {
  const { handleModal } = useModal();

  const { mutate: postAdmAccount } = usePostAdmAccount();

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } =
    getAdmAccount;

  const list = useMemo(() => {
    const raw =
      (data?.pages.flatMap(
        (page) => page?.data?.result?.list ?? [],
      ) as GetAdmAccountFormList[]) ?? [];

    return raw.sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
  }, [data]);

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

  /** 모든 uid 리스트 */
  const allIds = useMemo(
    () =>
      data?.pages
        ?.flatMap((page) => page?.data?.result?.list ?? [])
        .map((v) => v.uid),
    [data],
  );

  /** 전체선택 체크 여부 */
  const isAllChecked =
    selectedIds.length > 0 && selectedIds.length === allIds?.length;

  const handleToggleAll = () => {
    if (isAllChecked) {
      setSelectedIds([]);
    } else {
      setSelectedIds(allIds ?? []);
    }
  };

  const handleToggleOne = (uid: string) => {
    setSelectedIds((prev) =>
      prev.includes(uid) ? prev.filter((id) => id !== uid) : [...prev, uid],
    );
  };

  // 승인
  const handleAccept = () => {
    if (selectedIds?.length === 0) {
      handleModal({
        isOpen: true,
        contents: '처리할 항목을 선택해주세요.',
        type: 'alert',
        depth: 1,
      });
      return;
    }
    postAdmAccount(
      { uidList: selectedIds, ustatus: '2' },
      {
        onSuccess: (res) => {
          if (String(res?.data?.code) === '0000' && res?.status === 200) {
            setSelectedIds([]);
          }
        },
      },
    );
  };

  // 반려
  const handleReject = () => {
    if (selectedIds?.length === 0) {
      handleModal({
        isOpen: true,
        contents: '처리할 항목을 선택해주세요.',
        type: 'alert',
        depth: 1,
      });
      return;
    }
    postAdmAccount(
      { uidList: selectedIds, ustatus: '3' },
      {
        onSuccess: (res) => {
          if (String(res?.data?.code) === '0000' && res?.status === 200) {
            setSelectedIds([]);
          }
        },
      },
    );
  };

  return (
    <>
      <section className='main_contents'>
        <div className='flex_row_between_center mb-14px'>
          <h3 className='title'>
            승인요청 목록
            <span className='point'>
              {formatNumberComma(data?.pages?.[0]?.data?.result?.totalCount ?? 0)}
            </span>
            건
          </h3>
          <div className='flex_row g-8px'>
            <TotalBtn btnText='거절' className='red' onClick={handleReject} />
            <TotalBtn
              btnText='수락'
              className='color1'
              onClick={handleAccept}
            />
          </div>
        </div>
        <div className='table_wrap mb-16px'>
          <table className='my_table web_table' style={{ minWidth: '1690px' }}>
            <colgroup>
              <col style={{ width: '60px' }} />
              <col style={{ width: '100px' }} />
              <col style={{ width: '120px' }} />
              <col style={{ width: '200px' }} />
              <col style={{ width: '120px' }} />
              {/* <col style={{ width: '140px' }} />
              <col style={{ width: '240px' }} />
              <col style={{ width: '140px' }} /> */}
              <col style={{ width: '160px' }} />
              <col />
              <col style={{ width: '200px' }} />
              <col style={{ width: '60px' }} />
            </colgroup>
            <thead>
              <tr>
                <th className='pointer' onClick={handleToggleAll}>
                  <input
                    type='checkbox'
                    className='my_checkbox'
                    checked={isAllChecked}
                  />
                </th>
                <th>No.</th>
                <th>요청자</th>
                <th>회사명</th>
                <th>대표자</th>
                <th>사업자 등록번호</th>
                {/* <th>담당자 이메일</th>
                <th>연락처</th>
                <th>주소</th> */}
                <th>비고</th>
                <th>신청일시</th>
                <th>상태</th>
              </tr>
            </thead>
            <tbody>
              {list?.length > 0 ? (
                list.map((item, index) => (
                  <tr
                    className='pointer'
                    onClick={() => handleToggleOne(item.uid)}
                  >
                    <td>
                      <input
                        type='checkbox'
                        className='my_checkbox'
                        checked={selectedIds.includes(item.uid)}
                      />
                    </td>
                    <td>
                      {(Number(searchParams?.pageNo) - 1) *
                        Number(searchParams?.limit) +
                        index +
                        1}
                    </td>
                    <td>{item.uname ? item.uname : '-'}</td>
                    <td>{item.companyName ? item.companyName : '-'}</td>
                    <td>{item.ceoName ? item.ceoName : '-'}</td>
                    <td>{item.bizNumber ? item.bizNumber : '-'}</td>
                    {/* <td>manager1234@gmail.com</td>
                    <td>010-1234-5678</td>
                    <td className='t-left'>
                      서울특별시 금천구 우림 C동 1509호
                    </td> */}
                    <td>비고내용</td>
                    <td>
                      {item.createdAt
                        ? dayjs(item.createdAt).format('YYYY.MM.DD HH:mm:ss')
                        : '-'}
                    </td>
                    <td>
                      {item.ustatus === '1' ? (
                        <span className='status b'>대기</span>
                      ) : item.ustatus === '2' ? (
                        <span className='status a'>승인</span>
                      ) : item.ustatus === '3' ? (
                        <span className='status d'>거절</span>
                      ) : (
                        '-'
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <EmptyTr colSpan={9} />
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
