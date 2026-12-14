export interface GetCommcodeApiForm {
  category?: string;
}

export const defaultGetCommcodeApiForm: GetCommcodeApiForm = {
  category: '',
};

export interface GetCommcodeSolutionApiForm {
  schoolOid: string;
  symptomNameList: string;
  symptomCommcodeOidList: string;
}

export const defaultGetCommcodeSolutionApiForm: GetCommcodeSolutionApiForm = {
  schoolOid: '',
  symptomNameList: '',
  symptomCommcodeOidList: '',
};
