package com.material.notification.mapper;

import com.material.notification.dto.req.SendNotificationReq;
import com.material.notification.dto.res.GetMyNotificationListRes;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface NotificationMapper {
    void insertNotification(@Param("req") SendNotificationReq req);
    List<GetMyNotificationListRes> getMyNotificationList(@Param("uid") String uid);
    void changeIsRead(@Param("uid") String uid, @Param("id") Long id, @Param("isRead") Integer readStatus);

    void insertNotifications(@Param("ids") List<Long> ids, @Param("requestType") String requestType, @Param("status") String status);
}
