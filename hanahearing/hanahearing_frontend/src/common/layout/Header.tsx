import { useEffect } from 'react';
import useGoToNavigation from '../hooks/useGoNavigation';
import { useAtom, useAtomValue, useSetAtom } from 'jotai';
import {
  franchiseBankAtom,
  franchiseCodeAtom,
  franchiseHearingAidRoyaltyAtom,
  franchiseIdAtom,
  franchiseNameAtom,
  franchiseNumberAtom,
  jwtInfo,
} from '../state';
import { useGetFranchiseUserIdFranchise } from '../../page/franchise/main/hooks/useGetFranchiseUserIdFranchise';
import { useModal } from '../hooks/useModal';
import { useResetData } from '../hooks/useResetData';
import Alert from '../mod/Alert';
import MyInfo from '../mod/MyInfo';
import { useLocation } from 'react-router-dom';
import { forbidSelectFranchisePath } from '../utils/forbidSelectFranchisePath';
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

interface ValuesForm {
  franchiseId: number;
  centerName: string;
  franchiseCode: string;
  /** 가맹 브랜드: HANA | CARE */
  franchiseBrand?: 'HANA' | 'CARE' | string;
}

export const Header = (props: HeaderProps) => {
  const { pathname } = useLocation();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  const { resetData } = useResetData();

  const jwt = useAtomValue(jwtInfo);
  const [selectedFranchiseId, setSelectedFranchiseId] =
    useAtom(franchiseIdAtom);
  const setSelectFranchiseName = useSetAtom(franchiseNameAtom);
  const setSelectFranchiseBank = useSetAtom(franchiseBankAtom);
  const setSelectFranchiseCode = useSetAtom(franchiseCodeAtom);
  const setSelectFranchiseNumber = useSetAtom(franchiseNumberAtom);
  const setSelectFranchiseHearingAidRoyalty = useSetAtom(
    franchiseHearingAidRoyaltyAtom,
  );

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

    const selectedFranchise = getFranchiseUserIdFranchise?.find(
      (item: any) => item.franchiseId === selectedFranchiseId,
    );
    if (selectedFranchise) {
      setSelectFranchiseHearingAidRoyalty({
        hearingAidRoyalty: selectedFranchise.hearingAidRoyalty,
        hearingAidRoyaltyAccept: selectedFranchise.hearingAidRoyaltyAccept,
      });
      setSelectFranchiseName(selectedFranchise.centerName);
      setSelectFranchiseBank(selectedFranchise.franchiseBank);
      setSelectFranchiseCode(selectedFranchise.franchiseCode);
      setSelectFranchiseNumber(selectedFranchise.registrationNumber);
    }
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
        setSelectFranchiseHearingAidRoyalty({
          hearingAidRoyalty:
            getFranchiseUserIdFranchise?.[1]?.hearingAidRoyalty,
          hearingAidRoyaltyAccept:
            getFranchiseUserIdFranchise?.[1]?.hearingAidRoyaltyAccept,
        });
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
      setSelectFranchiseHearingAidRoyalty({
        hearingAidRoyalty: getFranchiseUserIdFranchise?.[0]?.hearingAidRoyalty,
        hearingAidRoyaltyAccept:
          getFranchiseUserIdFranchise?.[0]?.hearingAidRoyaltyAccept,
      });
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
      getFranchiseUserIdFranchise.find((item: any) => {
        if (stored != null && item.franchiseId === stored) {
          setSelectFranchiseHearingAidRoyalty({
            hearingAidRoyalty: item.hearingAidRoyalty,
            hearingAidRoyaltyAccept: item.hearingAidRoyaltyAccept,
          });
          setSelectFranchiseName(item.centerName);
          setSelectFranchiseBank(item.franchiseBank);
          setSelectFranchiseCode(item.franchiseCode);
          setSelectFranchiseNumber(item.registrationNumber);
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

  const handleFranchiseChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedId = Number(e.target.value);
    setSelectedFranchiseId(selectedId);

    // 해당 franchiseId에 맞는 이름도 함께 설정
    const selectedFranchise = getFranchiseUserIdFranchise?.find(
      (item: any) => item.franchiseId === selectedId,
    );
    if (selectedFranchise) {
      setSelectFranchiseHearingAidRoyalty({
        hearingAidRoyalty: selectedFranchise.hearingAidRoyalty,
        hearingAidRoyaltyAccept: selectedFranchise.hearingAidRoyaltyAccept,
      });
      setSelectFranchiseName(selectedFranchise.centerName);
      setSelectFranchiseBank(selectedFranchise.franchiseBank);
      setSelectFranchiseCode(selectedFranchise.franchiseCode);
      setSelectFranchiseNumber(selectedFranchise.registrationNumber);
    }
  };

  const handleAlarm = () => {
    handleModal({
      isOpen: true,
      className: 'my_modal modal_alarm',
      title: '내 알림',
      modalSize: 'md',
      contents: <Alert setIsAlarm={props.setIsAlarm} />,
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

  const forbidSelectFranchise = (() => {
    const patternToRegex = (pattern: string): RegExp => {
      const regexString =
        pattern
          .split('/')
          .map((segment) => (segment.startsWith(':') ? '(\\d+)' : segment))
          .join('/') + '$';
      return new RegExp(regexString);
    };

    return forbidSelectFranchisePath.some((pattern) => {
      const regex = patternToRegex(pattern);
      return regex.test(pathname);
    });
  })();

  // 현재 선택 가맹의 브랜드 라벨 (CARE → 케어히어링, 그 외 → 하나히어링)
  const selectedFranchiseBrand = (
    getFranchiseUserIdFranchise as ValuesForm[] | undefined
  )?.find((item) => item.franchiseId === selectedFranchiseId)?.franchiseBrand;
  const brandLabel =
    selectedFranchiseBrand === 'CARE' ? '케어히어링' : '하나히어링';

  return (
    <>
      <div className="header_container">
        <div className="header_left">
          {props.location && (
            <>
              <img
                className="me-10px"
                src={process.env.PUBLIC_URL + '/assets/icons/ico_location.svg'}
                alt=""
              />
              <select
                className="form-select w-160px me-15px"
                onChange={handleFranchiseChange}
                value={selectedFranchiseId ?? ''} // ✅ defaultValue → value
                disabled={forbidSelectFranchise}
              >
                {getFranchiseUserIdFranchise?.map(
                  (item: ValuesForm, index: number) => {
                    if (item.franchiseId === 9999) return;

                    return (
                      <option key={index} value={item.franchiseId}>
                        {item.centerName}
                      </option>
                    );
                  },
                )}
              </select>
            </>
          )}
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
            <em className="brand_label">{brandLabel}</em>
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
