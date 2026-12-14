import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import {
  PostV1PromItemCreateApiForm,
  PostV1PromItemDeleteApiForm,
  PostV1PromItemUpdateApiForm,
  PostV1PromItemWholeUpdateApiForm,
  PostV1PromSchCreateApiForm,
  PostV1PromSchMinAttDaysApiForm,
  PostV1PromStepUpdateApiForm,
  PostV1PromSystemCreateApiForm,
  PostV1PromSystemDeleteApiForm,
  PostV1PromSystemListApiForm,
  PostV1PromSystemUpdateApiForm,
  PostV1PromTargetStudentListApiForm,
} from '../interface/stamp_advancement_management';

const url = 'api/v1/prom';

export async function postV1PromItemCreateApi(
  data: PostV1PromItemCreateApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/item/create`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function postV1PromItemDeleteApi(
  data: PostV1PromItemDeleteApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/item/delete`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function postV1PromItemListApi(
  gym_id: string | null,
  g_master_id: string | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/item/list`, {
      gym_id: gym_id,
      g_master_id: g_master_id,
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function postV1PromItemUpdateApi(
  data: PostV1PromItemUpdateApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/item/update`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function postV1PromItemWholeUpdateApi(
  data: PostV1PromItemWholeUpdateApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/item/whole/update`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function postV1PromItemWholeViewApi( // 스토리 보드 수정으로 불필요
  gym_id: string | null,
  g_master_id: string | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/item/whole/view`, {
      gym_id: gym_id,
      g_master_id: g_master_id,
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function postV1PromSchCreateApi(
  data: PostV1PromSchCreateApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/sch/create`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function postV1PromSchListApi(
  gym_id: string | null,
  g_master_id: string | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/sch/list`, {
      gym_id: gym_id,
      g_master_id: g_master_id,
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function postV1PromSchMinAttDaysApi(
  data: PostV1PromSchMinAttDaysApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/sch/min_att_days`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function postV1PromStepUpdateApi(
  data: PostV1PromStepUpdateApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/step/update`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function postV1PromSystemCreateApi(
  data: PostV1PromSystemCreateApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/system/create`, data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function postV1PromSystemDeleteApi(
  data: PostV1PromSystemDeleteApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/system/delete`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function postV1PromSystemListApi(
  data: PostV1PromSystemListApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/system/list`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function postV1PromSystemUpdateApi(
  data: PostV1PromSystemUpdateApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/system/update`, data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function postV1PromTargetStudentListApi(
  data: PostV1PromTargetStudentListApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/target/student_list`, data);
  } catch (err: any) {
    return err?.response;
  }
}
