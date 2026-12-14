package com.hanahearing_mobile.common.notification;

import com.google.firebase.messaging.FirebaseMessaging;
import com.google.firebase.messaging.FirebaseMessagingException;
import com.google.firebase.messaging.Message;
import com.google.firebase.messaging.MulticastMessage;
import com.google.firebase.messaging.SendResponse;
import java.util.List;
import java.util.Map;
import lombok.extern.slf4j.Slf4j;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Service;

@Slf4j
@Service
@Profile("!test")
public class FcmService {

    public void sendAll(List<String> tokens, String title, String body, Map<String, String> data) {
        if (tokens.isEmpty()) {
            log.info("No FCM tokens — skip sending");
            return;
        }

        MulticastMessage message = MulticastMessage.builder()
                .setNotification(com.google.firebase.messaging.Notification.builder()
                        .setTitle(title)
                        .setBody(body)
                        .build())
                .putAllData(data)
                .addAllTokens(tokens)
                .build();

        try {
            var response = FirebaseMessaging.getInstance().sendEachForMulticast(message);
            logSentResponse(response);
        } catch (FirebaseMessagingException e) {
            log.error("FCM send failed", e);
        }
    }

    private void logSentResponse(com.google.firebase.messaging.BatchResponse response) {
        int success = 0;
        int failure = 0;
        for (SendResponse r : response.getResponses()) {
            if (r.isSuccessful()) {
                success++;
            } else {
                failure++;
                log.warn("FCM send failed: {}", r.getException().getMessage());
            }
        }
        log.info("FCM batch result — success: {}, failure: {}", success, failure);
    }
}
