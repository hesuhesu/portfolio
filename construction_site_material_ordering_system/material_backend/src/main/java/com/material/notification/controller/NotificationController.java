package com.material.notification.controller;


import com.material.common.DefaultRes;
import com.material.notification.dto.res.GetMyNotificationListRes;
import com.material.notification.service.NotificationService;
import com.material.user.auth.dto.res.LoginRes;
import io.swagger.v3.oas.annotations.Operation;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/notification")
@RequiredArgsConstructor
@Slf4j
public class NotificationController {
    private final NotificationService notificationService;

    @GetMapping("/list")
    @Operation(summary = "알림 리스트 조회", description = "알림 리스트 조회 (읽음 여부 포함)")
    public ResponseEntity<DefaultRes.ApiResponse<List<GetMyNotificationListRes>>> getMyNotificationList(
            @AuthenticationPrincipal LoginRes res
    ) {
        log.info("알림 리스트 조회[getMyNotificationList] 호출 - user : {}", res);
        return DefaultRes.build(notificationService.getMyNotificationList(res));
    }

    @PostMapping("/{id}")
    @Operation(summary = "알림 읽음 처리", description = "알림 읽음 처리")
    public ResponseEntity<DefaultRes.ApiResponse<List<GetMyNotificationListRes>>> readMyNotification(
            @AuthenticationPrincipal LoginRes res,
            @PathVariable Long id
    ) {
        log.info("알림 읽음 처리[readMyNotification] 호출 - user : {}, id : {}", res, id);
        return DefaultRes.build(notificationService.readMyNotification(res, id));
    }
}
