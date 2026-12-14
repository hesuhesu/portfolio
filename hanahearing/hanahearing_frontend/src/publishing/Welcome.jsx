import Dropdown from 'react-bootstrap/Dropdown';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';

export const Welcome = () => {
  return (
    <div className="content_wrapper">
      <h3 className="page_title">자료실 목록</h3>

      <div className="divider"></div>

      <Tabs defaultActiveKey="매출입 현황" className="my_tabs">
        <Tab eventKey="매출입 현황" title="매출입 현황">
          <div className="tab-content"></div>
        </Tab>
        <Tab eventKey="마진율" title="마진율">
          <div className="tab-content"></div>
        </Tab>
      </Tabs>

      <div className="divider"></div>

      <div className="filter_wrap">
        <div className="d-flex align-items-center justify-content-between">
          <div className="row">
            <div className="col-3">
              <div className="frm_row">
                <label htmlFor="" className="form-label frm_label">
                  작성자
                </label>
                <input type="text" className="form-control" />
              </div>
            </div>
            <div className="col-3">
              <div className="frm_row">
                <label htmlFor="" className="form-label frm_label">
                  제목 + 내용
                </label>
                <input type="text" className="form-control" disabled />
              </div>
            </div>
            <div className="col-3">
              <div className="frm_row">
                <label htmlFor="" className="form-label frm_label">
                  고객사
                </label>
                <select className="form-select">
                  <option>전체</option>
                </select>
              </div>
            </div>
            <div className="col-3">
              <div className="frm_row">
                <label htmlFor="" className="form-label frm_label">
                  작성 일시
                </label>
                <div className="frm_field input_date">
                  <input type="date" className="form-control" />
                  <span className="txt_range">~</span>
                  <input type="date" className="form-control me-0" />
                </div>
              </div>
            </div>
          </div>
          <button className="btn btn-success color-2 w-80px btn_sm">
            <img
              src={process.env.PUBLIC_URL + '/assets/icons/icon_search.svg'}
              alt=""
            />
            검색
          </button>
        </div>
      </div>

      <div className="divider"></div>

      <div className="d-flex flex-column gap-18px">
        <div className="form-check">
          <input
            className="form-check-input"
            type="checkbox"
            value=""
            id="flexCheckDefault1"
            checked
          />
          <label className="form-check-label" htmlFor="flexCheckDefault1">
            전체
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
            재고 있음
          </label>
        </div>
        <div className="form-check">
          <input
            className="form-check-input"
            type="checkbox"
            value=""
            id="flexCheckChecked3"
            disabled
          />
          <label className="form-check-label" htmlFor="flexCheckChecked3">
            재고 없음
          </label>
        </div>
      </div>
      <div className="divider"></div>

      <div className="d-flex flex-column gap-20px">
        <div className="form-check">
          <input
            className="form-check-input"
            type="radio"
            value=""
            id="flexRadioCheckDefault1"
            checked
          />
          <label className="form-check-label" htmlFor="flexRadioCheckDefault1">
            전체
          </label>
        </div>
        <div className="form-check">
          <input
            className="form-check-input"
            type="radio"
            value=""
            id="flexRadioCheckDefault2"
          />
          <label className="form-check-label" htmlFor="flexRadioCheckDefault2">
            남성
          </label>
        </div>
        <div className="form-check">
          <input
            className="form-check-input"
            type="radio"
            value=""
            id="flexRadioChecked3"
          />
          <label className="form-check-label" htmlFor="flexRadioChecked3">
            자사상품
          </label>
        </div>
        <div className="form-check">
          <input
            className="form-check-input"
            type="radio"
            value=""
            id="flexRadioDisabled4"
            disabled
          />
          <label className="form-check-label" htmlFor="flexRadioDisabled4">
            자사상품 아님
          </label>
        </div>
      </div>

      <div className="divider"></div>

      <div className="pagination-container">
        <ul>
          <li className="pg_nav disabled">
            <img
              src={
                process.env.PUBLIC_URL + '/assets/icons/pg_first_disabled.png'
              }
              alt="First Page"
              className=""
            />
          </li>
          <li className="pg_nav disabled">
            <img
              src={
                process.env.PUBLIC_URL + '/assets/icons/pg_prev_disabled.png'
              }
              alt="Previous Page"
              className=""
            />
          </li>
          <li className="active">1</li>
          <li className="">2</li>
          <li className="">3</li>
          <li className="">4</li>
          <li className="">5</li>
          <li className="pg_nav">
            <img
              src={process.env.PUBLIC_URL + '/assets/icons/pg_next.png'}
              alt="Next Page"
              className=""
            />
          </li>
          <li className="pg_nav">
            <img
              src={process.env.PUBLIC_URL + '/assets/icons/pg_last.png'}
              alt="Last Page"
              className=""
            />
          </li>
        </ul>
      </div>

      <div className="divider"></div>

      <Dropdown className="my_dropdown">
        <Dropdown.Toggle variant="default" id="dropdown-basic">
          긍정
        </Dropdown.Toggle>

        <Dropdown.Menu>
          <Dropdown.Item href="#/action-1">긍정</Dropdown.Item>
          <Dropdown.Item href="#/action-2">부정</Dropdown.Item>
          <Dropdown.Item href="#/action-3">중립</Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown>
    </div>
  );
};
