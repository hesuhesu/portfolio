
export interface GetChatbotApiForm {





}

export interface PostChatbotApiForm {




  query: string;
  tenant_id: number | null;
  project_id: number | null;
  class_id: number | null;
  top_k: number | null;
  max_tokens: number | null;
  chatroomOid?: number | null;
}

export const defaultPostChatbotApiForm: PostChatbotApiForm = {
query: '',
tenant_id: null,
project_id: null,
class_id: null,
top_k: null,
max_tokens: null,
chatroomOid: null
}

export interface PostChatbotForm {
  answer?: string;
}

export interface PostChatbotRoomApiForm {





}

export interface PostChatbotRoomForm {
  chatRoomOid?: number | null;
}

export interface GetChatbotChatroomOidApiForm {
  chatroomOid: string | number;




}

export const defaultGetChatbotChatroomOidApiForm: GetChatbotChatroomOidApiForm = {
  chatroomOid: ''
}

export interface DeleteChatbotChatroomOidApiForm {
  chatroomOid: string | number;




}

export const defaultDeleteChatbotChatroomOidApiForm: DeleteChatbotChatroomOidApiForm = {
  chatroomOid: ''
}

export interface DeleteChatbotChatroomOidForm {
  deleteChatRoomCount?: number | null;
}
