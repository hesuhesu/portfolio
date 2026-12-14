import useGoToNavigation from '../hooks/useGoNavigation';
import { Link, useLocation } from 'react-router-dom';

const Footer = () => {
  const { goToNavigation } = useGoToNavigation();
  const { pathname } = useLocation();

  const goToPolicy = (path: string) => {
    goToNavigation(`policy/${path}`, {}, false);
  };

  return (
    <>
      <div className="footer_wrapper">
        <div className="d-flex align-items-center">
          <div className="footer_info">
            <div>
              <span>상호명</span>(주)오디스랩
            </div>
            <div>
              <span>사업자등록번호</span>326-87-03287
            </div>
            <div>
              <span>연락처</span>02-3288-9305
            </div>
            <div>
              <span>사업장 주소</span>서울특별시 강남구 테헤란로 111,
              8층(역삼동, 준경타워)
            </div>
            <div>
              <span>대표자명</span>강동훈
            </div>
          </div>
          <div className="terms_privacy_links">
            <Link
              to={'service'}
              className={
                pathname.includes('policy/service')
                  ? 'f-semibold color-222'
                  : ''
              }
              onClick={(e) => {
                e.preventDefault();
                goToPolicy('service');
              }}
            >
              이용약관
            </Link>
            <Link
              to={'privacy'}
              className={
                pathname.includes('policy/privacy')
                  ? 'f-semibold color-222'
                  : ''
              }
              onClick={(e) => {
                e.preventDefault();
                goToPolicy('privacy');
              }}
            >
              개인정보처리방침
            </Link>
          </div>
        </div>
        <img
          src={process.env.PUBLIC_URL + '/assets/images/logo_gray.svg'}
          alt=""
        />
      </div>
    </>
  );
};

export default Footer;
