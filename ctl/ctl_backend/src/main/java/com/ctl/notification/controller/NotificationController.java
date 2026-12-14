package com.ctl.notification.controller;

import com.ctl.common.dto.DefaultRes;
import com.ctl.common.model.Member;
import com.ctl.notification.dto.res.NotificationListItemRes;
import com.ctl.notification.service.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/notifications")
public class NotificationController {

    private final NotificationService notificationService;

    @GetMapping
    public ResponseEntity<DefaultRes.ApiResponse<List<NotificationListItemRes>>> findAll(
            @AuthenticationPrincipal Member member
    ) {
        return DefaultRes.build(notificationService.findAll(member.getId()));
    }

    @PatchMapping("/{notificationId}/read")
    public ResponseEntity<DefaultRes.ApiResponse<Void>> read(
            @AuthenticationPrincipal Member member,
            @PathVariable Long notificationId
    ) {
        notificationService.read(member.getId(), notificationId);
        return DefaultRes.buildUpdateMsg();
    }

    @DeleteMapping("/{notificationId}")
    public ResponseEntity<DefaultRes.ApiResponse<Void>> delete(
            @AuthenticationPrincipal Member member,
            @PathVariable Long notificationId
    ) {
        notificationService.delete(member.getId(), notificationId);
        return DefaultRes.buildDeleteMsg();
    }
}
