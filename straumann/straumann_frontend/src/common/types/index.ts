import dayjs from 'dayjs';
import { GetVendorTransactionFormList } from '../../interfaces/거래관련';

export const dummyData = [
  0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18,
];

export const VENDOR_SELECT_PLACEHOLDER_OPTION = {
  value: '',
  label: '선택',
} as const;

export const buildVendorSelectOptions = (
  list: { value: string; label: string }[],
) => (list.length > 0 ? [VENDOR_SELECT_PLACEHOLDER_OPTION, ...list] : list);

export const yearOptions = Array.from({ length: 10 }, (_, i) => {
  const year = dayjs().subtract(i, 'year').format('YYYY');

  return {
    value: year,
    label: year,
  };
});

export type GetVendorTransactionFormListConfig = {
  key?: keyof GetVendorTransactionFormList;
  label: string;
  width?: string;
  subKey?: string;
  number?: boolean;
};

export const VENDOR_TRANSACTION_COLUMNS: GetVendorTransactionFormListConfig[] =
  [
    {
      key: 'calendarDay',
      label: 'Calendar Day',
      width: '160px',
      number: false,
    },
    {
      key: 'material',
      label: 'Material',
      width: '240px',
      number: false,
    },
    {
      key: 'invoicedAmount',
      label: 'Invoiced Amount',
      width: '160px',
      subKey: 'KRW',
      number: true,
    },
    {
      key: 'invoicedQuantity',
      label: 'Invoiced Quantity',
      width: '160px',
      subKey: 'PC',
      number: true,
    },
    {
      key: 'pricePerUnit',
      label: 'Price per Unit(incl, Tax)',
      width: '160px',
      subKey: 'KRW/PC',
      number: true,
    },
    {
      key: 'initialBalance',
      label: 'Initial Balance',
      width: '160px',
      subKey: 'KRW',
      number: true,
    },
    {
      key: 'payment',
      label: 'Payment',
      width: '160px',
      subKey: 'KRW',
      number: true,
    },
    {
      key: 'currentBalance',
      label: 'Current Balance',
      width: '160px',
      subKey: 'KRW',
      number: true,
    },
  ];
