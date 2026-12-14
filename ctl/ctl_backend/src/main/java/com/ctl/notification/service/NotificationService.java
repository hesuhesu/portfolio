package com.ctl.notification.service;

import com.ctl.common.entity.Notification;
import com.ctl.common.exception.CommonExceptions;
import com.ctl.notification.dto.res.NotificationListItemRes;
import com.ctl.notification.mapper.NotificationMapper;
import com.ctl.notification.support.DeferredNotificationCoordinator;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import static com.ctl.common.exception.enums.ExceptionEnum.DATA_NOT_FOUND;

@Service
@RequiredArgsConstructor
public class NotificationService {

    private final NotificationMapper notificationMapper;
    private final DeferredNotificationCoordinator deferredNotificationCoordinator;

    /**
     * 알림 저장.
     * <p>
     * 메인 트랜잭션이 있으면 커밋 이후 {@code REQUIRES_NEW}로 저장하고,
     * 트랜잭션이 없으면 즉시 별도 트랜잭션으로 저장한다.
     */
    public void createNotification(Long receiverUserId, Notification notification) {
        deferredNotificationCoordinator.enqueueOrWrite(receiverUserId, notification);
    }

    /** 긴 작업 시작 시 호출 — tool(NOT_SUPPORTED) 중 enqueue도 커밋 후로 모은다. */
    public void beginDeferredNotifications() {
        deferredNotificationCoordinator.beginDeferralBoundToCurrentTransaction();
    }

    @Transactional(readOnly = true)
    public List<NotificationListItemRes> findAll(Long id) {
        return notificationMapper.findAll(id);
    }

    @Transactional
    public void read(Long memberId, Long notificationId) {
        notificationMapper.read(memberId, notificationId);
    }

    @Transactional
    public void delete(Long memberId, Long notificationId) {
        int deleted = notificationMapper.delete(memberId, notificationId);
        if (deleted == 0) {
            throw new CommonExceptions(DATA_NOT_FOUND, " [알림]");
        }
    }
}
