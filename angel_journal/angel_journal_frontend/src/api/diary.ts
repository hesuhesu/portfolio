import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import {
  GetDiaryApiForm,
  GetDiaryDiaryOidDailyReportApiForm,
  GetDiaryLogApiForm,
  GetDiaryLogExcelApiForm,
  GetDiaryLogHistoryApiForm,
  GetDiaryLogHistoryOrderNoApiForm,
  GetDiaryLogStatusApiForm,
  GetDiaryLogStatusExcelApiForm,
  PostDiaryApiForm,
  PostDiaryLogApiForm,
  PostDiaryLogCopyTreatmentFromHistoryApiForm,
  PostDiaryLogMoveApiForm,
  PostDiaryLogRollbackApiForm,
  PostDiaryLogTransferApiForm,
  PutDiaryBannerContentApiForm,
} from '../interface/diary';

const url = '/api/diary-log';

// 처치 및 처방 목록 조회
export async function getDiaryLogApi(
  data: GetDiaryLogApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(url, {
      params: data,
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 과거 치료 기록 조회
export async function getDiaryLogHistoryApi(
  data: GetDiaryLogHistoryApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/history`, {
      params: data,
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 보건이용기록 엑셀 다운로드
export async function getDiaryLogHistoryExcelApi(
  data: any,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/history/excel`, {
      params: data,
      responseType: 'arraybuffer', // ✅ 핵심 포인트
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 엑셀 다운로드
export async function getDiaryLogExcelApi(
  data: GetDiaryLogExcelApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/excel`, {
      timeout: 0,
      params: data,
      responseType: 'arraybuffer', // ✅ 핵심 포인트
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 일지 삭제 처리
export async function patchDiaryLogApi(
  list: number[],
): Promise<DefaultResType> {
  try {
    return await baseApi.patch(url, { list: list });
  } catch (err: any) {
    return err?.response;
  }
}

// 로그 일지(처기 기록) 생성/수정
export async function postDiaryLogApi(
  data: PostDiaryLogApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(url, data);
  } catch (err: any) {
    return err?.response;
  }
}

// 타사 보건일지 이관
export async function postDiaryLogTransferApi(
  data: PostDiaryLogTransferApiForm,
): Promise<DefaultResType> {
  const { schoolOid, schoolSub, type, gyutaeCount, hasSmileTime, file } = data;

  try {
    return await baseApi.post(
      `${url}/transfer`,
      { file }, // body
      {
        params: {
          schoolOid,
          schoolSub,
          type,
          ...(gyutaeCount ? { gyutaeCount } : {}),
          ...(hasSmileTime ? { hasSmileTime } : {}),
        },
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      },
    );
  } catch (err: any) {
    return err?.response;
  }
}

// 일지 실행 취소
export async function postDiaryLogRollbackApi(
  data: PostDiaryLogRollbackApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/rollback`, data);
  } catch (err: any) {
    return err?.response;
  }
}

// 일지 기록 복사/이동
export async function postDiaryLogMoveApi(
  data: PostDiaryLogMoveApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/move`, data);
  } catch (err: any) {
    return err?.response;
  }
}

const url2 = '/api/diary';

// 특정 날짜 일지 조회
export async function getDiaryApi(
  data: GetDiaryApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(url2, {
      params: data,
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 증상계통별 일일 집계
export async function getDiaryDiaryOidDailyReportApi(
  data: GetDiaryDiaryOidDailyReportApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url2}/${data.diaryOid}/daily-report`, {
      params: data,
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 특정 날짜 일지 등록
export async function postDiaryApi(
  data: PostDiaryApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(url2, data);
  } catch (err: any) {
    return err?.response;
  }
}

// 메인페이지 메모 배너 내용 수정
export async function putDiaryBannerContentApi(
  data: PutDiaryBannerContentApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.put(`${url2}/banner-content`, data);
  } catch (err: any) {
    return err?.response;
  }
}

// 보건실 이용 현황 목록 조회
export async function getDiaryLogStatusApi(
  data: GetDiaryLogStatusApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/status`, { params: data });
  } catch (err: any) {
    return err?.response;
  }
}

// 보건실 이용현황 엑셀 다운로드
export async function getDiaryLogStatusExcelApi(
  data: GetDiaryLogStatusExcelApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/status/excel`, {
      params: data,
      responseType: 'arraybuffer', // ✅ 핵심 포인트
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 과거 치료 기록 행 번호(실제 처치 및 처방의 몇 번째 행 인지) 조회
export async function getDiaryLogHistoryOrderNo(
  data: GetDiaryLogHistoryOrderNoApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/history/order-no`, {
      params: data,
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 보건이용기록 처치/처방 복사 (처방 버튼)
export async function postDiaryLogCopyTreatmentFromHistory(
  data: PostDiaryLogCopyTreatmentFromHistoryApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/history/copy`, data);
  } catch (err: any) {
    throw err?.response;
  }
}
