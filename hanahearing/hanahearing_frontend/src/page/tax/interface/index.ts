import { z } from 'zod';
import dayjs from 'dayjs';

export const TaxSearchSearchParamSchema = z.object({
  franchiseId: z.string().nullable(),
  limit: z.string(),
  pageNo: z.string(),
  startDt: z.string(),
  endDt: z.string(),
  sortBy: z.string().nullable().optional(),
  sortDir: z.enum(['asc', 'desc']).nullable().optional(),
});
export type TaxSearchSearchParamType = z.infer<
  typeof TaxSearchSearchParamSchema
>;
export const defaultTaxSearchSearchParam: TaxSearchSearchParamType = {
  franchiseId: null,
  limit: '10',
  pageNo: '1',
  startDt: dayjs().subtract(6, 'month').format('YYYY-MM-DD'),
  endDt: dayjs().format('YYYY-MM-DD'),
  sortBy: null,
  sortDir: null,
};

export const TaxSearchElementSchema = z.object({
  issueDT: z.string(),
  writeDate: z.string(),
  modifyCode: z.string(),
  taxType: z.number(),
  purposeType: z.number(),
  invoicerCorpNum: z.string(),
  invoicerTaxRegID: z.string(),
  invoicerCorpName: z.string(),
  invoicerCEOName: z.string(),
  invoicerAddr: z.string(),
  invoicerBizType: z.string(),
  invoicerBizClass: z.string(),
  invoicerContactName: z.string(),
  invoicerEmail: z.string(),
  invoiceeCorpNum: z.string(),
  invoiceeTaxRegID: z.string(),
  invoiceeCorpName: z.string(),
  invoiceeCEOName: z.string(),
  invoiceeAddr: z.string(),
  invoiceeBizType: z.string(),
  invoiceeBizClass: z.string(),
  invoiceeContactName: z.string(),
  invoiceeEmail: z.string(),
  brokerCorpNum: z.string(),
  brokerTaxRegID: z.string(),
  brokerCorpName: z.string(),
  brokerCEOName: z.string(),
  brokerAddr: z.string(),
  brokerBizType: z.string(),
  brokerBizClass: z.string(),
  brokerContactName: z.string(),
  brokerEmail: z.string(),
  amountTotal: z.string(),
  taxTotal: z.string(),
  totalAmount: z.string(),
  cash: z.string(),
  chkBill: z.string(),
  note: z.string(),
  credit: z.string(),
  remark1: z.string(),
  remark2: z.string(),
  remark3: z.string(),
  itemName: z.string(),
  corpNum: z.string(),
  taxRegID: z.string(),
  corpName: z.string(),
  ceoname: z.string(),
  ntssendKey: z.string(),
  ntssendDT: z.string(),
  franchiseId: z.union([z.string(), z.number()]).nullable().optional(),
});
export type TaxSearchElementType = z.infer<typeof TaxSearchElementSchema>;
export const defaultTaxSearchElement: TaxSearchElementType = {
  issueDT: '',
  writeDate: '',
  modifyCode: '',
  taxType: 0,
  purposeType: 0,
  invoicerCorpNum: '',
  invoicerTaxRegID: '',
  invoicerCorpName: '',
  invoicerCEOName: '',
  invoicerAddr: '',
  invoicerBizType: '',
  invoicerBizClass: '',
  invoicerContactName: '',
  invoicerEmail: '',
  invoiceeCorpNum: '',
  invoiceeTaxRegID: '',
  invoiceeCorpName: '',
  invoiceeCEOName: '',
  invoiceeAddr: '',
  invoiceeBizType: '',
  invoiceeBizClass: '',
  invoiceeContactName: '',
  invoiceeEmail: '',
  brokerCorpNum: '',
  brokerTaxRegID: '',
  brokerCorpName: '',
  brokerCEOName: '',
  brokerAddr: '',
  brokerBizType: '',
  brokerBizClass: '',
  brokerContactName: '',
  brokerEmail: '',
  amountTotal: '',
  taxTotal: '',
  totalAmount: '',
  cash: '',
  chkBill: '',
  note: '',
  credit: '',
  remark1: '',
  remark2: '',
  remark3: '',
  itemName: '',
  corpNum: '',
  taxRegID: '',
  corpName: '',
  ceoname: '',
  ntssendKey: '',
  ntssendDT: '',
  franchiseId: null,
};

export const TaxSearchMapSchema = z.object({
  currentPage: z.number(),
  maxIndex: z.number(),
  countPerPage: z.number(),
  maxPageNum: z.number(),
  simpleTaxInvoiceExList: z.object({
    simpleTaxInvoiceEx: z.array(TaxSearchElementSchema),
  }),
  listFranchiseId: z.number().nullable().optional(),
});
export type TaxSearchMapType = z.infer<typeof TaxSearchMapSchema>;
export const defaultTaxSearchMap: TaxSearchMapType = {
  currentPage: 0,
  maxIndex: 0,
  countPerPage: 0,
  maxPageNum: 0,
  simpleTaxInvoiceExList: {
    simpleTaxInvoiceEx: [],
  },
  listFranchiseId: null,
};

export const TaxDetailSearchParamSchema = z.object({
  franchiseId: z.string(),
  ntssendKey: z.string(),
  writeDate: z.string(),
});
export type TaxDetailSearchParamType = z.infer<
  typeof TaxDetailSearchParamSchema
>;
export const defaultTaxDetailSearchParam: TaxDetailSearchParamType = {
  franchiseId: '',
  ntssendKey: '',
  writeDate: '',
};

export const TaxDetailPartySchema = z.object({
  contactID: z.string(),
  corpNum: z.string(),
  mgtNum: z.string(),
  corpName: z.string(),
  taxRegID: z.string(),
  addr: z.string(),
  bizClass: z.string(),
  bizType: z.string(),
  contactName: z.string(),
  tel: z.string(),
  hp: z.string(),
  email: z.string(),
  ceoname: z.string(),
});
export type TaxDetailPartyType = z.infer<typeof TaxDetailPartySchema>;
export const defaultTaxDetailPartyType: TaxDetailPartyType = {
  contactID: '',
  corpNum: '',
  mgtNum: '',
  corpName: '',
  taxRegID: '',
  addr: '',
  bizClass: '',
  bizType: '',
  contactName: '',
  tel: '',
  hp: '',
  email: '',
  ceoname: '',
};

export const TaxDetailTradeLineSchema = z.object({
  purchaseExpiry: z.string(),
  name: z.string(),
  information: z.string(),
  chargeableUnit: z.string(),
  unitPrice: z.string(),
  amount: z.string(),
  tax: z.string(),
  description: z.string(),
});
export type TaxDetailTradeLineType = z.infer<typeof TaxDetailTradeLineSchema>;
export const defaultTaxDetailTradeLine: TaxDetailTradeLineType = {
  purchaseExpiry: '',
  name: '',
  information: '',
  chargeableUnit: '',
  unitPrice: '',
  amount: '',
  tax: '',
  description: '',
};

export const TaxDetailMapSchema = z.object({
  invoiceKey: z.string(),
  invoicerParty: TaxDetailPartySchema,
  invoiceeParty: TaxDetailPartySchema,
  brokerParty: TaxDetailPartySchema,
  invoiceeASPEmail: z.string(),
  issueDirection: z.number(),
  taxInvoiceType: z.number(),
  taxType: z.number(),
  taxCalcType: z.number(),
  purposeType: z.number(),
  modifyCode: z.string(),
  kwon: z.string(),
  ho: z.string(),
  serialNum: z.string(),
  cash: z.string(),
  chkBill: z.string(),
  note: z.string(),
  credit: z.string(),
  writeDate: z.string(),
  amountTotal: z.string(),
  taxTotal: z.string(),
  totalAmount: z.string(),
  remark1: z.string(),
  remark2: z.string(),
  remark3: z.string(),
  taxInvoiceTradeLineItems: z.object({
    taxInvoiceTradeLineItem: z.array(TaxDetailTradeLineSchema),
  }),
});
export type TaxDetailMapType = z.infer<typeof TaxDetailMapSchema>;
export const defaultTaxDetailMap: TaxDetailMapType = {
  invoiceKey: '',
  invoicerParty: defaultTaxDetailPartyType,
  invoiceeParty: defaultTaxDetailPartyType,
  brokerParty: defaultTaxDetailPartyType,
  invoiceeASPEmail: '',
  issueDirection: 0,
  taxInvoiceType: 0,
  taxType: 0,
  taxCalcType: 0,
  purposeType: 0,
  modifyCode: '',
  kwon: '',
  ho: '',
  serialNum: '',
  cash: '',
  chkBill: '',
  note: '',
  credit: '',
  writeDate: '',
  amountTotal: '',
  taxTotal: '',
  totalAmount: '',
  remark1: '',
  remark2: '',
  remark3: '',
  taxInvoiceTradeLineItems: {
    taxInvoiceTradeLineItem: [],
  },
};

export const TaxDetailItemElementSchema = z.object({
  purchaseExpiry: z.string(),
  name: z.string(),
  information: z.string(),
  chargeableUnit: z.string(),
  unitPrice: z.string(),
  amount: z.string(),
  tax: z.string(),
  description: z.string(),
});
export type TaxDetailItemElementType = z.infer<
  typeof TaxDetailItemElementSchema
>;
export const defaultTaxDetailItemElement: TaxDetailItemElementType = {
  purchaseExpiry: '',
  name: '',
  information: '',
  chargeableUnit: '',
  unitPrice: '',
  amount: '',
  tax: '',
  description: '',
};

export interface Party {
  corpNum: string;
  taxRegID: string;
  corpName: string;
  ceoName: string;
  addr: string;
  bizClass: string;
  bizType: string;
  contactID: string;
  contactName: string;
  tel: string;
  hp: string;
  email: string;
  mgtNum: string;
}

export interface TradeLineItem {
  purchaseExpiry: string;
  name: string;
  information: string;
  chargeableUnit: string;
  unitPrice: string;
  amount: string;
  tax: string;
  description: string;
}

export interface PostTaxInvoiceRegistAndIssueApiForm {
  /** 세금계산서 등록 및 발행 [요청]  */
  franchiseId: number;
  issueDirection: number;
  taxInvoiceType: number;
  modifyCode: string;
  taxType: number;
  taxCalcType: number;
  purposeType: number;
  writeDate: string;
  amountTotal: string;
  taxTotal: string;
  totalAmount: string;
  cash: string;
  chkBill: string;
  note: string;
  credit: string;
  remark1: string;
  remark2: string;
  remark3: string;
  kwon: string;
  ho: string;
  serialNum: string;
  invoicerParty: Party;
  invoiceeParty: Party;
  brokerParty: Party;
  tradeLineItems: TradeLineItem[];
}
