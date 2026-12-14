
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { handleBlob } from './util/blob';

/**
 * 채팅방 목록 조회
 * GET /api/chatbot
 */
export async function getChatbotApi(

): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.get(`/api/chatbot`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 챗봇 서버 요청
 * POST /api/chatbot
 */
export async function postChatbotApi(
  data: PostChatbotApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(
  `/api/chatbot`,
  data,
  {
    ...queryConfig,
    
  }
);
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 채팅방 생성
 * POST /api/chatbot/room
 */
export async function postChatbotRoomApi(

): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(`/api/chatbot/room`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 채팅 이력 조회
 * GET /api/chatbot/{chatroomOid}
 */
export async function getChatbotChatroomOidApi(
  data: GetChatbotChatroomOidApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.get(`/api/chatbot/${data.chatroomOid}`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 채팅방 삭제
 * DELETE /api/chatbot/{chatroomOid}
 */
export async function deleteChatbotChatroomOidApi(
  data: DeleteChatbotChatroomOidApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.delete(`/api/chatbot/${data.chatroomOid}`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

import { GetChatbotApiForm, PostChatbotApiForm, PostChatbotRoomApiForm, GetChatbotChatroomOidApiForm, DeleteChatbotChatroomOidApiForm } from './interface/챗봇요청';
