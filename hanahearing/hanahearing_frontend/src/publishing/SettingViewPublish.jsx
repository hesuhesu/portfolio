import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish } from './common/MenuPublish';
import { MenuPublish2 } from './common/MenuPublish2';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import { FooterPublish } from './common/FooterPublish';
import { useState } from 'react';

export const SettingViewPublish = () => {
  const [key, setKey] = useState('설정');
  return (
    <>
      <div className="page_wrapper">
        <div className="menu_container">
          <div className="menu_logo_container"></div>
          {/* <div className="menu_logo_container type2"></div> */}
          <MenuPublish2 />
        </div>
        <div className="content_container">
          <HeaderPublish breadcrumb={true} b_title={'설정'} b_text1={'설정'} />

          <div className="content_wrapper">
            <div className="content_body">
              {key == '설정' && <h3 className="page_title mb-20px">설정</h3>}
              {key == '권한 설정' && (
                <h3 className="page_title mb-20px">권한 설정</h3>
              )}

              <Tabs
                className="my_tabs mb-20px"
                activeKey={key}
                onSelect={(k) => setKey(k)}
              >
                <Tab eventKey="설정" title="설정">
                  <div className="tab-content">
                    <div className="card mycard">
                      <div className="card-body">
                        <div className="table_scroll mb-20px">
                          <table className="table table-bordered my_table table_detail">
                            <colgroup>
                              <col style={{ width: '305px' }} />
                              <col />
                            </colgroup>
                            <tbody>
                              <tr>
                                <th>세금계산서 발행일자(예치금)</th>
                                <td>매월 1일</td>
                              </tr>
                              <tr>
                                <th>건강보험공단 팩스 번호</th>
                                <td>02-5689-7989</td>
                              </tr>
                              <tr>
                                <th>카드 수수료</th>
                                <td>3%</td>
                              </tr>
                              <tr>
                                <th>
                                  청구서 발행일자(세금계산서 발행일자-후입금)
                                </th>
                                <td>매월 28일</td>
                              </tr>
                              <tr>
                                <th>월간 거래명세서 발행일자</th>
                                <td>매월 15일</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                        <div className="flex-center-end">
                          <button className="btn btn-light color-2 w-90px btn_md">
                            수정
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </Tab>
                <Tab eventKey="권한 설정" title="권한 설정">
                  <div className="tab-content"></div>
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
