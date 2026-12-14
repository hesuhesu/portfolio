import dayjs from 'dayjs';
import { useAtom } from 'jotai';
import { useEffect, useRef, useState } from 'react';
import { Outlet } from 'react-router-dom';
import { usePostAuthReissue } from '../../hooks/auth/usePostAuthReissue';
import { useGetCommcode } from '../../hooks/commcode/useGetCommcode';
import ScrollButton from '../components/scrollButton/ScrollButton';
import useGoToNavigation from '../hooks/useGoToNavigation';
import { useModal } from '../hooks/useModal';
import { useResetData } from '../hooks/useResetData';
import { useSetCommCodeInfo } from '../hooks/useSetCommCodeInfo';
import { aiInfo, jwtInfo } from '../state';
import { authCheck } from '../utils/authCheck';
import { ListSaveContext } from '../utils/ListSaveContext';
import Footer from './private/Footer';
import Header from './private/Header';

const allowedPaths = ['menu/my-info'];

const extendedYearPaths = ['basic-data/tab-1', 'basic-data/tab-2', 'home'];

const PrivateLayout = () => {
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  const authCheckResult = authCheck();
  const [jwt, setJwt] = useAtom(jwtInfo);
  const [aiString, setAiString] = useAtom(aiInfo);

  const { setCommCodeByCategory } = useSetCommCodeInfo();

  // API에서 데이터 받아오고
  const { data: getCommCode } = useGetCommcode(null);
  const { mutate: postAuthReissue } = usePostAuthReissue();

  const { resetData } = useResetData();

  // 카테고리별로 분리 저장
  setCommCodeByCategory(getCommCode);

  useEffect(() => {
    // if (localStorage.getItem('flagHealthCheck') === 'Y') {
    //   handleModal({
    //     isOpen: true,
    //     type: 'alert',
    //     title: '보안 조치 안내',
    //     contents:
    //       '보안 조치를 위해 문진표를 방문한 후 이용이 제한됩니다.\n1. 동시에 탭을 켜놓고 새로고침 했을 경우\n2. 탭을 닫았다 다시 home 혹은 login 창으로 방문했을 경우',
    //     closeAction: () => {
    //       localStorage.removeItem('flagHealthCheck');
    //       localStorage.removeItem('autoLogin');
    //       localStorage.removeItem('authId');
    //       localStorage.removeItem('authPw');
    //       resetData();
    //     },
    //   });
    //   return;
    // }
    if (authCheckResult === 1) {
      // showToast({
      //   string: '로그인 후 접근해주세요!',
      //   type: 1, // 0: success, 1: error
      // });
      goToNavigation('login', {}, true);
    } else if (authCheckResult === 2) {
      // showToast({
      //   string: '잘못된 접근입니다.',
      //   type: 1, // 0: success, 1: error
      // });
      goToNavigation('login', {}, true);
    } else {
      if (authCheckResult?.exp < Date.now() / 1000) {
        // showToast({
        //   string: '토큰 만료! 재 로그인 해주세요.',
        //   type: 1, // 0: success, 1: error
        // });
        postAuthReissue(undefined, {
          onSuccess: (res) => {
            if (res.status === 200) {
              return;
            }
            goToNavigation('login', {}, true);
            // handleModal({
            //   isOpen: true,
            //   type: 'alert',
            //   contents: '토큰 만료! 재 로그인 해주세요.',
            //   closeAction: () => goToNavigation('login', {}, true),
            // });
          },
          onError: () => {
            goToNavigation('login', {}, true);
            // handleModal({
            //   isOpen: true,
            //   type: 'alert',
            //   contents: '토큰 만료! 재 로그인 해주세요.',
            //   closeAction: () => goToNavigation('login', {}, true),
            // });
          },
        });
        return;
      }
      setJwt(authCheckResult?.claims);
    }
  }, []);

  useEffect(() => {
    if (!location) return;
    if (
      !isAllowedPath(location.pathname) &&
      (jwt?.schoolList === null || jwt?.schoolList.length === 0)
    ) {
      goToNavigation('login', {}, true);
      return;
    }
  }, [location, jwt, goToNavigation]);

  const isAllowedPath = (pathname) => {
    return allowedPaths.some((path) => pathname.includes(path));
  };

  const isExtendedYearPath = (pathname) => {
    return extendedYearPaths.some((path) => pathname.includes(path));
  };

  const listSaveRef = useRef();

  // 채팅방 보여주기
  const [showChatList, setShowChatList] = useState(false);

  useEffect(() => {
    if (!location?.search) return;

    const params = new URLSearchParams(location.search);

    const startDateParam = params.get('startDate');
    const endDateParam = params.get('endDate');
    const startYearMonthParam = params.get('startYearMonth');
    const endYearMonthParam = params.get('endYearMonth');
    const dateParam = params.get('date');
    const yearParam = params.get('year');

    const currentSchoolYear = getCurrentSchoolYear();
    const minSchoolYear = currentSchoolYear - 5;

    const maxSchoolYear = isExtendedYearPath(location.pathname)
      ? currentSchoolYear + 1
      : currentSchoolYear;

    // year 검증
    if (yearParam) {
      const year = Number(yearParam);
      if (year < minSchoolYear || year > maxSchoolYear) {
        // handleModal({
        //   isOpen: true,
        //   contents: '검색할 수 없는 학년도입니다.',
        //   type: 'alert',
        //   closeAction: () => {
        //     goToNavigation(-1, {}, false);
        //   },
        // });
        goToNavigation(-1, {}, false);
        return;
      }
    }

    const isDateOutOfRange = (dateStr) => {
      const date = dayjs(dateStr);
      if (!date.isValid()) return true;

      for (let y = minSchoolYear; y <= maxSchoolYear; y++) {
        const { start, end } = getSchoolYearRange(y);
        if (
          date.isSame(start, 'day') ||
          date.isSame(end, 'day') ||
          (date.isAfter(start) && date.isBefore(end))
        ) {
          return false;
        }
      }
      return true;
    };

    // if (dateParam && isDateOutOfRange(dateParam)) {
    //   goToNavigation(-1, {}, false);
    //   // handleModal({
    //   //   isOpen: true,
    //   //   contents: '시작일자 범위를 벗어났습니다.',
    //   //   type: 'alert',
    //   //   closeAction: () => {
    //   //     goToNavigation(-1, {}, false);
    //   //   },
    //   // });
    //   return;
    // }

    if (startDateParam && isDateOutOfRange(startDateParam)) {
      goToNavigation(-1, {}, false);
      // handleModal({
      //   isOpen: true,
      //   contents: '시작일자 범위를 벗어났습니다.',
      //   type: 'alert',
      //   closeAction: () => {
      //     goToNavigation(-1, {}, false);
      //   },
      // });
      return;
    }

    if (endDateParam && isDateOutOfRange(endDateParam)) {
      goToNavigation(-1, {}, false);
      // handleModal({
      //   isOpen: true,
      //   contents: '종료일자 범위를 벗어났습니다.',
      //   type: 'alert',
      //   closeAction: () => {
      //     goToNavigation(-1, {}, false);
      //   },
      // });
      return;
    }

    if (startYearMonthParam && isDateOutOfRange(startYearMonthParam)) {
      goToNavigation(-1, {}, false);
      return;
    }
    if (endYearMonthParam && isDateOutOfRange(endYearMonthParam)) {
      goToNavigation(-1, {}, false);
      return;
    }

    // dateParam
    if (dateParam && isDateOutOfRange(dateParam)) {
      if (location.pathname.includes('home')) {
        params.set('date', dayjs().format('YYYY-MM-DD'));
        window.history.replaceState(
          null,
          '',
          `${location.pathname}?${params.toString()}`,
        );
      } else if (location.pathname.includes('search-total')) {
        return;
      }
    }
  }, [location.search, goToNavigation]);

  const getCurrentSchoolYear = () => {
    const now = dayjs();
    return now.month() >= 2 ? now.year() : now.year() - 1;
  };
  const getSchoolYearRange = (schoolYear) => {
    return {
      start: dayjs(`${schoolYear}-03-01`).startOf('day'),
      end: dayjs(`${schoolYear + 1}-03-01`)
        .subtract(1, 'day')
        .endOf('day'),
    };
  };

  useEffect(() => {
    if (aiString) {
      setShowChatList(true);
    }
  }, [aiString]);

  return (
    <>
      <ScrollButton />

      <div className='private_wrap'>
        {/* <HeaderPublish2 /> */}
        <ListSaveContext.Provider value={{ saveRef: listSaveRef }}>
          <Header />
          <Outlet />
          <Footer />
        </ListSaveContext.Provider>
      </div>
    </>
  );
};

export default PrivateLayout;
