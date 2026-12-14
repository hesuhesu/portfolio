import dayjs from 'dayjs';
import { useAtomValue } from 'jotai';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useQueryParam } from '../../../common/hooks/useQueryParam';
import { useUpdateQueryParam } from '../../../common/hooks/useUpdateQueryParams';
import { jwtInfo, schoolInfo, toastAtom } from '../../../common/state';
import { useGetAdminProgramManagement } from '../../../hooks/admin-program-management/useGetAdminProgramManagement';
import { useGetDiary } from '../../../hooks/diary/useGetDiary';
import { usePostDiary } from '../../../hooks/diary/usePostDiary';
import { useGetCommunityNoticePopup } from '../../../hooks/community/useGetCommunityNoticePopup';
import useGoToNavigation from '../../../common/hooks/useGoToNavigation';
import {
  defaultGetDiaryApiForm,
  defaultPostDiaryApiForm,
  GetDiaryApiForm,
} from '../../../interface/diary';
// import Left1 from './features/Left1';
// import Left2 from './features/Left2';
import Right from './features/Right';
import Top1 from './features/Top1';
import Top2 from './features/Top2';
import Top3 from './features/Top3';
import Top4 from './features/Top4';
import Top5 from './features/Top5';
import UpdateSlideModal from './UpdateSlideModal';
import { useSetAtom } from 'jotai/index';

const Main = () => {
  const jwt = useAtomValue(jwtInfo);
  const school = useAtomValue(schoolInfo);

  const setToast = useSetAtom(toastAtom);
  const { goToNavigation } = useGoToNavigation();

  // ✅ URL에서 날짜를 읽어옴
  const queryDate = useQueryParam('date');
  const today = dayjs().format('YYYY-MM-DD');
  const initialDay = queryDate || today;

  const updateQueryParam = useUpdateQueryParam();

  // ✅ 날짜 상태
  const [day, setDay] = useState<string>(initialDay);

  // 일지 조회용
  const [searchParams, setSearchParams] = useState<GetDiaryApiForm>({
    ...defaultGetDiaryApiForm,
    schoolOid: Number(school?.oid),
    schoolSub:
      localStorage.getItem('schoolSub') ?? school?.mySchoolSubList?.[0] ?? '',
  });
  // 관리자 프로그램 설정 조회용
  const [schoolOid, setSchoolOid] = useState<number | null>(
    school?.oid ?? null,
  );
  // 일지 조회
  const { data: getDiary } = useGetDiary(searchParams);
  // 관리자 프로그램 설정 조회
  const { data: getAdminProgramManagement } =
    useGetAdminProgramManagement(schoolOid);
  // const { data: getAdminMedicalSurvey } = useGetAdminMedicalSurvey(schoolOid);
  const { mutate: postDiary } = usePostDiary();
  const { data: popupNoticeList } = useGetCommunityNoticePopup();

  // 팝업 초기 flag
  const [isPopupReady, setIsPopupReady] = useState(false);
  const [hiddenPopupOids, setHiddenPopupOids] = useState<number[]>([]);
  const [popupPositions, setPopupPositions] = useState<
    Record<number, { top: number; left: number }>
  >({});
  const [draggingPopupOid, setDraggingPopupOid] = useState<number | null>(null);
  const [selectedPopupImageSrc, setSelectedPopupImageSrc] = useState<
    string | null
  >(null);
  const draggingPopupRef = useRef<{
    oid: number;
    offsetX: number;
    offsetY: number;
  } | null>(null);
  const mousePositionRef = useRef<{ x: number; y: number } | null>(null);
  const dragRafRef = useRef<number | null>(null);

  useEffect(() => {
    if (queryDate) {
      setDay(queryDate);
    }
  }, [queryDate]);

  useEffect(() => {
    updateQueryParam('date', day);
    setSearchParams({
      ...searchParams,
      date: day,
    });

    if (day !== dayjs().format('YYYY-MM-DD')) {
      setToast({
        string: `오늘이 아닌 ${day} 날짜에 기록됩니다.`,
        type: 1,
        size: 'xxl',
        delay: 3000,
        show: true,
      });
    }
  }, [day]);

  useEffect(() => {
    if (school) {
      setSearchParams({
        ...searchParams,
        schoolOid: Number(school?.oid),
        schoolSub:
          localStorage.getItem('schoolSub') ??
          school?.mySchoolSubList?.[0] ??
          '',
        date: day,
      });
      setSchoolOid(school.oid ?? null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [school]);

  useEffect(() => {
    if (!getDiary) return;
    if (getDiary?.length === 0) {
      postDiary({
        ...defaultPostDiaryApiForm,
        schoolOid: Number(school?.oid),
        schoolSub:
          school?.type === 'A' ? searchParams?.schoolSub : String(school?.type),
        memberOid: Number(jwt?.['1004IlgUserOid']),
        date: day,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [getDiary]);

  const [isLeftVisible, setIsLeftVisible] = useState(true);

  const [activeTab, setActiveTab] = useState<string>('');
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState<boolean>(false);

  const sortedPopupNoticeList = useMemo(() => {
    if (!popupNoticeList) return [];
    return [...popupNoticeList].sort((a: any, b: any) => {
      const ap = a?.popupPriority ?? 999;
      const bp = b?.popupPriority ?? 999;
      if (ap !== bp) return ap - bp; // 1이 가장 먼저
      return dayjs(b?.registDt).valueOf() - dayjs(a?.registDt).valueOf();
    });
  }, [popupNoticeList]);

  // 페이지 로드 시 업데이트 모달 자동 열기
  useEffect(() => {
    // localStorage에서 "다시보지않기" 설정 확인
    const dontShowAgain = localStorage.getItem('updateModalDontShow');
    if (!dontShowAgain) {
      setIsUpdateModalOpen(true);
    }
  }, []); // 빈 배열로 마운트 시에만 실행

  const handleCloseUpdateModal = () => {
    setIsUpdateModalOpen(false);
  };

  const handleDontShowAgain = () => {
    localStorage.setItem('updateModalDontShow', 'true');
    setIsUpdateModalOpen(false);
  };

  useEffect(() => {
    if (!popupNoticeList || popupNoticeList.length === 0) return;

    const today = dayjs().format('YYYY-MM-DD');

    const hidden = popupNoticeList
      .filter(
        (item: any) =>
          localStorage.getItem(`mainPopupHidden:${item.oid}`) === today,
      )
      .map((item: any) => item.oid);

    setHiddenPopupOids(hidden);
    setIsPopupReady(true); // ✅ 준비 완료
  }, [popupNoticeList]);

  useEffect(() => {
    if (!popupNoticeList || popupNoticeList.length === 0) return;
    setPopupPositions((prev) => {
      const next = { ...prev };
      popupNoticeList.forEach((item: any, idx: number) => {
        if (!next[item.oid]) {
          next[item.oid] = {
            top: 100 + idx * 24,
            left: 120 + idx * 24,
          };
        }
      });
      return next;
    });
  }, [popupNoticeList]);

  useEffect(() => {
    const applyDragPosition = () => {
      dragRafRef.current = null;
      const dragging = draggingPopupRef.current;
      const mouse = mousePositionRef.current;
      if (!dragging || !mouse) return;
      setPopupPositions((prev) => ({
        ...prev,
        [dragging.oid]: {
          top: Math.max(0, mouse.y - dragging.offsetY),
          left: Math.max(0, mouse.x - dragging.offsetX),
        },
      }));
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!draggingPopupRef.current) return;
      mousePositionRef.current = { x: e.clientX, y: e.clientY };
      if (dragRafRef.current !== null) return;
      dragRafRef.current = window.requestAnimationFrame(applyDragPosition);
    };

    const handleMouseUp = () => {
      draggingPopupRef.current = null;
      mousePositionRef.current = null;
      setDraggingPopupOid(null);
      document.body.style.userSelect = '';
      document.body.style.cursor = '';
      if (dragRafRef.current !== null) {
        window.cancelAnimationFrame(dragRafRef.current);
        dragRafRef.current = null;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      if (dragRafRef.current !== null) {
        window.cancelAnimationFrame(dragRafRef.current);
        dragRafRef.current = null;
      }
      document.body.style.userSelect = '';
      document.body.style.cursor = '';
    };
  }, []);

  const handlePopupContentClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    const imageEl = target.closest('img') as HTMLImageElement | null;
    if (!imageEl) return;
    const src = imageEl.currentSrc || imageEl.src;
    if (!src) return;
    setSelectedPopupImageSrc(src);
  };

  const handlePopupHeaderMouseDown = (
    e: React.MouseEvent<HTMLDivElement>,
    oid: number,
    idx: number,
  ) => {
    // 버튼 클릭은 드래그 시작 제외
    const target = e.target as HTMLElement;
    if (target.closest('button')) return;

    const currentPos = popupPositions[oid] ?? {
      top: 100 + idx * 24,
      left: 120 + idx * 24,
    };
    draggingPopupRef.current = {
      oid,
      offsetX: e.clientX - currentPos.left,
      offsetY: e.clientY - currentPos.top,
    };
    mousePositionRef.current = { x: e.clientX, y: e.clientY };
    setDraggingPopupOid(oid);
    document.body.style.userSelect = 'none';
    document.body.style.cursor = 'grabbing';
    e.preventDefault();
  };

  // 모달 컨텐츠를 함수로 생성

  return (
    <>
      {/* 업데이트 슬라이드 모달 */}
      {/*<UpdateSlideModal*/}
      {/*  isOpen={isUpdateModalOpen}*/}
      {/*  onClose={handleCloseUpdateModal}*/}
      {/*  onDontShowAgain={handleDontShowAgain}*/}
      {/*/>*/}
      {isPopupReady &&
        sortedPopupNoticeList
          ?.filter((item: any) => !hiddenPopupOids.includes(item.oid))
          ?.map((item: any, idx: number) => (
            <div
              key={item.oid}
              style={{
                position: 'fixed',
                top: `${(popupPositions[item.oid]?.top ?? 100 + idx * 24).toString()}px`,
                left: `${(popupPositions[item.oid]?.left ?? 120 + idx * 24).toString()}px`,
                zIndex: 3000 + idx,
                width: '460px',
                background: '#fff',
                border: '1px solid #d9d9d9',
                boxShadow: '0 12px 30px rgba(0,0,0,0.18)',
                borderRadius: '8px',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  padding: '10px 12px',
                  background:
                    'linear-gradient(135deg, rgb(44, 62, 80) 0%, rgb(52, 73, 94) 100%)',
                  borderBottom: '1px solid #3f556b',
                  fontWeight: 700,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  color: '#fff',
                  userSelect: 'none',
                  cursor: draggingPopupOid === item.oid ? 'grabbing' : 'grab',
                }}
                onMouseDown={(e) =>
                  handlePopupHeaderMouseDown(e, item.oid, idx)
                }
              >
                <span style={{ color: '#fff', fontWeight: 700 }}>
                  공지사항 - {item.title}
                </span>
                <button
                  type='button'
                  style={{
                    border: 'none',
                    background: 'transparent',
                    cursor: 'pointer',
                    color: '#fff',
                    fontWeight: 700,
                  }}
                  onClick={() =>
                    setHiddenPopupOids((prev) => [...prev, item.oid])
                  }
                >
                  X
                </button>
              </div>
              <div
                className='main_notice_popup_content'
                style={{
                  padding: '14px',
                  maxHeight: '420px',
                  overflowY: 'auto',
                }}
                onClick={handlePopupContentClick}
                dangerouslySetInnerHTML={{ __html: item.content || '' }}
              />
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr auto',
                  alignItems: 'center',
                  borderTop: '1px solid #ececec',
                  padding: '10px 12px',
                  gap: '10px',
                }}
              >
                <button
                  type='button'
                  style={{
                    justifySelf: 'start',
                    width: '116px',
                    height: '36.8px',
                    border: 'none',
                    borderRadius: '6px',
                    background: '#18afba',
                    color: '#ffffff',
                    fontSize: '14px',
                    cursor: 'pointer',
                    padding: '0 8px',
                  }}
                  onClick={() =>
                    goToNavigation(
                      `community/tab-1/detail/${item.oid}`,
                      { focusOid: item.oid },
                      false,
                    )
                  }
                >
                  공지사항 바로가기
                </button>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    type='button'
                    style={{
                      height: '36.8px',
                      border: 'none',
                      borderRadius: '6px',
                      background: '#6b7280',
                      color: '#fff',
                      fontSize: '14px',
                      cursor: 'pointer',
                      padding: '0 12px',
                    }}
                    onClick={() => {
                      localStorage.setItem(
                        `mainPopupHidden:${item.oid}`,
                        dayjs().format('YYYY-MM-DD'),
                      );
                      setHiddenPopupOids((prev) => [...prev, item.oid]);
                    }}
                  >
                    오늘하루 보지않기
                  </button>
                  <button
                    type='button'
                    style={{
                      height: '36.8px',
                      border: '1px solid #d1d5db',
                      borderRadius: '6px',
                      background: '#ffffff',
                      color: '#111827',
                      fontSize: '14px',
                      cursor: 'pointer',
                      padding: '0 14px',
                    }}
                    onClick={() =>
                      setHiddenPopupOids((prev) => [...prev, item.oid])
                    }
                  >
                    닫기
                  </button>
                </div>
              </div>
            </div>
          ))}

      {selectedPopupImageSrc && (
        <div
          className='main_notice_popup_image_viewer'
          onClick={() => setSelectedPopupImageSrc(null)}
        >
          <div
            className='main_notice_popup_image_viewer_inner'
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type='button'
              className='main_notice_popup_image_viewer_close'
              onClick={() => setSelectedPopupImageSrc(null)}
            >
              닫기
            </button>
            <img src={selectedPopupImageSrc} alt='popup-original' />
          </div>
        </div>
      )}

      <main className='main_wrap'>
        <section className='main-top_sec'>
          <Top1 day={day} setDay={setDay} activeTab={activeTab} />
          <Top2
            day={day}
            getDiary={getDiary}
            getAdminProgramManagement={getAdminProgramManagement}
            schoolSub={activeTab}
          />
          <Top3 />
          <Top4 getDiary={getDiary} />
          <Top5 />
        </section>
        <section className='main-bottom-sec'>
          {/* {isLeftVisible && (
            <div className='main-bottom-left'>
              <Left1
                getDiary={getDiary}
                // getAdminMedicalSurvey={getAdminMedicalSurvey}
              />
              <Left2 day={day} getDiary={getDiary} />
            </div>
          )} */}
          <Right
            isLeftVisible={isLeftVisible}
            setIsLeftVisible={setIsLeftVisible}
            getDiary={getDiary}
            setSearchParams={setSearchParams}
            getAdminProgramManagement={getAdminProgramManagement}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
          />
        </section>
      </main>
    </>
  );
};

export default Main;
