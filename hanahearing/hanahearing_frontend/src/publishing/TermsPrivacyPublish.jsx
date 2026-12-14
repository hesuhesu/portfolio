import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish } from './common/MenuPublish';
import { MenuPublish2 } from './common/MenuPublish2';
import { FooterPublish } from './common/FooterPublish';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';

export const TermsPrivacyPublish = () => {
  return (
    <>
      <div className="page_wrapper">
        <div className="menu_container">
          <div className="menu_logo_container"></div>
          {/* <div className="menu_logo_container type2"></div> */}
          <MenuPublish2 />
        </div>
        <div className="content_container">
          <HeaderPublish
            location={true}
            breadcrumb={true}
            b_title={'이용약관 및 개인정보 보호'}
            b_text1={'이용약관'}
          />

          <div className="content_wrapper">
            <div className="content_body">
              <h3 className="page_title mb-20px">이용약관 및 개인정보 보호</h3>

              <Tabs defaultActiveKey="이용약관" className="my_tabs mb-20px">
                <Tab eventKey="이용약관" title="이용약관">
                  <div className="tab-content">
                    <div className="card mycard">
                      <div className="card-body">
                        <h3 className="card_heading mb-20px">
                          하노스 프로그램 이용약관
                        </h3>

                        <div className="terms_outer">
                          <div className="terms_content">
                            <h3>제1조 (목적)</h3>
                            <p>
                              본 약관은 하나히어링(이하 "회사")이 제공하는
                              하노스 프로그램(이하 "서비스")의 이용과 관련하여
                              회사와 이용자 간 권리•의무•책임사항 및 기타 필요한
                              사항을 규정함을 목적으로 합니다.
                            </p>

                            <h3>제2조 (약관의 효력 및 변경)</h3>
                            <p>
                              ① 본 약관은 서비스 화면에 게시하거나 기타의
                              방법으로 이용자에게 고지함으로써 효력을
                              발생합니다.
                              <br />② 회사는 관련 법령 개정, 서비스 정책 변경
                              등의 사유로 본 약관을 변경할 수 있으며, 변경 시
                              최소 7일 전 공지합니다.
                            </p>

                            <h3>제3조 (용어 정의)</h3>
                            <p>
                              ① "이용자"라 함은 본 약관에 따라 서비스에 가입하고
                              회사가 제공하는 서비스를 이용하는 자로서,
                              하나히어링 가맹 센터 원장 또는 담당자를 말합니다.
                              <br />② "회원"은 회사가 정한 절차에 따라
                              회원가입을 완료하고 서비스 이용자격을 부여받은
                              자를 의미합니다.
                            </p>

                            <h3>제4조 (이용계약의 성립)</h3>
                            <p>
                              ① 이용계약은 이용자가 본 약관에 동의하고 회원가입
                              절차를 완료한 후 회사가 이를 승인함으로써
                              성립됩니다.
                              <br />
                              ② 회사는 다음 각 호에 해당하는 경우 이용신청을
                              승인하지 않을 수 있습니다.
                              <br />
                              타인 명의로 신청한 경우
                              <br />
                              허위정보 제공 시<br />
                              서비스 목적에 부합하지 않는 이용 목적이 명백한
                              경우
                            </p>

                            <h3>제5조 (서비스 내용)</h3>
                            <p>
                              ① 회사는 이용자에게 다음과 같은 서비스를
                              제공합니다.
                              <br />
                              상품 주문 및 발주 기능
                              <br />
                              고객 정보 관리
                              <br />
                              매출•매입 관리
                              <br />
                              결제 관리
                              <br />
                              기타 가맹 센터 운영 지원 관련 기능
                              <br />② 회사는 서비스의 품질 향상 및 기술적 필요에
                              따라 서비스의 일부 또는 전부를 수정•중단할 수
                              있습니다.
                            </p>

                            <h3>제6조 (이용자의 의무)</h3>
                            <p>
                              ① 이용자는 회원가입 시 정확한 정보를 제공하고 이를
                              유지•갱신하여야 합니다.
                              <br />
                              ② 이용자는 본인의 계정 정보(아이디, 비밀번호 등)를
                              안전하게 관리해야 하며, 이를 제3자에게 제공하거나
                              공유해서는 안 됩니다.
                              <br />③ 이용자는 서비스 이용 시 관계 법령 및 본
                              약관을 준수하여야 합니다.
                            </p>

                            <h3>제7조 (서비스 이용의 제한 및 중지)</h3>
                            <p>
                              회사는 다음 각 호의 사유가 발생한 경우 이용자의
                              서비스 이용을 제한 또는 중지할 수 있습니다.
                              <br />
                              회원가입 시 허위정보 제공
                              <br />
                              서비스 운영을 방해하는 행위
                              <br />
                              관계 법령 및 본 약관 위반
                            </p>

                            <h3>제8조 (지적재산권)</h3>
                            <p>
                              서비스에서 제공되는 모든 콘텐츠(텍스트, 이미지,
                              데이터 등)의 저작권 및 지적재산권은 회사 또는
                              제공자에게 귀속됩니다.
                            </p>

                            <h3>제9조 (면책조항)</h3>
                            <p>
                              회사는 천재지변, 불가항력적 사유, 이용자의
                              귀책사유로 인한 서비스 이용 장애에 대해 책임을
                              지지 않습니다.
                            </p>

                            <h3>제10조 (분쟁해결)</h3>
                            <p>
                              본 약관에 따라 발생한 분쟁은 회사 본사 소재지를
                              관할하는 법원을 제1심 관할법원으로 합니다.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Tab>
                <Tab eventKey="개인정보제공방침" title="개인정보제공방침">
                  <div className="tab-content">
                    <div className="card mycard">
                      <div className="card-body">
                        <h3 className="card_heading mb-20px">
                          하노스 프로그램 개인정보처리방침
                        </h3>

                        <div className="terms_outer">
                          <div className="terms_content">
                            <h3>제1조 (개인정보 수집 항목 및 방법)</h3>
                            <p>
                              ① 회사는 서비스 제공을 위하여 아래와 같은
                              개인정보를 수집합니다.
                              <br />
                              회원가입 시: 원장명, 사업자등록번호, 사업장명,
                              연락처(휴대폰번호/이메일), ID, 비밀번호
                              <br />
                              서비스 이용과정에서 자동으로 생성되는 정보: 접속
                              IP, 쿠키, 서비스 이용 기록, 결제 관련 정보 등
                            </p>
                            <h3>제2조 (개인정보 수집 및 이용목적)</h3>
                            <p>
                              회사는 수집한 개인정보를 다음 목적으로 이용합니다.
                              <br />
                              서비스 제공 및 서비스 운영 관리
                              <br />
                              회원 관리(회원 본인 확인, 문의 대응 등)
                              <br />
                              서비스 개선 및 품질 향상
                              <br />
                              법적 의무 준수
                            </p>
                            <h3>제3조 (개인정보 보유 및 이용기간)</h3>
                            <p>
                              회원 탈퇴 시까지 보관 후 즉시 파기합니다.
                              <br />
                              관련 법령에 따라 보관이 필요한 경우 해당 기간 동안
                              보관합니다.
                              <br />
                              (전자상거래 등에서의 소비자 보호에 관한 법률 등)
                            </p>
                            <h3>제4조 (개인정보 제3자 제공)</h3>
                            <p>
                              ① 회사는 원칙적으로 이용자의 개인정보를 제3자에게
                              제공하지 않습니다.
                              <br />
                              ② 단, 다음의 경우는 예외로 합니다.
                              <br />
                              이용자의 사전 동의를 받은 경우
                              <br />
                              관계 법령에 의해 제공이 요구되는 경우
                              <br />
                              서비스 제공상 결제대행(PG사) 등 필수 제공이 필요한
                              경우 — 최소한의 정보만 제공
                            </p>
                            <h3>제5조 (개인정보 처리의 위탁)</h3>
                            <p>
                              회사는 원활한 서비스 제공을 위해 개인정보 처리
                              업무를 외부 업체에 위탁할 수 있습니다.
                              <br />
                              예: 결제대행사, 시스템 유지보수사 등
                            </p>
                            <h3>제6조 (이용자의 권리)</h3>
                            <p>
                              이용자는 언제든지 본인의 개인정보를
                              열람•정정•삭제•처리정지 요청할 수 있습니다.
                            </p>
                            <h3>제7조 (개인정보 보호조치)</h3>
                            <p>
                              회사는 개인정보 보호를 위하여 다음과 같은 조치를
                              시행합니다.
                              <br />
                              개인정보 암호화 저장
                              <br />
                              개인정보에 대한 접근 제한
                              <br />
                              개인정보 처리 담당자 최소화 및 교육 실시
                            </p>
                            <h3>제8조 (정책 변경 및 고지)</h3>
                            <p>
                              본 방침은 법령 및 회사 정책 변경에 따라 변경될 수
                              있으며, 변경 시 최소 7일 전 서비스 내 공지사항을
                              통해 고지합니다.
                            </p>
                            &gt; 회원가입(이용 동의 화면)에 들어갈 체크박스용
                            문구 예시[필수] 이용약관 동의&lt;
                            <br />
                            <p>
                              ☑️ [필수] 하노스 프로그램 이용약관에 동의합니다.
                              <br />
                              (내용 보기 버튼 연결 → 이용약관 전문 팝업 또는
                              링크)
                              <br />
                              [필수] 개인정보 수집 및 이용 동의
                              <br />
                              ☑️ [필수] 개인정보 수집 및 이용에 동의합니다.
                              <br />
                              (내용 보기 버튼 연결 → 개인정보처리방침 전문 팝업
                              또는 링크)
                              <br />
                              [선택] 마케팅 정보 수신 동의 (SMS/이메일 등 활용
                              시 필요한 경우만)
                              <br />
                              ☐ [선택] 마케팅 및 프로모션 정보 수신에
                              동의합니다.
                              <br />
                              (내용 보기 버튼 연결 → 별도 고지 가능)
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Tab>
              </Tabs>
            </div>
            <FooterPublish />
          </div>
        </div>
      </div>
    </>
  );
};
