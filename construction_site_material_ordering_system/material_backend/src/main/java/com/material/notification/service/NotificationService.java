package com.material.notification.service;

import com.material.notification.dto.req.SendNotificationReq;
import com.material.notification.dto.res.GetMyNotificationListRes;
import com.material.notification.enums.ReadStatus;
import com.material.notification.mapper.NotificationMapper;
import com.material.user.auth.dto.res.LoginRes;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class NotificationService {
    private final NotificationMapper notificationMapper;


    public void sendNotification(SendNotificationReq req) {
        notificationMapper.insertNotification(req);
    }

    public void sendNotifications(List<Long> ids, String requestType, String status) {
        notificationMapper.insertNotifications(ids, requestType, status);
    }

    @Transactional(readOnly = true)
    public List<GetMyNotificationListRes> getMyNotificationList(LoginRes user) {
        return notificationMapper.getMyNotificationList(user.getUid());
    }

    @Transactional
    public List<GetMyNotificationListRes> readMyNotification(LoginRes user, Long id) {
        notificationMapper.changeIsRead(user.getUid(), id, ReadStatus.READ.getStatusCode());
        return notificationMapper.getMyNotificationList(user.getUid());
    }
}
