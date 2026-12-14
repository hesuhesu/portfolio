export interface PostAdminSurveyApiForm {
  oid?: number | null;
  schoolOid: number | null;
  schoolSub: string;
  title: string;
  content?: string;
  questionList?: PostAdminSurveyApiFormQuestionList[];
}

export const defaultPostAdminSurveyApiForm: PostAdminSurveyApiForm = {
  oid: null,
  schoolOid: null,
  schoolSub: '',
  title: '',
  content: '',
  questionList: [],
};

export interface PostAdminSurveyForm {
  surveyOid?: number | null;
}

export interface DeleteAdminSurveyApiForm {
  oid: string;
  schoolOid: number | null;
}

export const defaultDeleteAdminSurveyApiForm: DeleteAdminSurveyApiForm = {
  oid: '',
  schoolOid: null,
};

export interface PatchAdminSurveyOidLinkApiForm {
  oid: string | number;

  schoolOid: number | null;
  link: string;
}

export const defaultPatchAdminSurveyOidLinkApiForm: PatchAdminSurveyOidLinkApiForm =
  {
    oid: '',
    schoolOid: null,
    link: '',
  };

export interface PatchAdminSurveyOidLinkForm {
  oid?: number | null;
  schoolOid?: number | null;
  schoolSub?: string;
  title?: string;
  link?: string;
  registDt?: string;
  updateDt?: string;
  content?: string;
}

export interface GetAdminSurveyOidStatisticApiForm {
  oid: string | number;
}

export const defaultGetAdminSurveyOidStatisticApiForm: GetAdminSurveyOidStatisticApiForm =
  {
    oid: '',
  };

export interface PostAdminSurveyApiFormQuestionListOptionList {
  content: string;
  order: number | null;
}

export interface PostAdminSurveyApiFormQuestionList {
  content: string;
  requireYn: string;
  type: number | null;
  order: number | null;
  optionList?: PostAdminSurveyApiFormQuestionListOptionList[];
}
