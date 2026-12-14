package com.ctl.notification.service;

import com.ctl.common.entity.Notification;
import com.ctl.notification.mapper.NotificationMapper;
import com.ctl.sse.service.SseService;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import static org.assertj.core.api.Assertions.assertThatCode;
import static org.mockito.Mockito.doThrow;
import static org.mockito.Mockito.verify;

@ExtendWith(MockitoExtension.class)
@DisplayName("NotificationWriteService")
class NotificationWriteServiceTest {

    @Mock
    private NotificationMapper notificationMapper;

    @Mock
    private SseService sseService;

    @InjectMocks
    private NotificationWriteService notificationWriteService;

    @Test
    @DisplayName("SSE 예외가 발생해도 notification insert 결과는 유지된다")
    void keepsInsertWhenSseFails() {
        Long receiverUserId = 10L;
        Notification notification = Notification.builder()
                .receiverId(receiverUserId)
                .description("테스트 알림")
                .build();
        doThrow(new RuntimeException("sse-fail"))
                .when(sseService)
                .send(receiverUserId, notification);

        notificationWriteService.insertOnly(notification);

        assertThatCode(() -> notificationWriteService.sendSseSafely(receiverUserId, notification))
                .doesNotThrowAnyException();

        verify(notificationMapper).insert(notification);
        verify(sseService).send(receiverUserId, notification);
    }
}
