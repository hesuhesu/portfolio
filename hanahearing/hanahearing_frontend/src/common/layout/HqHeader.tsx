import { useEffect } from 'react';
import useGoToNavigation from '../hooks/useGoNavigation';
import { useAtom, useAtomValue, useSetAtom } from 'jotai';
import {
  hqFranchiseBankAtom,
  hqFranchiseCodeAtom,
  hqFranchiseIdAtom,
  hqFranchiseNameAtom,
  jwtInfo,
} from '../state';
import { useModal } from '../hooks/useModal';
import { useResetData } from '../hooks/useResetData';
import Alert from '../mod/Alert';
import MyInfo from '../mod/MyInfo';
import { useLocation } from 'react-router-dom';
import { useGetFranchise } from '../../page/franchise/main/hooks/useGetFranchise';
import { getValidStoredFranchiseId } from '../utils/franchiseAuth';

interface HeaderProps {
  location?: boolean;
  breadcrumb?: boolean;
  b_title?: string;
  b_text1?: string;
  b_text2?: string;
  b_text3?: string;
  isAlarm: number;
  setIsAlarm: (value: number) => void;
  showDrawer: boolean;
  setShowDrawer?: React.Dispatch<React.SetStateAction<boolean>>;
}

export const HqHeader = (props: HeaderProps) => {
  const { pathname } = useLocation();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  const { resetData } = useResetData();

  const jwt = useAtomValue(jwtInfo);
  const [selectedFranchiseId, setSelectedFranchiseId] =
    useAtom(hqFranchiseIdAtom);
  const setSelectFranchiseName = useSetAtom(hqFranchiseNameAtom);
  const setSelectFranchiseBank = useSetAtom(hqFranchiseBankAtom);
  const setSelectFranchiseCode = useSetAtom(hqFranchiseCodeAtom);

  const { data: getFranchiseUserIdFranchise } = useGetFranchise();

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
      setSelectedFranchiseId(getFranchiseUserIdFranchise?.[0]?.franchiseId);
      setSelectFranchiseName(getFranchiseUserIdFranchise?.[0]?.centerName);
      setSelectFranchiseBank(getFranchiseUserIdFranchise?.[0]?.franchiseBank);
      setSelectFranchiseCode(getFranchiseUserIdFranchise?.[0]?.franchiseCode);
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
      getFranchiseUserIdFranchise.find((item: any) => {
        if (stored != null && item.franchiseId === stored) {
          setSelectFranchiseName(item.centerName);
          setSelectFranchiseBank(item.franchiseBank);
          setSelectFranchiseCode(item.franchiseCode);
        }
      });
    }
  }, [getFranchiseUserIdFranchise]);

  const handleLogout = () => {
    resetData();
    // 즉시 페이지 이동하여 불필요한 API 호출 및 컴포넌트 리렌더링 에러 방지
    const loginPath = (process.env.PUBLIC_URL || '') + '/login';
    window.location.href = loginPath;
  };

  const handleAlarm = () => {
    handleModal({
      isOpen: true,
      className: 'my_modal modal_alarm',
      title: '내 알림',
      contents: <Alert setIsAlarm={props.setIsAlarm} />,
      modalSize: 'md',
      type: '',
      depth: 4,
    });
  };

  const handleMyInfo = () => {
    handleModal({
      isOpen: true,
      className: 'my_modal modal_alarm',
      title: '내 정보',
      contents: <MyInfo />,
      type: '',
      depth: 3,
    });
  };

  return (
    <>
      <div className="header_container">
        <div className="header_left">
          {props.breadcrumb && (
            <div className="mybreadcrumb">
              <div className="breadcrumb_heading">{props.b_title ?? ''}</div>
              <div className="breadcrumb_text">
                {props.b_text1 ?? ''}
                {props.b_text2 && <div className="b_arrow"></div>}
                {props.b_text2 ?? ''}
                {props.b_text3 && <div className="b_arrow"></div>}
                {props.b_text3 ?? ''}
              </div>
            </div>
          )}
        </div>
        <div className="header_right">
          <div className="user_info">
            {jwt?.name}
            <span>{jwt?.email}</span>
          </div>
          <div className="header_buttons">
            <button className="nav-link" style={{ cursor: 'default' }}>
              <img
                src={
                  props.isAlarm > 0
                    ? process.env.PUBLIC_URL +
                      '/assets/icons/ico_alarm_active.svg'
                    : process.env.PUBLIC_URL + '/assets/icons/ico_alarm.svg'
                }
                alt=""
                onClick={handleAlarm}
                style={{ cursor: 'pointer' }}
              />
            </button>
            <button className="nav-link" style={{ cursor: 'default' }}>
              <img
                src={process.env.PUBLIC_URL + '/assets/icons/ico_mypage.svg'}
                alt=""
                onClick={handleMyInfo}
                style={{ cursor: 'pointer' }}
              />
            </button>
            <button className="nav-link" style={{ cursor: 'default' }}>
              <img
                src={process.env.PUBLIC_URL + '/assets/icons/ico_number.svg'}
                alt=""
                style={{
                  cursor: 'pointer',
                  filter: props.showDrawer
                    ? 'brightness(0) saturate(100%) invert(14%) sepia(40%) saturate(1200%) hue-rotate(195deg) brightness(25%) contrast(90%)'
                    : 'none',
                }}
                onClick={() =>
                  props.setShowDrawer &&
                  props.setShowDrawer((prev: boolean) => !prev)
                }
              />
            </button>
            <button className="nav-link" style={{ cursor: 'default' }}>
              <img
                src={process.env.PUBLIC_URL + '/assets/icons/ico_logout.svg'}
                alt=""
                onClick={handleLogout}
                style={{ cursor: 'pointer' }}
              />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
