import {
  PostProgressRuleToolsBlPlPiecesCompareApiForm,
  PostProgressRuleToolsCompanyNameApiForm,
  PostProgressRuleToolsInvDrCompareApiForm,
  PostProgressRuleToolsInvDrHtsCompareApiForm,
  PostProgressRuleToolsMaterialNoExistsApiForm,
  PostProgressRuleToolsNotifySelfApiForm,
  PostProgressRuleToolsOrderNoPrefixCheckApiForm,
} from '../interfaces/룰검증FunctionTool';
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';

/**
 * DR Order No prefix 시작/끝 검사
 * POST /api/progress/rule-tools/order-no-prefix-check
 */
export async function postProgressRuleToolsOrderNoPrefixCheckApi(
  data?: PostProgressRuleToolsOrderNoPrefixCheckApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.post(
      `/api/progress/rule-tools/order-no-prefix-check`,
      data,
      {
        ...queryConfig,
      },
    );
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * SSE 자기 자신 알림 전송
 * POST /api/progress/rule-tools/notify-self
 */
export async function postProgressRuleToolsNotifySelfApi(
  data?: PostProgressRuleToolsNotifySelfApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.post(`/api/progress/rule-tools/notify-self`, data, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 시리즈 파트 체크
 * POST /api/progress/rule-tools/material-no-exists
 */
export async function postProgressRuleToolsMaterialNoExistsApi(
  data?: PostProgressRuleToolsMaterialNoExistsApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.post(
      `/api/progress/rule-tools/material-no-exists`,
      data,
      {
        ...queryConfig,
      },
    );
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * INV/DR Line별 HTS 앞자리 비교
 * POST /api/progress/rule-tools/inv-dr-hts-compare
 */
export async function postProgressRuleToolsInvDrHtsCompareApi(
  data?: PostProgressRuleToolsInvDrHtsCompareApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.post(
      `/api/progress/rule-tools/inv-dr-hts-compare`,
      data,
      {
        ...queryConfig,
      },
    );
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * INV와 DR 숫자 비교
 * POST /api/progress/rule-tools/inv-dr-compare
 */
export async function postProgressRuleToolsInvDrCompareApi(
  data?: PostProgressRuleToolsInvDrCompareApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.post(`/api/progress/rule-tools/inv-dr-compare`, data, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 회사명 조회
 * POST /api/progress/rule-tools/company-name
 */
export async function postProgressRuleToolsCompanyNameApi(
  data?: PostProgressRuleToolsCompanyNameApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.post(`/api/progress/rule-tools/company-name`, data, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * BL/PL pieces 비교
 * POST /api/progress/rule-tools/bl-pl-pieces-compare
 */
export async function postProgressRuleToolsBlPlPiecesCompareApi(
  data?: PostProgressRuleToolsBlPlPiecesCompareApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.post(
      `/api/progress/rule-tools/bl-pl-pieces-compare`,
      data,
      {
        ...queryConfig,
      },
    );
  } catch (err: any) {
    throw err.response;
  }
}
