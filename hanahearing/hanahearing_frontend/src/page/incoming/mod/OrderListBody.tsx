import { useEffect, useState } from 'react';
import PaginationSub from '../../../common/component/pagination/PaginationSub';
import { useGetIncomingFranchiseIdOrders } from '../register/hooks/useGetIncomingFranchiseIdOrders';
import {
  defaultGetIncomingFranchiseIdOrdersApiForm,
  GetIncomingFranchiseIdOrdersApiForm,
} from '../interface/register';
import { useForm } from 'react-hook-form';
import { Modal } from 'react-bootstrap';
import { useModal } from '../../../common/hooks/useModal';

// callback = set state 함수

interface Data {
  ordersId: number;
  orderCode: string;
  chargeName: string;
  customerName: string;
  ordersAt: string;
}

const OrderListBody = ({
  franchiseId,
  callback,
  selectIncoming,
  setIncomingId,
}: {
  franchiseId: number;
  callback: (num: Data | null) => void;
  selectIncoming: React.MutableRefObject<Data | null>;
  setIncomingId: (id: Data | null) => void;
}) => {
  const [pageNo, setPageNo] = useState(1);
  const { handleModal, resetModal } = useModal();
  const [selectIncomingInner, setSelectIncomingInner] = useState<Data | null>(
    null,
  );
  const [searchParams, setSearchParams] =
    useState<GetIncomingFranchiseIdOrdersApiForm>({
      ...defaultGetIncomingFranchiseIdOrdersApiForm,
    });
  const { register, handleSubmit } =
    useForm<GetIncomingFranchiseIdOrdersApiForm>({
      defaultValues: {
        ...defaultGetIncomingFranchiseIdOrdersApiForm,
      },
    });

  const { data: getIncomingFranchiseIdOrders } =
    useGetIncomingFranchiseIdOrders(franchiseId, searchParams);

  const handleSelect = (num: Data) => {
    callback && callback(num);
    setSelectIncomingInner(num);
  };

  const onSubmit = (data: GetIncomingFranchiseIdOrdersApiForm) => {
    setSearchParams({
      ...searchParams,
      pageNo: 1,
      orderCode: data?.orderCode,
    });
  };

  useEffect(() => {
    setSearchParams({
      ...searchParams,
      pageNo: pageNo,
    });
  }, [pageNo]);

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Modal.Body>
        <div className="filter_wrap filter_modal mh-unset">
          <div className="row">
            <div className="col-6">
              <div className="frm_row">
                <label htmlFor="" className="form-label frm_label">
                  주문번호
                </label>
                <input
                  type="text"
                  className="form-control w-200px"
                  {...register('orderCode')}
                />
              </div>
            </div>
            <div className="col-6">
              <div className="frm_row">
                <div className="flex-center-end w-100">
                  <button
                    className="btn btn-success color-2 btn_sm w-80px ms-5px"
                    onClick={handleSubmit(onSubmit)}
                  >
                    <img
                      src={
                        process.env.PUBLIC_URL + '/assets/icons/icon_search.svg'
                      }
                      alt=""
                    />
                    검색
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="divider_modal" />

        <div className="table_stats">
          검색 결과 <span>{getIncomingFranchiseIdOrders?.totalCount}</span>건
        </div>

        <div className="table_scroll">
          <table className="table table-bordered my_table">
            <colgroup>
              <col style={{ width: '70px' }} />
              <col style={{ width: 'auto' }} />
              <col style={{ width: '220px' }} />
              <col style={{ width: '140px' }} />
              <col style={{ width: '140px' }} />
            </colgroup>
            <thead>
              <tr>
                <th>No.</th>
                <th>상품명</th>
                <th>주문 일시</th>
                <th>담당자</th>
                <th>고객명</th>
              </tr>
            </thead>
            <tbody>
              {getIncomingFranchiseIdOrders?.list?.map(
                (item: any, index: number) => (
                  <tr
                    className={
                      item === selectIncomingInner ? 'grey pointer' : 'pointer'
                    }
                    onClick={() => handleSelect(item)}
                    key={index}
                  >
                    <td className="text-center">
                      {(pageNo - 1) * 10 + index + 1}
                    </td>
                    <td className="text-center">
                      {item.orderProductSummary
                        ? item.orderProductSummary
                        : '-'}
                    </td>
                    <td className="text-center">{item.ordersAt}</td>
                    <td className="text-center">
                      {item.chargeName ? item.chargeName : '-'}
                    </td>
                    <td className="text-center">
                      {item.customerName ? item.customerName : '-'}
                    </td>
                  </tr>
                ),
              )}
            </tbody>
          </table>
        </div>
        <PaginationSub
          totalCount={getIncomingFranchiseIdOrders?.totalCount}
          currentPage={pageNo}
          onChangeCallback={setPageNo}
        />
      </Modal.Body>
      <Modal.Footer>
        <button
          className="btn btn-success color-2 btn_sm w-60px"
          onClick={() => {
            if (selectIncoming.current) {
              setIncomingId(selectIncoming.current);
              resetModal(1);
            } else {
              handleModal({
                isOpen: true,
                title: '오류',
                contents: '선택되지 않음.',
                type: 'error',
                depth: 5,
              });
            }
          }}
        >
          선택
        </button>
      </Modal.Footer>
    </form>
  );
};

export default OrderListBody;
