export interface PutMedicalSurveyOidWaitingStateApiForm {
  oid: string | number;

  state: number | null;
}

export const defaultPutMedicalSurveyOidWaitingStateApiForm: PutMedicalSurveyOidWaitingStateApiForm =
  {
    oid: '',
    state: null,
  };

export interface PostMedicalSurveyApiForm {
  patientType: string;
  patientOid: number | null;
  no1Answer?: string;
  no2Answer?: string;
  no3Answer?: number | null;
  no4Answer?: string;
  no4MedicineName?: string;
  no4MealTime?: string;
  no5Answer?: string;
  no5MedicineName?: string;
  no5FoodName?: string;
  no6Answer?: string;
}

export const defaultPostMedicalSurveyApiForm: PostMedicalSurveyApiForm = {
  patientType: '',
  patientOid: null,
  no1Answer: '',
  no2Answer: '',
  no3Answer: null,
  no4Answer: '',
  no4MedicineName: '',
  no4MealTime: '',
  no5Answer: '',
  no5MedicineName: '',
  no5FoodName: '',
  no6Answer: '',
};

export interface GetMedicalSurveyMedicalSurveyOidApiForm {
  medicalSurveyOid: string | number;
}

export const defaultGetMedicalSurveyMedicalSurveyOidApiForm: GetMedicalSurveyMedicalSurveyOidApiForm =
  {
    medicalSurveyOid: '',
  };

export interface GetMedicalSurveyMedicalSurveyOidForm {
  oid?: number | null;
  patientOid?: number | null;
  no1Answer?: string;
  no2Answer?: string;
  no3Answer?: number | null;
  no4Answer?: string;
  no4MedicineName?: string;
  no4MealTime?: string;
  no5Answer?: string;
  no5MedicineName?: string;
  no5FoodName?: string;
  no6Answer?: string;
  state?: number | null;
  registDt?: string;
  updateDt?: string;
}

export interface GetMedicalSurveyWaitingApiForm {
  schoolOid: string;
  date?: string;
  state: string;
}

export const defaultGetMedicalSurveyWaitingApiForm: GetMedicalSurveyWaitingApiForm =
  {
    schoolOid: '',
    date: '',
    state: '',
  };
