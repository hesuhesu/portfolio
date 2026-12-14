import { useEffect, useMemo, useRef, useState } from 'react';
import { Tab, Tabs } from 'react-bootstrap';
import { useForm } from 'react-hook-form';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import EmptyTr from '../../../../common/components/EmptyTr';
import { useDynamicSearchParams } from '../../../../common/hooks/useDynamicSearchParams';
import { useModal } from '../../../../common/hooks/useModal';
import MedicineDetailInfoAllModal from '../../../../common/mod/MedicineDetailInfoAllModal';
import { useGetMedicineList } from '../../../../hooks/medicine/useGetMedicineList';
import {
  defaultGetMedicineListApiForm,
  GetMedicineForm,
  GetMedicineListApiForm,
  GetMedicineListForm,
} from '../../../../interface/medicine';
import MedicineRegisterModal from '../mod/MedicineRegister';
import MedicineRegisterRequestDetail from '../mod/MedicineRegisterRequestDetail';

const AllMedicineList = ({
  getMedicine,
  schoolOid,
}: {
  getMedicine: GetMedicineForm[];
  schoolOid: number | null;
}) => {
  const { handleModal } = useModal();

  const { searchParams, searchParamsNavigation } = useDynamicSearchParams(
    {
      ...defaultGetMedicineListApiForm,
      limit: 100,
      schoolOid: schoolOid,
    },
    ['pageNo'],
  );

  const form = useForm<GetMedicineListApiForm>({
    defaultValues: searchParams,
  });

  // 체크박스 기능 제거로 더 이상 필요하지 않음
  // const [selected, setSelected] = useState<number[]>([]);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  const {
    data: list = [],
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    refetch,
  } = useGetMedicineList(searchParams);

  // schoolOid가 변경될 때마다 URL 파라미터 업데이트 및 refetch
  useEffect(() => {
    if (schoolOid) {
      searchParamsNavigation('medicine-management/tab-1', {
        ...searchParams,
        schoolOid: schoolOid,
      });
      refetch();
    }
  }, [schoolOid]);

  // 백엔드에서 isRegistered 필드로 제공하므로 더 이상 필요하지 않음
  // const bangItemOidSet = useMemo(() => {
  //   return new Set(
  //     getMedicine
  //       ?.map((m) => Number(m.bang1004ItemOid))
  //       .filter((v) => !Number.isNaN(v)),
  //   );
  // }, [getMedicine]);

  /* ✅ IntersectionObserver (단 하나만 사용) */
  useEffect(() => {
    if (!hasNextPage) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      { threshold: 1 },
    );

    const target = bottomRef.current;
    if (target) observer.observe(target);

    return () => {
      if (target) observer.unobserve(target);
      observer.disconnect();
    };
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  // 체크박스 기능 제거로 더 이상 필요하지 않음
  // /* 체크박스 */
  // const availableItems = list.filter(item => !item.isRegistered);
  // const allChecked = availableItems.length > 0 && selected.length === availableItems.length;

  // const toggleAll = () => {
  //   setSelected(allChecked ? [] : availableItems.map((i) => i.oid));
  // };

  // const toggleOne = (oid: number, isRegistered: boolean) => {
  //   // 이미 등록된 약품은 선택할 수 없음
  //   if (isRegistered) return;

  //   setSelected((prev) =>
  //     prev.includes(oid) ? prev.filter((id) => id !== oid) : [...prev, oid],
  //   );
  // };

  /* 약품 등록 */
  const handleMedicineRegisterRequestModal = (item: GetMedicineListForm) => {
    handleModal({
      isOpen: true,
      title: '학교 약품 등록',
      width: '520px',
      contents: <MedicineRegisterModal medicine={item} onSuccess={refetch} />,
      type: '',
    });
  };

  /* 등록한 요청한 약품 상세보기 */
  const handleMedicineRegisterRequestDetailModal = () => {
    handleModal({
      isOpen: true,
      title: '의약품 등록 요청 상세보기',
      width: '1030px',
      contents: <MedicineRegisterRequestDetail />,
      type: '',
    });
  };

  const handleMedicineDetail = (oid: number) => {
    handleModal({
      isOpen: true,
      title: '의약품 상세 정보 보기',
      width: '520px',
      contents: <MedicineDetailInfoAllModal medicineOid={oid} />,
      type: '',
    });
  };

  const handleDelete = () => {};

  /* 검색 */
  const onSubmit = (data: GetMedicineListApiForm) => {
    searchParamsNavigation('medicine-management/tab-1', {
      ...searchParams,
      ...data,
    });
    refetch();
  };

  const isConsonant = /^[\u3131-\u314e]$/.test(searchParams.keyword ?? '');
  const activeTab = isConsonant ? searchParams.keyword : '';

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <section className='page_contents_wrap left_sec'>
        <h3 className='title mb-20px'>전체 약품 목록</h3>

        <Tabs
          activeKey={activeTab}
          onSelect={(k) => {
            searchParamsNavigation('medicine-management/tab-1', {
              ...searchParams,
              keyword: k,
            });
          }}
          className='my_mini_tabs mb-0px'
        >
          {[
            '',
            'ㄱ',
            'ㄴ',
            'ㄷ',
            'ㄹ',
            'ㅁ',
            'ㅂ',
            'ㅅ',
            'ㅇ',
            'ㅈ',
            'ㅊ',
            'ㅋ',
            'ㅌ',
            'ㅍ',
            'ㅎ',
          ].map((k) => (
            <Tab key={k} eventKey={k} title={k || '전체'} />
          ))}
        </Tabs>

        <div className='flex_row_between mb-20px mt-20px'>
          <div className='filter_contents'>
            {!isConsonant && (
              <>
                <span className='filter_text'>검색</span>
                <input
                  type='text'
                  className='my_input w-230px'
                  placeholder='약품명, 제조사를 입력해주세요.'
                  {...form.register('keyword')}
                />
                <TotalBtn
                  btnText='검색'
                  className='color2 w-70px filter_btn h-44px'
                  type='submit'
                />
              </>
            )}
          </div>

          <TotalBtn
            btnText='+ 의약품 등록 요청'
            className='color1 w-155px h-44px'
            onClick={handleMedicineRegisterRequestDetailModal}
          />
        </div>

        <div className='my_table_wrap setting_table mb-25px'>
          <table className='my_table basic_table pd-0'>
            <colgroup>
              <col style={{ width: '50px' }} />
              <col style={{ width: '120px' }} />
              <col />
              <col style={{ width: '110px' }} />
              <col style={{ width: '100px' }} />
              <col style={{ width: '60px' }} />
            </colgroup>
            <thead>
              <tr>
                <th>No.</th>
                <th>약칭</th>
                <th>약품명</th>
                <th>규격</th>
                <th>등록 상태</th>
                <th>상세</th>
              </tr>
            </thead>
            <tbody>
              {list.length > 0 ? (
                list.map((item, index) => {
                  const isBanned = item.isRegistered === true;

                  return (
                    <tr
                      key={item.oid}
                    >
                      <td>{index + 1}</td>
                      <td className={'t-left'}>{item.abbrName}</td>
                      <td className={'t-left'}>{item.name}</td>
                      <td style={{ wordBreak: 'break-all' }}>{item.size}</td>
                      <td>
                        {isBanned ? (
                          <span className='status_badge registered'>
                            이미 등록됨
                          </span>
                        ) : (
                          <button
                            className='status_btn register'
                            onClick={() =>
                              handleMedicineRegisterRequestModal(item)
                            }
                          >
                            학교약품등록
                          </button>
                        )}
                      </td>
                      <td>
                        <button
                          className='detail_btn'
                          onClick={() => handleMedicineDetail(item.oid)}
                        />
                      </td>
                    </tr>
                  );
                })
              ) : (
                <EmptyTr colSpan={6} />
              )}
            </tbody>
          </table>

          {/* ✅ 무한 스크롤 트리거 */}
          <div ref={bottomRef} style={{ height: 1 }} />
        </div>

        {/*<div className='flex_start'>*/}
        {/*  <TotalBtn*/}
        {/*    btnText='선택 삭제'*/}
        {/*    className='line w-92px h-46px'*/}
        {/*    onClick={handleDelete}*/}
        {/*  />*/}
        {/*</div>*/}
      </section>
    </form>
  );
};

export default AllMedicineList;
