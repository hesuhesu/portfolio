import React, { useState, useEffect } from 'react';
import Modal from 'react-bootstrap/Modal';
import useGoToNavigation from '../../hooks/useGoNavigation';
import { useModal } from '../../hooks/useModal';
import { usePostTermsAgree } from '../../hooks/terms/usePostTermsAgree';
import { useGetTermsClientInfo } from '../../hooks/terms/useGetTermsClientInfo';
import { createTermsSignature } from '../../utils/signatureUtils';
import { TermsModalInnerProps } from './types';
import { useAtomValue } from 'jotai';
import { jwtInfo, franchiseIdAtom, franchiseNameAtom } from '../../state';

export const TermsModalInner: React.FC<TermsModalInnerProps> = ({
  unagreedTerms,
  onComplete,
  onCancel,
}) => {
  const { goToNavigation } = useGoToNavigation();
  const [checkedStates, setCheckedStates] = useState<Record<number, boolean>>(
    {},
  );
  const [isProcessing, setIsProcessing] = useState(false);
  const [allAgree, setAllAgree] = useState(false);

  // API 데이터 로드 후 초기화
  useEffect(() => {
    if (unagreedTerms && unagreedTerms.length > 0) {
      const initialCheckedStates: Record<number, boolean> = {};
      unagreedTerms.forEach((term) => {
        initialCheckedStates[term.termsId] = false;
      });
      setCheckedStates(initialCheckedStates);
      setAllAgree(false);
    }
  }, [unagreedTerms]);

  const { handleModal, resetModal } = useModal();
  const { mutateAsync: postTermsAgree } = usePostTermsAgree();
  const userInfo = useAtomValue(jwtInfo);
  const franchiseId = useAtomValue(franchiseIdAtom);
  const franchiseName = useAtomValue(franchiseNameAtom);

  const handleCheckChange = (termsId: number, checked: boolean) => {
    const newCheckedStates = {
      ...checkedStates,
      [termsId]: checked,
    };
    setCheckedStates(newCheckedStates);

    // 모든 약관이 체크되었는지 확인
    const isAllChecked = unagreedTerms.every(
      (term) => newCheckedStates[term.termsId] === true,
    );
    setAllAgree(isAllChecked);
  };

  const handleTermsLink = (e: React.MouseEvent, termsId: number) => {
    e.preventDefault();
    goToNavigation(`member_term/${termsId}`, {}, false);
  };

  const handleAllAgreeToggle = () => {
    const newValue = !allAgree;
    const newCheckedStates: Record<number, boolean> = {};

    unagreedTerms.forEach((term) => {
      newCheckedStates[term.termsId] = newValue;
    });

    setCheckedStates(newCheckedStates);
    setAllAgree(newValue);
  };

  const handleSaveAll = async () => {
    const allChecked = unagreedTerms.every(
      (term) => checkedStates[term.termsId] === true,
    );

    if (!allChecked) {
      handleModal({
        isOpen: true,
        title: '약관 동의 필수',
        contents: '모든 필수 약관에 동의해주세요.',
        type: 'error',
        depth: 2,
      });
      return;
    }

    setIsProcessing(true);

    try {
      // 1. 클라이언트 IP 조회
      const clientInfoRes = await fetch(
        `${process.env.REACT_APP_SERVER_URL}/api/user/terms/client-info`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('hanahearing_accessToken')}`,
          },
        },
      );
      const clientInfoData = await clientInfoRes.json();
      const clientIp = clientInfoData?.ip;

      if (!clientIp) {
        throw new Error('클라이언트 IP 조회 실패');
      }

      // 2. 각 약관에 대해 서명 생성 및 저장
      const agreedTermsData: Array<{
        termsId: number;
        title: string;
        agreedAt: string;
      }> = [];

      for (const term of unagreedTerms) {
        // agreedAt 생성 (밀리초와 'Z' 제거, 백엔드 LocalDateTime 형식에 맞춤)
        const now = new Date();
        const agreedAt = now.toISOString().slice(0, 19);

        // 전자서명 생성
        const signResult = await createTermsSignature({
          termsInfo: {
            title: term.title || '',
            content: term.content || '',
            version: term.version || '',
          },
          userInfo: {
            userId: parseInt(userInfo?.userId || '0'),
            loginId: userInfo?.loginId || '',
            email: userInfo?.email || '',
            userName: userInfo?.name || '',
            franchiseId: franchiseId,
            franchiseName: franchiseName || null,
            registrationNumber: null, // TODO: registrationNumber atom 추가 필요
          },
          ip: clientIp,
          agreedAt,
        });

        if (!signResult.success) {
          throw new Error(signResult.error || '서명 생성 실패');
        }

        // API 호출
        const res = await postTermsAgree({
          termsId: term.termsId,
          data: {
            signature: signResult.signature!,
            publicKey: signResult.publicKey!,
            agreementTextHash: signResult.hash!,
            agreedAt,
            userAgent: navigator.userAgent.substring(0, 500),
            ip: clientIp,
          },
        });

        if (res?.data?.code !== '0000') {
          throw new Error('약관 동의 저장 실패');
        }

        // localStorage에 저장할 데이터 수집
        agreedTermsData.push({
          termsId: term.termsId,
          title: term.title || '',
          agreedAt,
        });
      }

      // 3. localStorage에 약관 동의 기록 저장
      const termsAgreementData = {
        userId: userInfo?.userId,
        agreedAt: new Date().toISOString(),
        terms: agreedTermsData,
      };
      localStorage.setItem(
        'hanahearing_termsAgreement',
        JSON.stringify(termsAgreementData),
      );

      // 성공
      resetModal(1);
      onComplete();
    } catch (error) {
      console.error('약관 동의 처리 오류:', error);
      handleModal({
        isOpen: true,
        title: '오류',
        contents: '약관 동의 처리 중 오류가 발생했습니다.',
        type: 'error',
        depth: 2,
      });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <>
      <Modal.Header>
        <Modal.Title>약관 동의</Modal.Title>
        <button
          type="button"
          className="btn-close"
          aria-label="Close"
          onClick={onCancel}
          disabled={isProcessing}
        />
      </Modal.Header>
      <Modal.Body>
        {/* 안내 문구 */}
        <div className="alert_text_wrap">
          안전한 데이터 유지와 지속적인 관리를 위해
          <br />
          약관 동의가 필요합니다.
        </div>

        {/* 전체 동의 */}
        <div className="terms_text_outer2 overflow-hidden h-54px">
          <div className="form-check my_privacy_check_wrap justify-content-start">
            <input
              className="form-check-input"
              type="checkbox"
              checked={allAgree}
              onChange={handleAllAgreeToggle}
              id="all-agree"
              disabled={isProcessing}
            />
            <label className="form-check-label" htmlFor="all-agree">
              모두 동의합니다.
            </label>
          </div>
        </div>

        {/* 개별 약관 */}
        {unagreedTerms.map((term, index) => (
          <div key={term.termsId}>
            <div className="form-check my_privacy_check_wrap2">
              <input
                className="form-check-input"
                type="checkbox"
                checked={checkedStates[term.termsId] || false}
                onChange={(e) =>
                  handleCheckChange(term.termsId, e.target.checked)
                }
                id={`term${term.termsId}-agree`}
                disabled={isProcessing}
              />
              <label
                className="form-check-label"
                htmlFor={`term${term.termsId}-agree`}
              >
                {term.isMandatory && '(필수)'} {term.title}
                <img
                  src={
                    process.env.PUBLIC_URL +
                    '/assets/icons/ai_list_link_icon.svg'
                  }
                  alt="약관 보기"
                  onClick={(e) => handleTermsLink(e, term.termsId)}
                  style={{ cursor: 'pointer' }}
                />
                에 동의합니다.
              </label>
            </div>
            <div className="divider my-16px"></div>
          </div>
        ))}

        {/* 확인/취소 버튼 */}
        <div className="d-flex justify-content-end gap-2">
          <button
            className="btn btn-light color-4 w-90px btn_md"
            onClick={onCancel}
            disabled={isProcessing}
          >
            취소
          </button>
          <button
            className="btn btn-primary color-3 w-90px btn_md"
            onClick={handleSaveAll}
            disabled={isProcessing}
          >
            {isProcessing ? '처리중...' : '확인'}
          </button>
        </div>
      </Modal.Body>
    </>
  );
};
