export interface GetSystemSettingApiForm {
  settingId: number;
  taxInvoiceIssueDay: number;
  healthInsuranceFax: string;
  cardFeeRate: number;
  billIssueDay: number;
  monthlyTransactionIssueDay: number;
}

export interface PostSystemSettingApiForm {
  settingId: number;
  taxInvoiceIssueDay: number;
  healthInsuranceFax: string;
  cardFeeRate: number;
  billIssueDay: number;
  monthlyTransactionIssueDay: number;
}
export const defaultPostSystemSettingApiForm: PostSystemSettingApiForm = {
  settingId: 0,
  taxInvoiceIssueDay: 0,
  healthInsuranceFax: '',
  cardFeeRate: 0,
  billIssueDay: 0,
  monthlyTransactionIssueDay: 0,
};
