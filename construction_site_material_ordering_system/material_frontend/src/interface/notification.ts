// 알림 리스트 조회 [응답]
export interface GetNotificationListForm {
  id: number;
  siteId: number;
  requestType: string;
  requestId: number;
  createdAt: string;
  product: string;
  status: string;
  /** 0: 미읽음, 1: 읽음 */
  isRead: number;
}
