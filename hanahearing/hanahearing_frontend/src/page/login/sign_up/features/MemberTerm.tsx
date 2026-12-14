import { useEffect, useState } from 'react';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';
import { useModal } from '../../../../common/hooks/useModal';
import { useFindTerm } from '../hooks/useFindTerm';
import parse from 'html-react-parser';

const MemberTerm = () => {
  const { handleModal } = useModal();
  const { data, isLoading, isError } = useFindTerm();
  const { goToNavigation } = useGoToNavigation();

  const [termsAgreement, setTermsAgreement] = useState<
    Record<number, 'agree' | 'disagree'>
  >({});
  const [allAgree, setAllAgree] = useState(false);

  // API 데이터 로드 후 초기화
  useEffect(() => {
    if (data && data.length > 0) {
      const initialAgreement: Record<number, 'agree' | 'disagree'> = {};
      data.forEach((term) => {
        initialAgreement[term.termsId] = 'disagree';
      });
      setTermsAgreement(initialAgreement);
      setAllAgree(false);
    }
  }, [data]);

  const handleSingleChange = (termsId: number, value: 'agree' | 'disagree') => {
    const newAgreement = { ...termsAgreement, [termsId]: value };
    setTermsAgreement(newAgreement);

    // 전체 동의 상태 다시 계산
    const isAllAgreed = Object.values(newAgreement).every((v) => v === 'agree');
    setAllAgree(isAllAgreed);
  };

  const handleAllAgreeToggle = () => {
    const newValue = !allAgree;
    const newAgreement: Record<number, 'agree' | 'disagree'> = {};

    data?.forEach((term) => {
      newAgreement[term.termsId] = newValue ? 'agree' : 'disagree';
    });

    setTermsAgreement(newAgreement);
    setAllAgree(newValue);
  };

  const handleRegister = () => {
    if (!data || data.length === 0) {
      handleModal({
        isOpen: true,
        type: 'error',
        title: '약관 로딩',
        contents: '약관을 불러오는 중입니다. 잠시 후 다시 시도해주세요.',
      });
      return;
    }

    // 필수 약관 동의 여부 확인
    const mandatoryTerms = data.filter((t) => t.isMandatory);
    const allMandatoryAgreed = mandatoryTerms.every(
      (t) => termsAgreement[t.termsId] === 'agree',
    );

    if (!allMandatoryAgreed) {
      handleModal({
        isOpen: true,
        type: 'error',
        title: '약관 동의',
        contents: '필수 약관에 모두 동의하셔야 회원가입이 가능합니다.',
      });
      return;
    }

    // 동의한 약관 정보 전달 (서명은 회원정보 입력 후 생성)
    const agreedTerms = data.filter(
      (t) => termsAgreement[t.termsId] === 'agree',
    );

    goToNavigation('login/member_sign_up', { agreedTerms }, false);
  };

  const termsLink = (e: any, id: number) => {
    e.preventDefault();
    goToNavigation(`member_term/${id}`, {}, false);
  };

  // 로딩 상태
  if (isLoading) {
    return (
      <div className="membership_container">
        <div className="card card_box">
          <div className="card-body">
            <div
              className="login_logo pointer"
              onClick={() => goToNavigation('login', {}, false)}
            ></div>
            <div className="logo_subheading">회원가입 약관</div>
            <div className="logo_caption">약관을 불러오는 중입니다...</div>
          </div>
        </div>
      </div>
    );
  }

  // 에러 상태
  if (isError || !data || data.length === 0) {
    return (
      <div className="membership_container">
        <div className="card card_box">
          <div className="card-body">
            <div
              className="login_logo pointer"
              onClick={() => goToNavigation('login', {}, false)}
            ></div>
            <div className="logo_subheading">회원가입 약관</div>
            <div className="logo_caption">약관을 불러오는데 실패했습니다.</div>
            <div className="divider"></div>
            <div className="flex-center-end">
              <button
                className="btn btn-light color-4 w-90px btn_md"
                onClick={() => goToNavigation('login', {}, false)}
              >
                돌아가기
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="membership_container">
        <div className="card card_box">
          <div className="card-body">
            <div
              className="login_logo pointer"
              onClick={() => goToNavigation('login', {}, false)}
            ></div>
            <div className="logo_subheading">회원가입 약관</div>
            <div className="logo_caption">서비스 약관에 동의 해주세요.</div>

            <div className="divider mb-40px"></div>

            <div className="terms_text_outer2 overflow-hidden h-54px">
              <div className="form-check my_privacy_check_wrap justify-content-start">
                <input
                  className="form-check-input"
                  type="checkbox"
                  checked={allAgree}
                  onChange={handleAllAgreeToggle}
                  id="all-agree"
                />
                <label className="form-check-label" htmlFor="all-agree">
                  모두 동의합니다.
                </label>
              </div>
            </div>
            {data.map((term, index) => (
              <>
                <div className="form-check my_privacy_check_wrap2">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    checked={termsAgreement[term.termsId] === 'agree'}
                    onChange={() =>
                      handleSingleChange(
                        term.termsId,
                        termsAgreement[term.termsId] === 'agree'
                          ? 'disagree'
                          : 'agree',
                      )
                    }
                    id={`term${term.termsId}-agree`}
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
                      alt=""
                      onClick={(e) => termsLink(e, term.termsId)}
                    ></img>
                    에 동의합니다.
                  </label>
                </div>
                {index === data.length - 1 && (
                  <div className="divider invisible my-16px"></div>
                )}
                <div className="divider my-16px"></div>
              </>
            ))}

            <div className="flex-center-end">
              <button
                className="btn btn-primary color-3 w-90px btn_md"
                onClick={handleRegister}
              >
                가입
              </button>
              <button
                className="btn btn-light color-4 w-90px btn_md ms-5px"
                onClick={() => goToNavigation('login', {}, false)}
              >
                취소
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default MemberTerm;
