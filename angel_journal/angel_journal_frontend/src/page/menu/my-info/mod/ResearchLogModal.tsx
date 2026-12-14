import { useState, useRef, useEffect } from 'react';
import SingleDatepicker from '../../../../common/components/datepicker/SingleDatepicker';
import {
  defaultGetMemberOidLoginLogApiForm,
  GetMemberOidLoginLogApiForm,
  GetMemberOidLoginLogForm,
} from '../../../../interface/member';
import { useForm } from 'react-hook-form';
import { useGetMemberOidLoginLog } from '../../../../hooks/member/useGetMemberOidLoginLog';
import dayjs from 'dayjs';
import EmptyTr from '../../../../common/components/EmptyTr';
import ReusableModal, {
  ModalHeader,
} from '../../../../common/components/modal/ReusableModal';

const ResearchLogModal = ({
  oid,
  isOpen,
  onClose,
}: {
  oid: number;
  isOpen: boolean;
  onClose: () => void;
}) => {
  const [searchParams, setSearchParams] = useState<GetMemberOidLoginLogApiForm>(
    {
      ...defaultGetMemberOidLoginLogApiForm,
      oid,
      limit: 50, // 처음 불러올 개수
      pageNo: 1,
    },
  );

  const [allData, setAllData] = useState<GetMemberOidLoginLogForm[]>([]);
  const form = useForm<GetMemberOidLoginLogApiForm>({
    defaultValues: searchParams,
  });
  const { data: fetchedData } = useGetMemberOidLoginLog(searchParams);
  const observerTarget = useRef<HTMLDivElement | null>(null);
  const [isFetchingMore, setIsFetchingMore] = useState(false);

  useEffect(() => {
    if (fetchedData) {
      if (searchParams.pageNo === 0) {
        setAllData(fetchedData);
      } else {
        setAllData((prev) => [...prev, ...fetchedData]);
      }
      setIsFetchingMore(false);
    }
  }, [fetchedData]);

  const onSubmit = (data: GetMemberOidLoginLogApiForm) => {
    const { startDate, endDate, ...rest } = data;

    let adjustedStart = startDate;
    let adjustedEnd = endDate;

    if (
      startDate &&
      endDate &&
      dayjs(startDate).format() > dayjs(endDate).format()
    ) {
      // 날짜 순서가 잘못된 경우 서로 교체
      adjustedStart = endDate;
      adjustedEnd = startDate;
      form.setValue('startDate', adjustedStart);
      form.setValue('endDate', adjustedEnd);
    }

    setAllData([]);
    setSearchParams({
      ...rest,
      startDate: adjustedStart,
      endDate: adjustedEnd,
      oid,
      limit: 50,
      pageNo: 1,
    });
  };

  // ✅ IntersectionObserver로 무한스크롤 구현
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const target = entries[0];
        if (
          target.isIntersecting &&
          !isFetchingMore &&
          fetchedData?.length === searchParams.limit
        ) {
          setIsFetchingMore(true);
          setSearchParams((prev) => ({
            ...prev,
            pageNo: prev.pageNo + 1,
          }));
        }
      },
      { threshold: 1.0 },
    );

    if (observerTarget.current) observer.observe(observerTarget.current);
    return () => {
      if (observerTarget.current) observer.unobserve(observerTarget.current);
    };
  }, [isFetchingMore, fetchedData, searchParams.limit]);

  return (
    <ReusableModal isOpen={isOpen} onClose={onClose} width='720px'>
      <ModalHeader title='로그인 기록' onClose={onClose} />
      <div className='modal_body'>
        <div className='input_row_wrap'>
          <span>조회기간</span>
          <div className='input_btn_group g-5px'>
            <div className='flex_row'>
              <div className='input_date_group'>
                <span className='date_icon' />
                <SingleDatepicker
                  className='my_input w-150px h-44px custom-input-form'
                  placeholder='날짜 선택'
                  value={form.watch('startDate')}
                  onChange={(date) => form.setValue('startDate', date)}
                />
              </div>
            </div>
            <span>-</span>
            <div className='flex_row'>
              <div className='input_date_group'>
                <span className='date_icon' />
                <SingleDatepicker
                  className='my_input w-150px h-44px custom-input-form'
                  placeholder='날짜 선택'
                  value={form.watch('endDate')}
                  onChange={(date) => form.setValue('endDate', date)}
                />
              </div>
            </div>
            <button
              className='input_btn color2 me-5px h-46px'
              onClick={form.handleSubmit(onSubmit)}
            >
              검색
            </button>
          </div>
        </div>

        {/* ✅ 스크롤 가능한 영역 */}
        <div
          className='my_table_wrap myinfo_table mb-25px table_scroll_container'
          style={{ maxHeight: '400px', overflowY: 'auto' }}
        >
          <table className='my_table basic_table'>
            <colgroup>
              <col style={{ width: '60px' }} />
              <col style={{ width: '150px' }} />
              <col style={{ width: '70px' }} />
              <col style={{ width: '200px' }} />
              <col />
            </colgroup>
            <thead>
              <tr>
                <th>No.</th>
                <th>IP</th>
                <th>지역</th>
                <th>일시</th>
                <th>접속 브라우저</th>
              </tr>
            </thead>
            <tbody>
              {allData.length > 0 ? (
                allData.map((item, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{item.ip || '-'}</td>
                    <td>{item.region || '-'}</td>
                    <td>
                      <b>
                        {item.date
                          ? dayjs(item.date).format('YYYY.MM.DD')
                          : '-'}
                      </b>{' '}
                      {item.date ? dayjs(item.date).format('HH:mm') : '-'}
                    </td>
                    <td>{item.browser || '-'}</td>
                  </tr>
                ))
              ) : (
                <EmptyTr colSpan={5} />
              )}
            </tbody>
          </table>
          {/* ✅ 테이블 아래 감지 영역 */}
          <div ref={observerTarget} style={{ height: '1px' }} />
        </div>
      </div>
    </ReusableModal>
  );
};

export default ResearchLogModal;
