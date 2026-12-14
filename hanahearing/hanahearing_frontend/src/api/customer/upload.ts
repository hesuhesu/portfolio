import { AxiosResponse } from 'axios';
import { baseApi } from '../../common/utils/axiosConfig';
import { DefaultResType } from '../../common/types/response';
import { GetCustomerUploadUnmappedListApiForm } from '../../page/customer/upload/interfaces';

const url = 'api/customer/upload';

export async function getCustomerUploadSampleApi(): Promise<
  AxiosResponse<Blob>
> {
  // 고객 업로드 샘플 엑셀 다운로드
  try {
    return await baseApi.get(`${url}/sample`, {
      responseType: 'blob',
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function postCustomerUploadExcelApi(
  file: File | Blob,
): Promise<any> {
  // 고객 자료 업로드
  const formData = new FormData();
  formData.append('file', file);
  try {
    return await baseApi.post(`${url}/excel`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function getCustomerUploadFileHistoryIdApi(
  historyId: number | null,
): Promise<AxiosResponse<Blob>> {
  // 고객 업로드 샘플 엑셀 다운로드
  try {
    return await baseApi.get(`${url}/file/${historyId}`, {
      responseType: 'blob',
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function getCustomerUploadUnmappedListApi(
  data: GetCustomerUploadUnmappedListApiForm,
): Promise<DefaultResType> {
  // 고객 업로드 미배핑 고객 검색
  try {
    return await baseApi.get(`${url}/unmappedList`, {
      params: data,
    });
  } catch (err: any) {
    return err?.response;
  }
}
