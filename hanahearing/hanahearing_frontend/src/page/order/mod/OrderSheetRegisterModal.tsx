import { Modal, Tab, Tabs } from 'react-bootstrap';
import { OrdersItemDocumentReq, OrdersItemReq } from '../interface/register';
import { useEffect, useState } from 'react';
import { useModal } from '../../../common/hooks/useModal';
import { FormProvider, useForm } from 'react-hook-form';
import InnerEarRegisterModal from './features/InnerEarRegisterModal';
import EarMoldRegisterModal from './features/EarMoldRegisterModal';
import { OpenEarRegisterModal } from './features/OpenEarRegisterModal';
import SendProductModal from './features/SendProductModal';
import UploadFileComponent from './features/UploadFileComponent';

const OrderSheetRegisterModal = ({
  item,
  index,
  setOrderList,
  quantity,
  handleQuantityChange,
}: {
  item: OrdersItemReq;
  index: number;
  setOrderList: React.Dispatch<React.SetStateAction<OrdersItemReq[]>>;
  quantity: number;
  handleQuantityChange: (delta: number) => any;
}) => {
  const { handleModal, resetModal } = useModal();
  const [mode, setMode] = useState<number>(3); // 1: 귓속형, 2: 이어몰드, 3: 오픈형/귀걸이형

  const form = useForm<OrdersItemDocumentReq>({
    defaultValues: item?.ordersItemDocumentReq ?? {},
  });

  const handleClose = () => resetModal(1);

  useEffect(() => {
    if (!item) return;
    setMode(
      item?.ordersItemDocumentReq?.orderType === 'B'
        ? 1
        : item?.ordersItemDocumentReq?.orderType === '이어몰드'
          ? 2
          : 3,
    );
  }, [item]);

  const onSubmit = (data: OrdersItemDocumentReq) => {
    if (data?.isModified === false) {
      handleModal({
        isOpen: true,
        title: '알림',
        contents:
          '저장 후 작성한 주문서가 자동으로 저장됩니다. 저장하시겠습니까?',
        type: 'warning',
        callback: () => {
          setOrderList((prev) =>
            prev.map((order, i) =>
              i === index
                ? {
                    ...order,
                    ordersItemDocumentReq: {
                      ...data,
                      isModified: true,
                      orderType:
                        mode === 1 ? 'B' : mode === 2 ? '이어몰드' : '오픈형',
                    },
                  }
                : order,
            ),
          );
          resetModal(1);
        },
        depth: 2,
      });
      return;
    }
    setOrderList((prev) =>
      prev.map((order, i) =>
        i === index
          ? {
              ...order,
              ordersItemDocumentReq: {
                ...data,
                isModified: true,
                orderType:
                  mode === 1 ? 'B' : mode === 2 ? '이어몰드' : '오픈형',
              },
            }
          : order,
      ),
    );
    resetModal(1);
  };

  return (
    <FormProvider {...form}>
      <Modal.Body className="p-0">
        <div
          className={`bg_modal_header ${mode === 1 ? '' : mode === 2 ? 'bg2' : 'bg3'}`}
        >
          <button
            type="button"
            className="btn-close btn_close_banner_wht"
            aria-label="Close"
            onClick={handleClose}
          ></button>
          <div className="banner_heading">
            {mode === 1
              ? '귓속형'
              : mode === 2
                ? '이어몰드'
                : '오픈형/귀걸이형'}{' '}
            주문서
          </div>
        </div>
      </Modal.Body>
      <Modal.Body>
        <Tabs
          activeKey={mode}
          className="my_tabs mb-20px mt-10px"
          onSelect={(k) => setMode(Number(k))}
        >
          <Tab eventKey={1} title="귓속형 주문서" />
          <Tab eventKey={2} title="이어몰드 주문서" />
          <Tab eventKey={3} title="오픈형/귀걸이형 주문서" />
          {/* <Tab eventKey="1" title="귓속형 주문서">
            <div className="tab-content"></div>
          </Tab>
          <Tab eventKey="2" title="이어몰드 주문서">
            <div className="tab-content"></div>
          </Tab>
          <Tab eventKey="3" title="오픈형 주문서">
            <div className="tab-content"></div>
          </Tab> */}
        </Tabs>
        <div className="table_heading mb-15px">주문정보</div>
        <div className="table_scroll mb-20px">
          <table className="table table-bordered my_table table_detail">
            <colgroup>
              <col style={{ width: '200px' }} />
              <col style={{ width: '30.89%' }} />
              <col style={{ width: '200px' }} />
              <col />
            </colgroup>
            <tbody>
              {/** 주문 정보 */}
              {mode === 1 && <InnerEarRegisterModal />}
              {mode === 2 && <EarMoldRegisterModal />}
              {mode === 3 && (
                <OpenEarRegisterModal
                  quantity={quantity}
                  handleQuantityChange={handleQuantityChange}
                />
              )}
              {/** 주문배송 정보 */}
              <SendProductModal />
            </tbody>
          </table>
        </div>
        {mode !== 3 && <UploadFileComponent />}
      </Modal.Body>
      <Modal.Footer>
        <button
          className="btn btn-primary btn_sm w-60px"
          onClick={form.handleSubmit(onSubmit)}
        >
          저장
        </button>
        <button
          className="btn btn_sm w-60px btn-light color-4 ms-5px"
          onClick={handleClose}
        >
          취소
        </button>
      </Modal.Footer>
    </FormProvider>
  );
};

export default OrderSheetRegisterModal;
