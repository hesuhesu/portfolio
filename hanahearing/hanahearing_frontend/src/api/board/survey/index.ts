import { DefaultResType } from '../../../common/types/response';
import { baseApi } from '../../../common/utils/axiosConfig';
import {
  GetSurveyApiForm,
  PostSurveyApiForm,
  PutSurveySurveyIdAnswerApiForm,
  PutSurveySurveyIdApiForm,
} from '../../../page/board/survey/interface';

const url = 'api/survey';

// Get
export async function getSurveySurveyIdApi(
  surveyId: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${surveyId}`, {});
  } catch (err: any) {
    return err?.response;
  }
}

export async function getSurveySurveyIdAnswerApi(
  surveyId: number,
  userId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${surveyId}/answer`, {
      params: { userId: userId },
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function getSurveyApi(
  data: GetSurveyApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(url, { params: data });
  } catch (err: any) {
    return err?.response;
  }
}

export async function getSurveySurveyIdAggregationApi(
  surveyId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${surveyId}/aggregation`, {});
  } catch (err: any) {
    return err?.response;
  }
}

export async function getSurveySurveyIdOptionRespondentsApi(
  surveyId: number,
  surveyQuestionId: number,
  surveyOptionId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${surveyId}/option-respondents`, {
      params: { surveyQuestionId, surveyOptionId },
    });
  } catch (err: any) {
    return err?.response;
  }
}

// Post
export async function postSurveyApi(
  data: PostSurveyApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(url, data);
  } catch (err: any) {
    return err?.response;
  }
}

// Put
export async function putSurveySurveyIdApi(
  data: PutSurveySurveyIdApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.put(`${url}/${data?.surveyId}`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function putSurveySurveyIdStatusApi(
  surveyId: number | null,
  status: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.put(`${url}/${surveyId}/status`, {
      status: status,
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function putSurveySurveyIdAnswerApi(
  surveyId: number,
  data: PutSurveySurveyIdAnswerApiForm[],
): Promise<DefaultResType> {
  try {
    return await baseApi.put(`${url}/${surveyId}/answer`, data);
  } catch (err: any) {
    return err?.response;
  }
}
