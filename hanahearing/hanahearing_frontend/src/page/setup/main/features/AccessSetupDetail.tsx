const AccessSetupDetail = () => {
  return (
    <div className="page_right_container">
      <div className="tab-content">
        <div className="card mycard">
          <div className="card-body">
            <h3 className="card_heading mb-20px">권한 설정 상세</h3>
            <div className="table_scroll mb-20px">
              <table className="table table-bordered my_table table_detail">
                <colgroup>
                  <col style={{ width: '200px' }} />
                  <col style={{ width: '415px' }} />
                  <col style={{ width: '200px' }} />
                  <col />
                </colgroup>
                <tbody>
                  <tr>
                    <th>상세 권한 설정</th>
                    <td colSpan={3}>
                      <div className="d-flex align-items-center gap-15px">
                        <div className="form-check">
                          <input
                            className="form-check-input"
                            type="radio"
                            value=""
                            id="flexRadioCheckDefault1"
                          />
                          <label
                            className="form-check-label"
                            htmlFor="flexRadioCheckDefault1"
                          >
                            본점
                          </label>
                        </div>
                        <div className="form-check">
                          <input
                            className="form-check-input"
                            type="radio"
                            value=""
                            id="flexRadioCheckDefault1"
                          />
                          <label
                            className="form-check-label"
                            htmlFor="flexRadioCheckDefault1"
                          >
                            가맹점
                          </label>
                        </div>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <th>고객관리</th>
                    <td>
                      <div className="d-flex align-items-center gap-15px">
                        <div className="form-check p-0">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id="flexCheckDefault1"
                          />
                          <label
                            className="form-check-label"
                            htmlFor="flexCheckDefault1"
                          >
                            읽기
                          </label>
                        </div>
                        <div className="form-check p-0">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id="flexCheckDefault2"
                          />
                          <label
                            className="form-check-label"
                            htmlFor="flexCheckDefault2"
                          >
                            쓰기
                          </label>
                        </div>
                      </div>
                    </td>
                    <th>상품관리</th>
                    <td>
                      <div className="d-flex align-items-center gap-15px">
                        <div className="form-check p-0">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id="flexCheckDefault1"
                          />
                          <label
                            className="form-check-label"
                            htmlFor="flexCheckDefault1"
                          >
                            읽기
                          </label>
                        </div>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <th>발주관리</th>
                    <td>
                      <div className="d-flex align-items-center gap-15px">
                        <div className="form-check p-0">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id="flexCheckDefault1"
                          />
                          <label
                            className="form-check-label"
                            htmlFor="flexCheckDefault1"
                          >
                            읽기
                          </label>
                        </div>
                        <div className="form-check p-0">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id="flexCheckDefault2"
                          />
                          <label
                            className="form-check-label"
                            htmlFor="flexCheckDefault2"
                          >
                            쓰기
                          </label>
                        </div>
                      </div>
                    </td>
                    <th>자료실</th>
                    <td>
                      <div className="d-flex align-items-center gap-15px">
                        <div className="form-check p-0">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id="flexCheckDefault1"
                          />
                          <label
                            className="form-check-label"
                            htmlFor="flexCheckDefault1"
                          >
                            읽기
                          </label>
                        </div>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <th>입고처리</th>
                    <td>
                      <div className="d-flex align-items-center gap-15px">
                        <div className="form-check p-0">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id="flexCheckDefault1"
                          />
                          <label
                            className="form-check-label"
                            htmlFor="flexCheckDefault1"
                          >
                            읽기
                          </label>
                        </div>
                        <div className="form-check p-0">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id="flexCheckDefault2"
                          />
                          <label
                            className="form-check-label"
                            htmlFor="flexCheckDefault2"
                          >
                            쓰기
                          </label>
                        </div>
                      </div>
                    </td>
                    <th>1:1 문의</th>
                    <td>
                      <div className="d-flex align-items-center gap-15px">
                        <div className="form-check p-0">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id="flexCheckDefault1"
                          />
                          <label
                            className="form-check-label"
                            htmlFor="flexCheckDefault1"
                          >
                            읽기
                          </label>
                        </div>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <th>판매관리</th>
                    <td>
                      <div className="d-flex align-items-center gap-15px">
                        <div className="form-check p-0">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id="flexCheckDefault1"
                          />
                          <label
                            className="form-check-label"
                            htmlFor="flexCheckDefault1"
                          >
                            읽기
                          </label>
                        </div>
                        <div className="form-check p-0">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id="flexCheckDefault2"
                          />
                          <label
                            className="form-check-label"
                            htmlFor="flexCheckDefault2"
                          >
                            쓰기
                          </label>
                        </div>
                      </div>
                    </td>
                    <th>공지사항</th>
                    <td>
                      <div className="d-flex align-items-center gap-15px">
                        <div className="form-check p-0">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id="flexCheckDefault1"
                          />
                          <label
                            className="form-check-label"
                            htmlFor="flexCheckDefault1"
                          >
                            읽기
                          </label>
                        </div>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <th>반품관리</th>
                    <td>
                      <div className="d-flex align-items-center gap-15px">
                        <div className="form-check p-0">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id="flexCheckDefault1"
                          />
                          <label
                            className="form-check-label"
                            htmlFor="flexCheckDefault1"
                          >
                            읽기
                          </label>
                        </div>
                      </div>
                    </td>
                    <th>예치금/후입금</th>
                    <td>
                      <div className="d-flex align-items-center gap-15px">
                        <div className="form-check p-0">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id="flexCheckDefault1"
                          />
                          <label
                            className="form-check-label"
                            htmlFor="flexCheckDefault1"
                          >
                            읽기
                          </label>
                        </div>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <th>수리관리</th>
                    <td>
                      <div className="d-flex align-items-center gap-15px">
                        <div className="form-check p-0">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id="flexCheckDefault1"
                          />
                          <label
                            className="form-check-label"
                            htmlFor="flexCheckDefault1"
                          >
                            읽기
                          </label>
                        </div>
                        <div className="form-check p-0">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id="flexCheckDefault2"
                          />
                          <label
                            className="form-check-label"
                            htmlFor="flexCheckDefault2"
                          >
                            쓰기
                          </label>
                        </div>
                      </div>
                    </td>
                    <th>매입등록</th>
                    <td>
                      <div className="d-flex align-items-center gap-15px">
                        <div className="form-check p-0">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id="flexCheckDefault1"
                          />
                          <label
                            className="form-check-label"
                            htmlFor="flexCheckDefault1"
                          >
                            읽기
                          </label>
                        </div>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="flex-center-end">
              <button className="btn btn-light color-2 w-90px btn_md">
                수정
              </button>
              <button className="btn btn-danger w-90px btn_md ms-5px">
                삭제
              </button>
            </div>
            {/* 
                              <div className="flex-center-end">
                                <button className="btn btn-primary color-3 w-90px btn_md">저장</button>
                                <button className="btn btn-light color-4 w-90px btn_md ms-5px">취소</button>
                              </div> 
                              */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccessSetupDetail;
