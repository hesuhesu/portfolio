import { useModal } from '../../../../common/hooks/useModal';
import { OrdersItemReq, PostOrdersApiForm1 } from '../../interface/register';
import { usePostOrdersFranchiseId } from './usePostOrdersFranchiseId';
import { usePostOrdersFranchiseIdDocumnetFiles } from './usePostOrdersFranchiseIdDocumentFiles';
import PaymentModal from '../../mod/PaymentModal';

export const useOrderPaymentFlow = () => {
  const { handleModal } = useModal();
  const { mutate: postOrdersFranchiseId } = usePostOrdersFranchiseId();
  const { mutate: postOrdersFranchiseIdDocumnetFiles } =
    usePostOrdersFranchiseIdDocumnetFiles();

  const handlePayment = (
    basicInfo: PostOrdersApiForm1,
    orderList: OrdersItemReq[],
    totalPrice: number,
    handleDeleteOrder: (franchiseId: number, ordersId: number) => void,
  ) => {
    if (orderList?.length === 0) {
      handleModal({
        isOpen: true,
        title: '오류',
        contents: '결제 항목이 존재하지 않습니다. 다시 확인해주세요.',
        type: 'error',
      });
      return;
    }

    // 선결제 + 주문서 저장(isModified)된 건만 고객명 검사 — 미저장 초안은 API에 null로 가므로 제외
    const presaleItemsWithDocument = orderList.filter(
      (item) =>
        (item.saleDetailId || item.experienceDetailId) &&
        item.ordersItemDocumentReq?.isModified === true,
    );

    if (presaleItemsWithDocument.length > 0) {
      const itemsWithoutCustomerName = presaleItemsWithDocument.filter(
        (item) =>
          !item.ordersItemDocumentReq?.customerName ||
          item.ordersItemDocumentReq.customerName.trim() === '',
      );

      if (itemsWithoutCustomerName.length > 0) {
        handleModal({
          isOpen: true,
          title: '알림',
          contents: `선결제 상품의 주문서에 고객명을 입력해주세요.\n\n고객명 누락 상품: ${itemsWithoutCustomerName.length}개`,
          type: 'warning',
        });
        return;
      }
    }

    postOrdersFranchiseId(
      {
        franchiseId: basicInfo?.franchiseId || 1,
        // data: {
        //   ordersItemReqList: orderList,
        // },
        data: {
          ordersItemReqList: orderList?.map((item) => ({
            ...item,
            ordersItemDocumentReq:
              item.ordersItemDocumentReq?.isModified === true
                ? item.ordersItemDocumentReq
                : null,
          })),
        },
      },
      {
        onSuccess: (res) => {
          if (res?.data?.code === '0000' && res?.data?.message === 'Success') {
            let count = 0;

            const formData = new FormData();

            Object.entries(
              res?.data?.result?.ordersItemDocumentMap || {},
            ).forEach(([key, value]) => {
              const file =
                orderList?.[Number(key)]?.ordersItemDocumentReq?.fileDataL;
              const fileName =
                orderList?.[Number(key)]?.ordersItemDocumentReq?.fileNameL;

              const file2 =
                orderList?.[Number(key)]?.ordersItemDocumentReq?.fileDataR;
              const fileName2 =
                orderList?.[Number(key)]?.ordersItemDocumentReq?.fileNameR;

              if (file && fileName && file2 && fileName2) {
                // 좌우 파일 모두 있는 경우 - earSide 접미사 추가
                formData.append(
                  `ordersItemDocumentFileMap_[${String(value)}_Lt]`,
                  file,
                );
                formData.append(
                  `ordersItemDocumentFileMap_[${String(value)}_Rt]`,
                  file2,
                );
                count += 2;
              } else if (file && fileName) {
                // 좌측 파일만 있는 경우
                formData.append(
                  `ordersItemDocumentFileMap_[${String(value)}_Lt]`,
                  file,
                );
                count++;
              } else if (file2 && fileName2) {
                // 우측 파일만 있는 경우
                formData.append(
                  `ordersItemDocumentFileMap_[${String(value)}_Rt]`,
                  file2,
                );
                count++;
              }
            });

            console.log('파일 적용된 개수:', count);

            if (count > 0) {
              handleUploadFiles(
                formData,
                res?.data?.result?.ordersId,
                Object.values(res?.data?.result?.ordersItemDocumentMap),
                basicInfo,
                totalPrice,
                orderList,
                handleDeleteOrder,
              );
              return;
            }

            handleModal({
              isOpen: true,
              noHeader: true,
              className: 'modal_payment',
              contents: (
                <PaymentModal
                  franchiseId={basicInfo?.franchiseId ?? 0}
                  totalPrice={totalPrice}
                  ordersId={res?.data?.result?.ordersId}
                  orderList={orderList}
                  mapping={Object.values(
                    res?.data?.result?.ordersItemDocumentMap,
                  )}
                  onBackBtn={handleDeleteOrder}
                />
              ),
              type: '',
            });
            return;
          }
          handleModal({
            isOpen: true,
            title: '오류',
            contents: res?.data?.message || '결제 처리에 실패했습니다.',
            type: 'error',
          });
        },
        onError: (error: any) => {
          handleModal({
            isOpen: true,
            title: '오류',
            contents:
              error?.response?.data?.message || '결제 처리에 실패했습니다.',
            type: 'error',
          });
          console.log(error);
        },
      },
    );
  };

  const handleUploadFiles = (
    map: any,
    ordersId: number,
    mapping: number[],
    basicInfo: PostOrdersApiForm1,
    totalPrice: number,
    orderList: OrdersItemReq[],
    handleDeleteOrder: (franchiseId: number, ordersId: number) => void,
  ) => {
    postOrdersFranchiseIdDocumnetFiles(
      {
        franchiseId: basicInfo?.franchiseId || 1,
        data: map,
      },
      {
        onSuccess: (res) => {
          if (
            res?.data?.code === '0000' &&
            res?.data?.message === '등록되었습니다.'
          ) {
            handleModal({
              isOpen: true,
              noHeader: true,
              className: 'modal_payment',
              contents: (
                <PaymentModal
                  franchiseId={basicInfo?.franchiseId ?? 0}
                  totalPrice={totalPrice}
                  ordersId={ordersId}
                  orderList={orderList}
                  mapping={mapping}
                  onBackBtn={handleDeleteOrder}
                />
              ),
              type: '',
            });
          }
        },
        onError: (error) => {
          console.log(error);
        },
      },
    );
  };

  return {
    handlePayment,
  };
};
