import axios from 'axios';
// import { DefaultResType } from '../common/types/response';

export async function postOpenApiStatusApi(g_number: string): Promise<any> {
  try {
    return await axios.post(
      `https://api.odcloud.kr/api/nts-businessman/v1/status?serviceKey=${import.meta.env.VITE_OPEN_API_KEY}`,
      {
        b_no: [g_number],
      },
    );
  } catch (err: any) {
    return err?.response;
  }
}
