import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import RangeDatepicker from '../../../../../common/component/datepicker/RangeDatepicker';
import { GetPostpaidFranchiseIdApiForm } from '../../../interface/post_deposit';

const TabFilter = ({
  searchParams,
  setSearchParams,
}: {
  searchParams: GetPostpaidFranchiseIdApiForm;
  setSearchParams: (params: GetPostpaidFranchiseIdApiForm) => void;
}) => {
  return (
    <div className="d-flex align-items-center justify-content-between">
      {/* <Tabs
        activeKey={searchParams.type ?? ''} // 🔥 현재 선택된 탭 상태값 반영
        onSelect={(key) =>
          setSearchParams({ ...searchParams, type: key ?? '' })
        }
        className="my_tabs mb-20px"
      >
        <Tab eventKey="" title="전체" />
        <Tab eventKey="DEPOSIT" title="입금내역" />
        <Tab eventKey="SPEND" title="사용내역" />
      </Tabs> */}
      <Tabs
        activeKey={
          searchParams?.isActive === null ? '' : String(searchParams.isActive)
        } // 🔥 현재 선택된 탭 상태값 반영
        onSelect={(key) => {
          let isActiveValue: boolean | string;
          if (key === 'true') isActiveValue = true;
          else if (key === 'false') isActiveValue = false;
          else isActiveValue = '';
          setSearchParams({
            ...searchParams,
            isActive: String(isActiveValue),
            pageNo: 1,
          });
        }}
        className="my_tabs mb-20px"
      >
        <Tab eventKey="" title="전체">
          <div className="tab-content"></div>
        </Tab>
        <Tab eventKey="false" title="미수금 내역">
          <div className="tab-content"></div>
        </Tab>
        <Tab eventKey="true" title="결제완료 내역​">
          <div className="tab-content"></div>
        </Tab>
      </Tabs>
      <div className="frm_row">
        {/* <label htmlFor="" className="form-label frm_label">
          구분
        </label>
        <select
          className="form-select w-135px"
          value={String(searchParams?.type)}
          onChange={(e) =>
            setSearchParams({
              ...searchParams,
              type: e.target.value,
            })
          }
        >
          <option value="0">전체</option>
          <option value="1">주문</option>
          <option value="2">수리</option>
          <option value="3">기타</option>
        </select> */}
        <label htmlFor="" className="form-label frm_label ms-5">
          기간
        </label>
        <RangeDatepicker
          value={searchParams?.fromDate}
          valueEnd={searchParams?.toDate}
          onChange={(value) =>
            setSearchParams({ ...searchParams, fromDate: value, pageNo: 1 })
          }
          onChangeEnd={(value) =>
            setSearchParams({ ...searchParams, toDate: value, pageNo: 1 })
          }
        />
        {/* <div className="frm_field input_date">
                <input type="date" className="form-control" />
                <span className="txt_range">~</span>
                <input type="date" className="form-control me-0" />
              </div> */}
        {/* <button
          className="btn btn-success color-2 w-80px btn_sm ms-5px"
          onClick={handleSubmit(onSubmit)}
        >
          <img
            src={process.env.PUBLIC_URL + '/assets/icons/icon_search.svg'}
            alt=""
          />
          검색
        </button> */}
      </div>
    </div>
  );
};

export default TabFilter;
