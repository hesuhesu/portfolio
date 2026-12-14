import RangeDatepicker from '../../common/component/datepicker/RangeDatepicker';

export const SearchBarPublish = () => {
  return (
    <>
      <div className="filter_wrap lbl_120">
        <div className="d-flex align-items-center justify-content-between">
          <div className="row w-100">
            <div className="col-md-3 col-12">
              <div className="frm_row">
                <label htmlFor="" className="form-label frm_label">
                  센터명
                </label>
                <select className="form-select w-200px">
                  <option>하나히어링 강남점</option>
                </select>
              </div>
            </div>
            <div className="col-md-5 col-12 px-0">
              <div className="frm_row">
                <label htmlFor="" className="form-label frm_label">
                  발송예정날짜
                </label>
                <RangeDatepicker
                  className={'w-135px'}
                  classNameEnd={'w-135px'}
                  showButtons={true}
                />
              </div>
            </div>
            <div className="col-md-3 col-12">
              <div className="frm_row">
                <label htmlFor="" className="form-label frm_label">
                  검색어
                </label>
                <input type="text" className="form-control w-200px" />
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    value=""
                    id="flexCheckDefault1"
                    checked
                  />
                  <label
                    className="form-check-label text-nowrap"
                    htmlFor="flexCheckDefault1"
                  >
                    완료건 제외
                  </label>
                </div>
              </div>
            </div>
          </div>
          <button className="btn btn-success color-2 w-80px btn_sm m-0 px-0">
            <img
              src={process.env.PUBLIC_URL + '/assets/icons/icon_search.svg'}
              alt=""
            />
            검색
          </button>
        </div>
      </div>
    </>
  );
};
