import { useQuery } from '@tanstack/react-query';
import { DefaultResType } from '../../common/types/response';
import { baseApi } from '../../common/utils/axiosConfig';
import {
  ScheduleCalendarApiForm,
  ScheduleCardApiForm,
} from '../../page/schedule/interface';

const url = 'api/schedule';

export async function postScheduleCalendarApi(
  data: ScheduleCalendarApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/calendar`, data);
  } catch (err: any) {
    throw err?.response;
  }
}

export async function postScheduleCardApi(
  data: ScheduleCardApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/card`, data);
  } catch (err: any) {
    throw err?.response;
  }
}
