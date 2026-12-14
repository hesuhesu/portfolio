package com.ctl.notification.support;

import com.ctl.notification.service.NotificationWriteService;
import com.ctl.notification.support.DeferredNotificationHolder.PendingNotification;
import java.util.List;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;
import org.springframework.transaction.support.TransactionSynchronization;
import org.springframework.transaction.support.TransactionSynchronizationManager;

/**
 * 메인 트랜잭션 커밋 이후에 notification을 별도 트랜잭션으로 저장한다.
 */
@Component
@RequiredArgsConstructor
@Slf4j
public class DeferredNotificationCoordinator {

    private final NotificationWriteService notificationWriteService;

    /**
     * 긴 메인 작업(업로드·룰 검증·승인 요청) 시작 시 호출한다.
     * tool 실행 중(NOT_SUPPORTED)에도 enqueue가 지연되도록 deferral 플래그를 켠다.
     */
    public void beginDeferralBoundToCurrentTransaction() {
        if (!TransactionSynchronizationManager.isSynchronizationActive()) {
            // 트랜잭션 경계가 없으면 지연 시작 시 ThreadLocal만 남을 수 있어 즉시 정리한다.
            DeferredNotificationHolder.clear();
            return;
        }
        DeferredNotificationHolder.beginDeferral();
        registerAfterCommitFlushIfNeeded();
    }

    /**
     * notification 저장 요청. 지연 모드이거나 활성 트랜잭션이 있으면 커밋 후로 미룬다.
     */
    public void enqueueOrWrite(Long receiverUserId, com.ctl.common.entity.Notification notification) {
        if (DeferredNotificationHolder.isDeferring()
                && !TransactionSynchronizationManager.isSynchronizationActive()) {
            DeferredNotificationHolder.clear();
        }
        if (DeferredNotificationHolder.isDeferring()
                || TransactionSynchronizationManager.isSynchronizationActive()) {
            if (!DeferredNotificationHolder.isDeferring()) {
                DeferredNotificationHolder.beginDeferral();
            }
            DeferredNotificationHolder.enqueue(receiverUserId, notification);
            registerAfterCommitFlushIfNeeded();
            return;
        }
        notificationWriteService.insertOnly(notification);
        notificationWriteService.sendSseSafely(receiverUserId, notification);
    }

    private void registerAfterCommitFlushIfNeeded() {
        if (!TransactionSynchronizationManager.isSynchronizationActive()) {
            return;
        }
        if (DeferredNotificationHolder.isAfterCommitRegistered()) {
            return;
        }
        DeferredNotificationHolder.markAfterCommitRegistered();
        TransactionSynchronizationManager.registerSynchronization(new TransactionSynchronization() {
            @Override
            public void afterCommit() {
                flushPending();
            }

            @Override
            public void afterCompletion(int status) {
                DeferredNotificationHolder.clear();
            }
        });
    }

    private void flushPending() {
        List<PendingNotification> pending = DeferredNotificationHolder.drain();
        if (pending.isEmpty()) {
            return;
        }
        log.info("커밋 후 notification 일괄 저장 시작 - count={}", pending.size());
        for (PendingNotification item : pending) {
            try {
                notificationWriteService.insertOnly(item.getNotification());
                notificationWriteService.sendSseSafely(item.getReceiverUserId(), item.getNotification());
            } catch (Exception ex) {
                log.error(
                        "커밋 후 notification 저장 실패 - receiverId={}, type={}, progressStatusId={}, message={}",
                        item.getReceiverUserId(),
                        item.getNotification() != null ? item.getNotification().getType() : null,
                        item.getNotification() != null ? item.getNotification().getProgressStatusId() : null,
                        ex.getMessage(),
                        ex
                );
            }
        }
    }
}
