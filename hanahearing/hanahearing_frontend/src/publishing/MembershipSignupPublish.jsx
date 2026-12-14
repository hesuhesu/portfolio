export const MembershipSignupPublish = () => (
  <>
    <div className="membership_container">
      <div className="card card_box">
        <div className="card-body">
          <div className="login_logo"></div>
          <div className="logo_subheading">회원 가입 등록</div>
          <div className="logo_caption">회원 가입 정보를 입력 해주세요.</div>

          <div className="divider divider_membership_reg"></div>

          <div className="member_signup_outer">
            <div className="msu_row">
              <div className="msu_left">
                <div className="h-98px">
                  <label htmlFor="" className="form-label">
                    아이디
                  </label>
                  <div className="d-flex">
                    <div className="input-group my_inputgroup mb-3px">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="아이디를 입력해주세요."
                      />
                      <div className="input-group-append">
                        <span className="input-group-text">
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              '/assets/icons/ico_id.svg'
                            }
                            alt=""
                          />
                        </span>
                      </div>
                    </div>
                    <button className="btn btn-primary w-115px wm-80px btn_lg ms-5px">
                      회원가입
                    </button>
                  </div>
                  <div className="invalid-feedback d-block">&nbsp;</div>
                </div>
              </div>
              <div className="msu_right">
                <div className="h-98px">
                  <label htmlFor="" className="form-label">
                    이름
                  </label>
                  <div className="d-flex">
                    <div className="input-group my_inputgroup mb-3px">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="이름을 입력해주세요."
                      />
                      <div className="input-group-append">
                        <span className="input-group-text">
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              '/assets/icons/ico_id.svg'
                            }
                            alt=""
                          />
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="invalid-feedback d-block">
                    이름을 입력해주세요.
                  </div>
                </div>
              </div>
            </div>
            <div className="msu_row">
              <div className="msu_left">
                <div className="mt-25px h-98px">
                  <label htmlFor="" className="form-label">
                    비밀번호
                  </label>
                  <div className="input-group my_inputgroup mb-3px">
                    <input
                      type="text"
                      className="form-control placeholder_sm"
                      placeholder="8~16자의 영문, 숫자, 특수문자를 조합하여 사용하세요."
                    />
                    <div className="input-group-append">
                      <span className="input-group-text">
                        <img
                          src={
                            process.env.PUBLIC_URL + '/assets/icons/ico_pw.svg'
                          }
                          alt=""
                        />
                      </span>
                    </div>
                  </div>
                  <div className="invalid-feedback d-block">
                    비밀번호를 입력해주세요.
                  </div>
                </div>
              </div>
              <div className="msu_right">
                <div className="mt-25px h-98px">
                  <label htmlFor="" className="form-label">
                    비밀번호 확인
                  </label>
                  <div className="input-group my_inputgroup mb-3px">
                    <input
                      type="text"
                      className="form-control placeholder_sm"
                      placeholder="8~16자의 영문, 숫자, 특수문자를 조합하여 사용하세요."
                    />
                    <div className="input-group-append">
                      <span className="input-group-text">
                        <img
                          src={
                            process.env.PUBLIC_URL + '/assets/icons/ico_pw.svg'
                          }
                          alt=""
                        />
                      </span>
                    </div>
                  </div>
                  <div className="invalid-feedback d-block">
                    비밀번호 확인을 입력해주세요.
                  </div>
                </div>
              </div>
            </div>
            <div className="msu_row">
              <div className="msu_left">
                <div className="mt-25px h-98px">
                  <label htmlFor="" className="form-label">
                    휴대폰 번호
                  </label>
                  <div className="input-group my_inputgroup mb-3px">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="ex) 01012345678"
                    />
                    <div className="input-group-append">
                      <span className="input-group-text">
                        <img
                          src={
                            process.env.PUBLIC_URL +
                            '/assets/icons/ico_phone.svg'
                          }
                          alt=""
                        />
                      </span>
                    </div>
                  </div>
                  <div className="invalid-feedback d-block">
                    휴대폰 번호를 입력해주세요.
                  </div>
                </div>
              </div>
              <div className="msu_right">
                <div className="mt-25px h-98px">
                  <label htmlFor="" className="form-label">
                    이메일
                  </label>
                  <div className="d-flex">
                    <div className="input-group my_inputgroup mb-3px">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="이메일을 입력해주세요."
                      />
                      <div className="input-group-append">
                        <span className="input-group-text">
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              '/assets/icons/icon_email.svg'
                            }
                            alt=""
                          />
                        </span>
                      </div>
                    </div>
                    <button className="btn btn-primary w-115px wm-80px btn_lg ms-5px">
                      중복확인
                    </button>
                  </div>
                  <div className="invalid-feedback d-block">
                    이메일을 입력해주세요.
                  </div>
                </div>
              </div>
            </div>
            <div className="msu_row">
              <div className="msu_left">
                <div className="mt-25px h-98px">
                  <label htmlFor="" className="form-label">
                    인증코드
                  </label>
                  <div className="d-flex">
                    <div className="input-group my_inputgroup mb-3px">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="인증코드를 입력해주세요."
                      />
                      <div className="input-group-append">
                        <span className="input-group-text">
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              '/assets/icons/ico_number.svg'
                            }
                            alt=""
                          />
                        </span>
                      </div>
                    </div>
                    <button className="btn btn-primary w-115px wm-80px btn_lg ms-5px">
                      인증코드<span className="pc_view"> 전송</span>
                    </button>
                  </div>
                  <div className="invalid-feedback d-block">
                    인증코드를 입력해주세요.
                  </div>
                </div>
              </div>
              <div className="msu_right">
                <div className="mt-25px h-98px">
                  <label htmlFor="" className="form-label">
                    센터명
                  </label>
                  <select className="form-select mb-3px h-45px">
                    <option>센터명를 선택 해주세요.</option>
                  </select>
                  <div className="invalid-feedback d-block">
                    센터를 선택해주세요.
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="divider mt-30px mb-30px"></div>

          <div className="flex-center-end">
            <button className="btn btn-primary color-3 w-90px btn_md">
              회원가입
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
