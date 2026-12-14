package com.ctl.notification.service;

import com.ctl.common.entity.Notification;
import com.ctl.notification.mapper.NotificationMapper;
import com.ctl.sse.service.SseService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

/**
 * notification INSERT와 SSE 전송을 분리해, SSE 실패가 DB 저장을 롤백시키지 않도록 한다.
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class NotificationWriteService {

    private final NotificationMapper notificationMapper;
    private final SseService sseService;

    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public void insertOnly(Notification notification) {
        notificationMapper.insert(notification);
    }

    public void sendSseSafely(Long receiverUserId, Notification notification) {
        try {
            sseService.send(receiverUserId, notification);
        } catch (Exception ex) {
            // SSE는 부가 채널이므로 실패해도 notification DB 저장 결과는 유지한다.
            log.warn(
                    "notification SSE 전송 실패(저장은 유지) - receiverId={}, type={}, progressStatusId={}, message={}",
                    receiverUserId,
                    notification != null ? notification.getType() : null,
                    notification != null ? notification.getProgressStatusId() : null,
                    ex.getMessage()
            );
        }
        log.debug(
                "notification 처리 완료 - receiverId={}, type={}, progressStatusId={}",
                receiverUserId,
                notification != null ? notification.getType() : null,
                notification != null ? notification.getProgressStatusId() : null
        );
    }
}
