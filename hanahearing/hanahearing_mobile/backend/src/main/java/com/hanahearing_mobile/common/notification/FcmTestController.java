package com.hanahearing_mobile.common.notification;

import com.hanahearing_mobile.auth.mapper.MoAppCodeAuthMapper;
import com.hanahearing_mobile.common.CommonResponse;
import com.google.firebase.messaging.BatchResponse;
import com.google.firebase.messaging.FirebaseMessaging;
import com.google.firebase.messaging.FirebaseMessagingException;
import com.google.firebase.messaging.Message;
import com.google.firebase.messaging.MulticastMessage;
import com.google.firebase.messaging.Notification;
import com.google.firebase.messaging.SendResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import java.util.List;
import java.util.Map;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.context.annotation.Profile;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/** FCM 푸시 알림 테스트용 컨트롤러 — 운영에서는 비활성화 */
@Slf4j
@RestController
@Profile("!prod")
@RequiredArgsConstructor
@RequestMapping("/api/test/fcm")
@Tag(name = "FCM 테스트", description = "FCM 푸시 알림 테스트 발송")
public class FcmTestController {

    private final MoAppCodeAuthMapper moAppCodeAuthMapper;

    @PostMapping("/send-all")
    @Operation(summary = "전체 발송", description = "활성 FCM 토큰 전체에 알림 발송")
    public ResponseEntity<CommonResponse<String>> sendToAll(
            @RequestParam(defaultValue = "테스트 알림") String title,
            @RequestParam(defaultValue = "FCM 테스트 메시지입니다.") String body,
            @RequestParam(required = false) Map<String, String> data) {

        List<String> tokens = moAppCodeAuthMapper.selectActiveFcmTokens();
        if (tokens.isEmpty()) {
            return CommonResponse.success("발송 대상 토큰이 없습니다.");
        }

        MulticastMessage message = MulticastMessage.builder()
                .setNotification(Notification.builder().setTitle(title).setBody(body).build())
                .putAllData(data != null ? data : Map.of())
                .addAllTokens(tokens)
                .build();

        return sendAndReturnResult(message, tokens.size());
    }

    @PostMapping("/send")
    @Operation(summary = "특정 토큰 발송", description = "FCM 토큰 1개에 알림 발송")
    public ResponseEntity<CommonResponse<String>> sendToToken(
            @RequestParam String token,
            @RequestParam(defaultValue = "테스트 알림") String title,
            @RequestParam(defaultValue = "FCM 테스트 메시지입니다.") String body,
            @RequestParam(required = false) Map<String, String> data) {

        Message message = Message.builder()
                .setToken(token)
                .setNotification(Notification.builder().setTitle(title).setBody(body).build())
                .putAllData(data != null ? data : Map.of())
                .build();

        try {
            String messageId = FirebaseMessaging.getInstance().send(message);
            return CommonResponse.success("발송 성공: " + messageId);
        } catch (FirebaseMessagingException e) {
            log.error("FCM send failed for token: {}", token, e);
            return CommonResponse.success("발송 실패: " + e.getMessage());
        }
    }

    @PostMapping("/send2")
    @Operation(summary = "특정 토큰 발송", description = "FCM 토큰 1개에 알림 발송")
    public ResponseEntity<CommonResponse<String>> sendToToken2(
        @RequestParam String token,
        @RequestParam String dailySequence) {

        Map<String, String> data = Map.of(
            "type", "EMA_NOTIFICATION",
            "dailySequence", dailySequence,
            "click_action", "/home/listening-record/survey"
        );

        Message message = Message.builder()
            .setToken(token)
            .setNotification(Notification.builder().setTitle("테스트 알림2").setBody("FCM 테스트 메시지입니다2.").build())
            .putAllData(data != null ? data : Map.of())
            .build();

        try {
            String messageId = FirebaseMessaging.getInstance().send(message);
            return CommonResponse.success("발송 성공: " + messageId);
        } catch (FirebaseMessagingException e) {
            log.error("FCM send failed for token", e);
            return CommonResponse.success("발송 실패: " + e.getMessage());
        }
    }

    @GetMapping("/tokens")
    @Operation(summary = "토큰 목록 조회", description = "활성 FCM 토큰 목록 확인")
    public ResponseEntity<CommonResponse<List<String>>> getTokens() {
        List<String> tokens = moAppCodeAuthMapper.selectActiveFcmTokens();
        return CommonResponse.success(tokens);
    }

    private ResponseEntity<CommonResponse<String>> sendAndReturnResult(
            MulticastMessage message, int total) {
        try {
            BatchResponse response = FirebaseMessaging.getInstance().sendEachForMulticast(message);
            int success = 0, failure = 0;
            for (SendResponse r : response.getResponses()) {
                if (r.isSuccessful()) success++;
                else {
                    failure++;
                    log.warn("FCM send failed: {}", r.getException().getMessage());
                }
            }
            String result = String.format("발송 완료 — 전체: %d, 성공: %d, 실패: %d", total, success, failure);
            log.info(result);
            return CommonResponse.success(result);
        } catch (FirebaseMessagingException e) {
            log.error("FCM multicast send failed", e);
            return CommonResponse.success("발송 실패: " + e.getMessage());
        }
    }
}
