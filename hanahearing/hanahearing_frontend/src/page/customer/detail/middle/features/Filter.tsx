import { useParams, useSearchParams } from 'react-router-dom';
import InputTextUc from '../../../../../common/component/fields/text/InputTextUc';
import { useFormContext } from 'react-hook-form';
import { useCustomerDetailCommonData } from '../../features/CustomerDetailCommonDataProvider';

export default function Filter() {
  const { id: customerId } = useParams();

  const [urlSearchParams] = useSearchParams();
  const tab = urlSearchParams.get('tab') ?? '0';

  const { control, handleSubmit, getValues } = useFormContext();
  const {
    commonData,
    setCommonData,
    commonDataNavigation,
    defaultNavigateUrl,
  } = useCustomerDetailCommonData();

  const onClick = (i: string) => {
    commonDataNavigation(
      `${defaultNavigateUrl}/${customerId}`,
      { ...commonData, tab: i },
      false,
    );
  };

  const search = () => {
    const encodedKeyword = encodeURIComponent(getValues('keyword'));

    commonDataNavigation(
      `${defaultNavigateUrl}/${customerId}`,
      { ...commonData, keyword: encodedKeyword },
      false,
    );
  };

  return (
    <div className="searchbox_outline mt-20px">
      <div className="d-flex align-items-center gap-2 flex-wrap">
        <div className="form-check">
          <input
            className="form-check-input"
            type="radio"
            value=""
            id="middleFilterRadio01"
            checked={tab === '0'}
            onClick={() => onClick('0')}
          />
          <label className="form-check-label" htmlFor="middleFilterRadio01">
            전체
          </label>
        </div>
        <div className="form-check">
          <input
            className="form-check-input"
            type="radio"
            value=""
            id="middleFilterRadio02"
            checked={tab === '1'}
            onClick={() => onClick('1')}
          />
          <label className="form-check-label" htmlFor="middleFilterRadio02">
            예약
          </label>
        </div>
        <div className="form-check">
          <input
            className="form-check-input"
            type="radio"
            value=""
            id="middleFilterRadio03"
            checked={tab === '2'}
            onClick={() => onClick('2')}
          />
          <label className="form-check-label" htmlFor="middleFilterRadio03">
            상담
          </label>
        </div>
        <div className="form-check">
          <input
            className="form-check-input"
            type="radio"
            value=""
            id="middleFilterRadio04"
            checked={tab === '3'}
            onClick={() => onClick('3')}
          />
          <label className="form-check-label" htmlFor="middleFilterRadio04">
            판매
          </label>
        </div>
        <div className="form-check">
          <input
            className="form-check-input"
            type="radio"
            value=""
            id="middleFilterRadio05"
            checked={tab === '4'}
            onClick={() => onClick('4')}
          />
          <label className="form-check-label" htmlFor="middleFilterRadio05">
            수리
          </label>
        </div>
        <div className="form-check">
          <input
            className="form-check-input"
            type="radio"
            value=""
            id="middleFilterRadio06"
            checked={tab === '5'}
            onClick={() => onClick('5')}
          />
          <label className="form-check-label" htmlFor="middleFilterRadio06">
            T
          </label>
        </div>
        <div className="form-check">
          <input
            className="form-check-input"
            type="radio"
            value=""
            id="middleFilterRadio07"
            checked={tab === '6'}
            onClick={() => onClick('6')}
          />
          <label className="form-check-label" htmlFor="middleFilterRadio07">
            전화
          </label>
        </div>
        <div className="form-check">
          <input
            className="form-check-input"
            type="radio"
            value=""
            id="middleFilterRadio08"
            checked={tab === '9'}
            onClick={() => onClick('9')}
          />
          <label className="form-check-label" htmlFor="middleFilterRadio08">
            메모
          </label>
        </div>
        <div className="form-check">
          <input
            className="form-check-input"
            type="radio"
            value=""
            id="middleFilterRadio09"
            checked={tab === '10'}
            onClick={() => onClick('10')}
          />
          <label className="form-check-label" htmlFor="middleFilterRadio09">
            청취기록
          </label>
        </div>
      </div>
      <form className="frm_row" onSubmit={handleSubmit(search)}>
        <InputTextUc
          control={control}
          name={'keyword'}
          style={{ width: 'min(360px, 100%)' }}
        />
        <button className="btn btn-success color-2 w-80px btn_sm ms-5px">
          <img
            src={process.env.PUBLIC_URL + '/assets/icons/icon_search.svg'}
            alt=""
          />
          검색
        </button>
      </form>
    </div>
  );
}
