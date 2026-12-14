export const MemberTermsPublish = () => (
  <>
    <div className="membership_container">
      <div className="card card_box">
        <div className="card-body">
          <div className="login_logo"></div>
          <div className="logo_subheading">회원가입 약관</div>
          <div className="logo_caption">서비스 약관에 동의 해주세요.</div>

          <div className="divider"></div>

          <h4 className="terms_heading mb-12px">회원가입 서비스 약관(필수)</h4>

          <div className="terms_text_outer">
            <div className="terms_text">
              1 장<br />
              <br />
              총 칙 제 1 조 (목적)
              <br />
              <br />
              이 약관은 (주)하나히어링(이하 회사라 합니다)이 제공하는 서비스
              (이하 서비스라 합니다)의 이용조건 및 절차, 기타 필요한 사항을
              규정함을 목적으로 합니다. <br />
              <br />
              제 2 조 (약관의 효력)
              <br />
              <br />① 이 약관은 전기통신사업법 제31조, 동법 시행규칙 제21조의
              2에 따라 공시절차를 거친 후 서비스를 통하여 이를 공지하거나
              전자우편 기타의 방법으로 회원에게 통지함으로써 효력을 발생합니다.
            </div>
          </div>

          <div className="terms_chk_outer">
            <div className="form-check">
              <input
                className="form-check-input"
                type="checkbox"
                value=""
                id="flexCheckDefault1"
                checked
              />
              <label className="form-check-label" htmlFor="flexCheckDefault1">
                동의
              </label>
            </div>
            <div className="form-check">
              <input
                className="form-check-input"
                type="checkbox"
                value=""
                id="flexCheckChecked2"
              />
              <label className="form-check-label" htmlFor="flexCheckChecked2">
                비동의
              </label>
            </div>
          </div>

          <h4 className="terms_heading mb-12px">개인정보 수집 및 이용(필수)</h4>

          <div className="terms_text_outer">
            <div className="terms_text">
              1 장<br />
              <br />
              총 칙 제 1 조 (목적)
              <br />
              <br />
              이 약관은 (주)하나히어링(이하 회사라 합니다)이 제공하는 서비스
              (이하 서비스라 합니다)의 이용조건 및 절차, 기타 필요한 사항을
              규정함을 목적으로 합니다. <br />
              <br />
              제 2 조 (약관의 효력)
              <br />
              <br />① 이 약관은 전기통신사업법 제31조, 동법 시행규칙 제21조의
              2에 따라 공시절차를 거친 후 서비스를 통하여 이를 공지하거나
              전자우편 기타의 방법으로 회원에게 통지함으로써 효력을 발생합니다.
            </div>
          </div>

          <div className="terms_chk_outer">
            <div className="form-check">
              <input
                className="form-check-input"
                type="checkbox"
                value=""
                id="flexCheckDefault1"
                checked
              />
              <label className="form-check-label" htmlFor="flexCheckDefault1">
                동의
              </label>
            </div>
            <div className="form-check">
              <input
                className="form-check-input"
                type="checkbox"
                value=""
                id="flexCheckChecked2"
              />
              <label className="form-check-label" htmlFor="flexCheckChecked2">
                비동의
              </label>
            </div>
          </div>

          <div className="box_agree_terms">
            <div className="agree_terms_text">
              위의 회원약관/개인정보 수집, 이용, 개인정보 취급방침에
              동의하십니까?
            </div>
            <div className="form-check justify-content-center">
              <input
                className="form-check-input"
                type="checkbox"
                value=""
                id="flexCheckDefault1"
                checked
              />
              <label className="form-check-label" htmlFor="flexCheckDefault1">
                전체 동의
              </label>
            </div>
          </div>

          <div className="captcha_placeholder"></div>

          <div className="divider"></div>

          <div className="flex-center-end">
            <button className="btn btn-primary color-3 w-90px btn_md">
              가입
            </button>
            <button className="btn btn-light color-4 w-90px btn_md ms-5px">
              취소
            </button>
          </div>
        </div>
      </div>
    </div>
  </>
);
