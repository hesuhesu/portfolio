import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import { GetDepositApiForm } from '../../../interface/deposit';
import RangeDatepicker from '../../../../../common/component/datepicker/RangeDatepicker';

const TabFilter = ({
  searchParams,
  setSearchParams,
  setSelectDepositId,
}: {
  searchParams: GetDepositApiForm;
  setSearchParams: (params: GetDepositApiForm) => void;
  setSelectDepositId: (data?: { id: number; type: string }) => any;
}) => {
  return (
    <div className="d-flex align-items-center justify-content-between">
      <Tabs
        activeKey={searchParams.type ?? ''} // 🔥 현재 선택된 탭 상태값 반영
        onSelect={(key) => {
          setSearchParams({ ...searchParams, type: key ?? '', page: 1 });
          setSelectDepositId();
        }}
        className="my_tabs mb-20px"
      >
        <Tab eventKey="" title="전체" />
        <Tab eventKey="DEPOSIT" title="입금내역" />
        <Tab eventKey="SPEND" title="사용내역" />
        <Tab eventKey="CANCEL_DEPOSIT" title="입금취소내역" />
        <Tab eventKey="REFUND" title="환불내역" />
      </Tabs>
      <div className="frm_row">
        {/* <label htmlFor="" className="form-label frm_label">
          구분
        </label>
        <select className="form-select w-135px" {...register('type')}>
          <option value="DEPOSIT">입금</option>
          <option value="SPEND">결제</option>
          <option value="CANCEL_DEPOSIT">입금취소</option>
        </select> */}
        <label htmlFor="" className="form-label frm_label ms-5">
          기간
        </label>
        <RangeDatepicker
          value={searchParams?.startDate}
          valueEnd={searchParams?.endDate}
          onChange={(value) => {
            setSearchParams({ ...searchParams, startDate: value, page: 1 });
            setSelectDepositId();
          }}
          onChangeEnd={(value) => {
            setSearchParams({ ...searchParams, endDate: value, page: 1 });
            setSelectDepositId();
          }}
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
