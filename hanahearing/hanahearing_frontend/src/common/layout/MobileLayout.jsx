import { useAtom, useSetAtom } from 'jotai';
import { useEffect, useLayoutEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useGetFranchiseUserIdFranchise } from '../../page/franchise/main/hooks/useGetFranchiseUserIdFranchise';
import { TermsChecker } from '../component/terms/TermsChecker';
import { useAuthReissue } from '../hooks/useAuthReissue';
import { useGetPageInfo } from '../hooks/useGetPageInfo';
import useGoToNavigation from '../hooks/useGoNavigation';
import { useModal } from '../hooks/useModal';
import {
  franchiseBankAtom,
  franchiseCodeAtom,
  franchiseIdAtom,
  franchiseNameAtom,
  franchiseNumberAtom,
  jwtInfo,
  printAuthorityListInfo,
} from '../state';
import { authCheck } from '../utils/authCheck';
import { forbidSelectFranchisePath } from '../utils/forbidSelectFranchisePath';
import { getValidStoredFranchiseId } from '../utils/franchiseAuth';
import Footer from './mobile/Footer';
import Header from './mobile/Header';
import HqHeader from './mobile/HqHeader.tsx';
import { MobileRouteGuard } from './MobileRouteGuard';

export default function MobileLayout() {
  const location = useLocation();
  const authCheckResult = authCheck();
  const [jwt, setJwt] = useAtom(jwtInfo);
  const setPrintAuthorityList = useSetAtom(printAuthorityListInfo);
  const pageInfo = useGetPageInfo(location.pathname);
  const { mutate: authReissue } = useAuthReissue();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  const [isAlarm, setIsAlarm] = useState(0);

  useEffect(() => {
    if (authCheckResult === 1) {
      setJwt(null);
      localStorage.removeItem('hanahearing_accessToken');
      goToNavigation(
        'login',
        {
          modal: {
            title: '오류',
            contents: '로그인이 되지 않은 사용자입니다.',
            type: 'error',
          },
        },
        true,
      );
      return;
    } else if (authCheckResult === 2) {
      setJwt(null);
      localStorage.removeItem('hanahearing_accessToken');
      goToNavigation(
        'login',
        {
          modal: {
            title: '오류',
            contents: '잘못된 접근입니다. 임의로 조작되었습니다.',
            type: 'error',
          },
        },
        true,
      );
      return;
    } else {
      if (authCheckResult?.exp < Date.now() / 1000) {
        setJwt(authCheckResult?.claims);
        setPrintAuthorityList(authCheckResult?.printAuthorityList || []);
        authReissue(undefined, {
          onSuccess: () => {
            setJwt(authCheckResult?.claims);
            setPrintAuthorityList(authCheckResult?.printAuthorityList || []);
            console.log('토큰 재발급 성공');
          },
          onError: () => {
            handleModal({
              isOpen: true,
              title: '접근 권한 오류',
              contents: '접근 권한이 없습니다.',
              type: 'error',
              closeAction() {
                goToNavigation('login', {}, true);
              },
            });
            setJwt(null);
            localStorage.removeItem('hanahearing_accessToken');
          },
        });
        return;
      }
      setJwt(authCheckResult?.claims);
      setPrintAuthorityList(authCheckResult?.printAuthorityList || []);
    }
  }, []);

  useLayoutEffect(() => {
    // 시도 1: window 스크롤
    window.scrollTo(0, 0);

    // 시도 2: 내부 스크롤 (예: .content_body)
    const contentBody = document.querySelector('.content_body');
    if (contentBody) {
      contentBody.scrollTop = 0;
    }

    // 시도 3: 더 바깥쪽 스크롤 (예: .content_wrapper)
    const contentWrapper = document.querySelector('.content_wrapper');
    if (contentWrapper) {
      contentWrapper.scrollTop = 0;
    }
  }, [location.pathname]);

  const [selectedFranchiseId, setSelectedFranchiseId] =
    useAtom(franchiseIdAtom);
  const setSelectFranchiseName = useSetAtom(franchiseNameAtom);
  const setSelectFranchiseBank = useSetAtom(franchiseBankAtom);
  const setSelectFranchiseCode = useSetAtom(franchiseCodeAtom);
  const setSelectFranchiseNumber = useSetAtom(franchiseNumberAtom);

  const { data: getFranchiseUserIdFranchise } = useGetFranchiseUserIdFranchise(
    Number(jwt?.userId),
  );

  useEffect(() => {
    // 새로고침 시 헤더 선택 복원.
    // 토큰 내 허용된 franchiseId 목록에 포함되는 값만 복원한다.
    const stored = getValidStoredFranchiseId({
      jwt,
      storageKey: 'franchiseId',
    });
    if (stored != null) {
      setSelectedFranchiseId(stored);
    }
  }, [jwt, setSelectedFranchiseId]);

  useEffect(() => {
    // 만약 selectedFranchiseId가 존재한다면
    if (!selectedFranchiseId) return;
    localStorage.setItem('franchiseId', String(selectedFranchiseId));
  }, [selectedFranchiseId]);

  useEffect(() => {
    // 최초 getFranchiseUserIdFranchise 값이 존재할 때
    const stored = getValidStoredFranchiseId({
      jwt,
      storageKey: 'franchiseId',
    });

    if (
      getFranchiseUserIdFranchise &&
      getFranchiseUserIdFranchise.length > 0 &&
      stored == null
    ) {
      if (getFranchiseUserIdFranchise?.[0]?.franchiseId === 9999) {
        setSelectedFranchiseId(getFranchiseUserIdFranchise?.[1]?.franchiseId);
        setSelectFranchiseName(getFranchiseUserIdFranchise?.[1]?.centerName);
        setSelectFranchiseBank(getFranchiseUserIdFranchise?.[1]?.franchiseBank);
        setSelectFranchiseCode(getFranchiseUserIdFranchise?.[1]?.franchiseCode);
        setSelectFranchiseNumber(
          getFranchiseUserIdFranchise?.[1]?.registrationNumber,
        );
        localStorage.setItem(
          'franchiseId',
          getFranchiseUserIdFranchise?.[1]?.franchiseId,
        );
        return;
      }
      setSelectedFranchiseId(getFranchiseUserIdFranchise?.[0]?.franchiseId);
      setSelectFranchiseName(getFranchiseUserIdFranchise?.[0]?.centerName);
      setSelectFranchiseBank(getFranchiseUserIdFranchise?.[0]?.franchiseBank);
      setSelectFranchiseCode(getFranchiseUserIdFranchise?.[0]?.franchiseCode);
      setSelectFranchiseNumber(
        getFranchiseUserIdFranchise?.[0]?.registrationNumber,
      );
      localStorage.setItem(
        'franchiseId',
        getFranchiseUserIdFranchise?.[0]?.franchiseId,
      );
    }
    // 새로고침 했는데 franchiseId 데이터가 있다면?
    else if (
      getFranchiseUserIdFranchise &&
      getFranchiseUserIdFranchise.length > 0
    ) {
      getFranchiseUserIdFranchise.find((item) => {
        if (stored != null && item.franchiseId === stored) {
          setSelectFranchiseName(item.centerName);
          setSelectFranchiseBank(item.franchiseBank);
          setSelectFranchiseCode(item.franchiseCode);
          setSelectFranchiseNumber(item.registrationNumber);
        }
      });
    }
  }, [getFranchiseUserIdFranchise]);

  const handleFranchiseChange = (e) => {
    const selectedId = Number(e.target.value);
    setSelectedFranchiseId(selectedId);

    // 해당 franchiseId에 맞는 이름도 함께 설정
    const selectedFranchise = getFranchiseUserIdFranchise?.find(
      (item) => item.franchiseId === selectedId,
    );
    if (selectedFranchise) {
      setSelectFranchiseName(selectedFranchise.centerName);
      setSelectFranchiseBank(selectedFranchise.franchiseBank);
      setSelectFranchiseCode(selectedFranchise.franchiseCode);
      setSelectFranchiseNumber(selectedFranchise.registrationNumber);
    }
  };

  const forbidSelectFranchise = (() => {
    const patternToRegex = (pattern) => {
      const regexString =
        pattern
          .split('/')
          .map((segment) => (segment.startsWith(':') ? '(\\d+)' : segment))
          .join('/') + '$';
      return new RegExp(regexString);
    };

    return forbidSelectFranchisePath.some((pattern) => {
      const regex = patternToRegex(pattern);
      return regex.test(location.pathname);
    });
  })();

  return (
    <>
      {jwt && <TermsChecker />}
      <div className="mobile-wrapper">
        <div className="">
          {jwt?.role === '1' ? (
            <HqHeader
              location={jwt?.role !== '1' && location}
              isAlarm={isAlarm}
              setIsAlarm={setIsAlarm}
            />
          ) : (
            <Header
              location={jwt?.role !== '1' && location}
              isAlarm={isAlarm}
              setIsAlarm={setIsAlarm}
            />
          )}
        </div>

        <div className="content_wrapper">
          {jwt?.role !== '1' && jwt?.role !== '4' && (
            <div
              className="content_header mobile d-flex align-items-center justify-content-start mt-10px"
              style={{ marginLeft: '10px' }}
            >
              {location && (
                <>
                  <img
                    className="me-10px"
                    src={
                      process.env.PUBLIC_URL + '/assets/icons/ico_location.svg'
                    }
                    alt=""
                  />
                  <select
                    className="form-select w-160px me-15px"
                    onChange={handleFranchiseChange}
                    value={selectedFranchiseId ?? ''} // ✅ defaultValue → value
                    disabled={forbidSelectFranchise}
                  >
                    {getFranchiseUserIdFranchise?.map((item, index) => {
                      if (item.franchiseId === 9999) return;

                      return (
                        <option key={index} value={item.franchiseId}>
                          {item.centerName}
                        </option>
                      );
                    })}
                  </select>
                </>
              )}
            </div>
          )}
          <div className="content_body">
            <MobileRouteGuard>
              <Outlet />
            </MobileRouteGuard>
          </div>
          {/* <Footer /> */}
        </div>
      </div>
    </>
  );
}
