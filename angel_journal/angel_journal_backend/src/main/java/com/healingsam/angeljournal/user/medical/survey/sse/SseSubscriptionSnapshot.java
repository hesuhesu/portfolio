package com.healingsam.angeljournal.user.medical.survey.sse;

/**
 * Owner SSE 관리 API용 구독 스냅샷 (메모리 상태만 반영, DB 미조회).
 */
public record SseSubscriptionSnapshot(
    String subscriptionId,
    int schoolOid,
    int memberOid
) {
}
