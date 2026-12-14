import { useParams, useSearchParams } from 'react-router-dom';
import { useEffect } from 'react';
import { useModal } from '../../../../../common/hooks/useModal';
import useMobilePaymentResponse from './useMobilePaymentResponse';
import { useQueryClient } from '@tanstack/react-query';
import { usePwa } from '../../../../../common/hooks/usePwa';
import useGoToNavigation from '../../../../../common/hooks/useGoNavigation';

export default function MobileCustomerPaymentResult() {
  const qc = useQueryClient();
  const { goToNavigation } = useGoToNavigation();
  const { isRunningAsPwa } = usePwa();
  const { handleModal } = useModal();
  const { saleId } = useParams();
  const [searchParams] = useSearchParams();
  const params = Object.fromEntries(searchParams.entries());

  const {
    mutateAsyncMobileSaleRequestPaymentCheck,
    mutateAsyncCustomerMiddleSaleRequestPayment,
    mutateAsyncCustomerMiddleSaleCancelPayment,
  } = useMobilePaymentResponse();

  const ids = params.merchantReserved2
    ? params.merchantReserved2.split('_')
    : [];
  const userId = !isNaN(Number(ids[0] ?? '')) ? Number(ids[0]) : null;
  const customerId = !isNaN(Number(ids[1] ?? '')) ? Number(ids[1]) : null;

  // const returnUrl =
  //   window.location.origin +
  //   process.env.PUBLIC_URL +
  //   `/mobile/customer/management/${customerId}?s=${saleId}`;

  const goToOriginalPage = () => {
    goToNavigation(
      `mobile/customer/management/${customerId}?s=${saleId}`,
      {},
      true,
    );
  };

  useEffect(() => {
    const gcci = qc.getQueryData(['getCustomerCustomerId', customerId]);
    const getCustomerCustomerId = (gcci as any)?.data;
    const getCustomerCustomerIdPhoneNumberList =
      getCustomerCustomerId?.result?.customerPhoneNumberList;
    const isSkipSend =
      !getCustomerCustomerIdPhoneNumberList ||
      getCustomerCustomerIdPhoneNumberList?.length < 1;

    if (params.resultCode === '6003') {
      handleModal({
        isOpen: true,
        type: 'alert',
        contents: '이미 취소된 거래입니다. 앱으로 돌아가주세요.',
      });

      return;
    }

    if (params.resultCode === '9025') {
      handleModal({
        isOpen: true,
        type: 'alert',
        contents: '결제 중 오류가 발생했습니다. 앱으로 돌아가주세요.',
      });

      return;
    }

    if (params.resultCode === '9021' || params.resultCode === '9999') {
      let msg = '결제가 중단 되었습니다. 앱으로 돌아가주세요.';

      if (params.resultCode === '9021') {
        msg += '(사용자 취소)';
      }

      handleModal({
        isOpen: true,
        type: 'alert',
        contents: msg,
      });

      return;
    }

    if (params.resultCode !== '0000') {
      handleModal({
        isOpen: true,
        type: 'alert',
        contents: '결제 중 오류가 발생했습니다. 앱으로 돌아가주세요.',
      });

      return;
    }

    if (!saleId) {
      handleModal({
        isOpen: true,
        type: 'alert',
        contents: '비정상적인 접근입니다.',
      });

      return;
    }

    if (saleId) {
      handleModal({
        isOpen: true,
        type: 'confirm',
        contents: '처리중입니다. 잠시만 기다려주세요.',
      });

      // 결제 결과 : 성공
      if (params.resultCode === '0000') {
        // 결제 요청일 경우
        if (params.gubun === '0101' || params.gubun === '0201') {
          mutateAsyncMobileSaleRequestPaymentCheck({
            approvalNumber: params.appNo,
            uniqueTransactionId: params.trNo,
          })
            .then((res) => {
              if (!res.data.result) {
                mutateAsyncCustomerMiddleSaleRequestPayment({
                  userId: Number(userId),
                  saleId: Number(saleId),
                  paidAmount: isNaN(Number(params.appPrice))
                    ? 0
                    : Number(params.appPrice),
                  paidAmountNoTax: isNaN(Number(params.taxfreeAmount))
                    ? 0
                    : Number(params.taxfreeAmount),
                  paidAmountTax: isNaN(
                    Number(params.appPrice) - Number(params.taxfreeAmount),
                  )
                    ? 0
                    : Number(params.appPrice) - Number(params.taxfreeAmount),
                  paymentType: params.gubun === '0101' ? 1 : 2,
                  installmentMonth: params.intMon,
                  requestPaymentReceiveData: {
                    approvalNumber: params.appNo,
                    uniqueTransactionId: params.trNo,
                    statusCode: '',
                  },
                  isSkipSend,
                })
                  .then(() => {
                    const d = res.data;

                    if (d.code === '0000') {
                      !isSkipSend
                        ? handleModal({
                            isOpen: true,
                            type: 'confirm',
                            contents:
                              '결제되었습니다. 앱으로 돌아가 결제 처리를 완료해주세요.',
                            closeAction: () => {
                              if (isRunningAsPwa) {
                                goToOriginalPage();
                              }
                            },
                          })
                        : handleModal({
                            isOpen: true,
                            type: 'confirm',
                            contents:
                              '결제되었습니다. 고객에 등록된 연락처가 없어 예약 문자가 발송되지 않았습니다. 앱으로 돌아가 결제 처리를 완료해주세요.',
                            closeAction: () => {
                              if (isRunningAsPwa) {
                                goToOriginalPage();
                              }
                            },
                          });
                    } else {
                      handleModal({
                        isOpen: true,
                        type: 'alert',
                        contents:
                          '결제 중 오류가 발생했습니다. APPPOS에서 직접 결제 취소 후 다시 시도해주십시오.',
                      });
                    }
                  })
                  .catch(() => {
                    // 결제 DB에 저장 실패 시 카드 취소
                    handleModal({
                      isOpen: true,
                      type: 'alert',
                      contents:
                        '결제 중 오류가 발생했습니다. APPPOS에서 직접 결제 취소 후 다시 시도해주세요.',
                    });
                  });
              } else {
                handleModal({
                  isOpen: true,
                  type: 'confirm',
                  contents: '이미 처리된 결제입니다.',
                });
              }
            })
            .catch(() => {
              handleModal({
                isOpen: true,
                type: 'alert',
                contents:
                  '결제 중 오류가 발생했습니다. 앱으로 돌아가 다시 시도해주세요.',
              });
            });
        }
        // 결제 취소 요청일 경우
        else if (params.gubun === '0401' || params.gubun === '0501') {
          const mr2 = new URLSearchParams(
            decodeURIComponent(params.merchantReserved2),
          );
          const obj: Record<string, any> = {};
          mr2.forEach((value, key) => {
            obj[key] = value;
          });

          const cancelObj = {
            paymentType: obj.paymentType,
            saleId: Number(saleId),
            customerId: Number(obj.customerId),
            paidAmountTax: Number(obj.paidAmountTax),
            paidAmountNoTax: Number(obj.paidAmountNoTax),
            salesPurchaseHistoryId: Number(obj.salesPurchaseHistoryId),
            requestPaymentReceiveData: {
              statusCode: '',
            },
          };

          mutateAsyncCustomerMiddleSaleCancelPayment(cancelObj)
            .then((res) => {
              const d = res.data;

              if (d.code === '0000') {
                handleModal({
                  isOpen: true,
                  type: 'confirm',
                  contents:
                    '결제 취소 되었습니다. 앱으로 돌아가 결제 취소 처리를 완료해주세요.',
                  closeAction: () => {
                    if (isRunningAsPwa) {
                      goToOriginalPage();
                    }
                  },
                });
              } else {
                handleModal({
                  isOpen: true,
                  type: 'alert',
                  contents:
                    '결제 취소 중 오류가 발생했습니다. 앱으로 돌아가 다시 시도해주세요.',
                });
              }
            })
            .catch(() => {
              handleModal({
                isOpen: true,
                type: 'alert',
                contents:
                  '결제 취소 중 오류가 발생했습니다. 앱으로 돌아가 다시 시도해주세요.',
              });
            });
        }
      }
    }
  }, [saleId]);

  return (
    <>
      {isRunningAsPwa && (
        <div
          style={{
            position: 'fixed',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            textAlign: 'center',
          }}
        >
          <button className="btn btn-primary" onClick={goToOriginalPage}>
            돌아가기
          </button>
        </div>
      )}
    </>
  );
}
