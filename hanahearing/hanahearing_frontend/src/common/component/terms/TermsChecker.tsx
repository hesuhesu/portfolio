import React, { useEffect, useState } from 'react';
import { useGetTermsCheck } from '../../hooks/terms';
import { TermsModalInner } from './TermsModalInner';
import { TermsCheckItem, TermsCheckerProps } from './types';
import { useModal } from '../../hooks/useModal';
import { useResetData } from '../../hooks/useResetData';

const STORAGE_KEY = 'hanahearing_termsAgreed';

export const TermsChecker: React.FC<TermsCheckerProps> = ({ onAllAgreed }) => {
  const [shouldCheck, setShouldCheck] = useState(false);
  const [unagreedTerms, setUnagreedTerms] = useState<TermsCheckItem[]>([]);

  const { data: termsCheckData } = useGetTermsCheck(shouldCheck);
  const { handleModal } = useModal();
  const { resetData } = useResetData();

  useEffect(() => {
    const isAlreadyAgreed = localStorage.getItem(STORAGE_KEY) === 'true';

    if (isAlreadyAgreed) {
      setShouldCheck(false);
      return;
    }

    setShouldCheck(true);
  }, []);

  useEffect(() => {
    if (!termsCheckData) return;

    if (termsCheckData.allMandatoryAgreed) {
      localStorage.setItem(STORAGE_KEY, 'true');
      setShouldCheck(false);
      if (onAllAgreed) {
        onAllAgreed();
      }
      return;
    }

    const unagreed = termsCheckData.items.filter(
      (item) => item.isMandatory && !item.agreed,
    );

    if (unagreed.length > 0) {
      setUnagreedTerms(unagreed);
    }
  }, [termsCheckData, onAllAgreed]);

  // 미동의 약관이 있을 때 모달 표시
  useEffect(() => {
    if (unagreedTerms.length > 0) {
      handleModal({
        isOpen: true,
        modalSize: 'md',
        noHeader: true,
        className: 'my_modal my_modal_400',
        contents: (
          <TermsModalInner
            unagreedTerms={unagreedTerms}
            onComplete={handleAllComplete}
            onCancel={handleAttemptClose}
          />
        ),
        type: '',
        depth: 1,
        backdrop: 'static',
        keyboard: false,
      });
    }
  }, [unagreedTerms]);

  const handleAllComplete = () => {
    localStorage.setItem(STORAGE_KEY, 'true');
    setUnagreedTerms([]);
    setShouldCheck(false);
    if (onAllAgreed) {
      onAllAgreed();
    }
  };

  const handleAttemptClose = () => {
    handleModal({
      isOpen: true,
      title: '약관 동의 필수',
      contents:
        '필수 약관에 동의하지 않으면 서비스를 이용할 수 없습니다.\n로그아웃 하시겠습니까?',
      type: 'warning',
      depth: 2,
      callback: () => {
        resetData();
        // 즉시 페이지 이동하여 불필요한 API 호출(alert, reissue) 방지
        const loginPath = (process.env.PUBLIC_URL || '') + '/login';
        window.location.href = loginPath;
      },
      closeAction: () => {},
    });
  };

  return null; // 모달은 useEffect에서 handleModal()로 표시
};
