import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish } from './common/MenuPublish';
import { FooterPublish } from './common/FooterPublish';

export const NewPostPublish = () => {
  return (
    <>
      <div className="page_wrapper">
        <div className="menu_container">
          <div className="menu_logo_container"></div>
          <MenuPublish />
        </div>
        <div className="content_container">
          <HeaderPublish location={true} />

          <div className="content_wrapper">
            <div className="content_body">
              <h3 className="page_title mb-20px">1:1 문의 등록</h3>
              <div className="card mycard mb-20px">
                <div className="card-body">
                  <div className="d-flex align-items-start justify-content-between">
                    <h3 className="card_heading">게시물 등록</h3>
                  </div>

                  <div className="table_scroll mt-20px">
                    <table className="table table-bordered my_table">
                      <colgroup>
                        <col style={{ width: '200px' }} />
                        <col style={{ width: '37.5%' }} />
                        <col style={{ width: '200px' }} />
                        <col />
                      </colgroup>
                      <tbody>
                        <tr>
                          <th>
                            제목<span className="required">*</span>
                          </th>
                          <td className="px-5px border-end-0">
                            <input
                              type="text"
                              className="form-control"
                              value={'2024 사내 업무 시스템 변경'}
                            />
                          </td>
                          <td colSpan={2}></td>
                        </tr>
                        <tr>
                          <th>
                            작성자<span className="required">*</span>
                          </th>
                          <td className="px-5px">
                            <input
                              type="text"
                              className="form-control"
                              value={'강지라'}
                            />
                          </td>
                          <th>작성일시</th>
                          <td></td>
                        </tr>
                        <tr className="h-340px">
                          <th>
                            내용<span className="required">*</span>
                          </th>
                          <td className="valign-top px-5px" colSpan={3}>
                            <textarea
                              className="form-control"
                              rows={14}
                            ></textarea>
                          </td>
                        </tr>
                        <tr>
                          <th>첨부파일</th>
                          <td colSpan={3}>
                            <div className="d-flex align-items-center justify-content-between">
                              <div className="d-flex gap-15px">
                                {/* <a className="nav-link d-flex">거래 매뉴얼.hwp<button className="btn btn-default p-0 ms-5px"><img src={process.env.PUBLIC_URL+"/assets/icons/icon_btn_del_file.svg"} /></button></a>  */}
                              </div>
                              <button className="btn btn-light color-2 w-80px btn_sm">
                                첨부파일
                              </button>
                            </div>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <div className="row mt-20px">
                    <div className="col-md-6 col-12">
                      <button className="btn btn-light btn_md w-90px">
                        목록
                      </button>
                    </div>
                    <div className="col-md-6 col-12 d-flex align-items-center justify-content-end">
                      <button className="btn btn-primary color-3 btn_md w-90px">
                        저장
                      </button>
                      <button className="btn btn-light color-4 btn_md w-90px ms-5px">
                        취소
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <FooterPublish />
          </div>
        </div>
      </div>
    </>
  );
};
