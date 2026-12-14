package com.ctl.notification.support;

import com.ctl.common.entity.Notification;
import java.util.ArrayList;
import java.util.List;
import lombok.Getter;

/**
 * 요청 스레드 단위로 notification 저장을 지연하기 위한 버퍼.
 * <p>
 * 메인 트랜잭션이 suspend(NOT_SUPPORTED)된 동안에도 enqueue 가능하도록
 * {@link #deferring} 플래그를 사용한다.
 */
final class DeferredNotificationHolder {

    private static final ThreadLocal<State> STATE = new ThreadLocal<>();

    private DeferredNotificationHolder() {
    }

    static void beginDeferral() {
        State state = STATE.get();
        if (state == null) {
            state = new State();
            STATE.set(state);
        }
        state.deferring = true;
    }

    static boolean isDeferring() {
        State state = STATE.get();
        return state != null && state.deferring;
    }

    static void enqueue(Long receiverUserId, Notification notification) {
        State state = STATE.get();
        if (state == null) {
            state = new State();
            STATE.set(state);
        }
        state.pending.add(new PendingNotification(receiverUserId, notification));
    }

    static List<PendingNotification> drain() {
        State state = STATE.get();
        if (state == null || state.pending.isEmpty()) {
            clear();
            return List.of();
        }
        List<PendingNotification> drained = List.copyOf(state.pending);
        clear();
        return drained;
    }

    static boolean isAfterCommitRegistered() {
        State state = STATE.get();
        return state != null && state.afterCommitRegistered;
    }

    static void markAfterCommitRegistered() {
        State state = STATE.get();
        if (state == null) {
            state = new State();
            STATE.set(state);
        }
        state.afterCommitRegistered = true;
    }

    static void clear() {
        // deferring/afterCommitRegistered/pending를 함께 제거해 스레드 재사용 시 누수를 방지한다.
        STATE.remove();
    }

    static boolean hasState() {
        return STATE.get() != null;
    }

    @Getter
    static final class PendingNotification {
        private final Long receiverUserId;
        private final Notification notification;

        PendingNotification(Long receiverUserId, Notification notification) {
            this.receiverUserId = receiverUserId;
            this.notification = notification;
        }
    }

    private static final class State {
        private boolean deferring;
        private boolean afterCommitRegistered;
        private final List<PendingNotification> pending = new ArrayList<>();
    }
}
