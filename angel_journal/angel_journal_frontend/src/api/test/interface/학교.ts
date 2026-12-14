
export interface PutSchoolSchoolOidBannerTitleApiForm {
  schoolOid: string | number;



  type: string;
  title?: string;
}

export const defaultPutSchoolSchoolOidBannerTitleApiForm: PutSchoolSchoolOidBannerTitleApiForm = {
  schoolOid: '',
type: '',
title: ''
}

export interface PostSchoolSelectApiForm {




  schoolOid: number | null;
}

export const defaultPostSchoolSelectApiForm: PostSchoolSelectApiForm = {
schoolOid: null
}

export interface PostSchoolSelectForm {
  businessNum?: string;
}

export interface GetSchoolSchoolOidWorkerApiForm {
  schoolOid: string | number;

  category?: string;
  year: string;


}

export const defaultGetSchoolSchoolOidWorkerApiForm: GetSchoolSchoolOidWorkerApiForm = {
  schoolOid: '',
  category: '',
  year: ''
}

export interface GetSchoolSchoolOidStudentApiForm {
  schoolOid: string | number;

  grade: string;
  className: string;
  year: string;
  schoolType?: string;
  schoolSub: string;


}

export const defaultGetSchoolSchoolOidStudentApiForm: GetSchoolSchoolOidStudentApiForm = {
  schoolOid: '',
  grade: '',
  className: '',
  year: '',
  schoolType: '',
  schoolSub: ''
}

export interface GetSchoolSchoolOidMemberApiForm {
  schoolOid: string | number;

  keyword?: string;
  year: string;
  schoolSub: string;


}

export const defaultGetSchoolSchoolOidMemberApiForm: GetSchoolSchoolOidMemberApiForm = {
  schoolOid: '',
  keyword: '',
  year: '',
  schoolSub: ''
}

export interface GetSchoolSchoolOidGradeApiForm {
  schoolOid: string | number;

  schoolType?: string;
  schoolSub?: string;
  year: string;


}

export const defaultGetSchoolSchoolOidGradeApiForm: GetSchoolSchoolOidGradeApiForm = {
  schoolOid: '',
  schoolType: '',
  schoolSub: '',
  year: ''
}

export interface GetSchoolSchoolOidClassApiForm {
  schoolOid: string | number;

  schoolType?: string;
  schoolSub?: string;
  grade: string;
  year: string;


}

export const defaultGetSchoolSchoolOidClassApiForm: GetSchoolSchoolOidClassApiForm = {
  schoolOid: '',
  schoolType: '',
  schoolSub: '',
  grade: '',
  year: ''
}

export interface GetSchoolSchoolOidAffiliationApiForm {
  schoolOid: string | number;

  schoolType?: string;
  schoolSub?: string;
  year: string;


}

export const defaultGetSchoolSchoolOidAffiliationApiForm: GetSchoolSchoolOidAffiliationApiForm = {
  schoolOid: '',
  schoolType: '',
  schoolSub: '',
  year: ''
}

export interface GetSchoolOidApiForm {
  oid: string | number;




}

export const defaultGetSchoolOidApiForm: GetSchoolOidApiForm = {
  oid: ''
}

export interface GetSchoolOidForm {
  oid?: number | null;
  schoolName?: string;
  type?: string;
  schoolSub?: string;
  mySchoolSubList?: string[];
  businessNum?: string;
  zip?: string;
  addr1?: string;
  addr2?: string;
  memo1Name?: string;
  memo2Name?: string;
  memo3Name?: string;
  memo4Name?: string;
  region01?: string;
  region02?: string;
  paidYn?: string;
  caution?: string;
  roomTel?: string;
  adminYn?: string;
  approvedYn?: string;
}

export interface GetSchoolSearchApiForm {


  limit?: string;
  pageNo?: string;
  keyword?: string;


}

export const defaultGetSchoolSearchApiForm: GetSchoolSearchApiForm = {
  limit: '',
  pageNo: '',
  keyword: ''
}
