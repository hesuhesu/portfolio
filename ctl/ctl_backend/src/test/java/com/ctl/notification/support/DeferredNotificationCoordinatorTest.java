package com.ctl.notification.support;

import com.ctl.notification.service.NotificationWriteService;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.transaction.support.TransactionSynchronizationManager;

import static org.assertj.core.api.Assertions.assertThat;

@ExtendWith(MockitoExtension.class)
@DisplayName("DeferredNotificationCoordinator")
class DeferredNotificationCoordinatorTest {

    @Mock
    private NotificationWriteService notificationWriteService;

    @InjectMocks
    private DeferredNotificationCoordinator deferredNotificationCoordinator;

    @AfterEach
    void tearDown() {
        DeferredNotificationHolder.clear();
        if (TransactionSynchronizationManager.isSynchronizationActive()) {
            TransactionSynchronizationManager.clearSynchronization();
        }
    }

    @Test
    @DisplayName("트랜잭션 없는 begin 호출은 deferral 상태를 남기지 않는다")
    void beginWithoutTransactionDoesNotLeaveThreadLocalState() {
        DeferredNotificationHolder.beginDeferral();
        assertThat(DeferredNotificationHolder.hasState()).isTrue();

        deferredNotificationCoordinator.beginDeferralBoundToCurrentTransaction();

        assertThat(DeferredNotificationHolder.hasState()).isFalse();
        assertThat(DeferredNotificationHolder.isDeferring()).isFalse();
    }
}
