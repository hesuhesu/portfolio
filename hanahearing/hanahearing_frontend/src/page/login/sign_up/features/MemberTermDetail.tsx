import useGoToNavigation from '../../../../common/hooks/useGoNavigation';
import { useFindTerm } from '../hooks/useFindTerm';
import parse from 'html-react-parser';
import { useParams } from 'react-router-dom';

const MemberTerm = () => {
  const { id } = useParams();
  const { data, isLoading, isError } = useFindTerm();
  const { goToNavigation } = useGoToNavigation();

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

            <div className="divider"></div>

            {data
              .filter((term) => term.termsId.toString() === id)
              .map((term) => (
                <div key={term.termsId}>
                  <h4 className="terms_heading mb-12px">
                    {term.title}
                    {term.isMandatory && '(필수)'}
                  </h4>

                  <div className="terms_text_outer h-470px">
                    <div className="terms_text">
                      {parse(term.content.replace(/\n/g, '<br />'))}
                    </div>
                  </div>
                </div>
              ))}

            <div className="divider"></div>

            <div className="flex-center-end">
              <button
                className="btn btn-light color-4 w-90px btn_md ms-5px"
                onClick={() => window.close()}
              >
                확인
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default MemberTerm;
