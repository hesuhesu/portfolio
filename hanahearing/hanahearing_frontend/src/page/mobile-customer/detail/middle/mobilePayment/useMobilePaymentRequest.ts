import {
  SalePayItemType,
  SaleRequestPaymentType,
} from '../../../../sales/interface';
import { useModal } from '../../../../../common/hooks/useModal';
import { useQueryClient } from '@tanstack/react-query';
import useMobilePaymentResponse from './useMobilePaymentResponse';
import dayjs from 'dayjs';
import { useParams } from 'react-router-dom';

export default function useMobilePaymentRequest() {
  const { id: customerId } = useParams();

  // @ts-ignore
  const ua = navigator.userAgent || navigator.vendor || window.opera;
  const isIos =
    /iPad|iPhone|iPod/.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  const baseReturnUrl =
    window.location.origin + process.env.PUBLIC_URL + '/mobile/payment/result/';

  const { handleModal } = useModal();
  const qc = useQueryClient();
  const {
    mutateAsyncCustomerMiddleSaleRequestPayment,
    mutateAsyncCustomerMiddleSaleCancelPayment,
  } = useMobilePaymentResponse();

  // apppos에 결제 요청
  const requestMobilePayment = (
    data: SaleRequestPaymentType,
    catId: string,
    bizno: string,
    gubun: '0100' | '0200' | '', // 0100: 카드, 0200: 현금영수증, '': 현금
    closeCallback: () => any,
  ) => {
    if (gubun !== '' && (!catId || catId === '')) {
      handleModal({
        isOpen: true,
        type: 'alert',
        contents:
          '가맹점의 결제 단말기 CAT ID가 등록되지 않았습니다. 관리자에게 문의해주세요.',
      });

      return;
    }

    const { userId, saleId, paidAmountNoTax, installmentMonth, paidAmount } =
      data;

    const url = () => {
      let result = 'apppos://pay?';

      let obj: any = {
        gubun: gubun,
        price: paidAmount,
        taxfreeAmount: paidAmountNoTax,
        catid: catId,
        intMon: installmentMonth !== '00' ? installmentMonth : '00',
        merchantReserved2: `${userId}_${customerId}`,
        returnURI: baseReturnUrl + saleId,
        bizno,
      };

      let queryString;
      if (!isIos) {
        queryString = new URLSearchParams(
          obj as Record<string, string>,
        ).toString();
      } else {
        queryString = Object.entries(obj)
          .map(([key, value]) => `${key}=${value}`)
          .join('&');
      }

      result += queryString;

      return result;
    };

    if (gubun !== '') {
      handleModal({
        isOpen: true,
        type: 'confirm',
        contents: '결제 완료 후 창을 닫아주세요.',
        closeAction: () => {
          qc.invalidateQueries({
            queryKey: ['getCustomerMiddleCard'],
            exact: false,
          });
          qc.invalidateQueries({
            queryKey: ['getCustomerCustomerId'],
            exact: false,
          });

          closeCallback();
        },
      });

      if (!isIos) {
        const win = window.open(url(), '_blank');

        setTimeout(() => {
          win?.close();
        }, 500);
      } else {
        window.location.href = url();
      }
    } else {
      mutateAsyncCustomerMiddleSaleRequestPayment(data).then((res) => {
        const d = res.data;

        if (d.code === '0000') {
          handleModal({
            isOpen: true,
            type: 'confirm',
            contents: d.message,
            closeAction: () => {
              // ✓ 활성 쿼리만 refetch
              qc.invalidateQueries({
                queryKey: ['getCustomerCustomerId'],
                exact: false,
              });
              qc.invalidateQueries({
                queryKey: ['getCustomerMiddleCard'],
                exact: false,
              });

              closeCallback();
            },
          });
        }
      });
    }
  };

  const requestMobilePaymentCancel = (
    data: SalePayItemType,
    catId: string,
    bizno: string,
    gubun: '0400' | '0500' | '', // 0400: 카드, 0500: 현금영수증, '': 현금
  ) => {
    if (gubun !== '' && (!catId || catId === '')) {
      handleModal({
        isOpen: true,
        type: 'alert',
        contents:
          '가맹점의 결제 단말기 CAT ID가 등록되지 않았습니다. 관리자에게 문의해주세요.',
      });

      return;
    }

    const {
      saleId,
      customerId,
      paymentType,
      payAmount,
      paidAmountTax,
      paidAmountNoTax,
      payApprovalNo,
      payDate,
      salesPurchaseHistoryId,
      payInstallmentMonth,
    } = data;

    const cancelObj = {
      paymentType: (paymentType ?? '') as any,
      saleId: (saleId ?? '') as any,
      customerId: (customerId ?? '') as any,
      paidAmountTax: (paidAmountTax ?? '') as any,
      paidAmountNoTax: (paidAmountNoTax ?? '') as any,
      salesPurchaseHistoryId: (salesPurchaseHistoryId ?? '') as any,
      requestPaymentReceiveData: null,
    };
    const cancelQueryString = new URLSearchParams(
      cancelObj as Record<string, any>,
    ).toString();

    const url = () => {
      let result = 'apppos://pay?';

      let obj: any = {
        gubun: gubun,
        price: payAmount,
        taxfreeAmount: paidAmountNoTax,
        catid: catId,
        appNo: payApprovalNo,
        appDt: dayjs(payDate).isValid() ? dayjs(payDate).format('YYMMDD') : '',
        merchantReserved2: encodeURIComponent(cancelQueryString),
        returnURI: baseReturnUrl + saleId,
        intMon: payInstallmentMonth ?? '00',
        bizno,
      };

      let queryString;
      if (!isIos) {
        queryString = new URLSearchParams(
          obj as Record<string, string>,
        ).toString();
      } else {
        queryString = Object.entries(obj)
          .map(([key, value]) => `${key}=${value}`)
          .join('&');
      }

      result += queryString;

      return result;
    };

    if (gubun !== '') {
      handleModal({
        isOpen: true,
        type: 'confirm',
        contents: '취소 완료 후 창을 닫아주세요.',
        closeAction: () => {
          qc.invalidateQueries({
            queryKey: ['getCustomerMiddleCard'],
            exact: false,
          });
          qc.invalidateQueries({
            queryKey: ['getCustomerCustomerId'],
            exact: false,
          });
        },
        depth: 2,
      });

      if (!isIos) {
        const win = window.open(url(), '_blank');

        setTimeout(() => {
          win?.close();
        }, 500);
      } else {
        window.location.href = url();
      }
    } else {
      mutateAsyncCustomerMiddleSaleCancelPayment(cancelObj).then((res) => {
        const d = res.data;

        if (d.code === '0000') {
          handleModal({
            isOpen: true,
            type: 'confirm',
            contents: d.message,
            closeAction: () => {
              // ✓ 활성 쿼리만 refetch
              qc.invalidateQueries({
                queryKey: ['getCustomerCustomerId'],
                exact: false,
              });
              qc.invalidateQueries({
                queryKey: ['getCustomerMiddleCard'],
                exact: false,
              });
            },
          });
        }
      });
    }
  };

  const requestMobilePaymentCancelApiOnly = (data: SalePayItemType) => {
    const {
      saleId,
      customerId,
      paymentType,
      paidAmountTax,
      paidAmountNoTax,
      salesPurchaseHistoryId,
    } = data;

    const cancelObj = {
      paymentType: (paymentType ?? '') as any,
      saleId: (saleId ?? '') as any,
      customerId: (customerId ?? '') as any,
      paidAmountTax: (paidAmountTax ?? '') as any,
      paidAmountNoTax: (paidAmountNoTax ?? '') as any,
      salesPurchaseHistoryId: (salesPurchaseHistoryId ?? '') as any,
      requestPaymentReceiveData: {
        statusCode: '',
      },
    };

    mutateAsyncCustomerMiddleSaleCancelPayment(cancelObj).then((res) => {
      const d = res.data;

      if (d.code === '0000') {
        handleModal({
          isOpen: true,
          type: 'confirm',
          contents: d.message,
          closeAction: () => {
            // ✓ 활성 쿼리만 refetch
            qc.invalidateQueries({
              queryKey: ['getCustomerCustomerId'],
              exact: false,
            });
            qc.invalidateQueries({
              queryKey: ['getCustomerMiddleCard'],
              exact: false,
            });
          },
        });
      }
    });
  };

  return {
    requestMobilePayment,
    requestMobilePaymentCancel,
    requestMobilePaymentCancelApiOnly,
  };
}
